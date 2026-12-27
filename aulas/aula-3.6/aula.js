/* Aula do professor — Aula 3.6. Uma seção por slide. Base: Aula 3.6 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 218–224 impressas.
   Trunk e VLAN nativa (3.2), porta roteada (3.3), STP e RSTP (3.4 e 3.5) só são retomados. */
window.AULA=[
{t:"Dois cabos, mas só um trabalha",html:`
<p>Imagine dois switches ligados por um cabo de 1 Gb/s. De um lado, um computador manda 800 Mb/s para o outro lado; ao mesmo tempo, outro manda 600 Mb/s. Somados, são 1.400 Mb/s querendo passar por um caminho de 1.000 Mb/s: um gargalo (Silvério, p. 219).</p>
<p>Há duas saídas. Trocar o enlace por um mais rápido, de 10 Gb/s por exemplo, ou acrescentar cabos. Só que, como você viu nas aulas 3.4 e 3.5, um segundo cabo entre os mesmos switches forma um laço, e o STP bloqueia um deles. Você paga por dois enlaces e usa um.</p>
<p>O <b>EtherChannel</b> resolve isso: junta os cabos num único enlace lógico. Ao fim desta aula, você vai saber explicar por que o STP não bloqueia um EtherChannel, configurar um com LACP (de camada 2 e de camada 3), explicar como a carga é distribuída e onde ela não ajuda, e diagnosticar uma porta suspensa com <code>show etherchannel summary</code>. Tópicos 2.1 e 2.2 do CCNA v2.0.</p>`},
{t:"Um enlace lógico",html:`
<p>Um EtherChannel é um grupo de portas físicas que o switch trata como <b>uma interface só</b>, chamada <code>port-channel</code> (no <code>show</code>, <code>Po1</code>, <code>Po2</code>…).</p>
<p>Três consequências vêm disso:</p>
<ul><li><b>O STP enxerga um enlace só.</b> Como não há dois caminhos paralelos aos olhos dele, não há laço e nenhuma porta do grupo é bloqueada.</li>
<li><b>A capacidade se soma.</b> Dois enlaces de 1 Gb/s formam um canal de 2 Gb/s, repartidos entre os fluxos.</li>
<li><b>A redundância fica dentro do canal.</b> Se um cabo cai, o canal continua com os outros. O STP continua vendo o mesmo enlace lógico.</li></ul>
<p>O nome genérico, fora da Cisco, é <b>agregação de enlaces</b> (<i>link aggregation</i>). O padrão IEEE chama o canal de LAG (<i>Link Aggregation Group</i>, grupo de agregação de enlaces), nome que você vai encontrar em servidores e em switches de outros fabricantes.</p>`},
{t:"Quem negocia: LACP, PAgP ou ninguém",html:`
<p>Antes de juntar as portas, os dois lados precisam concordar. Há três formas de chegar lá:</p>
<ul><li><b>LACP</b> (<i>Link Aggregation Control Protocol</i>, protocolo de controle da agregação de enlaces): o padrão IEEE 802.1AX, antes 802.3ad. Funciona entre fabricantes diferentes. Modos <code>active</code> e <code>passive</code>.</li>
<li><b>PAgP</b> (<i>Port Aggregation Protocol</i>, protocolo de agregação de portas): o protocolo da Cisco, só entre equipamentos Cisco. Modos <code>desirable</code> e <code>auto</code>. Não é cobrado no CCNA atual, mas aparece em redes antigas (Silvério, p. 220).</li>
<li><b>Estático</b>, modo <code>on</code>: nenhum protocolo. A porta entra no canal sem perguntar nada ao vizinho.</li></ul>
<p>A regra dos modos é uma só: <b>pelo menos um lado precisa tomar a iniciativa</b>. <code>active</code> pede; <code>passive</code> só responde. Então active com active ou com passive forma o canal, e passive com passive não forma: os dois ficam esperando. Com o PAgP é igual: desirable pede, auto só responde.</p>
<p>LACP e PAgP não conversam entre si. E o <code>on</code> só funciona com <code>on</code> do outro lado.</p>`},
{t:"Requisitos e configuração de camada 2",html:`
<p>Para entrarem no mesmo canal, as portas precisam ser iguais em tudo o que importa: <b>velocidade e duplex</b>, <b>modo</b> (acesso ou trunk), a mesma <b>VLAN de acesso</b> ou as mesmas <b>VLANs permitidas e nativa</b> (Silvério, p. 220). Cada switch compara as próprias portas, e o protocolo confirma com o vizinho que elas pertencem ao mesmo grupo. As VLANs dos dois lados, confira você.</p>
<p>A configuração tem duas partes:</p>
<pre>SW1(config)# interface range gi0/1 - 2
SW1(config-if-range)# channel-group 1 mode active
SW1(config-if-range)# exit
SW1(config)# interface port-channel 1
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport nonegotiate
SW1(config-if)# switchport trunk native vlan 999
SW1(config-if)# switchport trunk allowed vlan 10,20,30,99</pre>
<p>O <code>channel-group 1</code> põe as portas no grupo 1 e cria sozinho a interface <code>Port-channel1</code>. O número é local, só precisa ser o mesmo nas portas do grupo, mas usar o mesmo número nos dois switches facilita a leitura.</p>
<p>O trunk vai na <b>interface port-channel</b>. O switch copia essa configuração para as portas físicas: depois do comando, o <code>show running-config interface gi0/1</code> também mostra <code>switchport mode trunk</code> (Silvério, p. 223–224). Configurar o trunk porta por porta é o caminho para uma porta ficar diferente das outras.</p>`},
{t:"EtherChannel de camada 3",html:`
<p>Entre dois switches de camada 3, ou entre um switch de camada 3 e um roteador, o canal pode ser <b>roteado</b>: o port-channel recebe um endereço IP, como a porta roteada da aula 3.3.</p>
<pre>DSW1(config)# interface range gi1/0/23 - 24
DSW1(config-if-range)# no switchport
DSW1(config-if-range)# channel-group 2 mode active
DSW1(config-if-range)# exit
DSW1(config)# interface port-channel 2
DSW1(config-if)# no switchport
DSW1(config-if)# ip address 10.0.0.5 255.255.255.252</pre>
<p>Repare no <code>no switchport</code> nos dois lugares: nas portas físicas, antes do <code>channel-group</code>, e no port-channel. No <code>show etherchannel summary</code>, um canal de camada 3 aparece com a letra <code>R</code> (<i>Layer3</i>); o de camada 2, com <code>S</code>.</p>
<p>Num canal roteado não há STP envolvido: é um enlace de camada 3. A vantagem que sobra é a capacidade somada e a redundância sem mexer no roteamento: se um cabo cai, a rota continua a mesma.</p>`},
{t:"A carga é dividida por fluxo",html:`
<p>Aqui está o ponto que mais confunde. O switch <b>não</b> reparte cada quadro entre as portas. Ele escolhe a porta de cada quadro por um cálculo (<i>hash</i>) sobre alguns campos: os MACs, os IPs ou as portas de transporte, de origem, de destino ou dos dois.</p>
<p>Como o cálculo dá sempre o mesmo resultado para os mesmos campos, <b>um fluxo usa sempre a mesma porta</b>. Isso é bom: os pacotes de uma conversa chegam na ordem certa. Mas tem duas consequências:</p>
<ul><li><b>Um único fluxo nunca passa da velocidade de uma porta.</b> Uma cópia de arquivo entre dois servidores num canal de 4 × 1 Gb/s fica em 1 Gb/s. É como acrescentar pistas a uma rodovia: cabem mais carros, mas o limite de velocidade de cada carro não muda (Silvério, p. 220).</li>
<li><b>Com poucos fluxos, a divisão pode ficar desigual.</b> Se quase todo o tráfego vai do mesmo MAC para o mesmo MAC, por exemplo de todos os computadores para o roteador, um método só por MAC pode mandar tudo para a mesma porta.</li></ul>
<p>O método é global: <code>port-channel load-balance src-dst-ip</code>, por exemplo. O padrão varia com o modelo; confira com <code>show etherchannel load-balance</code>.</p>`},
{t:"Limites e por que preferir o LACP",html:`
<p>Um canal tem até <b>8 portas ativas</b>. Com LACP, você pode pôr até 16 portas no grupo: 8 ativas e até 8 em espera (<i>hot-standby</i>), que entram se uma ativa cair (Silvério, p. 220).</p>
<p>Por que não usar simplesmente o modo <code>on</code>, que é mais simples? Porque ele não confere nada:</p>
<ul><li>se um lado estiver com <code>on</code> e o outro não tiver canal, um lado trata os cabos como um enlace só e o outro como enlaces separados. Pode haver laço ou perda de tráfego. Nos Catalyst, o EtherChannel guard vem ligado por padrão e põe as portas em <code>err-disabled</code> quando percebe a diferença, mas não substitui a negociação;</li>
<li>se alguém ligar um dos cabos na porta errada do outro switch, o <code>on</code> põe a porta no canal do mesmo jeito.</li></ul>
<p>O LACP troca mensagens, as <b>LACPDUs</b> (<i>LACP Data Units</i>), com o vizinho em cada porta. Se as duas pontas não concordam, ou se uma porta não combina com as outras, ela fica de fora, <b>suspensa</b>, e o resto do canal segue funcionando.</p>`},
{t:"Ler o show etherchannel summary",html:`
<p>É o comando que você mais vai usar (Exemplo 3.6.1). Uma linha típica:</p>
<pre>Group  Port-channel  Protocol    Ports
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(s)</pre>
<ul><li><code>Po1(SU)</code>: canal de camada 2 (<code>S</code>), em uso (<code>U</code>). Um canal fora do ar aparece com <code>D</code> (<i>down</i>).</li>
<li><code>Gi0/1(P)</code>: a porta está no canal (<i>bundled in port-channel</i>).</li>
<li><code>Gi0/2(s)</code>: <b>suspensa</b>. A configuração dela não combina com a da Gi0/1 ou com a do outro lado.</li></ul>
<p>Outras letras da legenda que aparecem em diagnóstico (Silvério, p. 221): <code>I</code> (<i>stand-alone</i>: a porta funciona sozinha, porque do outro lado não há LACP; no Packet Tracer 9.2.0, também com <code>passive</code> nos dois lados), <code>w</code> (aguardando para entrar no canal), <code>H</code> (em espera, só no LACP) e <code>u</code> (porta incompatível com o canal).</p>
<p>Para ver o lado do LACP de uma porta, use <code>show interfaces gi0/1 etherchannel</code>. Ele mostra os <i>flags</i> locais, como <code>SA</code> (envia LACPDUs no ritmo lento, em modo ativo), e os do vizinho, como <code>SP</code> (vizinho em modo passivo) (Silvério, p. 222–223). O Packet Tracer não tem esse comando; use <code>show etherchannel port-channel</code> (nota E.8).</p>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Erros comuns.</b></p>
<ul><li><b>“Dois enlaces de 1 Gb/s em EtherChannel dão 2 Gb/s para a minha transferência.”</b> Dão 2 Gb/s somados entre muitos fluxos. Uma transferência é um fluxo, e fica em 1 Gb/s.</li>
<li><b>Configurar o trunk nas portas físicas, e não no port-channel.</b> Uma diferença entre as portas basta para suspender uma delas.</li>
<li><b>Passive nos dois lados.</b> Ninguém pede, e o canal não sobe.</li></ul>
<p><b>Antes e depois</b> (Exemplo 3.6.2). Sem EtherChannel, dois enlaces de 1 Gb/s dão 1 Gb/s útil: o STP bloqueia um, e se o ativo cair, o RSTP passa ao outro em poucos segundos. Com EtherChannel, os dois somam 2 Gb/s, e, na queda de um cabo, o tráfego continua pelo mesmo canal.</p>
<p><b>No trabalho.</b></p>
<ul><li><b>Datacenter:</b> servidores e hipervisores com duas placas em LACP, ligadas a dois switches que funcionam como um só (empilhamento ou tecnologias como vPC), têm redundância e capacidade somada.</li>
<li><b>Campus:</b> os uplinks do acesso para a distribuição costumam ser EtherChannels.</li>
<li><b>NOC:</b> uma porta suspensa reduz a capacidade sem derrubar nada. O monitoramento precisa alarmar por “membro do canal fora”, e não só por “canal fora”.</li></ul>`}];
