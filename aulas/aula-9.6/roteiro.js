/* Roteiro da videoaula 9.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O enlace é de um gigabit, mas a cópia anda a cinco megabits.","Muitas vezes, a banda não é o problema.","Nesta aula, você vai ver como o TCP decide quando retransmitir e quanto enviar."],
["Pense num garçom: ele só leva pratos se há espaço na mesa.","Mesa cheia, ele para e volta para olhar.","E, se a cozinha demora demais, ele pergunta de novo.","O limite: o garçom vê a mesa na hora, e o remetente depende do último ACK."],
["O TCP percebe a perda de dois jeitos.","Três ACKs duplicados dizem que os seguintes chegaram e falta um: ele reenvia na hora.","Se o prazo vence sem resposta, ele reenvia e dobra o prazo.","Mas, se quem se perde é o último segmento, não há seguintes.","Uma norma mais nova acrescenta uma sonda, para não esperar tanto."],
["Veja a retransmissão rápida.","O segmento seis mil e um se perde.","Os três seguintes chegam, e cada um gera o mesmo ACK repetido.","No terceiro, o remetente reenvia o que falta.","E o ACK salta, porque o receptor tinha guardado o resto."],
["E se forem várias perdas juntas?","Só com o ACK cumulativo, o remetente descobre uma por vez.","Com SACK, ele vê todos os buracos.","Cada ACK leva junto os blocos que já chegaram."],
["Quanto esperar antes de reenviar? O TCP calcula.","Primeiro, quanto o RTT varia.","Depois, a média do RTT.","O prazo é a média mais quatro vezes a variação.","Antes da primeira medida, ele usa um segundo."],
["Vamos fazer a conta, com uma amostra de cento e quarenta milissegundos.","A variação vira dezessete e meio.","A média vira cento e cinco.","O prazo fica em cento e setenta e cinco milissegundos."],
["E se nada voltar?","A primeira espera é de cento e setenta e cinco milissegundos.","A segunda dobra.","A terceira dobra de novo, até chegar uma medida nova."],
["Há alguns limites.","A norma recomenda no mínimo um segundo, e o Linux usa duzentos milissegundos.","O máximo, no Linux, é de cento e vinte segundos.","E não se mede o RTT de um segmento reenviado, a não ser com marcas de tempo.","Na rede local, esperar esse prazo custa muito caro."],
["Agora, o outro lado: o espaço no receptor.","Ele anuncia quanto ainda cabe: essa é a janela.","Se a aplicação para de ler, a janela chega a zero, e o remetente para.","Quando ela volta a ler, tudo continua, e nada se perdeu."],
["A janela também limita a vazão.","Com sessenta e cinco mil bytes e cinquenta milissegundos, o máximo é dez megabits e meio.","Para chegar a um gigabit, seriam mais de seis megabytes.","É para isso que existe a escala de janela."],
["Imagine o caminho como um cano.","Neste, cabem mais de seis megabytes ao mesmo tempo.","Uma janela pequena ocupa um por cento dele.","Com a escala certa, o cano enche."],
["No laboratório, vimos exatamente isso.","Sem a escala no servidor, cinco megabits por segundo, como a conta previa.","Com a escala, mais de trezentos.","Só mudou uma opção do SYN."],
["Do sintoma à causa.","A vazão bate com janela dividida por RTT: é a janela.","Janela zero: a aplicação do receptor não lê.","Pausas de duzentos milissegundos: o prazo venceu."],
["Três erros comuns.","Retransmissão nem sempre é cabo com erro: o mais comum é fila cheia.","A janela do cabeçalho precisa ser multiplicada pela escala.","E, na conta do prazo, a variação vem primeiro."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Três ACKs duplicados reenviam na hora; o prazo reenvia e dobra.","O prazo é a média mais quatro vezes a variação.","Janela zero é problema do receptor.","E a vazão máxima é a janela dividida pelo RTT.","Na próxima aula, quando o limite é a rede. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
