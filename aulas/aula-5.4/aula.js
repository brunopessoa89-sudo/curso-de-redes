/* Aula do professor — Aula 5.4. Uma seção por slide. Base: Aula 5.4 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5d.
   A escrita é a aula 5.2; o prefixo, a 5.3; o SLAAC e o DAD, as 5.5 e 5.6. */
window.AULA=[
{t:"A metade do host",html:`
<p>Na aula 5.3, os primeiros 64 bits do endereço eram a rede. Agora vem a outra metade: os <b>64 bits finais</b>, o <b>identificador de interface</b>, que distingue um equipamento de outro dentro da mesma LAN.</p>
<p>Esses 64 bits costumam vir de três lugares (num servidor DHCPv6, quem escolhe é o servidor, aula 5.6):</p>
<ul><li><b>do administrador</b>, escritos à mão (::1, ::10);</li><li><b>do MAC</b> da placa, por uma regra chamada EUI-64 modificado;</li><li><b>de um sorteio</b>, feito pelo próprio sistema operacional.</li></ul>
<p>Cada escolha tem consequências: facilidade de operação, rastreamento do aparelho, auditoria.</p>
<p class="muted">CCNA v2.0 1.4 (EUI-64 modificado).</p>`},
{t:"O EUI-64 modificado em três passos",html:`
<p><b>EUI-64</b> (identificador estendido único, de 64 bits; em inglês, <i>Extended Unique Identifier</i>) é um formato do IEEE. O IPv6 usa uma versão "modificada" para transformar o MAC de 48 bits num identificador de 64:</p>
<ol>
<li><b>Divida o MAC ao meio</b>: 24 bits do fabricante (o OUI, Módulo 2) e 24 bits da placa.</li>
<li><b>Insira <span class="mono">ff:fe</span> no meio</b>: 48 + 16 = 64 bits.</li>
<li><b>Inverta o 7º bit</b> do primeiro byte, o bit U/L (universal/local, Módulo 2).</li>
</ol>
<p>Contando da esquerda, o 7º bit do byte vale 2. Inverter esse bit é somar ou subtrair 2 do primeiro byte: 00 vira 02; 02 vira 00; c2 vira c0; aa vira a8.</p>
<p>O <span class="mono">ff:fe</span> no meio do identificador é a "impressão digital" do EUI-64: quem vê <span class="mono">…xxff:fexx…</span> nas posições do meio sabe que o identificador veio de um MAC.</p>`},
{t:"Exemplo 5.4.1 passo a passo",html:`
<p>MAC <span class="mono">00:00:5e:00:53:0a</span>:</p>
<ol>
<li>Dividir: <span class="mono">00:00:5e</span> | <span class="mono">00:53:0a</span>.</li>
<li>Inserir ff:fe: <span class="mono">00:00:5e:<b>ff:fe</b>:00:53:0a</span>.</li>
<li>Inverter o 7º bit do primeiro byte: <span class="mono">00</span> = 0000 00<b>0</b>0 → 0000 00<b>1</b>0 = <span class="mono">02</span>.</li>
<li>Agrupar de 4 em 4 dígitos: <span class="mono">0200:5eff:fe00:530a</span>, escrito <b><span class="mono">200:5eff:fe00:530a</span></b> (zeros à esquerda saem, aula 5.2).</li>
</ol>
<p>Com os prefixos:</p>
<ul><li>link-local: <span class="mono">fe80::200:5eff:fe00:530a</span>;</li><li>global na VLAN 10: <span class="mono">2001:db8:acad:10:200:5eff:fe00:530a</span>.</li></ul>
<p><b>O erro mais comum</b> é esquecer o passo 3 e escrever <span class="mono">0000:5eff…</span>: aí o identificador fica errado.</p>`},
{t:"Por que inverter o bit",html:`
<p>No MAC, o bit U/L = <b>0</b> quer dizer "atribuído pelo fabricante" (universal), e <b>1</b>, "administrado localmente".</p>
<p>No identificador EUI-64 do IPv6, o sentido foi <b>invertido</b>: 1 = universal. O motivo é prático: identificadores escritos à mão, como <span class="mono">::1</span> ou <span class="mono">::10</span>, têm esse bit em 0 e continuam curtos. Se o sentido fosse o do MAC, eles teriam de levar um 2 no começo.</p>
<p><b>Ideia errada que aparece até em livro:</b> "o MAC sempre tem o bit em 0, então o EUI-64 sempre o põe em 1". Não é assim. MACs administrados localmente têm o bit em 1, e a inversão o leva a 0:</p>
<ul><li><b>Exemplo 5.4.2:</b> MAC <span class="mono">02:00:5e:00:53:10</span> → <span class="mono">02</span> vira <span class="mono">00</span> → identificador <span class="mono">::5eff:fe00:5310</span> (com o prefixo, <span class="mono">2001:db8:acad:10:0:5eff:fe00:5310</span>).</li>
<li>O próprio exemplo do Silvério (p. 143), com o MAC <span class="mono">c200.185c.0000</span>, mostra isso: <span class="mono">c2</span> = 1100 00<b>1</b>0 vira <span class="mono">c0</span>.</li></ul>
<p>A regra é <b>inverter</b>, nunca "pôr em 1".</p>`},
{t:"O EUI-64 no IOS",html:`
<p>No roteador Cisco, o EUI-64 aparece em dois lugares:</p>
<ul>
<li><b>No link-local automático:</b> ao ligar o IPv6 numa interface, o IOS cria o link-local por EUI-64, a menos que você o fixe (como fe80::1).</li>
<li><b>No global, quando pedido:</b> <span class="mono">ipv6 address 2001:db8:acad:10::/64 eui-64</span>. Você dá só o prefixo; o roteador completa com o identificador.</li>
</ul>
<p>No <span class="mono">show ipv6 interface</span>, o endereço gerado assim aparece com a marca <b>[EUI]</b>. Exemplo do Silvério (p. 143), com o MAC <span class="mono">c200.185c.0000</span>:</p>
<pre class="mono" style="font-size:12px;white-space:pre-wrap">IPv6 is enabled, link-local address is FE80::C000:18FF:FE5C:0
Global unicast address(es):
  2001:1234:5678:ABCD:C000:18FF:FE5C:0, subnet is 2001:1234:5678:ABCD::/64 [EUI]</pre>
<p>Numa interface sem MAC, como uma serial, o roteador usa o MAC de outra interface dele (Silvério, p. 144).</p>`},
{t:"As quatro formas do identificador",html:`
<table><tr><th>Forma</th><th>Como é</th><th>Onde se usa</th></tr>
<tr><td>Manual</td><td>Escolhido pelo administrador (::1, ::10)</td><td>Roteadores, servidores, gateways</td></tr>
<tr><td>EUI-64 modificado</td><td>Derivado do MAC</td><td>Link-local dos equipamentos Cisco; ou com <span class="mono">eui-64</span> no comando</td></tr>
<tr><td>Aleatório estável (RFC 7217)</td><td>Fixo para cada rede, mas sem revelar o MAC</td><td>Sistemas operacionais atuais, no endereço "permanente"</td></tr>
<tr><td>Temporário (RFC 8981)</td><td>Muda de tempos em tempos</td><td>Computadores e celulares, nas conexões de saída</td></tr></table>
<p>O <b>aleatório estável</b> é calculado a partir do prefixo da rede e de um segredo do sistema: na mesma rede, sai sempre igual; em outra rede, sai diferente. O <b>temporário</b> é sorteado de novo periodicamente.</p>
<p>A RFC 8064 recomenda que, por padrão, o identificador <b>não</b> seja derivado do MAC.</p>`},
{t:"Privacidade: por que o MAC saiu do endereço",html:`
<p>Com o EUI-64, o identificador é o mesmo em qualquer rede: em casa, no trabalho, no café. Quem vê os endereços (um site, por exemplo) consegue reconhecer o mesmo aparelho em todos esses lugares, mesmo com o prefixo mudando. É rastreamento.</p>
<p>Por isso, os sistemas atuais usam identificadores aleatórios nos endereços globais. É normal ver num computador:</p>
<ul><li>um global <b>estável</b>;</li><li>um ou mais <b>temporários</b>, usados para abrir conexões;</li><li>o <b>link-local</b>.</li></ul>
<p>Foi o que o Lab 5.1 mostrou num Windows 11 real: um link-local, dois globais (um temporário) e dois ULA (um temporário). Nada mal configurado: é o comportamento esperado.</p>
<p><b>Exemplo 5.4.3</b> (saída ilustrativa): nenhum dos identificadores tem <span class="mono">ff:fe</span> no meio; são aleatórios. O <span class="mono">%12</span> no link-local é o índice da interface: como todo enlace usa fe80::/10, o sistema precisa saber por qual placa sair.</p>`},
{t:"A conta de volta, em saídas reais",html:`
<p>Para achar o MAC a partir de um identificador EUI-64, desfaça os passos: tire o <span class="mono">ff:fe</span> do meio e inverta de novo o 7º bit.</p>
<table><tr><th>Saída</th><th>Identificador</th><th>Primeiro byte</th><th>MAC</th></tr>
<tr><td>PC-B, Lab 5.2 (Packet Tracer)</td><td class="mono">230:f2ff:fe36:5135</td><td>02 → 00</td><td class="mono">00:30:f2:36:51:35</td></tr>
<tr><td>Roteador IOL (EVE-NG)</td><td class="mono">a8bb:ccff:fe00:7000</td><td>a8 → aa</td><td class="mono">aa:bb:cc:00:70:00</td></tr></table>
<ul>
<li>O MAC do PC-B é <b>confirmado</b> pela saída do Lab 5.3: o <span class="mono">show ipv6 dhcp binding</span> mostra o DUID (identificador único do DHCP; em inglês, <i>DHCP Unique Identifier</i>, aula 5.6) <span class="mono">00010001DD7C01EE<b>0030F2365135</b></span>, que termina no MAC.</li>
<li>No IOL, o MAC já tinha o bit U/L em 1; a inversão o levou a 0.</li>
<li>No mesmo Lab 5.3, o endereço que o PC-B recebeu do DHCPv6 (<span class="mono">…:27bf:c8b:e057:d2c4</span>) não tem ff:fe: não veio do MAC.</li>
</ul>
<p>Essa conta de volta é útil no dia a dia: um link-local EUI-64 na tabela de vizinhos já diz qual é a placa.</p>`},
{t:"Na prática: escolher a forma",html:`
<ul>
<li><b>Roteadores e servidores:</b> endereços manuais (::1 para o gateway, ::10 para o servidor) facilitam a operação, a documentação e as regras de firewall. Muitos administradores também fixam o link-local do gateway (fe80::1) em todas as VLANs, como no Lab 5.2: os hosts veem o mesmo gateway em toda parte.</li>
<li><b>Computadores e celulares:</b> deixe o sistema usar os aleatórios. Privacidade é o padrão, não a exceção.</li>
<li><b>Segurança e auditoria:</b> com endereços temporários, saber "quem usou qual IP às 14h" exige guardar, com hora, a tabela de vizinhos dos roteadores ou os registros do DHCPv6 (aula 5.6). Planeje isso antes de precisar.</li>
<li><b>Troubleshooting:</b> um identificador com ff:fe no meio aponta direto para a placa; um aleatório, não. Saber a diferença poupa tempo.</li>
</ul>`}
];
