/* Roteiro da videoaula 2.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Uma pessoa diz: a rede está lenta só para mim. A porta do switch pode contar o motivo.","Nesta aula você vai entender como as pontas combinam velocidade e duplex.","E vai ler os contadores de erro."],
["As duas pontas do cabo precisam concordar.","Se as duas estão em automático, elas escolhem a melhor opção comum.","Se as duas estão fixas e iguais, também funciona.","O problema é misturar. O lado automático acerta a velocidade, mas assume half-duplex."],
["Pense numa rua.","Em full-duplex há duas faixas. Em half, uma só, e é preciso esperar a vez.","Se cada lado segue uma regra diferente, há batida.","No enlace, os cabos são os mesmos. O que muda é a regra."],
["Configurar a porta é simples.","A descrição diz o que está ligado ali. Use sempre.","Velocidade e duplex em automático deixam as pontas combinarem.","A regra é: automático nos dois lados, ou fixo e igual nos dois."],
["Este comando mostra uma linha por porta.","O prefixo a, com traço, significa negociado.","Sem ele, o valor foi fixado. Confira a outra ponta.","E err-disabled quer dizer que o próprio switch desligou a porta."],
["Veja os estados.","Connected é enlace ativo. Notconnect é sem enlace.","Disabled significa que alguém desligou a porta.","Err-disabled é uma proteção do switch.","Antes de religar, corrija a causa."],
["Agora, os contadores.","CRC conta quadros corrompidos. Há também os pequenos e os grandes demais.","Colisões só são normais em half-duplex. As tardias nunca são.","Output drops são descartes por fila cheia."],
["Cada grupo aponta para um lado.","CRC crescendo, em full e sem colisões, sugere problema físico.","Colisões tardias de um lado e CRC do outro sugerem duplex.","E output drops indicam excesso de tráfego."],
["Veja o mesmo enlace pelas duas pontas.","O lado em full conta CRC e quadros pequenos demais.","O lado em half conta colisões e colisões tardias.","Quando os dois retratos aparecem juntos, é duplex incompatível."],
["Por que quase ninguém percebe?","Porque o enlace funciona, e o ping responde.","Com pouco tráfego, quase não há colisão.","Com muito tráfego, tudo fica lento.","Às vezes, o log do switch avisa."],
["Um número alto pode ser antigo. Por isso, primeiro anote os valores.","Depois, limpe os contadores.","Espere alguns minutos, com tráfego.","E compare. Se cresceu, o problema está ativo."],
["Um caso para praticar.","Em dez minutos, o CRC subiu duzentos e quarenta e três.","As colisões ficaram em zero, e a porta está em full.","A suspeita principal é física: cabo, conector, porta ou placa."],
["Este é o roteiro.","Ache a porta, veja velocidade e duplex, limpe e observe.","Se o CRC cresce, troque o cabo, depois a porta. Uma peça por vez.","Se crescem colisões tardias, compare o duplex das pontas.","Se nada cresce, procure em outro lugar."],
["Do sintoma à causa.","Lento só com carga sugere duplex.","Negociar cem em vez de mil pode ser o cabo, ou o limite do equipamento.","Sem enlace, com o cabo ligado, veja também a configuração.","E atenção: o Packet Tracer derruba o enlace, em vez de deixar lento."],
["Dois erros são muito comuns.","Fixar só o switch, achando que fica mais estável. A outra ponta vai para half.","E julgar pelo total de erros, sem ver se ele cresce."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Use automático nas duas pontas, ou valores fixos e iguais.","Colisão tardia de um lado e CRC do outro: é duplex.","O que importa é o contador crescer.","Na próxima aula, você vai descobrir quem está na outra ponta do cabo. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
