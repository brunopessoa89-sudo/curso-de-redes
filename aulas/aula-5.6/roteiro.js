/* Roteiro da videoaula 5.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! No IPv6, o computador pode receber o endereço de três jeitos.","Quem avisa qual usar é o roteador.","Nesta aula, você vai entender, configurar e escolher cada um."],
["Pense no transporte.","No ônibus, você senta num lugar livre, e ninguém anota: é o SLAAC.","No avião, a companhia marca o assento e registra: é o DHCPv6 com estado.","O limite: aqui, o computador ainda pergunta se o lugar está livre."],
["Compare os três.","No SLAAC, o prefixo e o DNS vêm do anúncio do roteador.","No sem estado, o DNS vem do DHCPv6.","No com estado, o endereço também vem do servidor.","E o gateway? Vem sempre do roteador."],
["O roteador fala por três sinais, chamados flags.","A flag A permite montar o próprio endereço.","A flag O manda buscar o DNS no DHCPv6.","E a flag M manda pedir o endereço ao servidor."],
["Veja o SLAAC funcionando.","O roteador anuncia o prefixo.","O computador junta o identificador dele.","Pronto: ele tem um endereço, sem nenhum servidor."],
["Para ligar o SLAAC, bastam dois itens.","O roteamento IPv6 ligado.","E um endereço barra sessenta e quatro na interface."],
["Falta o DNS? Crie um conjunto de informações, o pool, no roteador.","Informe o servidor de nomes e o domínio.","Depois, associe o pool à interface.","E ligue a flag O."],
["No método com estado, são quatro mensagens.","O cliente procura um servidor.","O servidor se oferece.","O cliente pede o endereço.","E o servidor confirma, com um prazo."],
["Na configuração, o pool agora tem o prefixo dos endereços.","Na interface, ligue a flag M.","E desligue a flag A daquele prefixo."],
["E se você esquecer de desligar a flag A?","O computador fica com dois endereços globais.","Um veio do servidor, e o outro ele mesmo criou.","Com a flag A desligada, fica só um: vimos isso no EVE-NG."],
["E se o servidor estiver em outra rede?","O pedido do cliente não passa do roteador.","O relay resolve: ele encaminha o pedido ao servidor.","No servidor, associe o pool à interface."],
["O servidor não identifica o cliente pelo MAC, e sim pelo DUID.","Se ele começa com um, tem o MAC e a hora.","Se começa com três, tem só o MAC."],
["Estas são saídas reais do laboratório.","O PC-A ficou com o endereço que ele mesmo montou e ganhou o DNS.","O PC-B recebeu o endereço do servidor.","Nos dois, o gateway é o roteador."],
["Qual escolher?","Com celulares e aparelhos variados, prefira o SLAAC.","O Android não pega endereço pelo DHCPv6 com estado.","Se for preciso registrar cada endereço, use o com estado."],
["Do sintoma à causa.","Endereço certo, mas os nomes não abrem? Faltou o DNS.","Dois globais, um do DHCPv6? A flag A ficou ligada.","Sem gateway? O problema é o anúncio do roteador."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","SLAAC: o computador monta o endereço.","Sem estado: o DHCPv6 entrega só o DNS.","Com estado: o servidor entrega o endereço.","Na próxima aula, você vai configurar as rotas do IPv6. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
