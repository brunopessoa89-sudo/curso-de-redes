"""Serviços com defeitos conhecidos — Aula 10.8 (Curso de Redes v2, Módulo 10).

Abre quatro portas, só em 127.0.0.1, para você treinar o diagnóstico com o curl.exe. Uma quinta porta (8085) fica
fechada de propósito. Nada sai do PC nem é gravado em disco. Para terminar: Ctrl+C.

  8081  serviço saudável (HTTP 200)
  8082  a porta abre, mas a aplicação devolve erro (HTTP 503)
  8083  a porta abre, e o serviço fecha sem responder
  8084  a porta abre, e o serviço nunca responde
  8085  ninguém escuta

Uso:
  python servicos_teste.py
  python servicos_teste.py --segundos 60    (termina sozinho)
"""
import argparse
import socketserver
import threading
import time


def resposta(linha, corpo):
    b = corpo.encode("utf-8")
    cab = f"HTTP/1.1 {linha}\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: {len(b)}\r\nConnection: close\r\n\r\n"
    return cab.encode("ascii") + b


class Base(socketserver.BaseRequestHandler):
    def handle(self):
        self.request.settimeout(5)
        try:
            self.request.recv(4096)
            self.atende()
        except OSError:
            pass


class Ok(Base):
    def atende(self):
        self.request.sendall(resposta("200 OK", "servico no ar\n"))


class Erro(Base):
    def atende(self):
        self.request.sendall(resposta("503 Service Unavailable", "aplicacao fora do ar\n"))


class Fecha(Base):
    def atende(self):
        pass


class Mudo(Base):
    def atende(self):
        time.sleep(30)


class Servidor(socketserver.ThreadingTCPServer):
    daemon_threads = True
    allow_reuse_address = False


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--segundos", type=int, default=0, help="termina sozinho depois deste tempo (0 = até Ctrl+C)")
    x = a.parse_args()
    for porta, classe in ((8081, Ok), (8082, Erro), (8083, Fecha), (8084, Mudo)):
        s = Servidor(("127.0.0.1", porta), classe)
        threading.Thread(target=s.serve_forever, daemon=True).start()
    print("portas 8081 a 8084 abertas em 127.0.0.1; 8085 fechada. Ctrl+C para terminar.", flush=True)
    fim = time.time() + x.segundos if x.segundos > 0 else None
    try:
        while fim is None or time.time() < fim:
            time.sleep(0.5)
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
