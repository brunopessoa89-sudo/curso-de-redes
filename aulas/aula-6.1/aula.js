/* Aula do professor — Aula 6.1. Uma seção por slide. Base: Aula 6.1 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6a.
   A tabela de roteamento e o prefixo mais longo são do Módulo 4; o ARP, do Módulo 3; as taxas de quadros, do Módulo 2. */
window.AULA=[
{t:"Duas perguntas diferentes",html:`
<p>Os Módulos 4 e 5 responderam <b>para onde</b> o roteador manda cada pacote: a tabela de roteamento e o prefixo mais longo. Este módulo responde <b>como</b>: o caminho do pacote dentro do equipamento.</p>
<p>Um roteador faz muitas coisas ao mesmo tempo: repassa milhões de pacotes por segundo, conversa com os vizinhos de roteamento, responde a SSH, envia logs. Essas tarefas acontecem em partes diferentes do equipamento, e é isso que explica sintomas estranhos como:</p>
<ul><li>a CPU a 90% com o tráfego dos usuários fluindo normalmente;</li>
<li>o ping <b>ao</b> roteador lento, enquanto os pings que <b>passam por</b> ele estão rápidos.</li></ul>
<p>O diagnóstico de lentidão começa por saber <b>onde</b> o pacote está sendo tratado.</p>`},
{t:"Os três planos",html:`
<p>As funções de um roteador se dividem em três "planos":</p>
<table><tr><th>Plano</th><th>O que faz</th><th>Exemplos</th></tr>
<tr><td><b>Dados</b></td><td>Repassa os pacotes que <b>passam</b> pelo equipamento</td><td>Consulta à tabela, troca do cabeçalho de enlace, fila de saída</td></tr>
<tr><td><b>Controle</b></td><td>Constrói as tabelas que o plano de dados usa</td><td>OSPF, BGP, ARP, STP</td></tr>
<tr><td><b>Gerência</b></td><td>Permite operar o equipamento</td><td>SSH, SNMP, syslog, NTP</td></tr></table>
<p>O plano de dados trabalha para os usuários, pacote a pacote. Os planos de controle e de gerência trabalham para o próprio roteador e rodam no processador. Os protocolos de roteamento (OSPF, BGP) e de gerência (SNMP) têm módulos próprios mais adiante; aqui basta saber em que plano cada um fica.</p>`},
{t:"O caminho do pacote",html:`
<p>Dentro do roteador, o pacote passa por três partes:</p>
<ol><li><b>Porta de entrada:</b> recebe o quadro, confere o FCS (o campo de verificação de erros do quadro) e consulta a tabela de repasse para escolher a saída, pelo prefixo mais longo.</li>
<li><b>Elemento de comutação:</b> leva o pacote da porta de entrada até a de saída.</li>
<li><b>Porta de saída:</b> guarda o pacote numa fila (buffer), decide a ordem de saída e transmite.</li></ol>
<p>Acima delas fica o <b>processador</b>, que roda os planos de controle e de gerência. É ele que monta a tabela de roteamento e, a partir dela, a tabela de repasse que as portas de entrada consultam.</p>
<p>A fila da porta de saída é onde o pacote espera quando falta banda: é o assunto das aulas 6.2 a 6.4.</p>`},
{t:"Três jeitos de atravessar",html:`
<table><tr><th>Elemento</th><th>Como funciona</th><th>Limite</th></tr>
<tr><td>Por memória</td><td>O pacote é copiado para a memória e, depois, para a saída, sob controle de um processador</td><td>Um pacote de cada vez; cada um passa duas vezes pela memória (escrita e leitura)</td></tr>
<tr><td>Por barramento</td><td>Um barramento compartilhado leva o pacote direto da entrada à saída</td><td>Um pacote de cada vez no barramento</td></tr>
<tr><td>Por rede de interconexão (<i>crossbar</i>)</td><td>Vários caminhos internos ao mesmo tempo</td><td>Vários pacotes em paralelo, desde que vão para saídas diferentes</td></tr></table>
<p>Como cada pacote é escrito e depois lido, se a memória aceita no máximo B pacotes por segundo, o repasse por memória fica abaixo de B/2.</p>
<p>Mesmo no <i>crossbar</i>, dois pacotes que querem a <b>mesma</b> saída ao mesmo tempo não passam juntos: um espera. A animação mostra isso.</p>`},
{t:"Os caminhos de repasse do IOS",html:`
<p>O IOS, o sistema dos roteadores Cisco, já teve três formas de decidir a saída de cada pacote:</p>
<table><tr><th>Caminho</th><th>Como decide</th><th>Hoje</th></tr>
<tr><td><i>Process switching</i></td><td>O processador consulta a tabela de roteamento para <b>cada</b> pacote</td><td>Lento; só para exceções</td></tr>
<tr><td><i>Fast switching</i></td><td>Consulta o primeiro pacote do destino e guarda o resultado num cache</td><td>Histórico</td></tr>
<tr><td><b>CEF</b> (<i>Cisco Express Forwarding</i>)</td><td>Usa duas estruturas montadas <b>antes</b> de o tráfego chegar</td><td>Padrão</td></tr></table>
<p>As duas estruturas do CEF:</p>
<ul><li><b>FIB</b> (<i>Forwarding Information Base</i>, base de informações de repasse): uma cópia otimizada da tabela de roteamento, que é a <b>RIB</b> (<i>Routing Information Base</i>), com o próximo salto e a interface já resolvidos;</li>
<li><b>tabela de adjacências:</b> para cada próximo salto, o cabeçalho de enlace pronto (MAC de destino, MAC de origem e tipo), montado a partir do ARP.</li></ul>
<p>A tabela de roteamento é a base; quem repassa é a FIB.</p>`},
{t:"A FIB real do R1",html:`
<p>No Lab 6.1, a FIB do R1 (rede do Lab 4.2) mostrou quatro tipos de entrada:</p>
<table><tr><th>Tipo</th><th>Exemplo real</th><th>O que o roteador faz</th></tr>
<tr><td><b>Via próximo salto</b></td><td>10.3.3.0/24 via 10.0.13.2, Gi0/2</td><td>Repassa usando a adjacência do 10.0.13.2</td></tr>
<tr><td><b>attached</b></td><td>10.1.1.0/24, Gi0/0</td><td>Rede conectada: o destino é o próprio host, via ARP</td></tr>
<tr><td><b>receive</b></td><td>os endereços do próprio R1, as redes e os broadcasts</td><td>O pacote é <b>para o roteador</b>: sobe para o processador</td></tr>
<tr><td><b>drop</b></td><td>0.0.0.0/8, 127.0.0.0/8, 224.0.0.0/4, 240.0.0.0/4</td><td>Descarta</td></tr></table>
<p>As rotas flutuantes, de reserva, não estavam na FIB, porque também não estavam na tabela de roteamento: a FIB só copia as rotas que estão em uso.</p>
<p>No IOS, a adjacência do R2 apareceu como uma sequência só, <code>AABBCC002000AABBCC0010100800</code>: são 6 bytes do MAC de destino (o do R2), 6 do MAC de origem (o do R1) e <code>0800</code>, o tipo que indica IPv4. É o cabeçalho Ethernet pronto para ser colado no pacote.</p>`},
{t:"O que sobe para o processador",html:`
<p>Alguns pacotes não podem ser tratados pelo caminho rápido e sobem para o processador. Esse desvio se chama <i>punt</i>:</p>
<ul><li>os destinados ao <b>próprio roteador</b>: ping a uma interface dele, SSH, OSPF, BGP;</li>
<li>os com <b>TTL esgotado</b>, para gerar o ICMP "tempo excedido" (aula 6.6);</li>
<li>os que precisam de resolução de endereço: o ARP, ou o NDP no IPv6, ainda incompleto;</li>
<li>os com opções de IP;</li>
<li>os que geram outras mensagens ICMP, como "destino inalcançável" ou "fragmentação necessária".</li></ul>
<p>Consequências práticas:</p>
<ul><li><b>CPU alta com tráfego fluindo:</b> o problema costuma estar no plano de controle ou de gerência (roteamento instável, muitas consultas de gerência, uma tempestade de ARP), não no repasse.</li>
<li><b>Ping ao roteador lento, ping através dele rápido:</b> a resposta do próprio roteador sai do processador, com baixa prioridade. O tráfego dos usuários não passa por esse caminho.</li>
<li><b>CoPP</b> (<i>Control Plane Policing</i>, policiamento do plano de controle), <b>além do CCNA</b>: políticas que limitam a taxa do tráfego enviado ao processador, para que um ataque ou uma tempestade não o derrubem.</li></ul>`},
{t:"Lendo a CPU",html:`
<p>No <code>show processes cpu sorted</code>, a primeira linha traz dois números: <code>78%/2%</code>.</p>
<ul><li>O primeiro é o uso total do processador.</li>
<li>O segundo é a parte gasta em <b>interrupções</b>, que é onde fica o repasse feito em software.</li></ul>
<p>No Exemplo 6.1.1 do texto (saída ilustrativa), o total é 78%, mas só 2% em interrupções: o repasse está leve. O processo no topo, <code>SNMP ENGINE</code> com 61%, mostra um servidor de gerência consultando o roteador com frequência excessiva. A ação é reduzir essas consultas, não trocar o equipamento.</p>
<p>Erros de interpretação comuns:</p>
<ul><li><b>"CPU a 80%, então a rede está lenta."</b> Confira se os descartes e a latência <b>através</b> do roteador também pioraram. Muitas vezes não pioraram.</li>
<li><b>"O ping ao roteador demora, então o roteador está lento."</b> Teste através dele, de um host a outro.</li></ul>`},
{t:"Hardware, simulador e profissão",html:`
<p><b>Onde o repasse acontece.</b> Em switches de camada 3 e roteadores de maior porte, a FIB fica em hardware dedicado: <b>ASICs</b> (<i>Application-Specific Integrated Circuits</i>, circuitos feitos para uma única tarefa) e memórias <b>TCAM</b> (<i>Ternary Content-Addressable Memory</i>), que comparam o endereço com todos os prefixos ao mesmo tempo. Em muitos roteadores de acesso, o repasse é feito em software otimizado, no próprio processador.</p>
<p><b>No simulador.</b> O Packet Tracer 9.0.1 tem <code>show ip cef</code> e <code>show ip cef detail</code>, mas não tem a consulta por prefixo, <code>show adjacency</code>, <code>show processes cpu</code> nem <code>clear counters</code>. No Lab 6.1, as alternativas foram <code>show ip arp</code> e <code>show processes</code>; o EVE-NG com IOL teve todos.</p>
<ul><li><b>Dimensionamento:</b> compare a taxa de repasse do datasheet, em pacotes por segundo com pacotes pequenos, com o tráfego esperado. A banda em Mb/s sozinha engana: o pior caso são muitos pacotes pequenos (Módulo 2).</li>
<li><b>NOC:</b> monitore a CPU separando o total das interrupções. Alarmes sem essa separação geram chamados falsos.</li></ul>`}
];
