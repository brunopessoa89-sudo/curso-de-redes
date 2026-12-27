/* Roteiro da videoaula 3.1: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Numa rede sem divisão, o broadcast do financeiro chega até aos visitantes.","Nesta aula você vai separar grupos dentro do mesmo switch, com VLANs.","E vai aprender a conferir se cada porta está no lugar certo."],
["Pense num salão único, em que todos ouvem quem fala alto.","Com divisórias, a voz alta fica dentro de cada sala.","E o prédio continua o mesmo.","A diferença é que, na rede, mudar de sala é mudar a configuração da porta."],
["Veja um switch com duas VLANs.","O PC1 manda um broadcast, e ele chega ao PC2, que está na mesma VLAN.","As impressoras não recebem: elas estão em outra VLAN."],
["No rack, existe um switch só.","Mas ele se comporta como dois switches separados.","E nenhum cabo liga um ao outro.","Para passar de uma VLAN à outra, é preciso um equipamento de camada 3."],
["O que isso resolve?","O broadcast fica dentro do grupo.","Um só switch atende vários grupos.","Mudar alguém de grupo não exige mexer em cabo.","E o tráfego entre os grupos pode ser filtrado."],
["Cada VLAN tem um número.","A VLAN 1 é a padrão: todas as portas começam nela.","No dia a dia, use a faixa normal.","Acima dela há números reservados e a faixa estendida.","E os dois extremos são reservados pela norma."],
["Vamos configurar.","Primeiro, crie a VLAN e dê um nome.","Depois, fixe as portas como portas de acesso.","E diga a qual VLAN elas pertencem."],
["Um telefone e um computador podem dividir a mesma porta.","Os quadros do computador seguem sem etiqueta, na VLAN de dados.","Os do telefone levam a etiqueta da VLAN de voz.","E é o switch que avisa ao telefone qual VLAN usar."],
["Esta saída é real.","Cada porta de acesso aparece ao lado da sua VLAN.","Duas VLANs estão sem portas, e isso é normal aqui.","As portas gigabit não aparecem porque estão em trunk."],
["Agora, uma porta em detalhe.","O PC2 deveria estar na VLAN 10.","Mas a porta está na VLAN 30. Achamos a causa.","A correção é um comando só."],
["Antes de configurar, planeje.","Computadores e telefones dividem as mesmas tomadas, em VLANs diferentes.","As impressoras e a gerência têm cada uma a sua.","As portas sem uso ficam numa VLAN isolada e desligadas.","E a VLAN 1 fica sem função."],
["Cuidado ao apagar uma VLAN.","Enquanto ela existe, a porta funciona.","Depois de apagada, a porta continua associada ao número antigo e para de passar tráfego.","Para voltar, recrie a VLAN ou mude a porta.","E lembre: as VLANs ficam num arquivo separado da configuração."],
["Para acertar uma porta, siga um roteiro.","Comece pelo plano.","Veja se a VLAN existe no switch.","Configure o modo e a VLAN.","Confira a porta.","E teste a partir do computador."],
["Do sintoma à causa.","Mudou de mesa e perdeu a rede? Veja a VLAN da porta nova.","Várias portas pararam juntas? A VLAN pode ter sido apagada.","Só o telefone falha? Olhe a VLAN de voz.","A porta não aparece na lista? Ela está em trunk, ou a VLAN dela foi apagada."],
["Dois erros são muito comuns.","VLAN separa, mas quem filtra são as regras na camada 3.","E associar a porta não basta: crie a VLAN antes, com um nome claro."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Uma VLAN é um domínio de broadcast lógico.","A porta de acesso leva uma VLAN de dados, sem etiqueta.","O telefone usa outra VLAN, com etiqueta.","Na próxima aula, um cabo só vai levar várias VLANs: é o trunk. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
