/* Roteiro da videoaula 9.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! A rede pode perder, estragar ou embaralhar pacotes.","Mesmo assim, o arquivo chega inteiro. Como?","Nesta aula, você vai montar a solução, peça por peça, e calcular quanto ela custa."],
["Imagine ditar um texto por um telefone ruim.","A pessoa diz ok a cada frase, e, se você não ouve nada, repete.","Para não anotar duas vezes, vocês numeram as frases.","O limite: numa rede longa, esperar cada ok custa caro."],
["São quatro problemas e quatro peças.","Bits trocados: o checksum descobre.","Chegou ou não? A confirmação responde.","É novo ou é cópia? O número de sequência diz.","E, no silêncio, o temporizador manda repetir."],
["O protocolo mais simples se chama pare e espere.","O remetente envia um pacote e liga um relógio.","Então, para e espera.","Chegou a confirmação? Ele envia o próximo.","O prazo venceu? Ele repete o mesmo pacote."],
["Veja uma perda.","O pacote zero chega e é confirmado.","O pacote um se perde no caminho.","O remetente espera, até o prazo vencer.","Ele envia de novo, e agora dá certo."],
["E se quem se perde é a confirmação?","O pacote chegou bem.","Mas o aviso sumiu, e o remetente não sabe.","Ele repete o pacote.","O receptor percebe a cópia, descarta e confirma outra vez."],
["Neste protocolo, bastam dois números: zero e um.","Se ele espera o zero e chega o zero, é novo.","Se ele espera o um e chega o zero, é cópia.","E, quando chega o um, é novo de novo."],
["Agora, o preço.","Num enlace de um gigabit, o pacote sai em doze microssegundos.","Depois, o remetente fica parado por trinta milissegundos.","Ele trabalha só zero vírgula zero quatro por cento do tempo."],
["Vamos à conta, com calma.","Transmitir leva doze microssegundos.","Divida esse tempo pelo ciclo inteiro: dá a utilização.","Um pacote a cada trinta milissegundos dá cerca de quatrocentos quilobits por segundo."],
["Um enlace mais rápido resolve?","Compare: com dez gigabits, a vazão continua a mesma.","Quem manda é o tempo de ida e volta.","E até na rede local a espera desperdiça quase noventa por cento."],
["A saída é não esperar.","No pare e espere, vai um pacote por ida e volta.","Com vários em voo, o remetente continua enviando enquanto o primeiro ACK não chega."],
["Quantos pacotes são precisos?","Neste exemplo, dois mil quinhentos e um.","Isso exige mais números e memória para guardar o que está em voo.","E uma regra para quando um deles se perde."],
["Testamos um programa desses, descartando pacotes de propósito.","Com vinte por cento de perda, tudo chegou, e na ordem.","Com quarenta por cento, foram precisos mais envios.","Cada perda custou um prazo inteiro de espera."],
["Onde isso aparece no trabalho?","O TFTP manda um bloco por vez, e uma cópia pela rede de longa distância demora muito.","Prefira SCP ou HTTPS.","E uma aplicação que faz um pedido de cada vez sofre do mesmo mal."],
["Do sintoma à causa.","TFTP lento: um bloco por ida e volta.","Mais banda e a mesma velocidade: a espera domina.","Muitas cópias quase sem perda: o prazo está curto demais."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Quatro peças tornam a entrega confiável.","O pare e espere funciona, mas é lento em caminhos longos.","Vários pacotes em voo aproveitam o enlace.","Na próxima aula: o que reenviar quando um se perde. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
