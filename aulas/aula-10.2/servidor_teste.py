"""Servidor de teste da Aula 10.2 (cookies, ETag e Cache-Control).
Uso: python servidor_teste.py   (atende só em 127.0.0.1:8021; Ctrl+C para parar)
Caminhos: /login (cria o cookie), /painel (exige o cookie), /estatico (ETag "v1" e max-age=3600), /privado (no-store).
Só para laboratório: o cookie é um valor fixo de exemplo, sem nenhuma segurança."""
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

class Teste(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self):
        corpo = b"<p>pagina</p>\n"
        if self.path == "/login":
            self.send_response(200)
            self.send_header("Set-Cookie", "sessao=abc123; Path=/; HttpOnly; Max-Age=600")
        elif self.path == "/painel":
            c = self.headers.get("Cookie")
            corpo = (f"cookie recebido: {c}\n" if c else "sem cookie\n").encode()
            self.send_response(200 if c else 401)
        elif self.path == "/estatico":
            self.send_response(304 if self.headers.get("If-None-Match") == '"v1"' else 200)
            self.send_header("ETag", '"v1"')
            self.send_header("Cache-Control", "max-age=3600")
            if self.headers.get("If-None-Match") == '"v1"':
                self.end_headers()
                return
        elif self.path == "/privado":
            self.send_response(200)
            self.send_header("Cache-Control", "no-store")
        else:
            self.send_response(404)
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(corpo)

if __name__ == "__main__":
    print("Servidor de teste em http://127.0.0.1:8021/ (Ctrl+C para parar)")
    try:
        ThreadingHTTPServer(("127.0.0.1", 8021), Teste).serve_forever()
    except KeyboardInterrupt:
        pass
