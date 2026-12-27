/* Aula do professor — Aula 8.6. Uma seção por slide. Base: Aula 8.6 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8f, e a ficha do Lab 8.3 (Packet Tracer 9.0.1, 04/12/2026).
   ECMP por fluxo e custo do OSPF (aula 7.2), STP (Módulo 3), MTU (Módulo 6), overlay e underlay (aula 8.5) já foram apresentados. */
window.AULA=[
{t:"Leste-oeste e norte-sul",html:`<p>Num datacenter, o tráfego que <b>entra e sai</b> (de usuários e da Internet) se chama <b>norte-sul</b>. O tráfego <b>entre servidores</b> se chama <b>leste-oeste</b>.</p>
<p>Um único pedido de um usuário pode gerar várias consultas internas: banco de dados, cache, autenticação. Por isso o leste-oeste passou a ser maior que o norte-sul, e as arquiteturas mudaram para oferecer muitos caminhos iguais entre quaisquer dois servidores.</p>
<p>Os elementos da rede:</p>
<ul><li>servidores em racks, cada rack com o seu switch de topo (<b>ToR</b>, <i>top of rack</i>);</li>
<li>switches de agregação, que no leaf-spine se chamam <b>spines</b>;</li>
<li>roteadores de borda, para a WAN e a Internet;</li>
<li><b>balanceadores de carga</b>, que distribuem as requisições entre servidores e tiram de serviço os que falham (aula 8.5).</li></ul>
<p class="muted">CCNA v2.0 2.1 (camada 3, ECMP); VXLAN e EVPN vão além do CCNA.</p>`},
{t:"Hierárquica × leaf-spine",html:`<p>Na arquitetura <b>hierárquica</b> (acesso, agregação, núcleo), cada switch de acesso liga a um par de agregações. Os caminhos entre racks variam, e o STP (Módulo 3) bloqueia parte das ligações redundantes.</p>
<p>Na <b>leaf-spine</b>, cada leaf (o ToR) liga a <b>todos</b> os spines, e os spines não se ligam entre si. Consequências:</p>
<ul><li>entre dois racks quaisquer, sempre <b>2 saltos</b>: leaf → spine → leaf;</li>
<li>há tantos caminhos iguais quantos spines, e o <b>ECMP</b> os usa ao mesmo tempo, até o limite configurado;</li>
<li>para ganhar banda, acrescentam-se spines; para ganhar portas, leaves.</li></ul>
<p>O nome técnico é rede <b>Clos</b>, de Charles Clos, que em 1953 descreveu redes de comutação em estágios para centrais telefônicas. O princípio vale com dois spines e poucos leaves: não é só para datacenters enormes.</p>`},
{t:"Sobreassinatura",html:`<p>A <b>sobreassinatura</b> é a razão entre a banda que os servidores de um rack podem gerar e a banda dos uplinks do rack.</p>
<p><b>Exemplo 8.6.1:</b> 40 servidores de 25 Gb/s geram até 1000 Gb/s; os uplinks são 4 × 100 Gb/s = 400 Gb/s. Sobreassinatura = 1000 ÷ 400 = <b>2,5 : 1</b>.</p>
<p><b>1 : 1</b> significa que todos os servidores podem transmitir ao mesmo tempo para fora do rack sem congestionar. Valores maiores são comuns e aceitáveis: nem todos os servidores transmitem ao máximo ao mesmo tempo.</p>
<p>Sobreassinatura não é defeito de projeto. É uma escolha de custo, baseada no tráfego real.</p>`},
{t:"Dimensionando",html:`<p><b>Exemplo 8.6.2:</b></p>
<ul><li><b>Leaf:</b> 48 portas de 25 Gb/s para servidores e 6 uplinks de 100 Gb/s. Sobreassinatura = 1200 ÷ 600 = <b>2 : 1</b>. Com 6 uplinks, a rede pode ter até 6 spines.</li>
<li><b>Spine:</b> 32 portas. Cada leaf usa uma porta de cada spine, então cabem até <b>32 leaves</b>: 32 × 48 = <b>1536 servidores</b>.</li>
<li><b>Enlaces leaf–spine:</b> leaves × spines = 32 × 6 = 192, cada um uma sub-rede roteada.</li>
<li><b>Falha de um spine:</b> cada leaf perde 1 dos 6 uplinks. A banda cai para 500 Gb/s, e a sobreassinatura sobe para 1200 ÷ 500 = 2,4 : 1.</li></ul>
<p>Quem limita o número de leaves é o número de portas do spine. Quem limita o número de spines é o número de uplinks do leaf.</p>`},
{t:"Camada 3 até o leaf",html:`<p>Nas redes leaf-spine modernas, os enlaces leaf–spine são <b>roteados</b> (OSPF, IS-IS ou BGP, Módulo 7). Não há STP entre leaves e spines, e nenhum enlace fica bloqueado.</p>
<p>Como todos os caminhos entre dois leaves têm o mesmo custo, o ECMP os usa juntos, escolhendo o caminho <b>por fluxo</b>, a partir de um cálculo sobre endereços e portas (aula 7.2). Assim, os segmentos TCP de uma conexão não chegam fora de ordem (Módulo 9).</p>
<p>A RFC 7938 descreve o uso de BGP nesse papel em datacenters de grande escala. No laboratório do curso, com poucos equipamentos, o OSPF basta.</p>`},
{t:"Lab 8.3 medido",html:`<p>Packet Tracer 9.0.1: 2 spines e 3 leaves, OSPF com enlaces ponto a ponto. No L1:</p>
<pre class="cfg">10.102.0.0 [110/3] via 10.0.0.1,  GigabitEthernet0/0
           [110/3] via 10.0.0.13, GigabitEthernet0/1</pre>
<p>A LAN do L2 aparece por <b>dois próximos saltos</b> (S1 e S2) com o mesmo custo: 1 + 1 + 1 = 3. O mesmo vale para a LAN do L3.</p>
<ul><li><b>S1 desligado:</b> o vizinho cai (<span class="mono">FULL to DOWN</span>) e fica um próximo salto só, <span class="mono">via 10.0.0.13</span>. O ping para a LAN do L2 continua 5/5.</li>
<li><b>S1 religado:</b> cerca de 20 s depois, os dois saltos voltam.</li>
<li><b><span class="mono">bandwidth 10000</span> na G0/1 do L1:</b> o custo daquele enlace muda e todas as rotas passam só pelo S1.</li>
<li><b>Traceroute:</b> o 2º salto respondeu com o endereço do L2 voltado ao S1, embora a ida tenha passado pelo S2. Com ECMP, a resposta pode voltar pelo outro caminho.</li></ul>`},
{t:"Fluxos grandes",html:`<p>Como o ECMP escolhe o caminho por fluxo, um único fluxo muito grande (um backup, uma replicação) fica preso a um só spine.</p>
<p>Dois fluxos grandes podem cair no mesmo spine e congestioná-lo, enquanto os outros ficam livres. Na média, a rede parece folgada.</p>
<p>Por isso, na operação, monitore a utilização <b>por spine</b> (e por enlace), não só a média. O problema só aparece olhando cada caminho.</p>
<p>Acrescentar spines aumenta a banda total, mas não acelera um fluxo sozinho: ele continua limitado a um enlace.</p>`},
{t:"VXLAN, VNI e EVPN",html:`<p>Máquinas virtuais que mudam de servidor (aula 8.7) às vezes precisam manter o mesmo endereço e a mesma VLAN em outro rack. Mas a rede entre os racks é roteada.</p>
<p>A solução é um <b>overlay</b> (aula 8.5): o <b>VXLAN</b> encapsula o quadro Ethernet inteiro em UDP, porta <b>4789</b>, e o leva pela rede roteada (o underlay).</p>
<ul><li>O equipamento que encapsula e desencapsula é o <b>VTEP</b> (<i>VXLAN Tunnel End Point</i>), em geral o leaf.</li>
<li>Cada segmento tem um <b>VNI</b> (<i>VXLAN Network Identifier</i>) de 24 bits: cerca de 16 milhões de segmentos, contra 4094 VLANs.</li>
<li>O <b>EVPN</b> (<i>Ethernet VPN</i>) usa o BGP para distribuir entre os leaves quais MACs e IPs estão atrás de cada VTEP.</li></ul>
<p class="muted">VXLAN e EVPN vão além do CCNA; aqui fica a ideia.</p>`},
{t:"Custo do encapsulamento",html:`<p>O VXLAN acrescenta <b>50 bytes</b> ao pacote do servidor: o cabeçalho Ethernet interno (14), o VXLAN (8), o UDP (8) e o IP externo (20). Com IPv6 externo são mais 20; com tag 802.1Q no quadro interno, mais 4.</p>
<p>Para os servidores continuarem com MTU 1500, o underlay precisa de MTU de pelo menos <b>1550</b>. Na prática, usa-se 9000 ou mais (Módulo 6).</p>
<p>A RFC 7348 proíbe o VTEP de fragmentar o pacote VXLAN. Se o underlay não comporta, os pacotes grandes se perdem e os pequenos passam: o ping comum funciona, a transferência grande trava.</p>
<p><b>Na prática:</b> mesmo uma sala de servidores pequena ganha com dois switches de núcleo roteados e ECMP. Isso evita os bloqueios do STP e facilita o crescimento.</p>`}];
