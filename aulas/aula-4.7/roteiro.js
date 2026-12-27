/* Roteiro da videoaula 4.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula, os computadores vão receber o endereço sozinhos.","Você vai conhecer as quatro mensagens do DHCP e configurar um servidor.","E vai fazer o pedido chegar a um servidor que está em outra rede."],
["O DHCP lembra a recepção de um hotel.","Você pede um quarto, a recepção oferece, você aceita e ela confirma.","O quarto é emprestado, com data para sair.","O limite da comparação: o computador não sabe onde fica a recepção, então pergunta a toda a rede local."],
["O servidor entrega mais do que o endereço.","O gateway permite sair da rede local, e o DNS traduz os nomes.","Junto vai o tempo de concessão, que é o prazo do empréstimo."],
["São quatro mensagens, e as iniciais formam a palavra DORA.","No Discover, o cliente pergunta a todos.","Na Offer, o servidor oferece um endereço.","No Request, o cliente diz a todos qual oferta aceitou.","No ACK, o servidor confirma."],
["Olhe por dentro das mensagens.","O cliente começa sem endereço, por isso a origem é zero.","O Request também vai em broadcast, para os outros servidores saberem que não foram escolhidos."],
["O empréstimo tem prazo.","Neste exemplo, ele vale um dia.","Na metade, o cliente pede a renovação ao mesmo servidor.","Sem resposta, com 87,5% do prazo, ele pede a qualquer servidor.","Se o prazo acabar, ele perde o endereço."],
["Um roteador Cisco pode ser o servidor.","Primeiro, exclua os endereços que ele não pode entregar, como o do gateway.","Depois, crie o conjunto, com a rede, o gateway e o DNS."],
["Siga esta ordem.","Anote as redes e escolha as exclusões.","Crie um conjunto para cada rede.","Se o cliente está em outra rede, configure o relay e confira a rota de volta."],
["Por que o relay é necessário?","O pedido do cliente é um broadcast, e o roteador não repassa broadcasts.","O relay recebe o pedido e o leva ao servidor em unicast.","Antes, ele escreve no pedido o próprio endereço na rede do cliente: é o campo giaddr."],
["Veja a configuração do laboratório 4.3.","O comando ip helper-address vai na interface dos clientes, com o endereço do servidor.","Este comando de verificação mostra se o relay está ativo."],
["Como o servidor sabe qual endereço entregar?","Ele lê o giaddr.","Aqui, 10.3.3.1 pertence ao conjunto da LAN B, e é de lá que sai o endereço.","A resposta volta para esse mesmo endereço."],
["O roteador também pode ser cliente, por exemplo na saída para a Internet.","Ele recebe o endereço e instala uma rota padrão.","A distância dela é 254, e qualquer outra rota padrão configurada tem preferência."],
["Para conferir, comece pelo servidor.","Veja os endereços concedidos, o uso do conjunto e os conflitos.","No cliente Windows, um endereço que começa com 169.254 indica que o DHCP não respondeu."],
["No laboratório, tiramos do R2 a rota para a LAN B.","O pedido chegava, mas a resposta saía pela rota padrão, e o provedor a devolvia.","O computador ficou sem endereço, até a rota voltar."],
["Do sintoma à causa.","Se só uma rede está sem endereço, procure o relay e o conjunto dela.","Se só os computadores novos falham, o conjunto pode estar cheio.","E, se o endereço é de outra rede, confira a VLAN da porta."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O DHCP entrega endereços em quatro mensagens, por um prazo.","O relay leva o pedido até um servidor de outra rede.","E o servidor precisa de uma rota de volta.","Na próxima aula, você vai diagnosticar problemas de endereçamento. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
