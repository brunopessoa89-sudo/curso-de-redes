/* Roteiro da videoaula 5.1: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Começa aqui o módulo de IPv6.","Nesta aula, você vai entender por que ele existe.","E vai ler o cabeçalho dele, campo por campo."],
["O IPv4 tem cerca de quatro bilhões de endereços, e os registros já esgotaram as reservas.","O NAT adiou o problema, mas esconde os computadores atrás de um endereço só.","O IPv6 resolve na origem: endereços de cento e vinte e oito bits."],
["Pense num formulário de encomenda.","No novo, os campos principais ficam sempre no mesmo lugar.","O que é especial vai numa folha anexa.","E, aqui, só quem enviou pode dividir o pacote."],
["Não mudou só o tamanho do endereço.","O cabeçalho agora é fixo.","Não existe broadcast: o IPv6 usa multicast.","No lugar do ARP, entra o NDP.","E o computador pode montar o próprio endereço."],
["Este é o cabeçalho.","Primeiro, a versão.","A classe de tráfego marca a prioridade.","O rótulo de fluxo é novo, e marca uma mesma conversa.","Depois, o tamanho da carga, o próximo cabeçalho e o limite de saltos.","E os dois endereços ocupam a maior parte."],
["Alguns campos só mudaram de nome.","O TTL virou limite de saltos.","E o campo protocolo virou próximo cabeçalho."],
["Outros saíram.","O tamanho do cabeçalho não faz falta, porque é sempre quarenta bytes.","O checksum também saiu, e a fragmentação e as opções foram para outros cabeçalhos.","Sem o checksum do IP, o do UDP passa a ser obrigatório."],
["E as opções? Elas foram para cabeçalhos de extensão.","O cabeçalho IPv6 diz qual é o próximo.","Se for o de fragmentação, ele diz o seguinte.","Até chegar ao TCP ou ao UDP."],
["Roteador IPv6 não fragmenta.","Se o pacote não cabe, ele descarta.","E avisa a origem, dizendo o tamanho que cabe.","A origem, então, envia pacotes menores."],
["Agora fica clara uma regra importante.","Se o firewall bloquear todo o ICMPv6, esse aviso se perde.","E a descoberta de vizinhos também para."],
["Vamos ler uma captura.","A carga tem sessenta e quatro bytes; com o cabeçalho, são cento e quatro.","O próximo cabeçalho é cinquenta e oito: ICMPv6.","E o limite sessenta e três sugere que o pacote já passou por um roteador."],
["Como sair do IPv4? Há três caminhos.","Pilha dupla: os dois protocolos ao mesmo tempo. É o mais comum.","Túnel: o IPv6 viaja dentro do IPv4.","E tradução, para redes que só têm IPv6."],
["Veja um túnel por dentro.","O computador envia um pacote IPv6 comum.","O R1 põe um cabeçalho IPv4 por fora.","Os roteadores do meio leem só esse IPv4.","O R4 tira a capa e entrega o IPv6."],
["Do sintoma à causa.","Downloads grandes travam? Procure o aviso de pacote muito grande.","O túnel está no ar, mas nada passa? Veja se o protocolo quarenta e um está bloqueado."],
["Três ideias erradas.","Sem NAT, a rede não fica exposta: quem protege é o firewall.","O IPsec não é obrigatório no uso.","E o IPv4 ainda vai conviver com o IPv6 por muito tempo."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O cabeçalho IPv6 é fixo e mais simples.","Só a origem fragmenta, e o ICMPv6 é indispensável.","A transição usa pilha dupla, túnel ou tradução.","Na próxima aula, você vai aprender a escrever e a reconhecer os endereços. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
