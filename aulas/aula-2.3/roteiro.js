/* Roteiro da videoaula 2.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O ping funciona, mas a cópia de arquivos trava. A causa pode estar no tamanho do quadro.","Nesta aula vamos abrir o quadro Ethernet e ver cada campo.","E você vai calcular quantos quadros cabem num enlace."],
["Primeiro vem o preâmbulo, que avisa a chegada. Ele não conta no tamanho do quadro.","Depois, para quem vai e quem enviou.","Em seguida, o tipo do conteúdo e os dados.","No fim, o FCS, com o CRC da aula anterior."],
["Pense no quadro como um envelope.","Ele tem destinatário, remetente e o tipo do conteúdo.","Dentro vai a carta, que é o pacote. E há um lacre.","A diferença é que o quadro é trocado a cada roteador."],
["O campo tipo diz o que vai dentro. Ele é escrito em hexadecimal.","Guarde três: IPv4, ARP e IPv6.","Os outros aparecem com VLANs e na descoberta de vizinhos."],
["O quadro tem limites de tamanho.","O menor tem sessenta e quatro bytes. Se faltar, a placa completa.","O maior tem mil quinhentos e dezoito. Os dados vão até mil e quinhentos: é o MTU.","Com a etiqueta de VLAN, são mais quatro bytes."],
["Quanto mede um ping do Windows?","São trinta e dois bytes de dados, mais os cabeçalhos.","O pacote fica com sessenta.","Com o cabeçalho Ethernet e o FCS, o quadro tem setenta e oito.","O Wireshark mostra quatro a menos, porque não vê o FCS."],
["O campo de dois bytes tem dois usos.","Se o valor é mil quinhentos e trinta e seis ou mais, ele é o tipo.","Se é mil e quinhentos ou menos, ele é o comprimento dos dados."],
["O quadro não ocupa o fio sozinho.","Antes dele vão oito bytes de preâmbulo.","Depois, um intervalo de doze bytes.","Um quadro mínimo ocupa, no total, oitenta e quatro bytes."],
["Com isso, dá para calcular quadros por segundo.","A um gigabit, com quadros mínimos, cabe quase um milhão e meio.","Com quadros máximos, cerca de oitenta e um mil.","Um switch de vinte e quatro portas precisa aguentar quase trinta e seis milhões, no pior caso."],
["O nome do padrão também conta uma história.","Primeiro vem a taxa: dez gigabits por segundo.","Depois, a sinalização: banda base.","E, no fim, o meio: fibra multimodo de curto alcance."],
["Veja outros nomes.","A letra T indica par trançado.","SR e LR indicam fibra: curto e longo alcance."],
["Voltando ao problema do começo.","O ping pequeno passa pelo switch.","O quadro grande é descartado, porque o switch aceita só mil e quinhentos. Todos precisam ter o mesmo valor."],
["No Wireshark, a leitura é simples.","Abra a linha Ethernet e veja destino e origem.","Depois veja o tipo.","Se aparecer oitenta e um zero zero, há uma etiqueta, e o tipo vem depois dela."],
["Do sintoma à causa.","Ping passa e cópia trava: confira o MTU.","Quadros grandes ou pequenos demais têm contadores próprios.","E perda com muitos quadros pequenos pode ser limite do switch."],
["Dois erros são muito comuns.","Dizer que o MTU é mil quinhentos e dezoito. Esse é o quadro inteiro.","E achar que quadros gigantes sempre ajudam."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O quadro tem destino, origem, tipo, dados e FCS.","Ele vai de sessenta e quatro a mil quinhentos e dezoito bytes.","E o tipo diz o que há dentro.","Na próxima aula, você vai ver de onde vem o endereço MAC de destino. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
