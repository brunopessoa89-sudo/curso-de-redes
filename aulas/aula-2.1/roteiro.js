/* Roteiro da videoaula 2.1: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Uma porta do switch mostra erros de CRC, e o número está subindo.","Nesta aula você vai entender o que a camada de enlace faz e como ela percebe um erro.","Vai até calcular um CRC pequeno e investigar uma porta com problema."],
["A camada de enlace pode oferecer cinco serviços.","A Ethernet com fio monta o quadro e, só em half-duplex, decide quem transmite.","Ela também detecta erros.","Mas não confirma, não repete e não corrige o quadro."],
["Veja o que acontece com um quadro corrompido.","O emissor calcula o CRC e envia junto com os dados.","No caminho, uma interferência troca um bit.","O receptor refaz a conta. Ela não confere, e o quadro é descartado."],
["Pense no lacre de uma caixa.","O lacre é o CRC.","Se ele chega rompido, a caixa é recusada. Mas o lacre não conserta nada.","A diferença é que, na Ethernet, ninguém avisa quem enviou."],
["Onde tudo isso acontece?","No sistema operacional fica só a ligação com a camada de rede.","O enquadramento, o CRC e o acesso ao meio ficam na placa de rede.","Por isso, o quadro com erro é descartado antes de qualquer programa ver."],
["Há quatro formas comuns de detectar erros.","A paridade usa bits extras. A bidimensional também corrige um bit.","O checksum é uma soma, usada no IP, no TCP e no UDP.","E o CRC é o resto de uma divisão, usado na Ethernet e no Wi-Fi."],
["A paridade simples conta os bits um.","Aqui há quatro, um número par. Tudo certo.","Com um bit trocado, há três. O receptor percebe.","Com dois bits trocados, volta a ser par. O erro passa."],
["Na paridade bidimensional, cada linha e cada coluna tem o seu bit.","Um bit da linha dois mudou no caminho.","Agora a linha dois e a coluna três têm soma ímpar.","O cruzamento mostra o bit errado, e basta invertê-lo."],
["O CRC é uma divisão, feita só com zeros e uns.","As duas pontas combinam o divisor, chamado gerador.","O emissor acrescenta zeros aos dados e divide, usando o ou exclusivo.","O resto vai junto com os dados.","O receptor divide de novo. Se o resto for zero, aceita."],
["Vamos fazer a conta. Os dados ganham três zeros no fim.","O primeiro bit é um: fazemos o ou exclusivo com o gerador.","O próximo um está na sexta posição: repetimos.","O que sobrou é o resto: zero, um, um."],
["E no receptor?","Se tudo chegou certo, o resto da divisão é zero.","Se um bit mudou, o resto é diferente, e o quadro é descartado.","Na Ethernet a ideia é a mesma, com um resto de trinta e dois bits."],
["Um detalhe ajuda muito no diagnóstico.","Se o cabo entre dois switches está com defeito,","o contador sobe na porta que recebe. Quem envia não percebe nada."],
["Esta é a saída real de um roteador.","A interface recebeu trinta e oito quadros.","E nenhum com erro de CRC. É assim que deve ser."],
["Se o CRC estiver crescendo, siga um roteiro.","Anote o valor, zere os contadores e observe de novo.","Se cresceu, olhe as duas pontas e o duplex.","Troque uma peça por vez.","E observe depois de cada troca."],
["Do sintoma à causa.","No cobre, desconfie do cabo. Na fibra, do conector sujo.","Com colisões tardias do outro lado, desconfie do duplex.","E um número alto, mas parado, pode ser um problema antigo."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A Ethernet detecta o erro, mas não corrige.","O CRC vai no fim do quadro.","Se não confere, o receptor descarta e conta.","Na próxima aula, veremos como a rede deixou de dividir um único cabo. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
