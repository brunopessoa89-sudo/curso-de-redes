/* Roteiro da videoaula 9.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O remetente tem vários pacotes em voo, e um deles se perde.","Ele reenvia tudo ou só o que faltou?","Nesta aula, você vai ver as duas respostas clássicas e o que o TCP faz."],
["Imagine seis páginas enviadas por fax, e a página dois não sai.","Um colega joga fora o resto e pede tudo da dois em diante: é o Go-Back-N.","Outro guarda as páginas seguintes e pede só a dois: é a repetição seletiva.","O limite: aqui, o receptor só confirma; quem conclui o que falta é o remetente."],
["Primeiro, a janela.","Ela diz quais pacotes podem estar em voo: aqui, quatro.","Quando o mais antigo é confirmado, a janela anda e libera mais um."],
["No Go-Back-N, o receptor é simples.","Ele só aceita o próximo da ordem e descarta o resto.","O ACK é cumulativo: recebi tudo até aqui.","Há um só temporizador, do pacote mais antigo.","E, numa perda, o remetente reenvia aquele e todos os seguintes."],
["Veja um exemplo com janela quatro.","O zero e o um chegam bem.","O dois se perde.","O três, o quatro e o cinco chegam, mas são descartados.","No fim, quatro pacotes são reenviados: dez transmissões para entregar seis."],
["A repetição seletiva faz diferente.","O receptor guarda o que chega fora de ordem.","E confirma cada pacote, um por um.","O remetente tem um temporizador para cada pacote.","Numa perda, só o perdido é reenviado."],
["A mesma perda, agora.","O zero e o um chegam.","O dois se perde.","Mas o três, o quatro e o cinco ficam guardados.","Só o dois volta: sete transmissões em vez de dez."],
["Compare os custos.","A repetição seletiva envia menos.","Em troca, o receptor precisa de memória, e o remetente, de mais temporizadores.","E o ACK cumulativo tem uma vantagem: se um se perde, o próximo vale pelos dois."],
["Os números de sequência acabam e recomeçam.","Com dois bits, só existem quatro.","No Go-Back-N, a janela pode ter um a menos que o total.","Na repetição seletiva, só a metade.","Passou disso, um pacote antigo pode parecer novo."],
["Veja o erro acontecer.","A janela é três, e os três pacotes chegam.","Mas todas as confirmações se perdem, e o receptor já espera números novos.","O prazo vence, e o remetente repete o zero antigo.","O receptor aceita como novo, e a aplicação recebe um dado repetido."],
["E o TCP? Ele mistura as duas ideias.","A confirmação é cumulativa, como no Go-Back-N.","Mas o receptor guarda o que chega fora de ordem.","E, com a opção SACK, ele diz quais blocos já tem, para reenviar só o que falta."],
["Um cuidado com o número.","Nesta aula, ACK um quer dizer: recebi até o pacote um.","No TCP, o ACK traz o próximo byte esperado.","E o TCP conta bytes, com trinta e dois bits.","Em enlaces muito rápidos, a marca de tempo evita confusão quando o contador dá a volta."],
["Na captura, ache a primeira retransmissão.","Veja se o ACK parou naquele número.","Conte quantos segmentos foram reenviados em seguida.","Se foram vários por uma só perda, abra o início da conexão.","Se um dos lados não anunciou SACK, essa é uma causa provável."],
["Do sintoma à causa.","Uma perda e muitos reenvios: o prazo venceu, ou falta SACK.","Dados repetidos no receptor: ACK perdido ou prazo curto.","Várias perdas juntas e recuperação lenta: também pode ser a falta do SACK."],
["Dois erros comuns.","No Go-Back-N, o receptor não guarda nada fora de ordem.","E a repetição seletiva tem custo, sim: memória e temporizadores."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A janela diz quantos pacotes podem estar em voo.","O Go-Back-N é simples, mas reenvia mais.","A repetição seletiva guarda e reenvia só o que falta.","E o TCP combina os dois.","Na próxima aula, a conexão TCP por dentro. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
