/* Aula do professor — Aula 8.7. Uma seção por slide. Base: Aula 8.7 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8g, a ficha do Lab 8.4 (VMware Workstation 26.0.1 e Docker, 09/12/2026) e a documentação do Docker (Port publishing, Host e Bridge network drivers).
   VLANs, trunk, DTP, STP, PortFast, BPDU guard e EtherChannel (Módulo 3), NAT (Módulo 10), port security (Módulo 12) e VXLAN (aula 8.6) já foram apresentados. */
window.AULA=[
{t:"Hipervisores",html:`<p>Hoje, um "servidor" quase sempre é uma <b>máquina virtual</b> (VM, <i>virtual machine</i>) ou um <b>contêiner</b>. Eles têm placas de rede virtuais, ligadas a switches virtuais, que se ligam aos switches físicos. Um erro em qualquer desses níveis tira o serviço do ar.</p>
<p>O <b>hipervisor</b> é o software que divide um computador físico (o <b>host</b>) entre várias VMs, cada uma com o seu sistema operacional completo.</p>
<ul><li><b>Tipo 1</b> (<i>bare metal</i>): roda direto no hardware. Exemplos: VMware ESXi, Microsoft Hyper-V, KVM (<i>Kernel-based Virtual Machine</i>, do Linux). Uso: servidores e datacenters.</li>
<li><b>Tipo 2</b> (hospedado): roda como aplicativo sobre um sistema operacional. Exemplos: VirtualBox, VMware Workstation. Uso: estudo e laboratório, como o EVE-NG num notebook.</li></ul>
<p class="muted">CCNA v2.0 1.2 e 2.2; CCST 1.4.</p>`},
{t:"VM × contêiner",html:`<p>Um <b>contêiner</b> é um processo (ou grupo de processos) isolado que <b>compartilha o núcleo</b> do sistema operacional do host. Ele leva só a aplicação e as suas dependências, empacotadas numa <b>imagem</b>.</p>
<p>O isolamento vem de dois recursos do núcleo Linux:</p>
<ul><li><b>namespaces</b>: dão a cada contêiner a sua própria visão do sistema, com interfaces de rede, tabela de rotas e lista de processos próprias;</li>
<li><b>cgroups</b> (<i>control groups</i>): limitam quanto de CPU e memória cada um usa.</li></ul>
<p>Comparação:</p>
<ul><li><b>Sistema operacional:</b> a VM tem o seu, completo; o contêiner usa o núcleo do host.</li>
<li><b>Isolamento:</b> na VM, pelo hardware virtual (forte); no contêiner, pelo sistema operacional.</li>
<li><b>Tamanho e partida:</b> VM em gigabytes e minutos; contêiner em megabytes e segundos.</li></ul>
<p>Exemplos: Docker e Podman. A orquestração de contêineres em muitos hosts é feita pelo <b>Kubernetes</b>.</p>`},
{t:"A rede de uma VM",html:`<p>Cada VM tem uma ou mais placas virtuais (<b>vNIC</b>, <i>virtual Network Interface Card</i>), cada uma com MAC próprio.</p>
<ul><li>O <b>switch virtual</b> (vSwitch), dentro do hipervisor, liga as vNICs entre si e às placas físicas do host, os <b>uplinks</b>.</li>
<li>Os <b>grupos de portas</b> (<i>port groups</i>) definem a VLAN de cada vNIC. O vSwitch põe a etiqueta 802.1Q no quadro que sai pelo uplink.</li>
<li>Por isso, a porta do switch físico ligada ao host é, em geral, um <b>trunk</b> com as VLANs das VMs.</li></ul>
<p>Duas VMs na mesma VLAN e no mesmo host conversam <b>dentro do vSwitch</b>: o quadro nunca chega ao switch físico e não aparece numa captura feita nele.</p>`},
{t:"Modos do hipervisor tipo 2",html:`<p>No VirtualBox ou no VMware Workstation, a placa da VM pode ser ligada de três formas principais:</p>
<ul><li><b>NAT:</b> a VM fica numa rede interna do hipervisor, que faz NAT (Módulo 10) para sair. Ela acessa a Internet, mas a LAN não a enxerga.</li>
<li><b>Bridge:</b> o hipervisor liga a vNIC à placa física como se fosse um switch. A VM recebe um endereço da LAN, do mesmo DHCP do host, e é alcançável pelos outros equipamentos.</li>
<li><b>Somente host</b> (<i>host-only</i>): uma rede isolada entre o host e as VMs, sem Internet.</li></ul>
<p>Em bridge, a placa física passa a apresentar o MAC da VM além do seu. Algumas redes, como Wi-Fi corporativo, recusam vários MACs na mesma conexão, e a VM fica sem endereço.</p>`},
{t:"A rede de contêineres",html:`<p>No modo padrão do Docker:</p>
<ul><li>cada contêiner tem uma interface virtual ligada a uma <b>bridge</b> no host (<span class="mono">docker0</span>, em geral na rede 172.17.0.0/16);</li>
<li>os contêineres saem para a rede com <b>NAT</b> feito pelo host;</li>
<li>contêineres na mesma bridge se alcançam em qualquer porta, sem publicar nada. Na bridge padrão, só pelo IP; uma bridge criada pelo usuário também resolve os nomes;</li>
<li>para um serviço ser acessado de fora do host, a porta é <b>publicada</b>: <span class="mono">-p 8080:80</span> liga a porta 8080 do host à porta 80 do contêiner.</li></ul>
<p>A publicação vale, por padrão, para <b>todos os endereços do host</b>: qualquer computador que alcance o host alcança o serviço. Para restringir ao próprio host, use <span class="mono">-p 127.0.0.1:8080:80</span>.</p>
<p>Outros modos: <span class="mono">--network host</span> usa diretamente a rede do host (as portas publicadas são descartadas, com um aviso), e <b>macvlan</b> dá ao contêiner um endereço da LAN.</p>`},
{t:"A porta do host no switch",html:`<pre class="cfg">SW1(config)# interface range g1/0/10 - 11
SW1(config-if-range)# description HOST-VIRT-01
SW1(config-if-range)# switchport mode trunk
SW1(config-if-range)# switchport trunk native vlan 999
SW1(config-if-range)# switchport trunk allowed vlan 10,20,99
SW1(config-if-range)# switchport nonegotiate
SW1(config-if-range)# spanning-tree portfast trunk</pre>
<ul><li><b>VLANs permitidas</b> com as dos grupos de portas e a de gerência do host.</li>
<li><b>VLAN nativa 999</b>, sem uso: nenhum quadro sem etiqueta cai numa VLAN de VMs.</li>
<li><b>nonegotiate</b>: desliga o DTP; o host não negocia trunk.</li>
<li><b>portfast trunk</b>: o host não é um switch e não forma laço; a porta encaminha logo, sem esperar o STP. A BPDU guard protege contra um erro de cabeamento.</li></ul>`},
{t:"Agregação e muitos MACs",html:`<p><b>Agregação de enlaces:</b> se o vSwitch estiver configurado para LACP, as portas físicas formam um EtherChannel (Módulo 3). Sem LACP, depende: se cada VM usa um uplink por vez, as portas ficam como trunks independentes; se a distribuição é por hash de IP, o switch físico precisa de EtherChannel estático (<span class="mono">mode on</span>).</p>
<p><b>Configure os dois lados da mesma forma.</b> Com LACP num lado e nada no outro, as portas podem ficar fora do grupo ou haver perda de tráfego.</p>
<p><b>Muitos MACs:</b> um host de virtualização apresenta um MAC por vNIC na mesma porta. Port security (Módulo 12) com limite de 1 MAC pode derrubar a porta (é o que faz o modo padrão, <i>shutdown</i>), e todas as VMs do host caem juntas.</p>`},
{t:"Mobilidade de VMs",html:`<p>Uma VM pode ser movida <b>a quente</b> de um host para outro: vMotion no VMware, migração ao vivo no Hyper-V e no KVM. Ela continua com o mesmo MAC, o mesmo IP e a mesma VLAN.</p>
<p>Para continuar funcionando, a VLAN dela precisa existir nos trunks do host de destino. Por isso:</p>
<ul><li>as VLANs de servidores costumam estar em <b>todos</b> os hosts do cluster;</li>
<li>ou se usa um overlay VXLAN (aula 8.6), que leva a camada 2 sobre a rede roteada.</li></ul>
<p>Na operação, uma planilha "host → portas físicas → VLANs permitidas → grupos de portas" evita a maior parte dos problemas. As mudanças de VLAN são feitas nos dois lados juntas.</p>`},
{t:"Exemplo 8.7.1",html:`<p>Três VMs num host: WEB1 (10.10.10.21) e WEB2 (10.10.10.22) no grupo Servidores-Web, VLAN 10; BD1 (10.10.20.31) no grupo Banco-de-Dados, VLAN 20.</p>
<ul><li><b>WEB1 → WEB2:</b> mesma VLAN e mesmo host. O tráfego fica no vSwitch.</li>
<li><b>WEB1 → BD1:</b> VLANs diferentes. O quadro sai pelo trunk com a etiqueta 10, é roteado pelo gateway da VLAN 10 (switch L3 ou roteador) e volta pelo trunk com a etiqueta 20.</li>
<li><b>VLAN 20 fora do trunk:</b> BD1 fica isolado, embora tudo pareça certo no hipervisor.</li></ul>
<p>Três enganos comuns: achar que o grupo de portas basta (a VLAN também precisa existir no switch e estar no trunk); achar que contêiner é "VM leve" (não tem núcleo próprio); e achar que o contêiner tem IP da LAN (no modo bridge, tem um IP interno do host).</p>`}];
