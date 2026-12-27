/* Roteiro da videoaula 9.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Na aula passada, o limite era o receptor. E quando o limite é a rede?","Não existe um aviso central de rede cheia.","Nesta aula, você vai ver como cada remetente TCP descobre quanto pode enviar."],
["Pense numa estrada: ninguém avisa quantos carros cabem.","Cada motorista acelera aos poucos.","Quando o trânsito para, ele reduz bastante.","O limite: o motorista vê o engarrafamento, e o TCP só sente o efeito depois."],
["Veja onde o problema nasce.","Dois enlaces rápidos chegam a um roteador, e a saída é mais lenta.","A diferença se acumula na fila.","Quando a fila enche, o roteador descarta."],
["O remetente trabalha com duas janelas.","A do receptor protege o receptor.","A de congestionamento protege a rede, e só existe no remetente.","Vale sempre a menor das duas."],
["Estas são as regras do TCP clássico.","Na partida lenta, a janela dobra a cada ida e volta.","Passou do limite, ela cresce cerca de um segmento a cada ida e volta.","Com três ACKs duplicados, ela cai à metade.","Com o prazo vencido, volta a um."],
["Veja no gráfico.","Um, dois, quatro, oito, dezesseis: essa é a partida lenta.","Depois, dezessete, dezoito, dezenove, vinte: é a prevenção.","Com três ACKs duplicados, recomeça do dez.","Com o prazo vencido, recomeça do um."],
["Repetindo isso, aparece um dente de serra.","A janela sobe até o máximo, perde e cai à metade.","A média fica perto de três quartos do máximo."],
["Com isso, dá para estimar a vazão.","Vinte segmentos são duzentos e trinta e três mil e seiscentos bits.","Três quartos disso dão cento e setenta e cinco mil e duzentos.","Dividindo por cem milissegundos, um vírgula setenta e cinco megabits por segundo."],
["E hoje, o que se usa?","O CUBIC cai só para setenta por cento e recupera mais rápido.","Ele é o padrão do Linux e do Windows onze.","O BBR mede a banda e o RTT e tenta manter a fila vazia; ainda é um rascunho.","O Reno é o clássico, bom para entender as regras."],
["Há um jeito de avisar sem descartar: o ECN.","O remetente marca o pacote como capaz de receber o aviso.","O roteador congestionado troca a marca.","O receptor devolve o aviso.","O remetente reduz a janela, e nenhum pacote se perdeu."],
["São só dois bits no cabeçalho IP.","Zero zero: pacote comum.","Um zero ou zero um: pode marcar.","Um um: passei por congestionamento.","Mas as pontas e o roteador precisam suportar."],
["Quem fica com a banda?","Uma aplicação com nove conexões leva cerca de noventa por cento; a outra, com uma, leva dez.","A divisão é por conexão.","E o UDP sem controle não recua."],
["No laboratório, provocamos perdas.","Com zero vírgula um por cento, o CUBIC foi muito melhor que o Reno.","Com um por cento, os dois caíram, e o UDP nem percebeu.","A fórmula de Mathis dá a ordem de grandeza do Reno."],
["O QUIC leva essas ideias para cima do UDP.","Uma perda num fluxo não trava os outros.","A abertura já inclui a criptografia.","A conexão sobrevive à troca de rede.","E ele também recua quando há perda."],
["Do sintoma à causa.","A voz piora durante o backup: é a fila no gargalo.","Um programa toma toda a banda: veja as conexões paralelas.","Caminho longo e lento com pouca perda: elimine a perda primeiro."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Uma janela protege o receptor, e a outra, a rede.","A janela sobe aos poucos e cai na perda.","O CUBIC é o padrão de hoje, e o ECN avisa sem descartar.","A banda se divide por conexão.","Na próxima aula, do sintoma ao diagnóstico. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
