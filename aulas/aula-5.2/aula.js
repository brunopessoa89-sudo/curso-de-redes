/* Aula do professor — Aula 5.2. Uma seção por slide. Base: Aula 5.2 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5b.
   O planejamento e o cálculo de prefixos são a aula 5.3; o identificador de interface (EUI-64), a 5.4; o solicited-node no NDP, a 5.5. */
window.AULA=[
{t:"Um endereço, várias escritas",html:`
<p>Estes dois textos são <b>o mesmo endereço</b>:</p>
<p class="mono">2001:0db8:0000:0000:0000:ff00:0042:8329<br>2001:db8::ff00:42:8329</p>
<p>O IPv6 tem 128 bits, quatro vezes o IPv4. Escrito por extenso, fica longo demais para digitar, ler ao telefone ou procurar num log. Por isso existem regras para encurtar — e regras para que todo mundo encurte <b>do mesmo jeito</b>.</p>
<p>Nesta aula: ler e escrever os dígitos hexadecimais, abreviar e expandir pelas regras da RFC 5952 e reconhecer o <b>tipo</b> de um endereço só pelo começo dele. É a base de tudo o que vem no módulo: num <code>show ipv6 interface</code>, um roteador mostra vários endereços ao mesmo tempo, e saber qual é qual evita erro de configuração.</p>
<p class="muted">CCST 2.3 · CCNA v2.0 1.4.</p>`},
{t:"Hexadecimal em um minuto",html:`
<p>O IPv6 é escrito em <b>base 16</b> (hexadecimal): depois do 9 vêm A (10), B (11), C (12), D (13), E (14) e F (15).</p>
<p>A vantagem é uma só e decisiva: <b>cada dígito hexadecimal vale exatamente 4 bits</b> (um <i>nibble</i>, meio byte). A conversão é por tabela, sem conta:</p>
<table><tr><th>Hex</th><th>Bits</th><th>Hex</th><th>Bits</th><th>Hex</th><th>Bits</th><th>Hex</th><th>Bits</th></tr>
<tr><td>0</td><td>0000</td><td>4</td><td>0100</td><td>8</td><td>1000</td><td>C</td><td>1100</td></tr>
<tr><td>1</td><td>0001</td><td>5</td><td>0101</td><td>9</td><td>1001</td><td>D</td><td>1101</td></tr>
<tr><td>2</td><td>0010</td><td>6</td><td>0110</td><td>A</td><td>1010</td><td>E</td><td>1110</td></tr>
<tr><td>3</td><td>0011</td><td>7</td><td>0111</td><td>B</td><td>1011</td><td>F</td><td>1111</td></tr></table>
<p>Para converter um byte decimal: escreva em binário (aula 4.2), corte em duas metades de 4 bits e troque cada metade pelo dígito. Exemplos do Silvério (pp. 134–136): 118 = 0111 0110 = <b>76</b>; 206 = 1100 1110 = <b>CE</b>; 255 = 1111 1111 = <b>FF</b>.</p>
<p>Quando é preciso deixar claro que o número é hexadecimal, escreve-se <span class="mono">0x76</span>. Você já viu esses dígitos no MAC (Módulo 2): 12 dígitos × 4 bits = 48 bits.</p>`},
{t:"Oito grupos de 16 bits",html:`
<p>O endereço IPv6 completo tem <b>8 grupos de 4 dígitos</b>, separados por dois-pontos:</p>
<p class="mono">2001:0db8:acad:0001:0000:0000:0000:0010</p>
<p>Cada grupo: 4 dígitos × 4 bits = <b>16 bits</b> (alguns autores chamam de <i>hexteto</i>). Oito grupos × 16 = 128 bits.</p>
<p>O <b>prefixo</b> usa a mesma notação de barra do IPv4: <span class="mono">2001:db8:acad:1::/64</span> diz que os 64 primeiros bits são a rede — os quatro primeiros grupos. Não há máscara decimal no IPv6; só o comprimento do prefixo.</p>
<p>Uma conta útil: cada grupo inteiro são 16 bits de prefixo, e cada dígito, 4. Assim, /48 = 3 grupos, /56 = 3 grupos e meio (14 dígitos), /64 = 4 grupos. O cálculo de prefixos com mais detalhe é a aula 5.3.</p>`},
{t:"As regras de abreviação",html:`
<p>A RFC 5952 define a forma recomendada, para que um endereço tenha <b>uma única</b> escrita:</p>
<ol>
<li><b>Zeros à esquerda</b> de cada grupo saem: 0db8 → db8, 0001 → 1, 0000 → 0.</li>
<li><b>Uma única</b> sequência de dois ou mais grupos 0 seguidos vira <span class="mono">::</span>.</li>
<li>Se houver mais de uma sequência, abrevia-se a <b>mais longa</b>; empatadas, a <b>primeira</b>.</li>
<li>Um grupo 0 <b>sozinho</b> não vira <span class="mono">::</span>; fica 0.</li>
<li>Letras em <b>minúsculas</b>. O IOS mostra em maiúsculas: o valor é o mesmo, só a escrita difere.</li>
</ol>
<p><b>Exemplo 5.2.1:</b></p>
<ul>
<li><span class="mono">2001:0db8:0000:0001:0000:0000:0000:0001</span> → <span class="mono">2001:db8:0:1::1</span>: a sequência de três zeros vira ::, o zero isolado fica 0.</li>
<li><span class="mono">2001:0db8:0000:0000:0001:0000:0000:0001</span> → <span class="mono">2001:db8::1:0:0:1</span>: duas sequências de dois, abrevia-se a primeira.</li>
</ul>
<p>As regras 2 a 4 são da RFC 5952. Um equipamento <b>aceita</b> outras formas válidas (como <span class="mono">2001:db8:0:0:1::1</span>), mas a recomendada é uma só.</p>`},
{t:"Expandir: o caminho de volta",html:`
<p>Para comparar dois endereços, ou achar o prefixo, é preciso expandir. <b>Exemplo 5.2.2</b>, <span class="mono">2001:db8:a::1</span>:</p>
<ol>
<li>Conte os grupos presentes: 2001, db8, a, 1 → 4 grupos.</li>
<li>O <span class="mono">::</span> vale 8 − 4 = <b>4 grupos</b> de zero.</li>
<li>Complete cada grupo com zeros <b>à esquerda</b>: <span class="mono">2001:0db8:000a:0000:0000:0000:0000:0001</span>.</li>
</ol>
<p><b>Dois erros que tornam o endereço ambíguo:</b></p>
<ul>
<li><b>Usar :: duas vezes.</b> Em <span class="mono">2001:db8::1::5</span> faltam 4 grupos, mas não dá para saber quantos ficam em cada ::. O endereço é inválido.</li>
<li><b>Tirar zeros à direita.</b> <span class="mono">2001:db8:acad:10::</span> não é <span class="mono">2001:db8:acad:1::</span>: o grupo "10" é 0010, e "1" é 0001. Só os zeros <b>à esquerda</b> saem.</li>
</ul>`},
{t:"O tipo pelo começo",html:`
<p>Como no IPv4 (aula 4.2), os primeiros bits dizem o tipo. Basta olhar o começo (RFC 4291):</p>
<table><tr><th>Começa com</th><th>Tipo</th><th>Para que serve</th></tr>
<tr><td>2 ou 3 (2000::/3)</td><td><b>Unicast global</b> (GUA, <i>Global Unicast Address</i>)</td><td>público, roteável na Internet</td></tr>
<tr><td>fd (fc00::/7)</td><td><b>Local único</b> (ULA, <i>Unique Local Address</i>)</td><td>uso interno; não sai para a Internet; 40 bits sorteados depois de fd (RFC 4193)</td></tr>
<tr><td>fe80 (fe80::/10)</td><td><b>Link-local</b></td><td>só no enlace; <b>toda</b> interface IPv6 tem um; usado pelo NDP e como próximo salto</td></tr>
<tr><td>ff (ff00::/8)</td><td><b>Multicast</b></td><td>um grupo de interfaces</td></tr>
<tr><td>::1</td><td>Loopback</td><td>o próprio host</td></tr>
<tr><td>::</td><td>Não especificado</td><td>"ainda não tenho endereço"</td></tr>
<tr><td>2001:db8 (/32)</td><td>Documentação</td><td>exemplos e manuais, como os deste curso</td></tr></table>
<p>Atalhos: <b>fe8</b> a <b>feb</b> = link-local (o /10 cobre os quatro); <b>fd</b> = ULA na prática (o fc00::/8 está reservado); <b>ff</b> = multicast. O ULA faz um papel parecido com o dos privados do IPv4 (RFC 1918), mas com prefixo sorteado: duas empresas que se fundem dificilmente colidem.</p>`},
{t:"Multicast e o fim do broadcast",html:`
<p>O IPv6 <b>não tem broadcast</b>. O que o IPv4 fazia por broadcast (o ARP, o DHCP Discover) passou a usar <b>multicast</b>, que só é processado por quem entrou no grupo — os outros descartam cedo, em geral já na placa de rede.</p>
<p><b>A estrutura</b> (RFC 4291; Silvério, p. 142): <span class="mono">ff</span> | flags (4 bits) | <b>escopo</b> (4 bits) | grupo (112 bits). Nos grupos fixos, as flags valem 0; por isso começam com ff0.</p>
<ul><li><b>Escopo</b>: o dígito seguinte. ff02 = só o enlace; ff05 = o site; ff0e = global. Os grupos do NDP e do OSPFv3 são ff02: nunca saem do enlace.</li></ul>
<table><tr><th>Grupo</th><th>Quem participa</th></tr>
<tr><td>ff02::1</td><td>todos os nós do enlace</td></tr><tr><td>ff02::2</td><td>todos os roteadores do enlace</td></tr>
<tr><td>ff02::5 e ff02::6</td><td>roteadores OSPFv3 (Módulo 7)</td></tr><tr><td>ff02::1:2</td><td>servidores e relays DHCPv6</td></tr>
<tr><td>ff02::1:ffXX:XXXX</td><td><b>solicited-node</b> (nó solicitado): os últimos 24 bits de um endereço unicast (aula 5.5)</td></tr></table>
<p><b>Anycast</b> não tem prefixo próprio: é um endereço unicast comum configurado em <b>vários</b> equipamentos, e o roteamento entrega ao mais próximo.</p>`},
{t:"Vários endereços na mesma interface",html:`
<p>No IPv4, uma interface costuma ter um endereço. No IPv6, é normal ter vários, ao mesmo tempo. Uma saída real do IOS (Silvério, p. 140):</p>
<div class="mono" style="font-size:12px;white-space:pre-wrap">R1#show ipv6 interface Gi0/0
GigabitEthernet0/0 is up, line protocol is up
IPv6 is enabled, link-local address is FE80::201:42FF:FE65:3E01
Global unicast address(es):
  2001:BB9:AABB:1234:201:42FF:FE65:3E01, subnet is 2001:BB9:AABB:1234::/64 [EUI]
Joined group address(es):
  FF02::1
  FF02::2
  FF02::1:FF65:3E01</div>
<ul>
<li><b>Link-local</b> FE80::…: criado sozinho quando o IPv6 é ligado na interface.</li>
<li><b>Global</b>: o configurado, com o /64 da sub-rede. [EUI] indica que o final veio do MAC (aula 5.4).</li>
<li><b>Grupos</b>: FF02::1 (todo nó entra), FF02::2 (por ser roteador) e FF02::1:FF65:3E01, o solicited-node: termina com os mesmos 24 bits (65:3E01) dos endereços unicast da interface.</li>
</ul>
<p>Num computador, ainda aparecem endereços <b>temporários</b> (aula 5.4) e, às vezes, um ULA.</p>`},
{t:"Na prática",html:`
<ul>
<li><b>Documente na forma da RFC 5952.</b> Planilhas, logs e ferramentas comparam texto: <span class="mono">2001:DB8:0::1</span> e <span class="mono">2001:db8::1</span> são o mesmo endereço, mas uma busca por um não acha o outro.</li>
<li><b>Revise prefixos em regras de firewall.</b> Um erro de abreviação (um :: no lugar errado, um zero à direita tirado) libera ou bloqueia uma rede inteira por engano.</li>
<li><b>"O link-local é para a Internet."</b> Nunca é roteado; só vale no enlace. Por isso, para pingar um link-local num computador, é preciso dizer a interface: <span class="mono">ping fe80::1%13</span> (Lab 5.1).</li>
</ul>
<p><b>Na prática do Lab 5.1</b>, você lista os endereços do seu computador e classifica cada um. Na execução do curso, num Windows 11 com Wi-Fi, apareceram ao mesmo tempo: um link-local, dois globais (um deles temporário), dois ULA (um temporário) e o gateway como link-local <span class="mono">fe80::1</span>.</p>`}
];
