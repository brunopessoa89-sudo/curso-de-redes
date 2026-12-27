/* Roteiro da videoaula 5.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! No IPv6 não existe ARP. Quem faz o papel dele é o NDP, a descoberta de vizinhos.","Você vai conhecer as cinco mensagens dele.","E vai entender por que o IPv6 para quando elas são bloqueadas."],
["Pense numa sala de aula.","O ARP grita para a sala inteira.","O NDP chama só quem tem aquele final de número.","Mas atenção: na rede, ninguém confere a identidade de quem responde."],
["São cinco mensagens, todas ICMPv6.","Duas são com os roteadores: o pedido e o anúncio.","Duas são entre vizinhos: a pergunta e a resposta.","E a última indica um caminho melhor."],
["Veja os dois pares.","O computador pergunta se há um roteador.","O roteador responde com o prefixo da rede.","Para falar com um vizinho, ele pergunta o MAC.","E o dono do endereço responde."],
["O anúncio do roteador é a mensagem mais importante.","Ele traz o prefixo e diz como o computador deve se configurar.","E traz a vida do roteador.","O gateway é o endereço de quem enviou o anúncio."],
["Para quem vai a pergunta?","Pegue os últimos vinte e quatro bits do endereço procurado.","Eles formam um grupo multicast.","E o grupo vira um MAC que começa com trinta e três, trinta e três."],
["Agora, a conversa inteira.","A pergunta sai para o grupo.","Quem não é do grupo descarta logo.","O servidor responde direto ao computador.","E os dois anotam o vizinho na tabela."],
["Antes de usar um endereço, o computador confere se ele está livre.","Ele pergunta, com origem vazia, porque ainda não pode usar esse endereço.","Se ninguém responde, ele adota.","Se alguém responde, o endereço está em uso."],
["O resultado fica na tabela de vizinhos.","Aqui, o servidor aparece duas vezes, com o mesmo MAC.","Uma pelo link-local, outra pelo global."],
["Cada vizinho tem um estado.","INCMP: a resposta ainda não chegou.","REACH: confirmado agora há pouco.","STALE: faz um tempo que ninguém confirma. Não é erro.","No próximo uso, o sistema verifica e volta a confirmar."],
["Em cada sistema, há um comando para ver essa tabela.","No Windows, netsh.","No Linux, ip neigh.","E, no roteador Cisco, show ipv6 neighbors."],
["Isto apareceu numa captura real, numa rede doméstica.","O anúncio do roteador, com vida de mil e oitocentos segundos.","Uma verificação de duplicado, com origem vazia.","E um segundo aparelho com vida zero: ele anuncia um prefixo, mas não é gateway."],
["E o perigo?","O roteador da empresa anuncia o prefixo certo.","Alguém liga um roteador de casa, e ele também anuncia.","O computador aceita os dois. A defesa, o RA guard, fica no switch."],
["Do sintoma à causa.","Só link-local? O anúncio não está chegando.","Gateway desconhecido? Procure de onde vem o anúncio.","Tudo parou depois de uma regra nova? O ICMPv6 foi bloqueado."],
["Dois erros comuns.","Esperar que o DHCPv6 entregue o gateway: ele não entrega.","E bloquear o ICMPv6 dentro da rede."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Pedido e anúncio, com os roteadores. Pergunta e resposta, entre vizinhos.","A pergunta vai a um grupo pequeno, e não a todos.","O gateway vem do anúncio do roteador.","Na próxima aula, você vai ver como o computador recebe o endereço sozinho. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
