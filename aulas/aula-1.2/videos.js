/* Vídeos de terceiros. Curadoria: videos/curadoria.json */
window.M1_VIDEOS=[
 {
  "id": "c5vfwNBbl4g",
  "titulo": "OSI x TCP/IP: o que todo aluno de redes precisa saber",
  "canal": "Professora Nattane",
  "dur": "9:37",
  "ano": 2023,
  "porque": "Repassa as sete camadas uma a uma e depois as coloca lado a lado com a pilha TCP/IP de cinco camadas, a mesma contagem do curso.",
  "foco": "De 0:56 a 5:13, as sete camadas; de 5:37 a 7:33, a pilha TCP/IP; de 7:42 ao fim, a comparação.",
  "atencao": "Há um erro de 1:25 a 1:53: o vídeo diz que a camada de enlace garante entrega sem erros, na ordem e de ponta a ponta. A Ethernet entrega só ao vizinho do mesmo trecho, detecta erros pelo FCS e não garante entrega. Ordem e entrega de ponta a ponta são trabalho do TCP, no transporte. Em 3:14, a entrega confiável vale para o TCP, não para o UDP.",
  "pergunta": "O vídeo diz que a camada de enlace garante a entrega sem erros e na ordem. O que a aula diz sobre isso?",
  "resposta": "O enlace entrega o quadro ao vizinho do mesmo trecho e detecta erros. Quem garante entrega e ordem de ponta a ponta é o TCP, na camada de transporte."
 }
];
