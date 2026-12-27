/* Roteiro da videoaula 9.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O UDP é o transporte que quase não faz nada.","E justamente por ser simples, ele está no DNS, na voz e na web moderna.","Nesta aula, você vai ver o cabeçalho, calcular um checksum e saber quando usar o UDP."],
["Pense num cartão-postal.","Você manda sem avisar e não recebe recibo.","E dois cartões podem chegar trocados.","O limite: no correio, ninguém confere se a letra borrou, e o UDP confere."],
["O cabeçalho tem só oito bytes.","Primeiro, as portas de origem e de destino.","Depois, o comprimento, que soma cabeçalho e dados.","O checksum detecta erros.","E, em seguida, vêm os dados da aplicação."],
["Repare no que falta.","Não há conexão nem confirmação: se um dado se perde, o UDP não percebe.","Não há número de sequência, então a ordem pode mudar.","E nada regula a taxa de envio."],
["O checksum cobre mais do que o UDP.","Entra na conta um pseudocabeçalho, com os endereços IP.","Depois, o cabeçalho e os dados.","O pseudocabeçalho não é transmitido, mas ajuda a descobrir uma entrega no endereço errado."],
["Vamos à conta, com três palavras de dezesseis bits.","A primeira soma passou do tamanho.","Então, o vai-um volta e é somado no fim.","Soma-se a terceira palavra.","E, por último, todos os bits são invertidos: esse é o checksum."],
["No receptor, a verificação é simples.","Ele soma tudo, com o checksum: se der só bits um, não achou erro.","Qualquer outro valor indica erro.","Mas dois erros que se compensam podem passar."],
["O checksum muda entre as versões do IP.","No IPv4, ele é opcional; no IPv6, é obrigatório.","Por isso, o zero no campo só é comum no IPv4.","E, se a própria conta der zero, o UDP transmite todos os bits em um."],
["Por que escolher o UDP?","Ele não espera abrir conexão.","O servidor não guarda estado de cada cliente.","E um dado perdido não atrasa os próximos, o que é ótimo para a voz."],
["Em troca, a aplicação assume alguns cuidados.","Se a perda importa, ela precisa repetir.","Os dados devem caber no caminho, sem fragmentar.","E ela deve reduzir a taxa quando houver perda."],
["Veja por que o tamanho importa.","Este datagrama tem oito mil bytes e não cabe num pacote só.","Ele vira seis fragmentos, e um se perde.","O destino descarta tudo, até os cinco que chegaram."],
["No laboratório, enviamos UDP por um caminho com um por cento de perda.","A taxa ficou em cinquenta megabits por segundo.","Ele perdeu quatrocentos e quarenta e sete datagramas e não reduziu nada.","A variação do atraso foi pequena."],
["O DNS usa os dois transportes.","A pergunta comum vai por UDP.","Se a resposta não cabe, ela volta marcada como cortada.","Aí, o cliente repete por TCP.","Por isso, o firewall precisa liberar as duas portas cinquenta e três."],
["UDP ou TCP?","Consulta de nome: UDP, porque repetir é barato.","Voz: UDP, porque dado atrasado não serve.","Arquivo: TCP, porque cada byte importa.","E o HTTP três usa o QUIC, que faz a entrega confiável sobre o UDP."],
["Do sintoma à causa.","Só algumas consultas de nome falham: veja o TCP cinquenta e três.","Datagramas grandes somem: suspeite dos fragmentos.","Checksum errado só no que você envia: a placa calcula depois da captura."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O cabeçalho UDP tem oito bytes.","O checksum é obrigatório no IPv6.","O UDP não garante a entrega: isso fica com a aplicação.","Na próxima aula, vamos construir uma entrega confiável. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
