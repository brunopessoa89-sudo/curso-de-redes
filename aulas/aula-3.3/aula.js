/* Aula do professor — Aula 3.3. Uma seção por slide. Base: Aula 3.3 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Fey e Gauer, 3. ed., p. 187, 194 e 206–208.
   Gateway e regra do gateway (Módulo 2), trunk e etiqueta (aula 3.2), SVI de gerência (aula 1.7) só são retomados. */
window.AULA=[
{t:"VLANs separadas precisam de um roteador",html:`
<p>Na aula 3.1 você viu que dois computadores em VLANs diferentes não conversam, mesmo ligados no mesmo switch. Mas a empresa precisa que o computador da VLAN 10 imprima na impressora da VLAN 30. Como?</p>
<p>A resposta já apareceu duas vezes: <b>pela camada 3</b>. Cada VLAN é um domínio de broadcast com a sua própria rede IP, a 10.10.10.0/24 para a VLAN 10, a 10.10.30.0/24 para a VLAN 30. Ir de uma rede IP para outra é exatamente o trabalho de um roteador.</p>
<p>Nesta aula você vai ver os dois lugares onde esse roteamento costuma ficar: um <b>roteador com subinterfaces</b> e um <b>switch de camada 3 com SVIs</b>. Também vai configurar uma porta roteada e aprender a escolher entre as duas soluções.</p>
<p>Por que isso importa no dia a dia: o gateway de cada VLAN mora num desses dois lugares. Quando “uma VLAN não fala com a outra”, é ali que se procura.</p>
<p>Esta aula se relaciona com o tópico 4.4 do CCST (switch de camada 2 × camada 3) e com o 2.1 do CCNA (SVI, interfaces de camada 2 e 3).</p>`},
{t:"O papel do gateway",html:`
<p>Relembre a regra do gateway, do Módulo 2. Um computador compara o IP de destino com a sua própria rede:</p>
<ul><li>se o destino está <b>na mesma rede</b>, ele entrega direto, pelo MAC do destino;</li>
<li>se está <b>fora</b>, entrega o quadro ao <b>gateway</b>, pelo MAC do gateway.</li></ul>
<p>O computador da VLAN 10 que quer falar com a VLAN 20 percebe que o destino está fora da sua rede e manda o quadro ao gateway da VLAN 10. O gateway roteia o pacote para a rede da VLAN 20 e o entrega ao destino.</p>
<p>Portanto, cada VLAN precisa de <b>um gateway</b>, com um IP da rede dela, e esse gateway precisa ser capaz de <b>rotear</b> para as outras. As duas soluções desta aula são duas formas de oferecer isso.</p>
<p>Uma consequência para o diagnóstico: se o computador não alcança nem o próprio gateway, o problema está antes do roteamento, na VLAN, no trunk ou na interface do gateway.</p>`},
{t:"Solução 1: o roteador com subinterfaces",html:`
<p>O nome em inglês é <i>router-on-a-stick</i>, “roteador num bastão”: uma <b>única interface física</b> do roteador, ligada a um <b>trunk</b> do switch, atende todas as VLANs.</p>
<p>O truque é dividir essa interface em <b>subinterfaces</b>, uma por VLAN. Cada subinterface diz qual etiqueta 802.1Q ela atende e tem o IP do gateway daquela VLAN:</p>
<pre>R1(config)# interface g0/0
R1(config-if)# no shutdown
R1(config-if)# interface g0/0.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 10.10.10.1 255.255.255.0
R1(config-subif)# interface g0/0.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 10.10.20.1 255.255.255.0</pre>
<ul><li>A interface física precisa de <code>no shutdown</code>; as subinterfaces herdam o estado dela. Fey e Gauer (p. 187) também deixam a física sem endereço (<code>no ip address</code>): os IPs ficam só nas subinterfaces.</li>
<li>O número depois do ponto (.10) é <b>só um rótulo</b>. Quem define a VLAN é o <code>encapsulation dot1Q 10</code>. Usar o mesmo número facilita a leitura, e por isso todo mundo faz assim.</li>
<li>Do lado do switch, a porta ligada ao roteador é um <b>trunk</b> que precisa carregar as VLANs 10 e 20 (aula 3.2).</li></ul>`},
{t:"O caminho do quadro e o trunk atravessado duas vezes",html:`
<p>Siga o Exemplo 3.3.1. O PC-A, na VLAN 10, manda um pacote ao PC-B, na VLAN 20, os dois no mesmo switch:</p>
<ol><li>o quadro chega <b>sem etiqueta</b> na porta de acesso do PC-A;</li>
<li>sobe pelo trunk <b>com a etiqueta VID 10</b>, destinado ao MAC do roteador;</li>
<li>o roteador recebe na subinterface .10, roteia e devolve pela subinterface .20;</li>
<li>o quadro desce o trunk <b>com VID 20</b>;</li>
<li>sai <b>sem etiqueta</b> na porta do PC-B.</li></ol>
<p>A conclusão é importante: o mesmo trunk é atravessado <b>duas vezes</b>, uma em cada sentido. O Exemplo 3.3.2 mostra o efeito. Com 600 Mb/s indo da VLAN 10 para a 20 e outros 600 Mb/s voltando, o sentido switch → roteador carrega 1.200 Mb/s, e o sentido contrário também. Num trunk de 1 Gb/s, o enlace satura: há fila e perda.</p>
<p>É por isso que essa solução serve para pouco tráfego entre VLANs. Para mais, a saída é um switch de camada 3 ou um EtherChannel até o roteador (aula 3.6).</p>`},
{t:"Solução 2: o switch de camada 3 com SVIs",html:`
<p>Um switch de camada 3 sabe rotear. Você já conhece a SVI (<i>Switched Virtual Interface</i>), a interface virtual de uma VLAN dentro do switch: <code>interface vlan 10</code>. Aqui ela ganha um papel novo, o de <b>gateway</b> da VLAN.</p>
<pre>DSW1(config)# ip routing
DSW1(config)# interface vlan 10
DSW1(config-if)# ip address 10.10.10.1 255.255.255.0
DSW1(config-if)# no shutdown
DSW1(config-if)# interface vlan 20
DSW1(config-if)# ip address 10.10.20.1 255.255.255.0
DSW1(config-if)# no shutdown</pre>
<ul><li><code>ip routing</code> liga o roteamento IP no switch. Sem ele, o switch não roteia entre as SVIs.</li>
<li>Cada SVI recebe o IP do gateway da sua VLAN.</li>
<li>O switch roteia <b>em hardware</b>, na taxa das portas: não há o gargalo do enlace único.</li></ul>
<p>Fey e Gauer (p. 194) montam o mesmo cenário num 3560: <code>ip routing</code>, criação da VLAN, portas de acesso, trunks com <code>encapsulation dot1q</code> para os switches de acesso e uma SVI com IP para cada VLAN.</p>`},
{t:"Quando a SVI fica up/up",html:`
<p>Uma SVI só funciona como gateway quando está <code>up/up</code>. Para isso, três condições precisam valer ao mesmo tempo:</p>
<ol><li>a VLAN <b>existe</b> no switch e está ativa;</li>
<li>há pelo menos <b>uma porta da VLAN ativa</b>: uma porta de acesso <code>up</code> ou um trunk que carrega a VLAN em encaminhamento;</li>
<li>a SVI <b>não está em shutdown</b>.</li></ol>
<p>Se faltar uma delas, a SVI fica <code>down/down</code> ou <code>up/down</code>, e a VLAN perde o gateway. No <code>show ip interface brief</code>, a SVI em <code>shutdown</code> aparece como <code>administratively down</code>.</p>
<p><b>Switch de camada 2 também tem SVI.</b> Lembre do SW1 da aula 1.7, com IP na <code>interface vlan 1</code>. Num switch de camada 2, a SVI serve <b>só para gerência</b>: o switch não roteia e, por isso, precisa do <code>ip default-gateway</code> para responder a quem está em outra rede.</p>`},
{t:"A porta roteada e as redes fora do switch",html:`
<p>Uma porta física do switch de camada 3 pode deixar de ser de camada 2 e virar uma interface de roteador, com IP próprio. É a <b>porta roteada</b>:</p>
<pre>DSW1(config)# interface gi1/0/24
DSW1(config-if)# no switchport
DSW1(config-if)# ip address 10.0.0.1 255.255.255.252</pre>
<p>Ela é usada no enlace para o roteador de borda ou entre switches de núcleo.</p>
<p><b>As redes fora do switch.</b> O switch de camada 3 entrega sem rota nenhuma aos destinos das suas próprias VLANs, porque essas redes estão diretamente conectadas. Para qualquer outra rede, como a Internet, ele precisa de uma rota, exatamente como um roteador. O caso típico é uma rota padrão para o roteador de borda, pela porta roteada:</p>
<pre>DSW1(config)# ip route 0.0.0.0 0.0.0.0 10.0.0.2</pre>
<p>E a volta precisa existir também: o roteador de borda precisa de rotas para as redes das VLANs, apontando para o IP da porta roteada do switch. Sem isso, os pacotes saem e as respostas não voltam. Fey e Gauer (p. 206–208) mostram exatamente esse cuidado. As rotas estáticas são o assunto da aula 4.6.</p>`},
{t:"Qual escolher e os erros comuns",html:`
<p><b>Comparação.</b></p>
<ul><li><b>Custo:</b> o roteador com subinterfaces aproveita um roteador que já existe; a SVI exige um switch de camada 3.</li>
<li><b>Desempenho:</b> o roteador fica limitado pelo enlace único e pela CPU; o switch de camada 3 roteia em hardware, na taxa das portas.</li>
<li><b>Uso típico:</b> subinterfaces em filiais pequenas e laboratórios; SVIs em campus, na distribuição e no núcleo.</li></ul>
<p><b>Erros comuns.</b></p>
<ul><li><b>Esquecer o <code>ip routing</code>.</b> As SVIs ficam <code>up</code> e cada VLAN alcança o seu gateway, mas não há roteamento entre elas.</li>
<li><b>“O número da subinterface define a VLAN.”</b> Quem define é o <code>encapsulation dot1Q</code>.</li>
<li><b>VLAN não permitida no trunk para o roteador.</b> A subinterface está certa, mas os quadros daquela VLAN nunca chegam a ela.</li>
<li><b>Rota só de ida.</b> O switch tem a rota padrão, mas o roteador de borda não tem a volta.</li></ul>`},
{t:"No trabalho",html:`
<p><b>Filial.</b> O roteador com subinterfaces é comum onde o tráfego entre VLANs é pequeno e o roteador já existe para o acesso à WAN.</p>
<p><b>Campus.</b> O gateway das VLANs fica nas SVIs da camada de distribuição, normalmente em par redundante. Isso usa um FHRP (<i>First Hop Redundancy Protocol</i>, protocolo de redundância do primeiro salto), assunto do Módulo 7.</p>
<p><b>Datacenter.</b> O roteamento acontece já no switch do rack, o <i>leaf</i>, com portas roteadas para o núcleo (Módulo 8).</p>
<p><b>Roteiro de diagnóstico</b> para “a VLAN 10 não fala com a 20”:</p>
<ol><li>O PC alcança o próprio gateway? Se não, olhe a VLAN da porta, o trunk e o estado da SVI ou da subinterface.</li>
<li>O gateway está certo no PC?</li>
<li>O equipamento roteia? Procure <code>ip routing</code> no switch e o <code>encapsulation</code> certo no roteador.</li>
<li>O outro lado tem gateway e caminho de volta?</li></ol>
<p>Na próxima aula começa um assunto novo: o que acontece quando a camada 2 tem caminhos redundantes.</p>`}];
