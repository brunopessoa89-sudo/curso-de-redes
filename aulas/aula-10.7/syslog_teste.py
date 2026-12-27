"""Servidor e emissor de syslog no próprio PC — Aula 10.7 (Curso de Redes v2, Módulo 10).

Sobe um receptor UDP em 127.0.0.1:5514, envia mensagens para ele e decodifica o número entre < e > (PRI) que abre
cada pacote: PRI = facility x 8 + severidade (RFC 5424, 6.2.1). Nada sai do PC nem é gravado em disco.

Uso:
  python syslog_teste.py                 (envia de 0 a 7, facility local7)
  python syslog_teste.py --trap 4        (imita "logging trap warnings": só envia de 0 a 4)
  python syslog_teste.py --facility 22   (local6)
"""
import argparse
import socket
import threading

NOMES = ["Emergency", "Alert", "Critical", "Error", "Warning", "Notice", "Informational", "Debugging"]
MENSAGENS = [(0, "%TESTE-0-EMERG"), (1, "%TESTE-1-ALERTA"), (2, "%TESTE-2-CRITICO"), (3, "%LINK-3-UPDOWN"),
             (4, "%TESTE-4-AVISO"), (5, "%LINEPROTO-5-UPDOWN"), (6, "%SYS-6-LOGGINGHOST_STARTSTOP"), (7, "%TESTE-7-DEBUG")]
DESTINO = ("127.0.0.1", 5514)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--trap", type=int, default=7, choices=range(8), help="maior nível enviado (0 a 7)")
    a.add_argument("--facility", type=int, default=23, choices=range(24), metavar="0-23", help="23 = local7")
    x = a.parse_args()

    rx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    rx.bind(DESTINO)
    rx.settimeout(1)
    recebidas = []

    def recebe():
        try:
            while True:
                recebidas.append(rx.recvfrom(2048)[0].decode("ascii", "replace"))
        except socket.timeout:
            pass

    t = threading.Thread(target=recebe)
    t.start()
    tx = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    enviadas = 0
    for sev, texto in MENSAGENS:
        if sev <= x.trap:
            tx.sendto(f"<{x.facility * 8 + sev}>{texto}: mensagem de teste".encode("ascii"), DESTINO)
            enviadas += 1
    t.join()
    print(f"enviadas: {enviadas} | recebidas: {len(recebidas)} (de 8 geradas, com trap {x.trap})")
    for m in recebidas:
        pri = int(m[1:m.index(">")])
        fac, sev = divmod(pri, 8)
        nome = f"local{fac - 16}" if fac >= 16 else str(fac)
        print(f"{m[:m.index('>') + 1]:>6} = {fac} x 8 + {sev} -> {nome}, {sev} {NOMES[sev]} | {m[m.index('>') + 1:]}")


if __name__ == "__main__":
    main()
