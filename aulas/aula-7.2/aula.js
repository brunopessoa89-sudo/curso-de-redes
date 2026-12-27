/* Aula do professor — Aula 7.2. Uma seção por slide. Base: Aula 7.2 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7b.
   OSPF (Módulo 1), ECMP e QoS (Módulos 4 e 6) e o estado de enlace (aula 7.1) já foram apresentados. */
window.AULA=[
{t:"O enlace que ninguém usa",html:`
<p>"Instalamos um enlace novo e ninguém usa" é um chamado clássico. A resposta quase sempre está no <b>custo</b>.</p>
<p>No OSPF, cada roteador tem o mapa completo da área (aula 7.1) e calcula sozinho o caminho mais curto até cada rede. Saber fazer essa conta à mão explica por que o tráfego passa por um enlace e não por outro.</p>
<p>Exame: CCNA v2.0 3.1 (métrica) e 3.3.</p>`},
{t:"Dijkstra passo a passo",html:`
<ol><li>A origem começa com distância 0; todos os outros nós, com ∞.</li>
<li><b>Fixe</b> o nó ainda não fixado de menor distância.</li>
<li>Para cada vizinho dele ainda não fixado, veja se passar por ele diminui a distância. Se diminuir, atualize a distância e anote o <b>anterior</b>.</li>
<li>Repita até fixar todos.</li></ol>
<p>O OSPF chama esse cálculo de <b>SPF</b> (<i>Shortest Path First</i>, primeiro o caminho mais curto). Se dois nós empatam na menor distância, tanto faz qual fixar primeiro: o resultado final é o mesmo. Com n nós, a versão simples faz da ordem de n² comparações; para redes do tamanho de uma área OSPF, isso é rápido.</p>`},
{t:"Do cálculo à tabela",html:`
<p>No Exemplo 7.2.1, a partir de R1: R1–R2 = 4, R1–R3 = 1, R3–R2 = 2. Fixa-se R3 (1); por ele, R2 cai de 4 para <b>3</b>. Depois R2 (3), R4 (8, via R2), R5 (10), R6 (12).</p>
<p>O <b>primeiro salto</b> de cada destino sai voltando pela cadeia de anteriores até o vizinho da origem. R6 ← R5 ← R4 ← R2 ← R3 ← R1: primeiro salto <b>R3</b>.</p>
<p>No exemplo, todos os destinos saem por R3, e o enlace direto R1–R2 fica parado enquanto não houver falha. A topologia física não diz por onde o tráfego passa; o custo diz.</p>`},
{t:"O custo de uma interface",html:`
<p class="mono" style="font-size:15px">custo = referência ÷ banda da interface</p>
<p>O resultado é arredondado para baixo, com mínimo 1. A referência padrão do IOS é <b>100 Mb/s</b>. O custo de um caminho é a <b>soma dos custos das interfaces de saída</b>, incluindo a da rede de destino.</p>
<table><tr><th>Interface</th><th>Ref. 100 Mb/s</th><th>Ref. 100.000 Mb/s</th></tr>
<tr><td>100 Mb/s</td><td>1</td><td>1000</td></tr><tr><td>1 Gb/s</td><td>1</td><td>100</td></tr><tr><td>10 Gb/s</td><td>1</td><td>10</td></tr><tr><td>100 Gb/s</td><td>1</td><td>1</td></tr></table>
<p>O arredondamento aparece no Lab 7.1 (Packet Tracer): com referência de 100.000 Mb/s, a loopback custou <b>12</b>, e as rotas até as loopbacks somaram o caminho + 12.</p>`},
{t:"O custo que engana",html:`
<p>Com a referência padrão, tudo de 100 Mb/s para cima custa 1. O OSPF passa a contar <b>saltos</b>, não velocidade.</p>
<p>Exemplo 7.2.2: de R1 a R4, o caminho A tem dois enlaces de 10 Gb/s; o B, um enlace direto de 1 Gb/s. Com a referência padrão, A custa 2 e B custa 1: <b>vence o enlace mais lento</b>. Com a referência de 100.000 Mb/s, A custa 20 e B custa 100: vence A.</p>
<p><b>Regra:</b> escolha uma referência maior que o enlace mais rápido que a rede terá, e configure-a em <b>todos</b> os roteadores.</p>`},
{t:"Os três ajustes",html:`
<ul><li><span class="mono">auto-cost reference-bandwidth &lt;Mb/s&gt;</span>, no processo OSPF: muda a referência. O mesmo valor em todos os roteadores.</li>
<li><span class="mono">bandwidth &lt;kb/s&gt;</span>, na interface: muda a banda usada no cálculo, <b>não</b> a velocidade real. Serve aos protocolos e à QoS.</li>
<li><span class="mono">ip ospf cost &lt;valor&gt;</span>, na interface: define o custo diretamente.</li></ul>
<p><b>Referência num roteador só:</b> no Lab 7.2, o R1 passou a ir por R2 e o R4 continuou voltando direto. Ida e volta por caminhos diferentes, e, em redes maiores, laços temporários.</p>
<p><b>Para desfazer:</b> no IOL 15.5 (EVE-NG), <span class="mono">no auto-cost reference-bandwidth</span> sem valor dá <span class="mono">% Incomplete command</span>; use o valor (<span class="mono">no auto-cost reference-bandwidth 100000</span>) ou volte a 100.</p>`},
{t:"Custos iguais: ECMP",html:`
<p>Quando dois ou mais caminhos têm o mesmo custo total, o OSPF instala todos: até 4 por padrão no IOS, ajustável com <span class="mono">maximum-paths</span>.</p>
<p>O roteador real costuma dividir <b>por fluxo</b> (no IOS, por padrão, pelos endereços de origem e destino; as portas são uma opção): os pacotes de uma conexão seguem o mesmo caminho e não chegam fora de ordem. Por isso, um download sozinho não fica mais rápido com ECMP.</p>
<p><b>No Packet Tracer é diferente:</b> no Lab 7.2, o ping do PC alternou TTL 126 (direto) e 125 (por R2) a cada resposta. O simulador repartiu pacote a pacote. Não tome esse comportamento como o de um roteador real.</p>`},
{t:"Por que o custo não segue a carga",html:`
<p>O custo OSPF não muda com a utilização, de propósito. Se o custo subisse com a carga, o tráfego fugiria para o caminho livre, que lotaria, e o tráfego voltaria: as rotas ficariam <b>oscilando</b>.</p>
<p>O Kurose mostra esse caso com custos iguais à carga do enlace: a cada novo cálculo, todos os roteadores trocam de sentido ao mesmo tempo. E observa que o OSPF não usa a carga na métrica.</p>
<p>Para tirar tráfego de um enlace (um enlace de reserva cobrado por uso, por exemplo), o ajuste é <b>manual</b>: <span class="mono">ip ospf cost</span>, sem desligar o enlace.</p>`},
{t:"O que o Lab 7.2 mediu",html:`
<table><tr><th>Situação</th><th>Por R2</th><th>Direto</th><th>Escolhido</th></tr>
<tr><td>Referência padrão</td><td>3</td><td>2</td><td>direto</td></tr>
<tr><td>100.000 só no R1</td><td>12</td><td>101</td><td>por R2 (a volta, direto)</td></tr>
<tr><td>100.000 nos três</td><td>1020</td><td>1100</td><td>por R2</td></tr>
<tr><td>Custo 20 no R1–R4</td><td>1020</td><td>1020</td><td>os dois (ECMP)</td></tr></table>
<p>O texto da aula prevê 120 e 200. No Packet Tracer, a LAN do R4 liga num PC FastEthernet (100 Mb/s, custo 1000), e o caminho escolhido é o mesmo. O SPF levou alguns segundos para recalcular depois da mudança.</p>
<p><b>Na profissão:</b> a referência entra no modelo de configuração de todo roteador novo, e as auditorias (Módulo 13) verificam se é a mesma em toda a rede.</p>`}];
