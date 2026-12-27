/* Roteiro da videoaula 2.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Uma porta do switch mostra mais de mil colisões. Isso é normal?","Nesta aula você vai entender o que é uma colisão e como a rede lidava com ela.","E vai saber quando ela indica um problema."],
["As primeiras redes Ethernet tinham um único cabo para todos.","Se dois computadores transmitem ao mesmo tempo,","os sinais se misturam, e ninguém entende nada. É a colisão."],
["Há três jeitos de dividir o meio.","Dar uma fatia fixa a cada um. Não há colisão, mas sobra canal parado.","Deixar cada um tentar e tratar a colisão, se ela acontecer.","Ou revezar: cada um fala na sua vez."],
["Pense numa reunião.","Quem quer falar espera o silêncio.","Se dois começam juntos, os dois param e tentam depois.","A diferença é que, na rede, o tempo de espera é sorteado."],
["Esse é o CSMA/CD.","Primeiro o computador escuta. Se o meio está livre, transmite.","Se percebe uma colisão, para e avisa os outros com um sinal curto.","Depois sorteia uma espera e tenta de novo."],
["Quanto tempo ele espera?","Depois da primeira colisão, o sorteio tem só dois valores.","Depois da segunda, quatro valores.","Depois da terceira, oito. A chance de colidir de novo diminui.","E, depois de dezesseis tentativas, ele desiste do quadro."],
["Há dois modos de usar um enlace.","Em half-duplex, um lado fala de cada vez, como num rádio.","Em full-duplex, os dois falam ao mesmo tempo, como no telefone. Não há colisão."],
["E como cada sentido tem o seu caminho?","Nas velocidades mais baixas, um par de fios envia e outro recebe.","No gigabit em cobre, os quatro pares levam os dois sentidos, e cada ponta separa os sinais.","Na fibra, em geral, há uma fibra para cada sentido."],
["Agora compare o hub com o switch.","O hub repete tudo por todas as portas. Todos dividem um único domínio de colisão.","O switch separa cada porta. Aqui são três domínios."],
["A Ethernet de hoje é assim.","Cada equipamento tem a sua porta no switch, em full-duplex.","O CSMA/CD continua na norma, mas fica parado.","E, de dez gigabits em diante, só existe full-duplex."],
["Existe ainda a colisão tardia.","Ela acontece depois dos primeiros sessenta e quatro bytes do quadro.","A causa costuma ser duplex incompatível ou cabo longo demais."],
["Veja onde isso aparece no switch.","Leia primeiro o modo: aqui está em full-duplex.","E os contadores de colisão estão em zero, como devem estar."],
["Se houver colisões, siga um roteiro.","Leia o duplex e veja o que está ligado na porta.","Equipamento antigo: poucas colisões são normais. Moderno: confira as duas pontas.","Se a colisão for tardia, olhe também o cabo."],
["Do sintoma à causa.","Colisão com equipamento antigo costuma ser normal.","Com um computador moderno, a porta deve ter caído para half-duplex.","E uma sala inteira lenta pode ter um hub no caminho."],
["Dois erros são muito comuns.","Achar que colisão é excesso de tráfego. Em full-duplex, ela nem existe.","E achar que hub e switch são a mesma coisa."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Colisão é quando dois transmitem juntos no mesmo meio.","O CSMA/CD escuta, detecta, para e tenta de novo.","Com switch e full-duplex, não há colisão.","Na próxima aula, vamos abrir o quadro Ethernet. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
