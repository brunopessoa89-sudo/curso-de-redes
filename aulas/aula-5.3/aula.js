/* Aula do professor — Aula 5.3. Uma seção por slide. Base: Aula 5.3 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5c.
   A escrita e os tipos são a aula 5.2; o identificador de interface, a 5.4; o SLAAC, a 5.6. */
window.AULA=[
{t:"Organizar, não economizar",html:`
<p>No IPv4 (aula 4.4), planejar era espremer: VLSM, máscaras justas, cada endereço contado. No IPv6, isso acabou. Uma única LAN tem 2⁶⁴ endereços, e uma empresa recebe dezenas de milhares de LANs.</p>
<p>O problema passa a ser outro: <b>organizar</b>. Um bom plano:</p>
<ul><li>usa fronteiras fáceis de ler, que qualquer técnico entende olhando o endereço;</li><li>agrupa o que tem a mesma função, para que rotas e regras de firewall fiquem curtas;</li><li>deixa espaço para crescer sem refazer nada.</li></ul>
<p>Um plano IPv6 mal feito não falta endereço; ele deixa as tabelas de roteamento e as regras de firewall ilegíveis por anos.</p>
<p class="muted">CCNA v2.0 1.4 (tamanho de prefixo).</p>`},
{t:"A estrutura de um endereço global",html:`
<p>Um endereço global típico de empresa se divide em três partes:</p>
<p class="mono" style="font-size:13px">| 48 bits: prefixo do site | 16 bits: sub-rede | 64 bits: identificador |<br>&nbsp;&nbsp;2001:db8:acad&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: 0010&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: 0000:0000:0000:0001</p>
<ul>
<li><b>Prefixo do site</b> (os 3 primeiros grupos): vem do provedor ou do registro. A organização não escolhe.</li>
<li><b>Sub-rede</b> (o 4º grupo): a organização escolhe. 16 bits = 65.536 sub-redes.</li>
<li><b>Identificador de interface</b> (os 4 últimos grupos): do host (aula 5.4).</li>
</ul>
<p>Os 3 primeiros bits de todo global são <b>001</b> — por isso ele começa com 2 ou 3 (aula 5.2). A RFC 3587 e o Silvério (p. 141) desenham o mesmo formato como 001 + prefixo global de roteamento (45 bits) + sub-rede (16) + identificador (64). É a mesma coisa: os 48 bits do site já incluem o 001.</p>`},
{t:"Por que toda LAN é /64",html:`
<p>A regra prática é simples: <b>toda LAN é /64</b>, mesmo com três hosts.</p>
<p>O motivo: a autoconfiguração (SLAAC, aula 5.6) e outros mecanismos pressupõem um identificador de interface de <b>64 bits</b> (RFC 4291). O host monta o próprio endereço juntando o /64 anunciado pelo roteador com 64 bits que ele mesmo gera. Numa LAN /80 ou /123, sobram menos bits, e o SLAAC deixa de funcionar.</p>
<p><b>O erro clássico</b>, que vem do hábito do IPv4: "uma LAN de 20 hosts deve ser /123 para não desperdiçar". Quebra o SLAAC e não economiza nada que importe — um /48 tem 65.536 LANs de /64.</p>
<p><b>A exceção</b> são os enlaces entre roteadores, que não usam SLAAC: ali vale /64 ou <b>/127</b> (RFC 6164), dois endereços, como o /30 ou /31 do IPv4. E as loopbacks dos roteadores usam <b>/128</b>, um único endereço.</p>`},
{t:"Quanto cabe e quem recebe o quê",html:`
<p>A conta é sempre a mesma: um prefixo /A contém 2<sup>(B − A)</sup> prefixos /B.</p>
<table><tr><th>Bloco</th><th>Quantos /64</th></tr><tr><td>/64</td><td>1</td></tr><tr><td>/60</td><td>16</td></tr><tr><td>/56</td><td>256</td></tr><tr><td>/52</td><td>4.096</td></tr><tr><td>/48</td><td>65.536</td></tr></table>
<p><b>Práticas comuns</b> (documento RIPE-690, da comunidade de operadores europeia, e RFC 6177):</p>
<ul><li><b>empresas:</b> um /48 por site;</li><li><b>residências:</b> de /56 a /48;</li><li><b>enlaces ponto a ponto:</b> /64 ou /127.</li></ul>
<p><b>A distribuição</b> segue o caminho do IPv4 (Módulo 4): a IANA entrega blocos aos RIRs (registros regionais; na América Latina, o LACNIC, com o NIC.br como registro nacional), que entregam aos provedores, que entregam aos clientes.</p>
<p>Com um /56, o roteador de casa pode criar várias redes (convidados, dispositivos de IoT) sem NAT, cada uma com o seu /64.</p>`},
{t:"Planejar em fronteiras de dígito",html:`
<p>Cada dígito hexadecimal vale 4 bits (aula 5.2). Prefixos múltiplos de 4 — <b>/48, /52, /56, /60, /64</b> — terminam num dígito inteiro e ficam legíveis a olho nu.</p>
<p>Exemplo: dentro de <span class="mono">2001:db8:acad::/48</span>, o /52 <span class="mono">2001:db8:acad:<b>1</b>000::/52</span> contém todas as sub-redes de <span class="mono">…:1000::</span> a <span class="mono">…:1fff::</span>. Basta olhar o primeiro dígito do 4º grupo.</p>
<p>Com isso, dá para reservar faixas por função ou por prédio: tudo que começa com 1 é do prédio A, com 2 é do prédio B, com f é infraestrutura. Uma regra de firewall ou uma rota resumida cobre a faixa inteira com um só prefixo.</p>
<p><b>Convenção legível:</b> muitos planos repetem o número da VLAN na sub-rede: VLAN 10 → <span class="mono">2001:db8:acad:<b>10</b>::/64</span>. Atenção: esse "10" é <b>hexadecimal</b> (16 em decimal). Cabe sempre num /48: as VLANs vão até 4094 e, por só terem algarismos de 0 a 9, nunca caem nas faixas que começam com f, reservadas à infraestrutura. Mas, se o plano também separa por prédio (1000::/52, 2000::/52), as VLANs de 1000 em diante cairiam nessas faixas: escolha uma das duas convenções.</p>`},
{t:"Calcular o prefixo de um endereço",html:`
<p>O método é o mesmo do IPv4 (aula 4.3), mas por dígitos hexadecimais:</p>
<ol><li>Ache o grupo onde o prefixo termina. Cada grupo cobre 16 bits: o 4º grupo, por exemplo, cobre os bits 49 a 64.</li><li>Mantenha os dígitos inteiros cobertos pelo prefixo e zere o resto.</li></ol>
<p><b>Exemplo 5.3.2</b>, com o endereço <span class="mono">2001:db8:acad:12ab::7</span>:</p>
<table><tr><th>Prefixo</th><th>Dígitos mantidos no 4º grupo</th><th>Resultado</th></tr>
<tr><td>/64</td><td>4 (o grupo inteiro)</td><td>2001:db8:acad:12ab::/64</td></tr>
<tr><td>/60</td><td>3 (60 − 48 = 12 bits)</td><td>2001:db8:acad:12a0::/60</td></tr>
<tr><td>/56</td><td>2</td><td>2001:db8:acad:1200::/56</td></tr>
<tr><td>/52</td><td>1</td><td>2001:db8:acad:1000::/52</td></tr>
<tr><td>/48</td><td>0</td><td>2001:db8:acad::/48</td></tr></table>
<p>Cuidado com a abreviação no fim: <span class="mono">12a0::/60</span> mantém o 0 do grupo; só os grupos inteiros de zero viram ::.</p>`},
{t:"Quando o prefixo cai no meio de um dígito",html:`
<p>Se o prefixo não é múltiplo de 4, um dígito fica dividido, e é preciso abri-lo em binário, como no IPv4. Exemplo do Silvério (pp. 137–139), adaptado ao prefixo de documentação: <span class="mono">2001:db8:abcd:<b>5678</b>:9877:3322:5541:aabb/53</span>.</p>
<ol>
<li>/53 termina no 4º grupo (bits 49 a 64): o prefixo pega 53 − 48 = <b>5 bits</b> dele — um dígito inteiro e mais 1 bit do seguinte.</li>
<li>Em binário: 5 = <b>0101</b>, 6 = <b>0</b>110.</li>
<li>Mantenha os 5 bits e zere o resto: 0101 <b>0</b>000 0000 0000 = <b>5000</b>.</li>
<li>Prefixo: <span class="mono">2001:db8:abcd:5000::/53</span>.</li>
</ol>
<p>Os 11 bits livres do grupo vão de 000 0000 0000 a 111 1111 1111: a rede cobre de <span class="mono">…:5000::</span> a <span class="mono">…:57ff:ffff:ffff:ffff:ffff</span>.</p>
<p>Dá trabalho — e é exatamente por isso que um bom plano usa fronteiras de dígito. Um /53 só aparece quando alguém herda um plano ruim ou numa questão de prova.</p>`},
{t:"Um plano de site",html:`
<p><b>Exemplo 5.3.1</b>, com o bloco <span class="mono">2001:db8:acad::/48</span>:</p>
<table><tr><th>Uso</th><th>Prefixo</th></tr>
<tr><td>VLAN 10 — usuários</td><td>2001:db8:acad:10::/64</td></tr><tr><td>VLAN 20 — voz</td><td>2001:db8:acad:20::/64</td></tr>
<tr><td>VLAN 30 — impressoras</td><td>2001:db8:acad:30::/64</td></tr><tr><td>VLAN 99 — gerência</td><td>2001:db8:acad:99::/64</td></tr>
<tr><td>Enlaces ponto a ponto</td><td>2001:db8:acad:f000::/56, um /64 (ou /127) por enlace</td></tr>
<tr><td>Loopbacks dos roteadores</td><td>2001:db8:acad:ffff::/64, um /128 por roteador</td></tr></table>
<p><b>As decisões:</b></p>
<ul><li>os números das sub-redes repetem os das VLANs;</li><li>a infraestrutura fica no fim do bloco (f000 e ffff), longe dos usuários: uma regra de firewall para "toda a infraestrutura" é um prefixo só;</li><li>sobram dezenas de milhares de /64 para crescer.</li></ul>
<p>O Lab 5.2 usa a mesma lógica num tamanho menor: LAN-A em :1::/64, LAN-B em :2::/64, o enlace R1–R2 em :12::/64, e o provedor só precisa de uma rota para o /48 inteiro.</p>`},
{t:"ULA, erros comuns e o trabalho real",html:`
<p><b>Três ideias erradas:</b></p>
<ul>
<li><b>"/123 para não desperdiçar."</b> Quebra o SLAAC; use /64 nas LANs.</li>
<li><b>"O ULA substitui o global."</b> O ULA (aula 5.2) é opcional e interno. Para a Internet, o host precisa de um global.</li>
<li><b>"Vou usar um ULA fácil, como fd00::/48 ou fd00:cafe::/48."</b> Depois de fd vêm 40 bits que a RFC 4193 manda <b>sortear</b>. Com um número "bonito", duas redes que se juntem (fusão de empresas, VPN entre parceiros) tendem a ter o mesmo prefixo. Sorteie uma vez e use o /48 resultante, como fdd8:fc20:eba2::/48.</li>
</ul>
<p><b>No trabalho real:</b></p>
<ul>
<li><b>Empresa:</b> pedir um /48 por site ao provedor, ou um bloco próprio ao registro (para não depender de um provedor), é decisão de projeto, tomada <b>antes</b> da implantação.</li>
<li><b>Provedor:</b> entregar /56 às residências permite várias redes internas sem NAT.</li>
</ul>`}
];
