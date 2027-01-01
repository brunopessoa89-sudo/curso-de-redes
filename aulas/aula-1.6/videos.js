/* Vídeos de terceiros. Curadoria: videos/curadoria.json */
window.M1_VIDEOS=[
 {
  "id": "0Zxt7kS5miQ",
  "titulo": "Antispam.br - 2/4 - Os Invasores",
  "canal": "NICbrvideos",
  "dur": "6:03",
  "ano": 2007,
  "porque": "Mostra com animação como vírus, worm, cavalo de troia, bot e programas espiões chegam ao computador.",
  "foco": "De 0:42 a 5:04: vírus (1:33), worm (2:15), bot (3:06), cavalo de troia (3:28), programas espiões (4:07). O resto é música e imagem.",
  "atencao": "É de 2007: fala em disquetes e não trata de ransomware, phishing nem DDoS. Bot, cavalo de troia e spyware vão além dos três tipos de malware da aula.",
  "pergunta": "Qual é a diferença entre vírus e worm?",
  "resposta": "O vírus se anexa a outro programa ou arquivo e precisa que alguém o execute. O worm se espalha sozinho pela rede, explorando falhas."
 },
 {
  "id": "flu6JPRHW04",
  "titulo": "Tratamento de Incidentes de Segurança na Internet, explicado pelo NIC.br",
  "canal": "NICbrvideos",
  "dur": "7:23",
  "ano": 2014,
  "porque": "Mostra o que acontece depois de perceber um ataque: quem é avisado, como se classifica e o que se registra.",
  "foco": "De 0:43 a 2:16, o que é a equipe de resposta (CSIRT); de 3:21 a 4:01, como detectar; de 5:29 a 6:24, prioridade, análise e registro.",
  "atencao": "É de 2014 e fala da organização de uma empresa. Cita termos que o módulo não ensina (IDS, honeypot, Flows, NTP), que podem ser ignorados agora.",
  "pergunta": "Por que os logs precisam estar com o relógio sincronizado?",
  "resposta": "Para cruzar registros de equipamentos diferentes e montar a ordem dos acontecimentos. Com horários divergentes, os logs quase não servem."
 },
 {
  "id": "D_MG4cg43L8",
  "titulo": "Como mitigar um ataque DDoS? Thiago Ayub responde | Cortes do Camada 8",
  "canal": "NICbrvideos",
  "dur": "3:19",
  "ano": 2023,
  "porque": "Opcional, nível avançado. Um profissional mostra que o DDoS grande é tratado antes do enlace da vítima, desviando o tráfego para limpeza.",
  "foco": "De 1:00 a 1:23, o serviço de limpeza de tráfego; de 2:36 a 3:11, a lista de medidas.",
  "atencao": "Conversa voltada a provedores, cheia de termos de módulos futuros (DNS recursivo, IPv6, BGP black hole, percentil 95). As afirmações sobre DNS interno e IPv6 são opinião do entrevistado, não conferidas. Não ensina BCP 38.",
  "pergunta": "Por que um DDoS que enche o enlace não se resolve no firewall da vítima?",
  "resposta": "Porque o enlace satura antes de o tráfego chegar ao firewall. A filtragem ou limpeza precisa acontecer no provedor ou num serviço antes desse ponto."
 }
];
