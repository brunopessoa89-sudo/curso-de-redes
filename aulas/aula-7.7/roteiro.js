/* Roteiro da videoaula 7.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Um gateway é Cisco, e o outro é de outro fabricante. O HSRP não serve. E agora?","Nesta aula, você vai comparar o VRRP com o HSRP e configurar o primeiro.","Vai conhecer também o GLBP, e escolher o que vale a pena rastrear."],
["Pense no plantão. O HSRP é a regra interna de uma empresa.","O VRRP é uma regra pública, que qualquer empresa pode seguir.","No VRRP, o titular reassume assim que chega; no HSRP, espera ser chamado.","O limite: esse é só o padrão, e dá para mudar os dois."],
["Lado a lado, a ideia é a mesma.","Mudam o dono do padrão e os nomes dos papéis: master e backup.","A preempção vem ligada: é a diferença que mais surpreende.","A espera é menor.","E o VRRP roda direto sobre o IP, no protocolo cento e doze."],
["Este é o grupo vinte, na VLAN vinte.","O GW1, com prioridade cento e dez, é o master.","O GW2 é o backup.","O master se anuncia a cada segundo, e o backup escuta."],
["Dois detalhes de nome.","O MAC virtual termina com o grupo em hexadecimal: vinte vira catorze.","A norma mais nova chama o master de active, mas o IOS do laboratório ainda mostra master, e nós também.","E a versão três atende IPv4 e IPv6."],
["Esta é a configuração clássica.","Ela parece a do HSRP, com outra palavra no comando.","E não há linha de preempção, porque ela já vem ligada."],
["Em versões recentes, a escrita muda.","Primeiro se escolhe a versão três; depois, a família de endereços, e o endereço entra num submodo.","O importante é usar a mesma versão em todos os roteadores do grupo."],
["Esta saída foi medida no laboratório.","O tempo é a espera, em milésimos de segundo.","A coluna do dono está vazia, e a preempção aparece ligada sem nenhum comando.","E o endereço do master mostra quem manda agora."],
["Quanto o backup espera?","Se o master avisa que vai sair, cerca de seis décimos de segundo.","Se ele some, são três anúncios perdidos, mais o ajuste.","Com prioridade cem, dá três segundos e seis décimos."],
["O VRRP permite algo que o HSRP não permite: usar o IP real de um roteador como virtual.","Esse roteador é o dono: prioridade máxima e sempre master.","Economiza um endereço.","Mas o rastreamento não consegue tirar o papel dele.","Na dúvida, use um endereço livre."],
["O que rastrear? Imagine que o provedor falhe, mas o seu enlace continue ativo.","A falha está mais adiante.","Quem vigia a interface não percebe nada.","Quem vigia a rota padrão percebe, porque ela some.","Mas atenção: uma rota estática simples não some. Ela precisa ser dinâmica ou depender de um teste."],
["O GLBP, da Cisco, vai além do exame.","Um roteador, o AVG, responde aos pedidos ARP.","Ele entrega MACs diferentes a computadores diferentes. Cada roteador atende por um desses MACs: esse papel é o AVF.","Assim, com um só gateway, os dois roteadores encaminham."],
["Qual escolher?","Só Cisco: HSRP versão dois.","Vários fabricantes: VRRP.","Dividir a carga numa VLAN: GLBP.","E, para praticar o VRRP, confira antes se o equipamento do simulador o suporta."],
["Dois masters ao mesmo tempo: o efeito depende da causa.","Com os anúncios bloqueados, o mesmo MAC aparece em duas portas, e as perdas vão e voltam.","Com grupos diferentes, o mesmo IP fica com dois MACs: é um IP duplicado.","Com a VLAN errada, cada um fica sozinho: não há disputa, mas também não há reserva."],
["Do sintoma à causa.","Master nos dois: confira grupo, VLAN e filtros.","O papel volta sozinho no meio do dia: é a preempção.","Endereço duplicado no log: um lado ainda está com HSRP.","O master sem saída não cede: falta rastreamento, ou ele é o dono."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O VRRP é o padrão aberto.","A preempção vem ligada, e a espera é menor.","Rastreie a rota, e não só a interface.","O GLBP divide a carga com vários MACs.","Na próxima aula, vamos diagnosticar OSPF e gateway. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
