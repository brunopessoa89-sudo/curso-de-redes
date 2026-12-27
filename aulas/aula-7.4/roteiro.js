/* Roteiro da videoaula 7.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Você já sabe como o OSPF funciona. Agora, vamos configurar.","Você vai ativar o protocolo de duas formas e aprender a máscara curinga.","Também vai proteger as redes de usuários, anunciar a saída para a Internet e conferir o resultado."],
["O comando network parece anunciar uma rede, mas ele é uma regra na porta.","A interface que combina com a regra entra no OSPF.","A outra forma é convidar cada interface pelo nome.","O limite da comparação: a regra não é o anúncio. O que se anuncia é a rede configurada na interface."],
["Esta é a rede do módulo.","R1, R2 e R3 estão no mesmo segmento de trânsito. A LAN A fica no R1.","O R4 fica atrás do R3, com a LAN D.","E o R2 leva ao provedor."],
["A regra usa a máscara curinga.","Zero quer dizer: tem que ser igual. Duzentos e cinquenta e cinco: tanto faz.","O endereço da LAN combina nos três primeiros octetos: entra.","O endereço do trânsito não combina com esta regra; ele precisa de outra."],
["A conta é uma subtração: tudo duzentos e cinquenta e cinco, menos a máscara.","Para uma barra vinte e quatro, sobra o último octeto.","Para uma barra trinta, sobra três.","Para um endereço exato, tudo zero.","Não use a máscara de sub-rede nesse lugar e, na dúvida, confira o que ficou gravado."],
["Este é o R1, com o comando network.","O número do processo é local; o vizinho pode usar outro.","A identidade e a referência vêm antes das interfaces.","Três regras: trânsito, rede local e loopback. E a rede local fica passiva."],
["Este é o R4, interface por interface.","O efeito é o mesmo, e fica claro o que participa.","O enlace com o R3 é ponto a ponto, e isso precisa estar nas duas pontas."],
["Por que a interface passiva?","Na rede dos usuários não há roteador vizinho. Passiva, ela não envia hellos.","Mas a rede continua sendo anunciada para os outros.","Só não faça isso no trânsito: no laboratório, os dois vizinhos caíram no mesmo segundo."],
["Se há muitas redes de usuários, inverta a lógica.","Feche todas por padrão e abra só as de trânsito.","Rede de usuários, passiva. Loopback, tanto faz.","Trânsito, nunca."],
["E a Internet? O R2 é quem tem a saída.","Primeiro, ele precisa de uma rota estática padrão.","Depois, um comando a anuncia pelo OSPF.","O R1 recebe a rota marcada como externa. E, se a estática sumir, o anúncio some junto."],
["São três linhas no R2.","O anúncio depende de haver uma rota padrão na tabela.","A palavra always tira essa condição.","Use com cuidado: ela pode atrair tráfego para um roteador sem saída."],
["Para verificar, siga uma ordem.","Primeiro, os vizinhos: sem eles, não há rotas.","Depois, as interfaces que entraram, a identidade e as passivas.","Então, as rotas e o banco.","Por fim, um ping entre as redes locais, que prova a ida e a volta."],
["Vamos ler a tabela de vizinhos.","A primeira coluna é a identidade do vizinho, e não o endereço dele.","O estado vem com o papel do vizinho: aqui, o R3 é o DR.","E o último tempo é uma contagem regressiva, renovada a cada hello."],
["No laboratório, o R1 chegou à LAN D com custo dois mil e cem.","Mil do segmento, porque o switch tem portas de cem megabits.","Cem do enlace entre R3 e R4.","E mil da rede de destino, com um computador a cem megabits.","A soma bate: dois mil e cem."],
["Do sintoma à causa.","A rede local não aparece nos outros: a interface não entrou no OSPF.","Nenhum vizinho: passiva no lugar errado, ou uma regra que não casa.","A rota padrão não chega: falta a estática na borda.","A identidade não mudou: o processo precisa reiniciar."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O comando network escolhe interfaces, com a máscara curinga.","Identidade fixa e a mesma referência em todos.","Passiva nas redes de usuários, nunca no trânsito.","A rota padrão precisa da estática e do anúncio.","Na próxima aula, o OSPF para o IPv6. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
