/* Aula do professor — Aula 5.7. Uma seção por slide. Base: Aula 5.7 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5g.
   A tabela e o prefixo mais longo são a aula 4.5; as rotas estáticas IPv4 e a flutuante, a 4.6; o link-local e o EUI-64, a 5.4;
   o RA e o SLAAC, as aulas 5.5 e 5.6; a ideia do túnel 6in4, a 5.1 (Exemplo 5.1.2). */
window.AULA=[
{t:"O comando que transforma o roteador em roteador IPv6",html:`
<p>Num roteador Cisco, o IPv4 vem ligado de fábrica. O IPv6 não: o roteador aceita endereços IPv6 nas interfaces, mas, sem um comando global, ele se comporta como um <b>host</b> IPv6.</p>
<pre>R1(config)# ipv6 unicast-routing</pre>
<p>Esse comando liga duas coisas ao mesmo tempo:</p>
<ul><li><b>o repasse:</b> o roteador passa a encaminhar pacotes IPv6 de uma interface para outra, como faz com o IPv4 (aula 4.1);</li>
<li><b>o envio de RAs</b> (anúncios de roteador, aula 5.5) nas interfaces com prefixo /64. É o RA que permite aos hosts se autoconfigurarem por SLAAC (aula 5.6).</li></ul>
<p>Por isso, esquecer o <code>ipv6 unicast-routing</code> causa um sintoma enganoso: as interfaces têm endereço, o ping <i>ao</i> roteador funciona, mas os hosts não recebem endereço global e nada atravessa o roteador.</p>`},
{t:"Endereços nas interfaces",html:`
<pre>R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:acad:10::1/64
R1(config-if)# ipv6 address fe80::1 link-local
R1(config-if)# no shutdown</pre>
<table><tr><th>Linha</th><th>O que faz</th></tr>
<tr><td><code>ipv6 address …/64</code></td><td>Endereço global escrito à mão, com o tamanho do prefixo (não há máscara em IPv6)</td></tr>
<tr><td><code>ipv6 address fe80::1 link-local</code></td><td>Troca o link-local automático por um fácil de ler. É ele que os hosts usam como gateway</td></tr>
<tr><td><code>ipv6 address 2001:db8:acad:10::/64 eui-64</code></td><td>Alternativa: só o prefixo; o identificador sai do MAC (aula 5.4)</td></tr></table>
<p>Duas regras práticas:</p>
<ul><li>basta configurar um global para a interface ganhar também um <b>link-local</b>, mesmo sem a linha <code>link-local</code>;</li>
<li><code>ipv6 enable</code> cria <b>só</b> o link-local, sem global.</li></ul>`},
{t:"Conferindo: show ipv6 interface brief",html:`
<pre>R1# show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    FE80::1
    2001:DB8:ACAD:10::1
GigabitEthernet0/1     [up/up]
    FE80::1
    2001:DB8:ACAD:12::1</pre>
<ul><li>Entre colchetes, o estado: camada física e protocolo, como no <code>show ip interface brief</code>.</li>
<li>Embaixo, os endereços: primeiro o link-local, depois os globais.</li>
<li>O <b>mesmo</b> FE80::1 em duas interfaces não é conflito. Um link-local só vale no seu enlace; são dois endereços diferentes que, por acaso, se escrevem igual.</li></ul>
<p>Para ver mais detalhes de uma interface, inclusive os grupos multicast em que ela entrou (aula 5.5), use <code>show ipv6 interface g0/0</code>.</p>`},
{t:"Os quatro tipos de rota estática IPv6",html:`
<p>A lógica é a mesma das rotas estáticas IPv4 da aula 4.6. Muda a escrita: em vez de rede e máscara, <b>prefixo/tamanho</b>.</p>
<pre>ipv6 route &lt;prefixo&gt;/&lt;tamanho&gt; {próximo-salto | interface [próximo-salto]} [distância]</pre>
<table><tr><th>Tipo</th><th>Exemplo</th><th>Quando usar</th></tr>
<tr><td>De rede</td><td><code>ipv6 route 2001:db8:acad:20::/64 2001:db8:acad:12::2</code></td><td>Uma LAN remota</td></tr>
<tr><td>De host</td><td><code>ipv6 route 2001:db8:acad:20::50/128 2001:db8:acad:12::2</code></td><td>Um único destino (o /128 é o "255.255.255.255" do IPv6)</td></tr>
<tr><td>Padrão</td><td><code>ipv6 route ::/0 2001:db8:acad:12::2</code></td><td>Tudo o que não tiver rota melhor; <code>::/0</code> é o "0.0.0.0/0" do IPv6</td></tr>
<tr><td>Flutuante</td><td><code>ipv6 route ::/0 2001:db8:acad:13::2 5</code></td><td>Reserva: a distância administrativa 5 a deixa escondida enquanto a principal (distância 1) existir</td></tr></table>
<p>A <b>distância administrativa</b> (AD, <i>Administrative Distance</i>) é a nota de confiança de cada origem de rota (aula 4.5). Estática vale 1, a menos que você escreva outro número no fim.</p>`},
{t:"A regra do link-local",html:`
<p>O próximo salto pode ser o endereço global do vizinho ou o seu link-local. Com o link-local, há uma exigência:</p>
<pre>R1(config)# ipv6 route 2001:db8:acad:2::/64 fe80::2
% Interface has to be specified for a link-local nexthop
R1(config)# ipv6 route 2001:db8:acad:2::/64 g0/1 fe80::2</pre>
<p>A mensagem acima é a real, vista no Lab 5.2. O motivo: <b>fe80::2 pode existir em qualquer enlace</b>. Um roteador com três interfaces pode ter três vizinhos diferentes chamados fe80::2. Só o endereço não diz qual deles; a interface de saída desfaz a dúvida.</p>
<p>Com o próximo salto global, isso não acontece: um global é único, e o roteador descobre a interface pela própria tabela.</p>`},
{t:"A tabela de roteamento IPv6",html:`
<pre>R1# show ipv6 route
S   ::/0 [1/0]
     via 2001:DB8:ACAD:12::2
C   2001:DB8:ACAD:10::/64 [0/0]
     via GigabitEthernet0/0, directly connected
L   2001:DB8:ACAD:10::1/128 [0/0]
     via GigabitEthernet0/0, receive
S   2001:DB8:ACAD:20::/64 [1/0]
     via FE80::2, GigabitEthernet0/1
L   FF00::/8 [0/0]
     via Null0, receive</pre>
<ul><li><b>C, L, S:</b> conectada, local e estática, com o mesmo sentido do IPv4. Cada global configurado gera uma <b>L</b> /128, o próprio endereço do roteador.</li>
<li><b>[1/0]:</b> distância administrativa e métrica.</li>
<li><b>FF00::/8 via Null0:</b> rota interna para o multicast, sempre presente; não é erro.</li>
<li>Os link-local <b>não</b> aparecem como rotas: eles não são roteados.</li></ul>
<p>A escolha da rota segue as regras da aula 4.5: primeiro o <b>prefixo mais longo</b>; no empate, a menor distância administrativa; depois, a menor métrica.</p>`},
{t:"Próximo salto global ou link-local?",html:`
<table><tr><th></th><th>Global</th><th>Link-local (com interface)</th></tr>
<tr><td>Se o plano global for renumerado</td><td>A rota precisa ser reescrita</td><td>Continua valendo</td></tr>
<tr><td>Leitura e teste</td><td>Fácil: dá para pingar de qualquer lugar</td><td>Só se testa dentro do enlace</td></tr>
<tr><td>Protocolos dinâmicos</td><td>—</td><td>É o que o OSPFv3 usa como próximo salto (Módulo 7)</td></tr></table>
<p>As duas formas funcionam. No Exemplo 5.7.1 do texto, o R1 usa o link-local e o R2 usa o global, de propósito, para mostrar as duas. Numa rede real, escolha uma e use sempre a mesma: quem for dar manutenção depois agradece.</p>
<p>Um erro clássico, igual ao do IPv4: a rota com próximo salto global <b>não entra na tabela</b> se esse próximo salto não for alcançável (por exemplo, a interface para o vizinho está desligada).</p>`},
{t:"O que o Lab 5.2 mostrou",html:`
<p>No Packet Tracer 9.0.1, com roteadores 2911 (IOS 15.1(4)M4), a rede do Exemplo 5.7.1 com um provedor funcionou como o texto descreve:</p>
<ul><li>a tabela do R1 ficou com 7 entradas: a padrão e a da LAN-B <code>via FE80::2, GigabitEthernet0/1</code>, duas conectadas, duas locais e a FF00::/8;</li>
<li>os PCs se autoconfiguraram por SLAAC, com gateway <code>FE80::1</code>;</li>
<li>o traceroute IPv6 do PC-A até o provedor passou pelo R1 e pelo R2.</li></ul>
<p><b>O teste do esquecimento:</b> com <code>no ipv6 unicast-routing</code> no R2, o PC-B ficou só com o link-local e sem gateway, enquanto o IPv4 continuava normal. Ao religar o comando, o PC-B recuperou tudo <b>sozinho</b>, com o RA seguinte.</p>
<p><b>Duas pegadinhas do simulador:</b></p>
<ul><li>com o roteamento IPv6 desligado, o <code>show ipv6 route</code> do R2 <b>continuou listando</b> as estáticas. A tabela não prova que o roteador repassa; o ping prova;</li>
<li><code>ping … source g0/0</code> em IPv6 não existe no Packet Tracer; o ping estendido (<code>ping</code> + Enter, protocolo <code>ipv6</code>) faz o mesmo (Apêndice E, E.13).</li></ul>`},
{t:"Quando o meio do caminho só tem IPv4",html:`
<p>A parte opcional do Lab 5.2 aplica o túnel 6in4 da aula 5.1: o enlace R1–R2 perde o IPv6, e o R1 alcança o IPv6 do provedor por um túnel que atravessa o R2.</p>
<pre>R1(config)# interface tunnel 0
R1(config-if)# ipv6 address 2001:db8:acad:99::1/64
R1(config-if)# tunnel source g0/1
R1(config-if)# tunnel destination 203.0.113.1
R1(config-if)# tunnel mode ipv6ip
R1(config)# ipv6 route ::/0 2001:db8:acad:99::2</pre>
<p>Testado no Packet Tracer em 16/12/2026:</p>
<ul><li>o <code>tunnel source</code> do simulador só aceita o <b>nome da interface</b>; com o endereço (<code>tunnel source 10.0.12.1</code>) dá <code>% Invalid input detected</code>. No IOS, as duas formas existem;</li>
<li>com o túnel <i>up/up</i>, o traceroute IPv4 do R1 até o provedor mostrou <b>dois</b> saltos, e o IPv6, <b>um</b> (o outro lado do túnel);</li>
<li>no R2, o pacote era IPv4 de 10.0.12.1 para 203.0.113.1, protocolo 41, com o IPv6 inteiro dentro.</li></ul>
<p><b>Na profissão:</b> numa implantação em pilha dupla, compare as tabelas IPv4 e IPv6 de cada roteador, rota a rota; nenhuma pode faltar. E, na operação, o centro de operações de rede (NOC, <i>Network Operations Center</i>) monitora a disponibilidade IPv4 e IPv6 de cada serviço em separado, porque um pode cair sem o outro.</p>`}
];
