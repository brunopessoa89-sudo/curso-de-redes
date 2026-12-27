"""Cliente de teste da Aula 10.4: envia ao servidor_smtp_teste.py (127.0.0.1:2525)
uma mensagem com envelope e cabeçalho diferentes, como no Exemplo 10.4.1.
Uso: python envia_teste.py
"""
import smtplib

ENVELOPE_DE = "ana@example.net"
ENVELOPE_PARA = ["carla@example.com"]
MENSAGEM = (
    "From: Diretoria <diretoria@example.com>\r\n"
    "To: carla@example.com\r\n"
    "Subject: Pagamento urgente\r\n"
    "\r\n"
    "Corpo da mensagem.\r\n"
)

with smtplib.SMTP("127.0.0.1", 2525, local_hostname="srv.example.net", timeout=10) as s:
    s.set_debuglevel(1)
    s.ehlo()
    s.sendmail(ENVELOPE_DE, ENVELOPE_PARA, MENSAGEM.encode("utf-8"))
print("enviado ao servidor de teste")
