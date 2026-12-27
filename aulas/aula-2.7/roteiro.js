/* Roteiro da videoaula 2.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O diagrama diz que dois switches estão ligados por certa porta. Será que está certo?","Nesta aula você vai conhecer dois protocolos que respondem sem ninguém ir ao rack.","E vai usar essa resposta para conferir a documentação."],
["Veja três equipamentos em linha.","Cada um se anuncia, de tempos em tempos, para quem está ao lado.","Por isso, R1 conhece SW1, mas não conhece SW2. Só aparece o vizinho direto."],
["Pense numa reunião em que cada pessoa se apresenta.","Ela diz quem é e repete de tempos em tempos.","Quem está ao lado anota, com prazo de validade.","A diferença é que ninguém confere a identidade."],
["São dois protocolos.","O CDP é da Cisco. O LLDP é um padrão aberto, de vários fabricantes.","No sistema da Cisco, o CDP já vem ligado. O LLDP, em geral, não.","Mudam também os tempos e o suporte a telefones."],
["Vamos ler uma linha da tabela.","Primeiro, o nome do vizinho.","Depois, a sua porta, no equipamento em que você está.","No fim, a porta do vizinho.","No meio ficam a validade e o tipo do equipamento."],
["Esta tabela é real.","Há duas linhas para a mesma porta. Seriam dois switches?","Não. O SW2 mudou de nome, e o nome antigo ainda não venceu.","Espere e olhe de novo."],
["Com a palavra detail, aparece mais.","O endereço IP serve para entrar no vizinho.","E as duas portas aparecem por extenso."],
["Agora, os mesmos vizinhos pelo LLDP.","O switch aparece com a letra B, de bridge.","Cuidado: no LLDP, a letra S não é switch. É estação."],
["A tabela pode estar atrasada.","Num teste, desligamos o CDP na porta do SW1.","O SW2 continuou mostrando o SW1.","A linha só venceu mais de dois minutos depois."],
["Você pode ligar e desligar em dois níveis.","No equipamento todo, com a palavra run.","Ou numa porta só.","Para desligar, coloque no antes do comando.","Cuidado: no cdp run desliga em todas as portas."],
["Agora, a conferência.","A ligação com o R1 confere.","A ligação com o SW2 chega em outra porta. É uma divergência.","E o telefone não estava no documento.","Descubra qual está certo: o documento ou o cabo."],
["Os anúncios revelam modelo, versão e endereço.","Entre switches, mantenha.","Com telefones, também: eles recebem a VLAN de voz.","Em portas para a Internet ou clientes, desligue os dois."],
["Para mapear a rede, siga um roteiro.","Rode os dois comandos.","Anote a sua porta, o vizinho e a porta dele.","Compare com o diagrama.","Depois, entre no vizinho e repita."],
["Do sintoma à causa.","Se o vizinho não aparece, ele pode ser de outro fabricante.","Se o LLDP está vazio, confira se foi ligado nas duas pontas.","Se só um lado vê o outro, veja a configuração e, depois, a fibra.","E o log pode avisar sobre duplex incompatível."],
["Dois erros são muito comuns.","Confundir a porta local com a porta do vizinho.","E achar que quem não aparece não está ligado."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O CDP é da Cisco, e o LLDP é aberto.","Os dois mostram só o vizinho direto.","A primeira porta é a sua. A última é a do vizinho.","No próximo módulo, você vai dividir um switch em várias redes, com VLANs. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
