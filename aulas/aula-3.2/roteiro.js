/* Roteiro da videoaula 3.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! A mesma VLAN existe em dois switches, ligados por um cabo só.","Nesta aula você vai levar várias VLANs por esse cabo, com o trunk.","E vai descobrir em que ponto uma VLAN se perde."],
["Pense na esteira de malas de um aeroporto, com malas de muitos voos.","O que evita a confusão é a etiqueta de cada mala.","A diferença é que, na rede, o switch retira a etiqueta antes de entregar."],
["Este é o quadro Ethernet.","A etiqueta entra depois do MAC de origem e tem quatro bytes.","A primeira metade avisa que há uma etiqueta.","Depois vêm a prioridade e a indicação de descarte.","E os últimos doze bits são o número da VLAN."],
["Acompanhe um quadro da VLAN 10.","O computador envia um quadro comum, sem etiqueta.","No trunk, ele segue com a etiqueta da VLAN 10.","O segundo switch retira a etiqueta e entrega.","O computador nem fica sabendo."],
["Estes valores são reais.","Na subida para o roteador, a etiqueta indica a VLAN 10.","Na volta, a VLAN 30, porque o roteador trocou a rede.","Para ler o número, some os bits da parte final."],
["Uma VLAN passa sem etiqueta no trunk: é a nativa.","Aqui, o SW1 usa a nativa 999.","O quadro segue sem etiqueta.","Mas o SW2 usa a nativa 1, e o quadro cai em outra VLAN. As duas pontas precisam ser iguais."],
["Vamos configurar.","Fixe a porta como trunk e desligue a negociação.","Use como nativa uma VLAN sem função.","Liste só as VLANs que precisam passar.","E repita tudo no outro switch."],
["O DTP é o protocolo que negocia o trunk sozinho.","O resultado depende da combinação dos dois lados.","Acesso de um lado e trunk do outro não combinam.","E há um risco: uma porta dinâmica pode negociar com um invasor."],
["O comando de verificação tem quatro blocos.","O primeiro mostra se a porta é trunk e qual é a nativa.","O segundo, as VLANs permitidas.","O terceiro, as que também existem neste switch.","O quarto, as que estão encaminhando.","Se a VLAN não está no quarto bloco, ela não passa."],
["Este é um trunk real, em ordem.","O último bloco repete a lista das permitidas. Tudo passa."],
["Agora, um caso curioso, também real.","A VLAN 10 era permitida e existia, mas não estava encaminhando.","Pouco depois, sem nenhum comando, ela apareceu.","Então, depois de mudar um trunk, espere um pouco antes de procurar defeito."],
["Esta é a armadilha mais perigosa da aula.","O trunk levava quatro VLANs.","Sem a palavra add, a lista inteira é trocada, e o andar cai.","Com add, a VLAN nova entra e as outras continuam.","Guarde sempre a saída de antes e a de depois."],
["Para criar um trunk, siga um roteiro.","Liste as VLANs e escolha a nativa.","Crie as VLANs nos dois switches.","Configure as duas portas do mesmo jeito.","Confira os quatro blocos dos dois lados.","E teste com um ping."],
["Do sintoma à causa.","A VLAN só funciona num switch? Veja se foi permitida e criada.","Várias pararam juntas? Alguém esqueceu o add.","Parou no terceiro bloco? Olhe o Spanning Tree.","Aviso no log? Compare as nativas."],
["Dois erros são muito comuns.","Achar que, se o trunk subiu, todas as VLANs passam.","E confundir a VLAN nativa com a de gerência."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O trunk leva várias VLANs num cabo, e a etiqueta separa os quadros.","A nativa passa sem etiqueta e tem de ser igual nos dois lados.","O quarto bloco mostra o que de fato passa.","Na próxima aula, uma VLAN vai conversar com a outra. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
