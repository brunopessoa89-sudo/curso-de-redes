/* Roteiro da videoaula 3.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Alguém ligou um segundo cabo entre dois switches, para garantir. E a rede inteira parou.","Nesta aula você vai entender esse laço e o protocolo que o evita.","E vai aprender a prever qual porta fica bloqueada."],
["Veja o que acontece com um broadcast.","Ele vai por um cabo.","O outro switch devolve pelo segundo cabo.","E isso não tem fim, porque o quadro Ethernet não tem um contador que o descarte."],
["Um laço deixa três marcas.","Os enlaces ficam lotados.","O mesmo endereço MAC aparece ora numa porta, ora em outra.","E os computadores recebem cópias repetidas.","Para parar, é preciso interromper o caminho."],
["Pense numa vila em que as ruas formam voltas.","Cancelas fecham algumas delas, até sobrar um caminho só.","Se uma rua é interditada, abre-se uma cancela.","A diferença é que, no STP, ninguém enxerga o mapa inteiro."],
["O STP segue quatro passos.","Primeiro, elege a ponte raiz.","Depois, cada switch escolhe o melhor caminho até ela.","Em cada enlace, uma porta fica responsável.","E as portas que sobram são bloqueadas.","Tudo isso com mensagens enviadas a cada dois segundos."],
["Cada enlace tem um custo.","Quanto mais lento, mais caro.","Um gigabit custa quatro. Dez gigabits, dois.","Há também um método com números maiores."],
["O custo vai sendo somado.","A raiz anuncia zero.","O segundo switch soma o custo da sua porta e anuncia dezenove.","O terceiro soma de novo e fica com trinta e oito."],
["Este triângulo foi montado no laboratório, sem mexer em prioridade.","O SW1 tem o menor MAC, então é a raiz.","SW2 e SW3 chegam a ele pelo cabo direto.","As portas da raiz são designadas. No enlace de baixo, vence o SW2.","Sobra uma porta no SW3, e ela é bloqueada."],
["O comando confirma a previsão.","O endereço da raiz é o do SW1.","Uma porta leva à raiz, outra está bloqueada, e a terceira atende o computador."],
["E com dois cabos entre os mesmos switches?","O custo empata. Vence o cabo ligado à porta de menor número do vizinho.","O outro fica bloqueado.","Repare: conta a porta de quem enviou a mensagem."],
["O STP clássico é lento.","A porta bloqueada pode esperar até vinte segundos sem receber mensagens.","Depois, quinze segundos de escuta.","Mais quinze de aprendizado.","Só então ela encaminha.","Se a queda foi no próprio cabo, são trinta segundos."],
["Não deixe a escolha da raiz para o acaso.","Sem configuração, vence o menor MAC.","Muitas vezes, é o switch mais antigo.","E o tráfego passa a girar em torno dele.","Quem muda a raiz muda os caminhos."],
["Para prever a porta bloqueada, siga um roteiro.","Ache a raiz e marque as portas dela.","Nos outros switches, some os custos e marque a porta raiz.","Em cada enlace restante, marque a designada.","A que ficou sem letra é a bloqueada."],
["Do sintoma à causa.","Tudo ficou lento de uma vez? Procure o último cabo ligado.","MAC pulando de porta? Olhe as duas portas da mensagem.","A rede para quase um minuto quando um cabo cai? É o STP clássico.","E porta bloqueada, sozinha, não é defeito."],
["Dois erros são muito comuns.","O STP não procura o menor caminho entre dois computadores, e sim até a raiz.","E desligar o STP não acelera nada: deixa a rede sem proteção."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Um laço de camada 2 não para sozinho.","O STP elege uma raiz e bloqueia as portas que sobram.","A versão clássica pode levar cinquenta segundos.","Na próxima aula, você vai conhecer a versão rápida e as proteções das portas. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
