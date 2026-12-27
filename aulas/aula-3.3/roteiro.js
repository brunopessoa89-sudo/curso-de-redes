/* Roteiro da videoaula 3.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O computador está numa VLAN, e a impressora, em outra. Como imprimir?","Nesta aula você vai ligar VLANs diferentes, com um roteador.","E vai fazer o mesmo com um switch de camada 3."],
["Pense num condomínio com dois blocos.","Ninguém passa direto: é a portaria que abre a outra porta.","A diferença é que, na rede, a portaria pode ser o próprio switch."],
["O gateway de cada VLAN pode ficar em dois lugares.","No roteador, em subinterfaces.","Ou no switch de camada 3, em interfaces virtuais.","No primeiro caso, tudo passa por um cabo. No segundo, o roteamento é interno."],
["Comece pelo roteador.","Ligue a interface física.","Crie uma subinterface e diga qual é a VLAN com o comando encapsulation.","O endereço dela é o gateway daquela VLAN."],
["Acompanhe o caminho do pacote.","Ele sai do computador sem etiqueta.","Sobe pelo trunk com a etiqueta 10.","O roteador passa o pacote de uma rede para a outra.","Ele desce pelo mesmo trunk, agora com a etiqueta 30.","E chega à impressora sem etiqueta."],
["Esta saída real prova que houve roteamento.","O primeiro salto é o gateway da VLAN 10.","E o TTL do ping confirma: alguém no caminho tirou um."],
["Este trunk pode ficar pequeno.","Na subida, ele leva o tráfego das duas VLANs.","Na descida, leva tudo de novo.","Aqui, o total passa da capacidade do cabo."],
["A segunda solução é o switch de camada 3.","O comando ip routing liga o roteamento.","Depois, crie uma interface virtual para cada VLAN, com o endereço do gateway."],
["Confira o estado das interfaces.","O trunk aparece sem endereço, e isso é correto.","A outra porta foi transformada em porta roteada.","Mas cuidado: interface no ar não prova que o switch está roteando."],
["A interface virtual depende de algumas condições.","Com tudo certo, ela fica up e up.","Sem porta ativa na VLAN, o protocolo cai.","Sem a VLAN, caem os dois.","E, se alguém a desligou, aparece administratively down.","Nos simuladores, esse comportamento pode variar."],
["Agora, um erro clássico.","O pacote sai do computador e chega ao roteador R1.","Mas o R1 não conhece a rede de origem, e a resposta não volta.","A correção é criar no R1 uma rota de volta."],
["A resposta do ping ajuda a achar a falha.","Com a interface da outra VLAN desligada, o gateway avisou que não tinha caminho.","Sem roteamento, ou sem rota de volta, veio só o silêncio.","Unreachable diz onde parou. Timed out não diz."],
["Qual das duas soluções usar?","O roteador aproveita o que já existe.","O switch de camada 3 tem muito mais capacidade.","Um combina com filiais pequenas. O outro, com redes maiores."],
["Do sintoma à causa.","Não alcança o próprio gateway? Volte à VLAN e ao trunk.","Alcança o gateway e para ali? Veja o roteamento.","Só uma VLAN falha? Confira a subinterface dela.","Sai e não volta? Falta a rota de volta."],
["Dois erros são muito comuns.","O número da subinterface é só um nome. Quem manda é o encapsulation.","E interfaces no ar não significam que há roteamento."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Para ir de uma VLAN a outra, é preciso rotear.","No roteador, use um trunk e uma subinterface por VLAN.","No switch de camada 3, ligue o roteamento e crie uma interface por VLAN.","Na próxima aula, você vai ver por que dois cabos entre switches podem derrubar a rede. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
