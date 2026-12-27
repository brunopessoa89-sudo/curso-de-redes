"""TFTP "pare e espere" no próprio PC — Aula 10.6 (Curso de Redes v2, Módulo 10).

Sobe um servidor TFTP mínimo (RFC 1350, leitura) em 127.0.0.1:6969 e um cliente que baixa um arquivo gerado
na memória. Nada é gravado em disco e nada sai do PC. Para imitar uma WAN, o servidor espera um RTT antes de
mandar cada bloco: assim o tempo total mostra o efeito do "pare e espere".

Uso:
  python tftp_teste.py                       (200.000 bytes, RTT de 10 ms, blocos de 512)
  python tftp_teste.py --rtt 10 --blksize 1432   (opção de tamanho de bloco, RFC 2348)
  python tftp_teste.py --tamanho 100000 --rtt 0
"""
import argparse
import socket
import struct
import threading
import time

RRQ, DATA, ACK, ERROR, OACK = 1, 3, 4, 5, 6
HOST, PORTA = "127.0.0.1", 6969


def servidor(conteudo, rtt_s, pronto):
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.bind((HOST, PORTA))
    pronto.set()
    pedido, cliente = s.recvfrom(1500)
    op = struct.unpack("!H", pedido[:2])[0]
    partes = pedido[2:].split(b"\0")
    if op != RRQ:
        s.sendto(struct.pack("!HH", ERROR, 4) + b"so leitura\0", cliente)
        return
    opcoes = {partes[i].decode().lower(): partes[i + 1].decode() for i in range(2, len(partes) - 1, 2) if partes[i]}
    bloco_tam = 512
    t = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)   # porta nova para a transferência (TID)
    t.bind((HOST, 0))
    t.settimeout(5)
    if "blksize" in opcoes:
        bloco_tam = max(8, min(65464, int(opcoes["blksize"])))
        t.sendto(struct.pack("!H", OACK) + b"blksize\0" + str(bloco_tam).encode() + b"\0", cliente)
        t.recvfrom(100)                                    # ACK do bloco 0
    n = 1
    while True:
        dados = conteudo[(n - 1) * bloco_tam:n * bloco_tam]
        if rtt_s:
            time.sleep(rtt_s)                              # imita a ida e a volta numa WAN
        t.sendto(struct.pack("!HH", DATA, n & 0xFFFF) + dados, cliente)
        resp, _ = t.recvfrom(100)
        if struct.unpack("!HH", resp[:4]) != (ACK, n & 0xFFFF):
            return
        if len(dados) < bloco_tam:                         # bloco menor que o tamanho = fim
            return
        n += 1


def cliente(blksize):
    c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    c.settimeout(5)
    pedido = struct.pack("!H", RRQ) + b"arquivo.bin\0octet\0"
    if blksize:
        pedido += b"blksize\0" + str(blksize).encode() + b"\0"
    c.sendto(pedido, (HOST, PORTA))
    recebido, blocos, tam = bytearray(), 0, 512
    portas = set()
    while True:
        pacote, origem = c.recvfrom(70000)
        portas.add(origem[1])
        op = struct.unpack("!H", pacote[:2])[0]
        if op == OACK:
            tam = int(pacote[2:].split(b"\0")[1])
            c.sendto(struct.pack("!HH", ACK, 0), origem)
            continue
        if op == ERROR:
            raise SystemExit("erro do servidor: " + pacote[4:-1].decode())
        n = struct.unpack("!H", pacote[2:4])[0]
        recebido += pacote[4:]
        blocos += 1
        c.sendto(struct.pack("!HH", ACK, n), origem)
        if len(pacote) - 4 < tam:
            return bytes(recebido), blocos, tam, portas


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--tamanho", type=int, default=200_000, help="bytes do arquivo (1 a 20.000.000)")
    a.add_argument("--rtt", type=float, default=10, help="RTT imitado, em ms (0 a 1000)")
    a.add_argument("--blksize", type=int, default=0, help="pedir a opção blksize (8 a 65464); 0 = padrão 512")
    x = a.parse_args()
    if not 1 <= x.tamanho <= 20_000_000 or not 0 <= x.rtt <= 1000 or not (x.blksize == 0 or 8 <= x.blksize <= 65464):
        raise SystemExit("valores fora da faixa: veja python tftp_teste.py -h")
    conteudo = bytes(i % 251 for i in range(x.tamanho))
    pronto = threading.Event()
    th = threading.Thread(target=servidor, args=(conteudo, x.rtt / 1000, pronto), daemon=True)
    th.start()
    pronto.wait()
    t0 = time.perf_counter()
    dados, blocos, tam, portas = cliente(x.blksize)
    dt = time.perf_counter() - t0
    th.join(2)
    print(f"arquivo: {x.tamanho} bytes | bloco: {tam} bytes | RTT imitado: {x.rtt:g} ms")
    print(f"blocos recebidos: {blocos} | íntegro: {'sim' if dados == conteudo else 'NÃO'}")
    print(f"portas do servidor vistas pelo cliente: 6969 (pedido) e {sorted(portas)} (transferência)")
    print(f"tempo medido: {dt:.2f} s | estimativa blocos × RTT: {blocos * x.rtt / 1000:.2f} s")
    print(f"vazão: {x.tamanho * 8 / dt / 1e6:.2f} Mbit/s")


if __name__ == "__main__":
    main()
