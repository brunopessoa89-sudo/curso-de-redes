/* Aula do professor — Aula 9.7. Uma seção por slide. Base: Aula 9.7 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9g,
   a ficha dos Labs 9.1 a 9.4 (etapa3/fichas/lab-9.1-9.4.md, Ubuntu 26.04.1, 09/12/2026) e a leitura das configurações TCP do Windows 11 (17/12/2026).
   Fontes conferidas em 17/12 (texto literal): RFC 5681 (IW, partida lenta, ssthresh, janela de perda, recuperação rápida), RFC 6928 (IW 10, experimental),
   RFC 9438 (CUBIC: C = 0,4, β = 0,7, W_cubic, K, região compatível com o Reno), RFC 3168 (código ECN), docs.kernel.org ip-sysctl (tcp_ecn, tcp_congestion_control).
   A retransmissão rápida e o RTO (9.6) e a janela do receptor (9.6) já foram apresentados. */
window.AULA=[
{t:"Quando a rede é o gargalo",html:`<p>O controle de fluxo da aula 9.6 protege o <b>receptor</b>. Mas a rede também tem limite: se todos enviarem o máximo que os receptores aceitam, as filas dos roteadores enchem e passam a descartar (Módulo 6).</p>
<p>O congestionamento custa de três formas:</p>
<ul><li>o <b>atraso</b> cresce com a fila (o <i>bufferbloat</i> do Módulo 6);</li>
<li>pacotes descartados precisam ser <b>retransmitidos</b>, às vezes sem necessidade;</li>
<li>a banda que um pacote usou nos enlaces anteriores é <b>desperdiçada</b> se ele for descartado adiante.</li></ul>
<p>Não há um aviso central de "rede cheia". Cada remetente <b>deduz</b> quanto a rede aguenta pelos sinais que recebe e se ajusta.</p>
<p class="muted">Além do CCNA; complementa a QoS do Módulo 6.</p>`},
{t:"A janela de congestionamento",html:`<p>Além da janela do receptor (rwnd), o remetente mantém a sua própria estimativa do que a rede aguenta: a <b>janela de congestionamento</b> (cwnd). Ela não vai no cabeçalho, existe só no remetente.</p>
<p class="mono">bytes não confirmados ≤ mín(cwnd, rwnd)</p>
<p>A vazão fica em torno de mín(cwnd, rwnd) ÷ RTT. Vale sempre a <b>menor</b> das duas: a rwnd protege o receptor; a cwnd protege a rede.</p>
<p>No Linux, <span class="mono">ss -ti</span> mostra a cwnd de cada conexão, em segmentos. No cenário 2 do Lab 9.3 (RTT de 50 ms, sem perda), ela estava em 6291.</p>`},
{t:"Partida lenta e prevenção",html:`<p><b>Partida lenta</b> (<i>slow start</i>): a cwnd cresce 1 MSS a cada ACK, ou seja, <b>dobra a cada RTT</b>. O nome é histórico: o crescimento é exponencial. Ela vai até um limiar, o <b>ssthresh</b> (<i>slow start threshold</i>).</p>
<p><b>Prevenção de congestionamento</b>: acima do ssthresh, a cwnd cresce cerca de <b>1 MSS por RTT</b>, devagar, sondando a rede.</p>
<p><b>Janela inicial:</b></p>
<ul><li>a RFC 5681 limita o início a 2, 3 ou 4 segmentos, conforme o MSS. Com MSS de 1460, são 3;</li>
<li>a RFC 6928, experimental, propõe mín(10 × MSS, máx(2 × MSS, 14.600 bytes)), ou seja, 10 segmentos com MSS de 1460. É o que o Linux usa.</li></ul>
<p>No Lab 9.1, a captura mostrou uma rajada inicial de <b>10 segmentos</b>.</p>`},
{t:"A reação à perda",html:`<p>Os dois sinais de perda da aula 9.6 recebem tratamentos diferentes (RFC 5681):</p>
<ul><li><b>3 ACKs duplicados:</b> os pacotes ainda passam, então a reação é moderada. ssthresh = metade do que está em voo (no mínimo 2 MSS). Retransmissão rápida e <b>recuperação rápida</b>: cwnd = ssthresh + 3 MSS, mais 1 MSS por ACK duplicado adicional. No primeiro ACK novo, cwnd = ssthresh, e o crescimento segue linear.</li>
<li><b>Temporizador esgotado:</b> o problema parece mais grave. ssthresh = metade, e a cwnd volta a <b>1 segmento</b>. Recomeça a partida lenta.</li></ul>
<p><b>Exemplo 9.7.1</b> (ssthresh inicial de 16, cwnd em MSS por RTT): 1, 2, 4, 8, 16 na partida lenta; 17, 18, 19, 20 na prevenção.</p>
<ul><li>Com 3 ACKs duplicados em cwnd = 20: ssthresh = 10; cwnd = 13 na recuperação; depois 10, 11, 12…</li>
<li>Se o temporizador esgotar: ssthresh = 10; cwnd = 1, 2, 4, 8, 10 e depois linear.</li></ul>`},
{t:"AIMD e o dente de serra",html:`<p>Somando as regras: a cwnd <b>aumenta</b> de forma aditiva (+1 MSS por RTT) e <b>diminui</b> de forma multiplicativa (÷ 2) a cada perda. É o <b>AIMD</b> (<i>Additive Increase, Multiplicative Decrease</i>).</p>
<p>Em regime, a cwnd sobe de W/2 até W, perde, cai para W/2, e repete. O desenho é um <b>dente de serra</b>, e a janela média é cerca de 0,75 × W.</p>
<p><b>Exemplo 9.7.2:</b> W = 20 MSS de 1460 bytes (233.600 bits) e RTT de 100 ms:</p>
<p class="mono">0,75 × 233.600 ÷ 0,1 ≈ 1,75 Mb/s</p>
<p>O AIMD tem uma propriedade importante: dois fluxos que disputam o mesmo gargalo tendem a convergir para <b>fatias iguais</b>. Quem tem mais banda perde mais na redução multiplicativa.</p>`},
{t:"CUBIC e BBR",html:`<p>O Reno cresce 1 MSS por RTT. Num caminho de BDP alto, recuperar milhares de segmentos depois de uma perda levaria minutos.</p>
<p><b>CUBIC</b> (RFC 9438), o padrão do Linux, e também o perfil "Internet" do Windows 11:</p>
<ul><li>na perda, reduz a janela para <b>70%</b> (β = 0,7), e não para 50%;</li>
<li>depois, a janela segue uma curva <b>cúbica do tempo</b> desde a perda: W(t) = C·(t − K)³ + W<sub>máx</sub>, com C = 0,4. Ela sobe depressa, desacelera perto da janela anterior (W<sub>máx</sub>, alcançada em K segundos) e volta a acelerar acima dela;</li>
<li>como depende do tempo, e não do RTT, cresce igual em caminhos curtos e longos. Em caminhos curtos, onde o Reno seria mais rápido, o CUBIC usa a estimativa do Reno (região "compatível com o Reno").</li></ul>
<p><b>BBR</b> (<i>Bottleneck Bandwidth and Round-trip propagation time</i>): não depende só da perda. Mede a banda do gargalo e o RTT mínimo e tenta operar com a fila vazia. Foi publicado pelo Google e está em especificação no IETF; ainda não é RFC. O rascunho atual (novembro de 2026) leva em conta também a taxa de perda.</p>
<p><b>Vegas</b>, histórico, foi o precursor do controle por atraso.</p>`},
{t:"ECN: avisar em vez de descartar",html:`<p>Com ECN (<i>Explicit Congestion Notification</i>, RFC 3168), o roteador <b>marca</b> o pacote em vez de descartá-lo. Usa os 2 bits ECN do byte de tráfego do IP:</p>
<ul><li><b>00</b>: o pacote não usa ECN;</li>
<li><b>10</b> ou <b>01</b> (ECT, <i>ECN-Capable Transport</i>): o remetente pode ser avisado;</li>
<li><b>11</b> (CE, <i>Congestion Experienced</i>): um roteador congestionado marcou o pacote.</li></ul>
<ol><li>As pontas combinam o ECN no handshake, com as flags ECE e CWR do SYN.</li>
<li>Um roteador com a fila crescendo (gerência ativa de fila, Módulo 6) troca ECT por <b>CE</b>.</li>
<li>O receptor ecoa a marca com o flag <b>ECE</b> do TCP.</li>
<li>O remetente reduz a cwnd como numa perda e confirma com <b>CWR</b>. Nenhum pacote se perdeu.</li></ol>
<p>Só funciona se as pontas e os roteadores do gargalo suportarem. O Linux, por padrão, aceita ECN quando o outro lado pede, mas não pede (<span class="mono">tcp_ecn = 2</span>). No Windows 11 deste curso, estava desligado.</p>`},
{t:"Equidade e perda",html:`<p><b>A divisão justa é por fluxo</b>, não por aplicação. Duas coisas a quebram:</p>
<ul><li><b>conexões paralelas:</b> cada uma recebe a sua fatia. Num gargalo de 100 Mb/s, uma aplicação com 9 conexões fica com cerca de 90 Mb/s, e outra, com 1 conexão, com cerca de 10 Mb/s (Exemplo 9.7.2);</li>
<li><b>UDP sem controle:</b> não reduz a taxa e ocupa o que os TCP liberam. No Lab 9.3, com 1% de perda, o UDP manteve 50,0 Mb/s, enquanto o TCP recuou: no ambiente já ajustado, o Reno ficou em 4,4 Mb/s, e o CUBIC, em 28,5 Mb/s.</li></ul>
<p><b>A perda limita enlaces longos.</b> Para o TCP clássico (Reno) em regime, com taxa de perda p (fórmula de Mathis e coautores):</p>
<p class="mono">vazão ≈ 1,22 × MSS ÷ (RTT × √p)</p>
<p><b>Exemplo 9.7.3:</b> MSS de 1460 bytes, RTT de 100 ms e perda de 0,01%: cerca de <b>14,2 Mb/s</b>, mesmo com 1 Gb/s disponível. Primeiro elimine a perda; depois considere outro algoritmo. O CUBIC fica acima da fórmula: no Lab 9.3, com 0,1% de perda, o Reno fez 12,0 Mb/s, e o CUBIC, 198 Mb/s.</p>`},
{t:"QUIC, profissão e erros comuns",html:`<p><b>QUIC</b> (RFC 9000) roda sobre UDP, mas tem controle de congestionamento próprio (RFC 9002), semelhante ao do TCP. Traz:</p>
<ul><li>fluxos independentes na mesma conexão: a perda num fluxo não trava os outros;</li>
<li>handshake integrado ao TLS 1.3: 1 RTT para começar, ou 0 RTT ao retomar;</li>
<li>um identificador de conexão que sobrevive à troca de endereço (Wi-Fi → rede móvel).</li></ul>
<p><b>Na profissão:</b></p>
<ul><li><b>Voz e backup no mesmo gargalo:</b> o TCP do backup cresce até perder e, enquanto isso, enche a fila. Medidas: fila prioritária para a voz (Módulo 6), gerência ativa de fila com ECN e algoritmo baseado em atraso nos servidores.</li>
<li><b>Aceleradores de download</b> abrem conexões paralelas. Em redes corporativas, limite a taxa por aplicação.</li></ul>
<p><b>Erros comuns:</b> confundir controle de fluxo (rwnd, receptor) com o de congestionamento (cwnd, rede); achar que com ECN nunca há perda; achar que mais conexões é sempre a solução: aumenta a fatia de quem abre, à custa dos outros.</p>`}
];
