/* Aula do professor — Aula 3.7. Uma seção por slide. Base: Aula 3.7 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 62–66, 96–97 e 187–189 impressas.
   VLANs, trunk (3.1 e 3.2), gateway (3.3), STP e proteções (3.4 e 3.5) e EtherChannel (3.6) só são retomados. */
window.AULA=[
{t:"Cada porta tem um papel",html:`
<p>Numa rede de escritório, a porta do switch pode receber um computador, um telefone com um computador atrás, uma impressora, uma câmera, um ponto de acesso Wi-Fi, um servidor ou outro switch. Cada um pede uma configuração diferente. Errar a configuração não costuma derrubar nada na hora: o problema aparece depois, como um telefone sem rede, uma porta que cai sozinha ou um laço.</p>
<p>Esta aula fecha o Módulo 3 juntando o que você viu. A primeira metade é uma tabela de decisão: para cada tipo de equipamento, o modo da porta, as VLANs, a energia pelo cabo e as proteções do Spanning Tree. A segunda metade é um roteiro para quando algo falha na camada 2, com o comando que confirma cada suspeita.</p>
<p>Ao fim, você vai saber escolher os atributos de cada porta, seguir o roteiro de baixo para cima e ligar cada sintoma ao comando que o confirma. Tópicos 2.2 e 2.4 do CCNA v2.0.</p>`},
{t:"Computador, impressora e IoT",html:`
<p>Esses três ligam numa <b>porta de acesso</b>: uma VLAN só, quadros sem etiqueta. O que muda é a VLAN:</p>
<ul><li><b>Computador:</b> a VLAN de dados, a 10 (USUARIOS) no exemplo do curso.</li>
<li><b>Impressora:</b> a VLAN de impressoras, a 30. Ela precisa de endereço fixo ou de uma reserva no DHCP (<i>Dynamic Host Configuration Protocol</i>, o protocolo que entrega endereços automaticamente), porque os computadores precisam encontrá-la sempre no mesmo lugar.</li>
<li><b>IoT</b> (<i>Internet of Things</i>, internet das coisas: câmeras, sensores, controle de acesso): numa VLAN <b>separada</b>. Esses aparelhos raramente recebem atualização de segurança; isolados, um aparelho invadido não alcança os computadores. O filtro entre as VLANs fica na camada 3 e é assunto do Módulo 12.</li></ul>
<p>Nas três, o Spanning Tree recebe o mesmo par da aula 3.5: <b>PortFast</b>, para a porta encaminhar logo ao ligar, sem esperar 30 s, e <b>BPDU guard</b>, que desliga a porta se chegar ali uma mensagem do STP, sinal de que alguém ligou um switch na tomada.</p>`},
{t:"O telefone IP e a VLAN de voz",html:`
<p>O telefone IP costuma ficar entre a tomada e o computador. Isso funciona porque ele tem um pequeno switch de três portas: uma vai para o switch da rede, uma para o computador e uma, interna, para o próprio telefone. Um cabo só atende os dois, sem gastar outra porta do switch nem passar outro cabo (Silvério, p. 187).</p>
<p>Na porta do switch, os dois tráfegos se separam pela etiqueta 802.1Q:</p>
<pre>SW1(config)# interface fa0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# switchport voice vlan 20</pre>
<p>O computador continua <b>sem etiqueta</b>, na VLAN 10. O telefone marca os seus quadros com a etiqueta <b>20</b>. Como ele sabe que deve usar a 20? O switch avisa: telefones Cisco aprendem a VLAN de voz pelo <b>CDP</b> (<i>Cisco Discovery Protocol</i>, o protocolo de descoberta de vizinhos da Cisco), e os de outros fabricantes, pelo <b>LLDP-MED</b> (<i>Link Layer Discovery Protocol – Media Endpoint Discovery</i>, a extensão do protocolo padrão de descoberta para aparelhos de voz e vídeo), ambos vistos no Módulo 2 (Silvério, p. 188).</p>
<p>A VLAN de voz também é chamada de VLAN auxiliar. Na verificação, <code>show interfaces fa0/1 switchport</code> mostra as duas, em linhas separadas: <code>Access Mode VLAN: 10 (USUARIOS)</code> e <code>Voice VLAN: 20 (VOZ)</code>.</p>`},
{t:"Energia pelo cabo: PoE",html:`
<p>Telefones, câmeras e pontos de acesso costumam ser alimentados pelo próprio cabo de rede: é o <b>PoE</b> (<i>Power over Ethernet</i>, energia sobre Ethernet), que você viu na aula 1.3. Dois nomes ajudam no diagnóstico: quem fornece a energia é o <b>PSE</b> (<i>Power Sourcing Equipment</i>, o equipamento fornecedor); quem recebe é o <b>PD</b> (<i>Powered Device</i>, o aparelho alimentado).</p>
<p>O PSE pode estar em dois lugares (Silvério, p. 62–64):</p>
<ul><li><b>Endspan:</b> o próprio switch tem PoE. Ele detecta se o aparelho aceita energia pelo cabo e só então liga a alimentação naquela porta.</li>
<li><b>Midspan:</b> um injetor PoE fica entre um switch sem PoE e o aparelho. Resolve poucos pontos sem trocar o switch, mas é mais um equipamento a gerenciar e mais um ponto de falha.</li></ul>
<p>A escolha da norma vem da potência do aparelho: PoE (802.3af) para a maioria dos telefones, PoE+ (802.3at) para câmeras com motor e muitos pontos de acesso, PoE++ (802.3bt) para pontos de acesso mais potentes. Um detalhe prático: a potência alta aquece o cabo, e o calor aumenta a perda de sinal. Com PoE, nem sempre se alcançam os 100 m (Silvério, p. 66).</p>`},
{t:"Ponto de acesso, servidor e outro switch",html:`
<p>Aqui a porta pode virar <b>trunk</b>:</p>
<ul><li><b>Ponto de acesso</b> (AP, <i>access point</i>): se ele é gerenciado por uma controladora central que recebe o tráfego dos clientes, a porta é de acesso, na VLAN de gerência dos APs. Se ele mesmo põe cada rede Wi-Fi (cada SSID, <i>Service Set Identifier</i>, o nome da rede sem fio) na sua VLAN, a porta é trunk. Em trunk, o PortFast se configura como <code>spanning-tree portfast trunk</code>. Energia: PoE+ ou PoE++. Detalhes no Módulo 11.</li>
<li><b>Servidor ou hipervisor:</b> o hipervisor, o software que roda as máquinas virtuais, coloca cada uma na sua VLAN, então a porta costuma ser trunk, muitas vezes em EtherChannel (aula 3.6). Ela é uma porta de borda: recebe PortFast (Módulo 8).</li>
<li><b>Outro switch:</b> trunk, de preferência em EtherChannel, <b>sem PortFast</b>: entre switches o STP precisa fazer o trabalho dele. Na distribuição, as portas voltadas para switches de acesso recebem <b>root guard</b>, para que nenhum deles vire a raiz (aula 3.5).</li></ul>
<p>Uma regra resume tudo: <b>porta que leva a um único aparelho final é borda</b> (PortFast e, se for de acesso, BPDU guard); <b>porta que leva a outro switch não é</b>.</p>`},
{t:"O roteiro, de baixo para cima (passos 1 a 5)",html:`
<p>Quando um usuário diz "estou sem rede", a tentação é testar o que vier à cabeça. O roteiro do curso sobe pelas camadas, como no método do Módulo 1, e cada passo tem uma pergunta e um comando:</p>
<ol><li><b>A porta está ativa?</b> <code>show interfaces status</code> mostra <code>connected</code>, <code>notconnect</code> ou <code>err-disabled</code>.</li>
<li><b>Velocidade, duplex e erros estão bons?</b> <code>show interfaces &lt;porta&gt;</code>, como no Módulo 2.</li>
<li><b>A porta está na VLAN certa?</b> <code>show interfaces &lt;porta&gt; switchport</code> e <code>show vlan brief</code>.</li>
<li><b>A VLAN existe nos switches do caminho?</b> <code>show vlan brief</code> em cada um.</li>
<li><b>Os trunks carregam a VLAN?</b> <code>show interfaces trunk</code>, lendo o bloco 4, o das VLANs em encaminhamento.</li></ol>
<p>No passo 1, uma porta derrubada pelo switch se lê em cadeia (Silvério, p. 96–97): <code>show interfaces fa0/1</code> diz <code>line protocol is down (err-disabled)</code>; <code>show interfaces status err-disabled</code> diz o motivo, por exemplo <code>psecure-violation</code>, violação da segurança de porta do Módulo 12; e só então você olha a proteção que agiu. No Packet Tracer, a nota E.6 mostra o caminho alternativo.</p>`},
{t:"O roteiro: do STP ao ping (passos 6 a 10)",html:`
<ol start="6"><li><b>O STP está encaminhando a VLAN no caminho?</b> <code>show spanning-tree vlan &lt;n&gt;</code>.</li>
<li><b>O switch aprendeu o MAC do host?</b> <code>show mac address-table address &lt;mac&gt;</code>. Se o MAC não aparece, o quadro do host não está chegando: volte aos passos 1 a 3.</li>
<li><b>O gateway da VLAN está ativo?</b> <code>show ip interface brief</code>: a SVI (<i>Switched Virtual Interface</i>, a interface virtual da VLAN) ou a subinterface do roteador precisa estar <code>up/up</code>.</li>
<li><b>O host chega ao gateway?</b> Ping do host ao gateway e <code>arp -a</code> no host, para ver se o ARP (<i>Address Resolution Protocol</i>, que descobre o MAC a partir do IP) resolveu o gateway.</li>
<li><b>Ainda não?</b> Capture os pacotes na porta. O switch pode copiar o tráfego de uma porta para outra onde está o seu computador com um analisador: é o SPAN (<i>Switched Port Analyzer</i>, analisador de porta comutada), o espelhamento de porta. O detalhe da configuração vai <b>além do CCNA v2.0</b>.</li></ol>
<p>Uma exceção importante na ordem: se <b>muitos usuários</b> estão afetados ao mesmo tempo, o problema raramente está numa porta de acesso. Comece pelos trunks e pelo STP.</p>`},
{t:"Do sintoma à causa",html:`
<p>Com prática, cada sintoma já aponta para um passo do roteiro:</p>
<ul><li><b>Um usuário sem rede depois de mudar de mesa:</b> porta na VLAN errada. Confirme com <code>show interfaces switchport</code>.</li>
<li><b>Uma VLAN funciona num switch e não em outro:</b> VLAN não permitida no trunk ou inexistente no outro switch. <code>show interfaces trunk</code> e <code>show vlan brief</code>.</li>
<li><b>Tudo lento, luzes das portas piscando sem parar, processador alto:</b> laço de camada 2. O log mostra o mesmo MAC pulando entre portas (<i>MAC flapping</i>), e os contadores de broadcast sobem.</li>
<li><b>A porta cai sozinha ao ligar um equipamento:</b> BPDU guard ou segurança de porta. O log e <code>show interfaces status err-disabled</code> dizem qual.</li>
<li><b>Os hosts da VLAN se falam, mas não saem dela:</b> gateway fora do ar, ou falta <code>ip routing</code> no switch de camada 3.</li>
<li><b>Canal com metade da capacidade:</b> membro suspenso no <code>show etherchannel summary</code>.</li>
<li><b>Aviso de VLAN nativa no log:</b> nativa diferente nas duas pontas do trunk.</li>
<li><b>Telefone, câmera ou AP não liga, mas um notebook na mesma porta funciona:</b> falta de PoE, potência insuficiente para o aparelho ou injetor com defeito.</li>
<li><b>Telefone sem rede e computador atrás dele funcionando:</b> olhe a linha <code>Voice VLAN</code> da porta.</li></ul>`},
{t:"A VLAN que sumiu e o trabalho real",html:`
<p><b>Exemplo 3.7.1.</b> Depois da troca do switch do 3º andar, os telefones da VLAN 20 não alcançam o gateway; a VLAN 10 funciona. Na distribuição, <code>show interfaces trunk</code> mostra para o uplink do andar <code>Vlans allowed on trunk: 1,10,30</code>. O switch novo tem a VLAN 20 e permite todas no trunk. A causa: alguém digitou <code>switchport trunk allowed vlan 1,10,30</code>, <b>sem o <code>add</code></b>, e a lista foi substituída. A correção é <code>switchport trunk allowed vlan add 20</code>; o ping do telefone ao gateway 10.10.20.1 confirma. A prevenção: comparar <code>show interfaces trunk</code> e <code>show vlan brief</code> antes e depois de cada troca, nos dois lados.</p>
<p><b>Erros comuns.</b></p>
<ul><li><b>Começar pelo topo</b> quando muitos usuários estão afetados. Comece pelos trunks e pelo STP.</li>
<li><b>Reiniciar o switch para "resolver" um laço.</b> Se o cabo continuar lá, a tempestade volta quando ele sobe.</li></ul>
<p><b>No trabalho.</b> Na implantação, modelos de configuração por tipo de porta (usuário, telefone, AP, servidor, uplink) reduzem erros; o Módulo 13 mostra como aplicá-los por automação. No NOC (<i>Network Operations Center</i>, a central que monitora a rede), este roteiro é a base dos procedimentos de primeiro nível para "sem rede" e "VLAN não funciona".</p>`}];
