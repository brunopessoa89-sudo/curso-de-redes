/* Aula do professor — Aula 3.2. Uma seção por slide. Base: Aula 3.2 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 191–203 impressas; Fey e Gauer, 3. ed., p. 186.
   VLAN, porta de acesso e show vlan brief (aula 3.1), quadro Ethernet e EtherType (aula 2.3) e CDP (aula 2.7) só são retomados. */
window.AULA=[
{t:"Uma VLAN em dois switches",html:`
<p>Na aula 3.1, as VLANs viviam dentro de um switch. Agora o andar de cima também tem gente da VLAN 10, ligada noutro switch. Como os quadros da VLAN 10 passam de um switch para o outro?</p>
<p>Uma saída seria um cabo por VLAN entre os switches: um para a 10, outro para a 20, outro para a 30. Funciona, mas gasta portas e não cresce. A solução usada em toda rede é o <b>trunk</b>: <b>um único enlace</b> que carrega <b>várias VLANs</b>, marcando cada quadro com o número da sua VLAN.</p>
<p>Ao fim da aula você vai saber descrever a etiqueta 802.1Q, configurar um trunk com VLAN nativa e lista de VLANs permitidas, explicar o DTP e por que desligá-lo, e diagnosticar com <code>show interfaces trunk</code>.</p>
<p>Guarde o sintoma que mais aparece no suporte: “a VLAN funciona num andar e não no outro”. Quase sempre é um trunk que não está carregando a VLAN.</p>
<p>Esta aula se relaciona com o tópico 2.1 do CCNA.</p>`},
{t:"A etiqueta 802.1Q",html:`
<p>O quadro Ethernet da aula 2.3 não tem nenhum campo que diga a VLAN. Por isso, ao mandar um quadro pelo trunk, o switch <b>insere uma etiqueta de 4 bytes</b> entre o MAC de origem e o EtherType. Do outro lado, o switch lê a etiqueta, sabe a VLAN e a retira antes de entregar o quadro numa porta de acesso.</p>
<p>A etiqueta tem quatro campos:</p>
<ul><li><b>TPID</b> (<i>Tag Protocol Identifier</i>, identificador do protocolo da etiqueta), 16 bits: na etiqueta 802.1Q, vale 0x8100. Fica exatamente onde estaria o EtherType, e é assim que o receptor percebe que há uma etiqueta;</li>
<li><b>PCP</b> (<i>Priority Code Point</i>, código de prioridade), 3 bits: prioridade de 0 a 7, a QoS (<i>Quality of Service</i>, qualidade de serviço) da camada 2, que volta no Módulo 6;</li>
<li><b>DEI</b> (<i>Drop Eligible Indicator</i>, indicador de descarte permitido), 1 bit: marca o quadro que pode ser descartado primeiro num congestionamento;</li>
<li><b>VID</b> (<i>VLAN Identifier</i>, identificador da VLAN), 12 bits: o número da VLAN, de 1 a 4094.</li></ul>
<p>Uma consequência: o quadro máximo passa de 1518 para <b>1522 bytes</b>.</p>
<p>Existe também um protocolo antigo de trunk, o ISL (<i>Inter-Switch Link</i>), proprietário da Cisco e anterior ao 802.1Q. Hoje o padrão é o 802.1Q, aberto e aceito por todos os fabricantes.</p>`},
{t:"A VLAN nativa",html:`
<p>Há uma exceção à etiqueta: os quadros da <b>VLAN nativa</b> trafegam no trunk <b>sem etiqueta</b>. Por padrão, a nativa é a VLAN 1.</p>
<p>A regra de quem recebe é simples: um quadro que chega <b>sem etiqueta</b> num trunk é colocado na VLAN nativa <b>configurada daquele lado</b>. Por isso as duas pontas precisam concordar. Se o SW1 tem nativa 10 e o SW2 tem nativa 20, um quadro da VLAN 10 sai do SW1 sem etiqueta e o SW2 o põe na VLAN 20.</p>
<p>O CDP da aula 2.7 percebe a diferença e avisa com <code>%CDP-4-NATIVE_VLAN_MISMATCH</code>. Nos switches Cisco, o Spanning Tree (aula 3.4) também detecta a inconsistência e pode bloquear a porta nessas VLANs. Em qualquer caso, o resultado é tráfego que não chega onde deveria.</p>
<p>Duas confusões comuns:</p>
<ul><li><b>Nativa não é gerência.</b> São conceitos diferentes. Usar a VLAN 1 ou a de gerência como nativa é desaconselhado: a boa prática é uma nativa <b>sem uso</b>, como a 999 do curso, para que nenhum tráfego real passe sem etiqueta.</li>
<li><b>A nativa pode ser etiquetada.</b> O comando global <code>vlan dot1q tag native</code> faz o switch etiquetar também a nativa (Silvério, p. 202–203). Isso fica além do CCNA.</li></ul>`},
{t:"Configurando o trunk",html:`
<pre>SW1(config)# vlan 99
SW1(config-vlan)# name GERENCIA
SW1(config-vlan)# vlan 999
SW1(config-vlan)# name NATIVA-SEM-USO
SW1(config-vlan)# exit
SW1(config)# interface gi0/1
SW1(config-if)# description TRUNK-PARA-SW2
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport nonegotiate
SW1(config-if)# switchport trunk native vlan 999
SW1(config-if)# switchport trunk allowed vlan 10,20,30,99</pre>
<ul><li><code>switchport mode trunk</code> fixa a porta como trunk.</li>
<li><code>switchport nonegotiate</code> desliga o DTP: a porta não negocia nada (explicado adiante).</li>
<li><code>switchport trunk native vlan 999</code> define a nativa sem uso.</li>
<li><code>switchport trunk allowed vlan 10,20,30,99</code> limita as VLANs que passam. Sem esse comando, todas passam: a lista padrão é <code>1-4094</code>.</li></ul>
<p>A mesma configuração vai na outra ponta, com a mesma nativa.</p>`},
{t:"O encapsulamento em alguns modelos",html:`
<p>Switches que conhecem os dois protocolos de trunk, ISL e 802.1Q, como o Catalyst 3560, começam com o encapsulamento em “negociar”. Nesse estado, o switch <b>recusa</b> o <code>switchport mode trunk</code>:</p>
<pre>SW1(config-if)# switchport mode trunk
Command rejected: An interface whose trunk encapsulation is "Auto" can not be
configured to "trunk" mode.</pre>
<p>A correção é escolher o encapsulamento antes:</p>
<pre>SW1(config-if)# switchport trunk encapsulation dot1q
SW1(config-if)# switchport mode trunk</pre>
<p>Switches que só conhecem o 802.1Q, como o 2960 e o 3650, nem têm esse comando. A mensagem e a sequência estão em Silvério, p. 191; Fey e Gauer, p. 186, registram a mesma diferença entre modelos.</p>`},
{t:"Verificando com show interfaces trunk",html:`
<p>O <code>show interfaces trunk</code> tem quatro blocos, e cada um filtra o anterior:</p>
<ol><li>porta, modo, encapsulamento, estado e VLAN nativa;</li>
<li>VLANs <b>permitidas</b> pela lista do <code>allowed vlan</code>;</li>
<li>VLANs permitidas <b>e que existem</b> neste switch;</li>
<li>VLANs em <b>encaminhamento</b> no Spanning Tree e não podadas: as que de fato passam.</li></ol>
<p>A leitura certa é de cima para baixo: uma VLAN que some entre o bloco 2 e o 3 não foi criada neste switch; uma que some entre o 3 e o 4 está bloqueada pelo Spanning Tree, ainda não foi liberada por ele ou foi podada pelo VTP. <b>Se não aparece no bloco 4, não passa.</b></p>
<p>Lembre da aula 3.1: o <code>show vlan brief</code> não mostra portas em trunk. Quem procura o uplink ali e não acha deve usar este comando.</p>`},
{t:"O DTP e por que desligá-lo",html:`
<p>O DTP (<i>Dynamic Trunking Protocol</i>, protocolo de trunk dinâmico), da Cisco, negocia se a porta vira trunk. Há quatro modos administrativos:</p>
<ul><li><code>access</code>: sempre acesso;</li>
<li><code>trunk</code>: sempre trunk;</li>
<li><code>dynamic desirable</code>: <b>pede</b> trunk ao vizinho;</li>
<li><code>dynamic auto</code>: <b>aceita</b> trunk se o vizinho pedir, mas não pede.</li></ul>
<p>Daí sai a regra que você precisa saber: <b>auto com auto dá acesso</b>, porque ninguém pede. Desirable com auto, desirable ou trunk dá trunk.</p>
<p><b>Access de um lado e trunk do outro</b> é o caso marcado como erro. O enlace não cai, mas a conectividade fica limitada: o lado em acesso recebe mensagens do Spanning Tree com etiqueta e registra <code>%SPANTREE-7-RECV_1Q_NON_TRUNK</code> e <i>Inconsistent port type</i> (Silvério, p. 199).</p>
<p><b>Por que desligar.</b> Um atacante ligado a uma porta em modo dinâmico pode negociar um trunk e receber o tráfego de todas as VLANs. É o <i>switch spoofing</i>. A boa prática é fixar o modo, <code>access</code> ou <code>trunk</code>, e usar <code>switchport nonegotiate</code> nos trunks. Atenção: com o DTP desligado de um lado, o outro precisa estar em <code>trunk</code> fixo, porque um lado dinâmico não recebe mais pedido nenhum. O Módulo 12 retoma esse ataque e o <i>double tagging</i>, que usa a VLAN nativa.</p>`},
{t:"A armadilha do allowed vlan",html:`
<p>Este é o erro que mais derruba andares inteiros.</p>
<ul><li><code>switchport trunk allowed vlan 40</code> <b>substitui</b> a lista inteira: a lista passa a ser só “40”, e as VLANs 10, 20, 30 e 99 deixam de passar.</li>
<li>Para acrescentar, use <code>switchport trunk allowed vlan add 40</code>.</li>
<li>Para tirar uma, <code>switchport trunk allowed vlan remove 40</code>.</li></ul>
<p>O Exemplo 3.2.2 mostra exatamente isso: um técnico precisava passar a VLAN 40, digitou o comando sem <code>add</code>, e o andar ficou sem rede.</p>
<p>Junte com o Exemplo 3.2.1 e você tem o roteiro de diagnóstico: uma VLAN só atravessa o trunk se estiver <b>permitida</b>, <b>existir nos dois switches</b> e estiver <b>em encaminhamento</b> no Spanning Tree. “O trunk subiu, então todas as VLANs passam” é falso.</p>`},
{t:"No trabalho",html:`
<p><b>NOC.</b> Mudanças em trunk são classificadas como de alto risco. O roteiro da mudança registra o <code>show interfaces trunk</code> antes e depois, e sempre usa <code>add</code> ou <code>remove</code>.</p>
<p><b>Suporte.</b> “A VLAN 30 não chega ao segundo andar” → <code>show interfaces trunk</code> nos dois switches: a 30 está no bloco 2? E no bloco 3? E no 4? Onde ela some é onde está a causa.</p>
<p><b>Provedor.</b> Em redes metropolitanas, o mesmo princípio aparece com duas etiquetas, o 802.1ad, também chamado QinQ (“Q dentro de Q”): a etiqueta do cliente vai dentro da etiqueta do provedor. Isso fica além do CCNA.</p>
<p>Na próxima aula, as VLANs separadas vão conversar entre si pela camada 3, e o trunk volta, agora ligado a um roteador.</p>`}];
