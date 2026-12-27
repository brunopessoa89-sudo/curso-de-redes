/* Aula do professor — Aula 5.5. Uma seção por slide. Base: Aula 5.5 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5e.
   Multicast e solicited-node: aula 5.2. Identificador e MAC: 5.4. Flags M e O e SLAAC: 5.6. RA guard: Módulo 12. */
window.AULA=[
{t:"Adeus, ARP",html:`
<p>No IPv4, o ARP (aula 2.4) descobre o MAC de um vizinho com um broadcast. O IPv6 não tem broadcast (aula 5.2) e não tem ARP.</p>
<p>No lugar, entra o <b>NDP</b> (protocolo de descoberta de vizinhos; em inglês, <i>Neighbor Discovery Protocol</i>, RFC 4861): um conjunto de mensagens <b>ICMPv6</b> que faz o papel do ARP e mais:</p>
<ul><li>achar os roteadores do enlace;</li><li>anunciar os prefixos e como os hosts devem se configurar;</li><li>detectar endereços duplicados;</li><li>avisar o host de um caminho melhor.</li></ul>
<p><b>Por que importa:</b> quando "o IPv6 não funciona", a causa costuma estar no NDP — o roteador não anuncia, o firewall bloqueia o ICMPv6, ou há um anúncio falso na rede.</p>
<p class="muted">CCNA v2.0 1.4.</p>`},
{t:"As cinco mensagens",html:`
<table><tr><th>Tipo</th><th>Mensagem</th><th>De → para</th><th>Pergunta ou resposta</th></tr>
<tr><td>133</td><td>RS (solicitação de roteador)</td><td>Host → ff02::2</td><td>"Há algum roteador aqui?"</td></tr>
<tr><td>134</td><td>RA (anúncio de roteador)</td><td>Roteador → ff02::1</td><td>"Sou roteador; o prefixo é tal; configure-se assim"</td></tr>
<tr><td>135</td><td>NS (solicitação de vizinho)</td><td>Host → solicited-node do alvo</td><td>"Quem tem este endereço? Qual é o seu MAC?"</td></tr>
<tr><td>136</td><td>NA (anúncio de vizinho)</td><td>Alvo → quem perguntou</td><td>"Sou eu, este é o meu MAC"</td></tr>
<tr><td>137</td><td>Redirect</td><td>Roteador → host</td><td>"Para esse destino, use outro roteador"</td></tr></table>
<p>Um jeito de lembrar: são dois pares de pergunta e resposta — <b>RS/RA</b> com os roteadores, <b>NS/NA</b> entre vizinhos — e o Redirect, que já apareceu no IPv4 (aula 4.8).</p>
<p>Os nomes em inglês são os que aparecem no Wireshark: <i>Router Solicitation</i>, <i>Router Advertisement</i>, <i>Neighbor Solicitation</i>, <i>Neighbor Advertisement</i>.</p>`},
{t:"O que o RA traz",html:`
<p>O RA é a mensagem mais importante do NDP. Ele informa:</p>
<ul>
<li>o(s) <b>prefixo(s)</b> da rede e o tamanho (/64);</li>
<li>se o host pode se <b>autoconfigurar</b> com aquele prefixo (flag A);</li>
<li>se deve procurar um servidor DHCPv6 (flags <b>M</b> e <b>O</b>, aula 5.6);</li>
<li>o <b>MTU</b> do enlace;</li>
<li>a <b>vida do roteador</b>: por quanto tempo ele quer ser usado como gateway.</li>
</ul>
<p><b>A regra de ouro:</b> o gateway padrão do host IPv6 é o <b>endereço link-local de origem do RA</b>. Por isso o gateway que o <span class="mono">ipconfig</span> mostra é um fe80:: — no Lab 5.1, <span class="mono">fe80::1%13</span>.</p>
<p><b>Vida do roteador 0:</b> o aparelho anuncia prefixos, mas <b>não</b> se oferece como gateway. No Lab 5.1, um segundo aparelho da casa fazia isso, com um prefixo ULA próprio. Não era ataque.</p>`},
{t:"Resolução de endereço com o solicited-node",html:`
<p>Em vez de perguntar a todos, o NS vai a um grupo pequeno: o <b>solicited-node</b> do endereço procurado, <span class="mono">ff02::1:ff</span> + os <b>últimos 24 bits</b> do alvo (aula 5.2).</p>
<p><b>Exemplo 5.5.1:</b> o PC 2001:db8:acad:10::50 quer falar com o servidor 2001:db8:acad:10:200:5eff:fe00:<b>530a</b>, no mesmo enlace.</p>
<ol>
<li>Últimos 24 bits do alvo: <span class="mono">00:530a</span> → grupo <b class="mono">ff02::1:ff00:530a</b>.</li>
<li>MAC de destino do quadro: <b class="mono">33:33:ff:00:53:0a</b> — no Ethernet, multicast IPv6 vira 33:33 + os últimos 32 bits do grupo (RFC 2464).</li>
<li>O PC envia o NS a esse grupo.</li>
<li>Só as placas inscritas nesse MAC (o servidor, e talvez algum outro com o mesmo final) aceitam o quadro; as demais descartam cedo.</li>
<li>O servidor responde com um NA em <b>unicast</b>, com o seu MAC. Os dois atualizam a tabela de vizinhos.</li>
</ol>
<p>Comparado ao ARP, ninguém mais é incomodado: o broadcast perguntava a todos.</p>`},
{t:"DAD: o endereço já é de alguém?",html:`
<p>Antes de usar um endereço novo, o host verifica se alguém já o tem. É a <b>DAD</b> (detecção de endereço duplicado; em inglês, <i>Duplicate Address Detection</i>, RFC 4862):</p>
<ol><li>O host envia um NS perguntando pelo próprio endereço candidato.</li><li>A origem desse NS é <b class="mono">::</b> (não especificado): ele ainda não pode usar o endereço.</li><li>O destino é o solicited-node do candidato.</li><li>Se alguém responder com um NA, o endereço está em uso e <b>não</b> é adotado. Sem resposta, o host passa a usá-lo.</li></ol>
<p>A captura do Lab 5.1 mostrou exatamente isso: um aparelho que entrou na rede mandou um NS de <span class="mono">::</span> para <span class="mono">ff02::1:ffxx:xxxx</span>, com MAC de destino <span class="mono">33:33:ff:…</span>.</p>
<p>Repare: a mesma mensagem NS serve para duas coisas. Quem lê a captura diferencia pela <b>origem</b>: <span class="mono">::</span> é DAD; um endereço de verdade é resolução.</p>`},
{t:"A tabela de vizinhos e os estados",html:`
<p>O resultado do NS/NA fica na tabela de vizinhos, o equivalente à tabela ARP:</p>
<table><tr><th>Sistema</th><th>Comando</th></tr><tr><td>Windows</td><td class="mono">netsh interface ipv6 show neighbors</td></tr><tr><td>Linux</td><td class="mono">ip -6 neigh</td></tr><tr><td>macOS</td><td class="mono">ndp -a</td></tr><tr><td>Cisco IOS</td><td class="mono">show ipv6 neighbors</td></tr></table>
<p><b>Estados</b> mais vistos:</p>
<ul><li><b>INCMP</b>: NS enviado, esperando o NA.</li><li><b>REACH</b>: confirmado há pouco.</li><li><b>STALE</b>: sem confirmação recente. <b>Não é erro</b>: será verificado no próximo uso.</li><li><b>DELAY</b> e <b>PROBE</b>: em verificação.</li></ul>
<p>No Lab 5.2 (Packet Tracer), o <span class="mono">show ipv6 neighbors</span> do R1 mostrou o PC-A e o R2 duas vezes cada um — pelo global e pelo link-local, com o mesmo MAC — todos em REACH.</p>`},
{t:"O NS também vai em unicast",html:`
<p>Para <b>descobrir</b> um MAC, o NS vai ao grupo solicited-node. Mas, para <b>confirmar</b> que um vizinho já conhecido continua lá, não há por que perguntar a um grupo: o NS vai direto ao endereço e ao MAC dele, em <b>unicast</b>.</p>
<p>Essa verificação se chama <b>NUD</b> (detecção de vizinho inalcançável; em inglês, <i>Neighbor Unreachability Detection</i>; RFC 4861, seção 7.3). É ela que faz a entrada passar de STALE, por DELAY e PROBE, de volta a REACH — ou ser apagada, se o vizinho não responder.</p>
<p><b>No Lab 5.1:</b> com o gateway em <span class="mono">Stale</span>, o <span class="mono">ping -6 fe80::1%13</span> respondeu 3 de 3, e o próprio gateway confirmou o PC com um NS unicast; o PC respondeu com NA.</p>
<p>Na captura, portanto, um NS com destino unicast não é estranho: é manutenção da tabela.</p>`},
{t:"Riscos e erros comuns",html:`
<p>Como o ARP, o NDP <b>não tem autenticação</b>:</p>
<ul><li>um <b>RA falso</b> — de um atacante, ou de um roteador doméstico ligado na rede da empresa — pode virar o gateway de todos os hosts;</li><li>um <b>NA falso</b> desvia o tráfego de um host.</li></ul>
<p>As defesas, como o <b>RA guard</b> no switch (tópico 4.7 do CCNA v2.0), estão no Módulo 12.</p>
<p><b>Dois erros comuns:</b></p>
<ul>
<li><b>"Sem RA, configuro o gateway por DHCPv6."</b> O DHCPv6 <b>não entrega gateway padrão</b>. O gateway vem do RA ou de configuração manual.</li>
<li><b>"Bloquear ICMPv6 no firewall interno é seguro."</b> Bloqueia o NDP e quebra o IPv6 local. No IPv6, o ICMP não é opcional.</li>
</ul>`},
{t:"Na prática",html:`
<ul>
<li><b>NOC:</b> comparar o número de entradas na tabela de vizinhos de um roteador de acesso com o de entradas ARP mostra quantos hosts estão de fato usando IPv6.</li>
<li><b>Suporte:</b> um host com gateway IPv6 "estranho" — um link-local que não é o do roteador da VLAN — indica um RA não autorizado. Confira a origem dos RAs numa captura.</li>
<li><b>Wireshark:</b> o filtro <span class="mono">icmpv6.type == 134</span> mostra só os RAs; <span class="mono">icmpv6.type == 135</span>, os NS. A origem do NS diz se é DAD (::) ou resolução.</li>
<li><b>Ordem de diagnóstico:</b> 1) o host tem link-local? 2) recebeu RA? 3) o gateway é o fe80 esperado? 4) a tabela de vizinhos tem o gateway?</li>
</ul>
<p>A captura completa do Lab 5.1 está na aba de prática.</p>`}
];
