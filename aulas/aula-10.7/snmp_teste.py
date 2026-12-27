"""Consulta SNMP v2c no próprio PC — Aula 10.7 (Curso de Redes v2, Módulo 10).

Sobe um agente mínimo em 127.0.0.1:1161 que só conhece o sysName (1.3.6.1.2.1.1.5.0) e faz um GetRequest v2c.
Mostra os bytes que passam pela rede: a comunidade e o nome aparecem em texto claro. Nada sai do PC.
A comunidade padrão "laboratorio" é só um exemplo: não use a de um equipamento real.

Uso:
  python snmp_teste.py
  python snmp_teste.py --comunidade errada    (o agente ignora: tempo esgotado)
"""
import argparse
import socket
import threading

ENDERECO = ("127.0.0.1", 1161)
COMUNIDADE_DO_AGENTE = "laboratorio"
SYSNAME = "1.3.6.1.2.1.1.5.0"


def tlv(tipo, valor):
    n = len(valor)
    tam = bytes([n]) if n < 128 else bytes([0x81, n]) if n < 256 else bytes([0x82, n >> 8, n & 255])
    return bytes([tipo]) + tam + valor


def inteiro(n):
    return tlv(2, n.to_bytes(n.bit_length() // 8 + 1, "big"))


def oid(texto):
    p = [int(x) for x in texto.split(".")]
    saida = bytearray([p[0] * 40 + p[1]])
    for x in p[2:]:
        grupo = [x & 127]
        while x > 127:
            x >>= 7
            grupo.insert(0, (x & 127) | 128)
        saida += bytes(grupo)
    return tlv(6, bytes(saida))


def mensagem(tipo_pdu, comunidade, pedido, valor):
    variavel = tlv(0x30, tlv(0x30, oid(SYSNAME) + valor))
    pdu = tlv(tipo_pdu, inteiro(pedido) + inteiro(0) + inteiro(0) + variavel)
    return tlv(0x30, inteiro(1) + tlv(4, comunidade.encode("ascii")) + pdu)   # versão 1 = v2c


def agente(s):
    try:
        pacote, origem = s.recvfrom(1500)
    except socket.timeout:
        return
    inicio = pacote.index(b"\x02\x01\x01\x04") + 4          # versão v2c, depois a comunidade
    comunidade = pacote[inicio + 1:inicio + 1 + pacote[inicio]].decode("ascii", "replace")
    if comunidade == COMUNIDADE_DO_AGENTE:                  # comunidade errada: não responde
        s.sendto(mensagem(0xA2, comunidade, 1, tlv(4, b"R2")), origem)


def mostra(titulo, b):
    print(f"{titulo} ({len(b)} bytes)")
    for i in range(0, len(b), 16):
        parte = b[i:i + 16]
        print(f"  {parte.hex(' '):<47}  {''.join(chr(c) if 32 <= c < 127 else '.' for c in parte)}")


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--comunidade", default=COMUNIDADE_DO_AGENTE)
    x = a.parse_args()
    if not x.comunidade.isascii() or not 1 <= len(x.comunidade) <= 32:
        raise SystemExit("comunidade: de 1 a 32 caracteres sem acento")
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.bind(ENDERECO)
    s.settimeout(3)
    t = threading.Thread(target=agente, args=(s,))
    t.start()
    c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    c.settimeout(2)
    pedido = mensagem(0xA0, x.comunidade, 1, tlv(5, b""))
    mostra("GetRequest", pedido)
    c.sendto(pedido, ENDERECO)
    try:
        mostra("Response", c.recvfrom(1500)[0])
    except socket.timeout:
        print("sem resposta em 2 s: comunidade errada, o agente ignorou")
    t.join()


if __name__ == "__main__":
    main()
