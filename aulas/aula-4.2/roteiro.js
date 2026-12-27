/* Roteiro da videoaula 4.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai conhecer o endereço IPv4 por dentro.","Vai converter para binário, separar rede e host e reconhecer as faixas especiais.","No fim, um endereço na tela já vai dizer muito sobre o problema."],
["Pense no endereço de uma casa.","A rua é igual para todas as casas dela: é a rede.","O número é de uma casa só: é o host.","A comparação tem um limite: o notebook muda de lugar, e em outra rede recebe outro endereço."],
["O endereço tem 32 bits, em quatro grupos de oito, chamados octetos.","Cada posição do octeto tem um valor, de 128 até 1.","Para ler o número, some os valores das posições que têm 1.","Aqui, 128 mais 64 mais 8 dá 200."],
["Para converter um número em binário, comece pelo 128.","O valor cabe no número? Escreva 1 e subtraia. Não cabe? Escreva zero.","Veja o 172: cabem 128, 32, 8 e 4.","Repita com cada octeto, e o endereço inteiro está em binário."],
["O endereço tem duas partes.","À esquerda, os bits de rede, iguais para todos na mesma sub-rede.","À direita, os bits de host, que mudam de uma interface para outra.","Quem marca a divisão é a máscara, ou o prefixo com a barra."],
["Em cada sub-rede, dois endereços não vão para hosts.","O primeiro identifica a própria rede.","O último é o broadcast, que alcança todos.","Por isso, com 8 bits de host, são 256 endereços e 254 hosts."],
["O endereço pertence à interface, não ao equipamento.","Para contar as sub-redes, separe as interfaces dos roteadores: cada pedaço que sobra é uma ilha.","Aqui, três ilhas são os enlaces entre roteadores.","Três são as redes locais A, B e C.","E as duas VLANs são mais duas. Total: oito sub-redes."],
["Até 1993, o primeiro octeto definia o tamanho da rede: eram as classes.","Quem tinha dois mil hosts recebia uma classe B e desperdiçava mais de 63 mil endereços.","Com o CIDR, o prefixo pode ter qualquer tamanho."],
["Três blocos são privados, para uso interno.","O bloco 10, inteiro.","O 172, mas só de 16 a 31 no segundo octeto.","E o 192.168.","O endereço 172.32, por exemplo, já é público."],
["Os privados podem se repetir.","Estas duas organizações usam a mesma rede interna.","Na saída, o NAT troca o endereço privado por um público, que é único na Internet."],
["Algumas faixas têm uso especial.","A 127 é o loopback, o próprio computador.","A 169.254 aparece quando o DHCP, o serviço que entrega endereços, não responde.","A 100.64 é usada entre o provedor e o cliente, no NAT do provedor.","E há faixas só para documentação, como as dos exemplos deste curso."],
["Diante de um endereço, siga esta ordem de perguntas. Começa com 127? É o próprio computador.","Começa com 169.254? O DHCP não respondeu.","Está entre 100.64 e 100.127? É o NAT do provedor, o CGNAT.","Está num dos três blocos privados? É de uso interno.","Se não é nenhuma faixa especial, é público."],
["De onde vêm os endereços públicos?","A IANA, que administra os endereços no mundo, entrega blocos grandes a cinco registros regionais. O nosso é o LACNIC.","No Brasil, o NIC ponto BR distribui aos provedores, e eles atendem os clientes."],
["No roteador Cisco, o endereço é configurado na interface, junto com a máscara.","Para conferir, use show ip interface brief no roteador e ipconfig no Windows.","Se as redes de duas interfaces se sobrepõem, o roteador recusa e avisa."],
["Agora, do endereço ao diagnóstico.","169.254 no computador: verifique o cabo, a VLAN e o servidor DHCP.","100.64 na saída do roteador: ninguém entra de fora sem um IP público.","A mesma faixa privada em duas filiais: renumere uma delas ou use NAT."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","São 32 bits, divididos em rede e host pela máscara.","Cada enlace ou VLAN é uma sub-rede.","Os três blocos privados saem para a Internet com NAT.","E 169.254 é sinal de DHCP sem resposta.","Na próxima aula, você vai calcular sub-redes passo a passo. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
