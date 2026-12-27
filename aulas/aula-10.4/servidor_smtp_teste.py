"""Servidor SMTP de teste da Aula 10.4 (Curso de Redes v2, Módulo 10).

Só escuta em 127.0.0.1:2525 e NÃO entrega nada: mostra o diálogo, separa o envelope
(MAIL FROM, RCPT TO) dos cabeçalhos (From:, To:) e descarta a mensagem.
Uso:  python servidor_smtp_teste.py      (Ctrl+C para parar)
Teste: python envia_teste.py             (em outra janela)
"""
import re
import socketserver

HOST, PORTA, NOME = "127.0.0.1", 2525, "mail.example.com"


class Sessao(socketserver.StreamRequestHandler):
    def responder(self, linha):  # respostas SMTP só em ASCII
        print("S:", linha)
        self.wfile.write((linha + "\r\n").encode("ascii", "replace"))

    def handle(self):
        print(f"\n--- conexão de {self.client_address[0]}:{self.client_address[1]} ---")
        self.responder(f"220 {NOME} ESMTP test server")
        de, para = None, []
        while True:
            bruta = self.rfile.readline(1000)
            if not bruta:
                print("--- conexão encerrada pelo cliente ---")
                return
            linha = bruta.decode("utf-8", "replace").rstrip("\r\n")
            print("C:", linha)
            cmd = linha[:4].upper()
            if cmd in ("EHLO", "HELO"):
                if cmd == "EHLO":
                    self.responder(f"250-{NOME} hello {linha[5:].strip() or '?'}")
                    self.responder("250 8BITMIME")
                else:
                    self.responder(f"250 {NOME}")
            elif linha.upper().startswith("MAIL FROM:"):
                de, para = linha[10:].strip(), []
                self.responder("250 OK")
            elif linha.upper().startswith("RCPT TO:"):
                if de is None:
                    self.responder("503 Need MAIL FROM first")
                else:
                    para.append(linha[8:].strip())
                    self.responder("250 OK")
            elif cmd == "DATA":
                if not para:
                    self.responder("503 Need RCPT TO first")
                    continue
                self.responder('354 End data with <CR><LF>.<CR><LF>')
                corpo = []
                while True:
                    l = self.rfile.readline(1000).decode("utf-8", "replace").rstrip("\r\n")
                    if l == ".":
                        break
                    corpo.append(l[1:] if l.startswith("..") else l)
                print("C: (conteúdo, %d linhas)" % len(corpo))
                for l in corpo:
                    print("   |", l)
                cab = {}
                for l in corpo:
                    if not l:
                        break
                    if ":" in l:
                        k, v = l.split(":", 1)
                        cab.setdefault(k.strip().lower(), v.strip())
                print("\n  ENVELOPE  MAIL FROM:", de, "| RCPT TO:", ", ".join(para))
                print("  CABEÇALHO From:", cab.get("from", "(ausente)"), "| To:", cab.get("to", "(ausente)"))
                m = re.search(r"[^<\s]+@([^>\s]+)", cab.get("from", ""))
                dom_cab = m.group(1).lower() if m else None
                dom_env = de.strip("<>").rpartition("@")[2].lower() or None
                print("  DOMÍNIOS  envelope:", dom_env or "(vazio)", "| From:", dom_cab or "(sem From)")
                if not dom_cab:
                    veredito = "mensagem sem From: este servidor de teste não confere o conteúdo"
                elif not dom_env:
                    veredito = "envelope vazio (<>): o SPF usa então postmaster@<nome do HELO> (RFC 7208, 2.4)"
                elif dom_env == dom_cab:
                    veredito = "o mesmo domínio"
                else:
                    veredito = "domínios DIFERENTES: o SMTP aceita, e é isso que permite falsificar o remetente exibido"
                print("  ->", veredito)
                self.responder("250 OK: accepted and discarded (test server)")
                de, para = None, []
            elif cmd == "RSET":
                de, para = None, []
                self.responder("250 OK")
            elif cmd == "NOOP":
                self.responder("250 OK")
            elif cmd == "QUIT":
                self.responder("221 Bye")
                return
            else:
                self.responder("502 Command not implemented")


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer((HOST, PORTA), Sessao) as srv:
        print(f"Servidor SMTP de teste em {HOST}:{PORTA} (Ctrl+C para parar)")
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            print("\nparado")
