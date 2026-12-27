/* Aula do professor — Aula 8.4. Uma seção por slide. Base: Aula 8.4 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8d.
   WAN (Módulo 1), IPsec (Módulo 5), QoS e MTU (Módulo 6), IGP e OSPF (Módulo 7), BGP, iBGP, communities e AD (aulas 8.2 e 8.3) já foram apresentados. */
window.AULA=[
{t:"O que há dentro da WAN",html:`<p>Para ligar filiais, as empresas contratam serviços de WAN. Os três mais comuns são:</p>
<ul><li>o "MPLS" da operadora (<i>Multiprotocol Label Switching</i>, comutação de rótulos multiprotocolo);</li>
<li>links de Internet com VPN;</li>
<li>o SD-WAN (<i>Software-Defined WAN</i>, WAN definida por software), que combina os dois.</li></ul>
<p>Saber o que há dentro de cada um ajuda a contratar, a configurar a ponta do cliente e a diagnosticar. A WAN costuma ser o enlace mais caro e mais lento da rede, e é onde aparece o congestionamento do Módulo 6.</p>
<p class="muted">CCST 1.3 (WAN). O MPLS está além do CCNA.</p>`},
{t:"O cabeçalho MPLS",html:`<p>São 32 bits (4 bytes), inseridos <b>entre</b> o cabeçalho de enlace e o cabeçalho IP:</p>
<div class="tw"><table><tr><th>Campo</th><th>Bits</th><th>Função</th></tr>
<tr><td>Rótulo</td><td>20</td><td>Identifica o caminho: é o "endereço" usado no repasse</td></tr>
<tr><td>Classe de tráfego</td><td>3</td><td>QoS (antes chamado EXP)</td></tr>
<tr><td>Fundo da pilha (S)</td><td>1</td><td>1 no último rótulo</td></tr>
<tr><td>TTL</td><td>8</td><td>Como no IP</td></tr></table></div>
<p>Pode haver vários rótulos empilhados. Só o último tem S = 1, e é assim que o roteador sabe onde termina a pilha.</p>
<p>Os valores de 0 a 15 são reservados (RFC 3032). Dois aparecem nesta aula: o <b>0</b> e o <b>3</b>.</p>`},
{t:"Colocar, trocar, retirar",html:`<ul><li><b>LER de entrada</b> (<i>label edge router</i>, roteador de borda): recebe o pacote IP, classifica e <b>coloca</b> (<i>push</i>) um rótulo.</li>
<li><b>LSR</b> (<i>label switching router</i>, roteador de comutação de rótulos): <b>troca</b> (<i>swap</i>) o rótulo olhando só para ele, sem consultar o IP.</li>
<li><b>LER de saída:</b> <b>retira</b> (<i>pop</i>) o rótulo e entrega o pacote IP.</li></ul>
<p>O caminho percorrido é um <b>LSP</b> (<i>label switched path</i>, caminho comutado por rótulos).</p>
<p><b>Exemplo 8.4.1:</b> o R1 coloca o rótulo 17 num pacote para 10.32.8.0/22. O R2 troca o 17 pelo 42. O R3 retira o 42 e entrega o pacote IP.</p>
<p>O rótulo vale só no enlace: cada roteador escolhe os seus e os anuncia aos vizinhos. Por isso o mesmo pacote muda de rótulo a cada salto.</p>`},
{t:"Retirada no penúltimo salto",html:`<p>Na prática, quem retira o rótulo costuma ser o <b>penúltimo</b> roteador: é o PHP (<i>penultimate hop popping</i>).</p>
<ul><li>O LER de saída anuncia o rótulo especial <b>implicit null</b> (valor 3, RFC 3032).</li>
<li>O roteador anterior entende "retire antes de me entregar".</li>
<li>O LER de saída faz uma consulta só, a do IP, em vez de duas.</li></ul>
<p>Para preservar a classe de tráfego até o fim, usa-se o <b>explicit null</b> (valor 0 no IPv4): o rótulo chega, e o LER de saída o retira.</p>
<p><b>Medido no EVE-NG</b> (Exemplo 8.4.2, IOL 15.5), no traceroute de um cliente ao outro:</p>
<pre class="cfg">10.1.1.1
10.0.1.2 [MPLS: Labels 17/20 Exp 0]
10.1.2.1 [MPLS: Label 20 Exp 0]
10.1.2.2</pre>
<p>O núcleo recebeu dois rótulos. O PE remoto (10.1.2.1) recebeu só o 20: o rótulo externo foi retirado no penúltimo salto.</p>`},
{t:"O que o MPLS permite",html:`<ul><li><b>VPN de camada 3 do provedor</b> (L3VPN): é o "serviço MPLS" que muitas empresas contratam. Cada cliente tem uma tabela separada nos roteadores do provedor, e endereços privados de clientes diferentes podem se repetir sem conflito.</li>
<li><b>Engenharia de tráfego:</b> caminhos diferentes do mínimo do IGP. No Exemplo 8.4.1, a voz pode seguir por R1–R2–R3 e os dados por R1–R4–R3.</li>
<li><b>Desvio rápido</b> (<i>fast reroute</i>): caminhos de reserva já calculados, ativados em dezenas de milissegundos.</li></ul>
<p><b>Dois mitos:</b></p>
<ul><li><b>"MPLS é mais rápido que IP."</b> O ganho na consulta deixou de importar com o repasse em hardware. O valor está nos serviços.</li>
<li><b>"O MPLS do provedor é cifrado."</b> A separação é lógica, não criptográfica. Dados sensíveis podem exigir IPsec por cima, entre os sites.</li></ul>`},
{t:"VRF, RD e RT",html:`<p>Os roteadores do provedor trocam rótulos com o <b>LDP</b> (<i>Label Distribution Protocol</i>) ou com extensões do IGP (<i>segment routing</i>). As rotas dos clientes viajam no <b>MP-BGP</b> (<i>Multiprotocol BGP</i>), o BGP estendido para levar outros tipos de rota.</p>
<p>O <b>PE</b> (<i>provider edge</i>) é o roteador do provedor que atende o cliente; o <b>CE</b> (<i>customer edge</i>) é o roteador do cliente ligado a ele.</p>
<ul><li><b>VRF</b> (<i>Virtual Routing and Forwarding</i>): uma tabela de roteamento separada dentro do PE, uma por cliente. A interface ligada ao cliente pertence à VRF dele.</li>
<li><b>RD</b> (<i>route distinguisher</i>, 8 bytes): vai na frente de cada rota do cliente. O 192.168.1.0/24 do cliente A e o do cliente B viram rotas diferentes. O RD <b>só torna as rotas únicas</b>. Formato comum: <i>ASN:número</i>, com o ASN do provedor.</li>
<li><b>RT</b> (<i>route target</i>): uma <b>community estendida</b> (RFC 4360). <span class="mono">export</span> marca as rotas que saem da VRF; <span class="mono">import</span> aceita as que chegam com aquele RT.</li></ul>
<p><b>Quem decide a VRF é o RT, não o RD.</b> No EVE-NG, os dois PEs usaram RDs diferentes (64500:101 e 64500:102) com o mesmo RT, e as filiais se alcançaram.</p>`},
{t:"Exemplo 8.4.2: a configuração",html:`<pre class="cfg">vrf definition CLIENTE-A
 rd 64500:101
 address-family ipv4
  route-target both 64500:101
interface g0/1
 vrf forwarding CLIENTE-A
 ip address 10.1.1.1 255.255.255.252
interface g0/0
 mpls ip
ip route vrf CLIENTE-A 192.168.10.0 255.255.255.0 10.1.1.2
router bgp 64500
 neighbor 10.255.0.12 remote-as 64500
 neighbor 10.255.0.12 update-source loopback0
 address-family vpnv4
  neighbor 10.255.0.12 activate
  neighbor 10.255.0.12 send-community extended
 address-family ipv4 vrf CLIENTE-A
  redistribute connected
  redistribute static</pre>
<ul><li><span class="mono">vrf forwarding</span> apaga o IP da interface. Medido: <span class="mono">% Interface Ethernet0/1 IPv4 disabled and address(es) removed due to enabling VRF CLIENTE-A</span>.</li>
<li><span class="mono">vrf definition</span> é a forma atual; a antiga, <span class="mono">ip vrf</span>, ainda aparece em livros.</li>
<li>Sem <span class="mono">send-community extended</span>, os RTs não viajam e nenhuma rota entra nas VRFs do outro lado.</li></ul>`},
{t:"Exemplo 8.4.2: a verificação",html:`<p>De baixo para cima, como medido no EVE-NG:</p>
<div class="tw"><table><tr><th>Comando</th><th>Medido</th></tr>
<tr><td class="mono">show mpls ldp neighbor</td><td class="mono">Peer LDP Ident: 10.255.0.13:0 … State: Oper</td></tr>
<tr><td class="mono">show mpls forwarding-table</td><td class="mono">18 17 10.255.0.12/32 … Et0/0 10.0.1.2</td></tr>
<tr><td class="mono">show bgp vpnv4 unicast all</td><td>RD 64500:101: <span class="mono">*&gt;i 192.168.20.0 10.255.0.12</span></td></tr>
<tr><td class="mono">show ip route vrf CLIENTE-A</td><td class="mono">B 192.168.20.0/24 [200/0] via 10.255.0.12</td></tr>
<tr><td class="mono">show ip route 192.168.20.0</td><td class="mono">% Network not in table</td></tr>
<tr><td class="mono">ping 10.1.1.2</td><td>falha (<span class="mono">....</span>)</td></tr>
<tr><td class="mono">ping vrf CLIENTE-A 10.1.1.2</td><td>5/5</td></tr></table></div>
<p>A rota do outro cliente só existe na VRF: a tabela global do PE não a conhece. Ela entra com AD 200, porque veio de um vizinho iBGP.</p>
<p>A primeira leitura do BGP, uns 40 s depois da configuração, ainda não tinha as rotas do outro PE; a de cerca de 1 min depois tinha. Se a VPN falhar, comece pelo LDP: sem rótulos no núcleo, o BGP pode estar certo e o tráfego não passar.</p>`},
{t:"Opções de WAN e a ponta do cliente",html:`<div class="tw"><table><tr><th>Opção</th><th>Pontos fortes</th><th>Cuidados</th></tr>
<tr><td><b>L3VPN MPLS</b></td><td>Qualidade e QoS contratadas; suporte do provedor</td><td>Custo; um provedor só</td></tr>
<tr><td><b>Metro Ethernet / L2VPN</b> (VPN de camada 2)</td><td>O cliente controla o roteamento</td><td>Camada 2 entre os sites; o cliente faz tudo</td></tr>
<tr><td><b>Internet + VPN IPsec</b></td><td>Custo baixo; qualquer provedor</td><td>Sem garantia de qualidade; MTU menor</td></tr>
<tr><td><b>SD-WAN</b></td><td>Vários links ao mesmo tempo; caminho por aplicação; gestão central</td><td>Controladora e licenças (aula 8.5)</td></tr></table></div>
<p><b>Na ponta do cliente:</b> o CE troca rotas com o PE por estáticas, OSPF ou BGP e não vê rótulos. Para o cliente, a WAN MPLS parece um grande roteador.</p>
<p><b>MTU:</b> cada rótulo acrescenta 4 bytes. Com dois, um pacote IP de 1500 B vira 1508 B no núcleo. O provedor dimensiona o núcleo para isso, e o cliente continua com 1500.</p>
<p><b>Contrato:</b> banda, classes de QoS e marcações aceitas, disponibilidade, tempo de reparo e o protocolo entre CE e PE.</p>`}];
