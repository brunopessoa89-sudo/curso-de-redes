/* Roteiro da videoaula 3.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula, o módulo inteiro se junta.","Primeiro, você vai escolher a porta certa para cada aparelho.","Depois, vai seguir um roteiro para achar a falha."],
["Veja um switch com aparelhos diferentes.","Computador e impressora ficam em portas de acesso, cada um na sua VLAN.","O telefone usa duas VLANs na mesma porta.","O ponto de acesso e o servidor muitas vezes pedem trunk.","E a porta para outro switch é trunk, sem PortFast."],
["Pense num prédio. A porta do apartamento serve a uma família.","A entrada de serviço atende vários destinos.","E o elevador liga os andares.","No switch, porém, uma porta errada pode afetar todo mundo."],
["Uma regra resume tudo.","Se a porta de acesso leva a um aparelho final, use PortFast e BPDU guard.","Se for trunk para um ponto de acesso ou servidor, o PortFast tem a palavra trunk no fim.","Se leva a outro switch, nada de PortFast.","E câmeras e sensores ficam numa VLAN separada."],
["O telefone tem um pequeno switch por dentro.","A voz sai com a etiqueta vinte.","E o computador, ligado atrás dele, continua sem etiqueta, na VLAN dez."],
["São os comandos da porta de acesso, mais um: o da VLAN de voz.","O próprio switch avisa ao telefone qual VLAN usar.","Na conferência, procure as duas linhas."],
["Telefones e pontos de acesso recebem energia pelo cabo.","Ela pode vir do switch ou de um injetor no caminho.","O injetor resolve poucos pontos, mas é mais um equipamento.","Se o aparelho não liga e o notebook funciona, suspeite da energia."],
["Agora, o roteiro. Ele sobe um degrau de cada vez.","Comece pela porta.","Depois, a VLAN.","Em seguida, o trunk.","E o Spanning Tree.","Por fim, o endereço MAC e o gateway."],
["Mas o ponto de partida depende de quem foi afetado.","Um usuário só? Vá à porta dele.","Um andar ou uma VLAN? Olhe o trunk.","Todos de uma vez? Veja o STP e o log.","E pergunte sempre o que mudou."],
["No laboratório, plantamos três falhas na mesma rede.","A primeira, no trunk para o roteador.","A segunda, na porta do PC2.","A terceira, na VLAN nativa entre os switches."],
["No chamado A, a VLAN trinta não aparecia no trunk.","No B, a porta do PC2 estava na VLAN das impressoras.","No C, o log avisava que as nativas eram diferentes.","E veja a surpresa: corrigir a porta bastou para o PC2 voltar. O aviso era real, mas não era a causa."],
["Outro caso clássico. Trocaram um switch, e os telefones pararam.","Alguém digitou a lista sem a palavra add, e a VLAN vinte saiu.","Compare os trunks antes e depois de qualquer troca."],
["Às vezes, o próprio switch desliga a porta.","O primeiro comando mostra o estado.","O segundo mostra o motivo.","Tire a causa antes de reativar.","No Packet Tracer, use o status e o log."],
["Do sintoma à causa.","Mudou de mesa? Olhe a VLAN da porta.","Só o telefone falhou? Olhe a VLAN de voz.","Funciona num switch e não no outro? Olhe o trunk.","Não sai da VLAN? Olhe o gateway."],
["Dois erros são muito comuns.","Reiniciar o switch para acabar com um laço. Se o cabo ficar, ele volta.","E mudar tudo de uma vez. Corrija uma coisa e teste."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular o módulo.","Aparelho final pede porta de borda, e outro switch pede trunk.","O telefone usa uma porta e duas VLANs.","E o diagnóstico sobe da porta até o gateway, com uma correção por vez.","No próximo módulo, você vai dominar os endereços IPv4 e as sub-redes. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
