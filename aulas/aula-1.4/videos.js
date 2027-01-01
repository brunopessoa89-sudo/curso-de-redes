/* Vídeos de terceiros. Curadoria: videos/curadoria.json */
window.M1_VIDEOS=[
 {
  "id": "C5qNAT_j63M",
  "titulo": "Como funciona a Internet? Parte 2: Sistemas Autônomos, BGP, PTTs.",
  "canal": "NICbrvideos",
  "dur": "7:06",
  "ano": 2014,
  "porque": "Explica sistema autônomo, BGP, trânsito, troca de tráfego e ponto de troca, completando a rede de provedores da aula.",
  "foco": "De 0:52 a 2:44, rede de redes, sistemas autônomos e provedores; de 3:10 a 4:23, BGP; de 4:30 a 5:41, PTT, trânsito e troca de tráfego.",
  "atencao": "PTT (ponto de troca de tráfego) é o mesmo que IXP. O projeto brasileiro PTT.br, citado no vídeo, hoje se chama IX.br. Os números de 4:18 (quase 50 mil redes e 500 mil rotas) são de 2014. Não fala de CDN.",
  "pergunta": "Qual é a diferença entre trânsito e troca de tráfego (peering)?",
  "resposta": "No trânsito, um provedor vende ao outro o acesso ao restante da Internet. Na troca de tráfego, duas redes acessam apenas os clientes e serviços uma da outra, em geral sem pagamento."
 },
 {
  "id": "VvACh9S1l5s",
  "titulo": "TD#1 - COMUTAÇÃO DE CIRCUITOS vs COMUTAÇÃO DE PACOTES",
  "canal": "TELECOM ACADEMY DO BRASIL",
  "dur": "5:26",
  "ano": 2020,
  "porque": "Usa o mesmo exemplo de duas conversas nos dois modelos, o que deixa visível a banda parada no circuito e o compartilhamento nos pacotes.",
  "foco": "De 0:53 a 2:38, comutação de circuitos; de 2:45 a 5:07, comutação de pacotes.",
  "atencao": "Em 3:40 a 4:12, parece que os pacotes sempre seguem caminhos diferentes. Em geral, os pacotes de uma mesma conversa seguem o mesmo caminho, e quem os põe em ordem é o TCP, não o IP.",
  "pergunta": "No circuito, o que acontece com a banda quando a pessoa fica calada?",
  "resposta": "Continua reservada para aquela conversa e é desperdiçada. Nos pacotes, o silêncio não consome o enlace, e outros podem usá-lo."
 }
];
