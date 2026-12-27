/* Roteiro da videoaula 6.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O contador de descartes de saída assusta, mas quase nunca é cabo ruim.","Nesta aula, você vai ver onde a fila se forma e como o equipamento descarta.","Vai calcular a espera de uma fila cheia e ler os contadores."],
["Pense no caixa do mercado: chega mais gente do que ele atende, e a fila cresce.","Se o corredor enche, quem chega vai embora: é o descarte.","Se o corredor é enorme, ninguém vai embora, mas a espera é longa.","O limite: o pacote não vê a fila; quem precisa reduzir é o computador de origem."],
["Só existe fila onde existe gargalo.","Aqui, a rede local entrega um gigabit, e a saída transmite cinquenta megabits: o resto espera.","Sem gargalo, a porta esvazia mais rápido do que enche."],
["Também pode haver fila na entrada.","O primeiro pacote quer uma saída ocupada e espera.","O segundo iria para uma saída livre, mas está preso atrás dele.","A solução é ter, na entrada, uma fila para cada saída."],
["O descarte no fim da fila tem um efeito ruim.","A fila enche, e muitos fluxos TCP perdem pacotes ao mesmo tempo.","Todos reduzem juntos, e sobra banda; depois, todos aceleram de novo.","Com o RED, cada um reduz num momento, e o uso fica mais estável."],
["São quatro formas de tratar a fila.","A mais simples descarta o que chega quando está cheia.","O RED descarta ao acaso antes disso, e o WRED faz o mesmo por classe.","O ECN marca o pacote em vez de descartar.","Mas as duas pontas e o roteador precisam suportar."],
["Este é o RED em um gráfico.","Com a fila média pequena, ele não descarta.","Entre o mínimo e o máximo, descarta ao acaso, cada vez mais.","Acima do máximo, descarta tudo o que chega."],
["Vamos ler os contadores.","Total output drops são os descartes na saída: é congestionamento.","Trinta e nove de quarenta: a fila estava quase cheia naquele instante.","E a estratégia é uma fila só, na ordem de chegada.","Leia duas vezes: o que importa é quanto subiu."],
["Quanto buffer é preciso?","A regra clássica multiplica a capacidade pelo tempo de ida e volta.","Com muitos fluxos, que não reduzem todos juntos, divide-se pela raiz do número deles.","No exemplo, mais de trezentos megabytes viram cerca de três."],
["Buffer demais tem um preço, e o nome dele é bufferbloat.","A espera é o buffer, em bits, dividido pela velocidade.","Um megabyte a dez megabits dá quase um segundo; um envio doméstico lento passa disso.","Num enlace rápido, a mesma fila quase não aparece."],
["Como tratar o bufferbloat?","O CoDel controla o tempo na fila, não o tamanho.","O FQ-CoDel faz isso com uma fila por fluxo.","Moldar abaixo da velocidade do modem traz a fila para o seu roteador.","E a qualidade de serviço tira a voz da fila longa."],
["No laboratório, criamos o gargalo.","Sem limite na porta, quarenta e dois megabits passaram sem descarte de saída.","Com a saída limitada a dez, a voz perdeu sessenta e quatro por cento.","A conta da fila cheia dá setenta e sete milissegundos, perto do que medimos."],
["Cuidado com a média.","O gráfico pode mostrar trinta por cento de uso.","Mas rajadas curtas chegam a cem por cento e enchem a fila.","Quem revela isso é o contador de descartes."],
["Então, é fila ou é cabo?","Descartes de saída subindo: a fila está cheia.","CRC e erros de entrada subindo: o problema é físico.","Se os dois sobem, comece pelo físico.","E não aumente o buffer sem pensar: você pode trocar perda por demora."],
["Do sintoma à causa.","Lento no pico, com descartes: congestionamento.","Ping alto durante um envio, sem perda: bufferbloat.","Média baixa e descartes subindo: microrrajadas.","Uso em zigue-zague: os fluxos estão sincronizados."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A fila nasce onde chega mais do que sai.","RED, WRED e ECN agem antes de a fila encher.","Descarte de saída é congestionamento, não cabo.","E buffer demais só aumenta a espera.","Na próxima aula, vamos decidir quem sai primeiro. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
