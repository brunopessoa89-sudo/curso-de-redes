/* Aula do professor — Aula 6.2. Uma seção por slide. Base: Aula 6.2 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6b.
   A intensidade de tráfego e o RTT são do Módulo 1; os erros físicos (CRC), do Módulo 2; o DSCP e o ECN no cabeçalho, do Módulo 4. */
window.AULA=[
{t:"Onde a fila nasce",html:`
<p>O Módulo 1 mostrou que a fila cresce quando a intensidade de tráfego chega perto de 1, isto é, quando chega quase tanto tráfego quanto o enlace consegue transmitir. Agora vamos ver <b>onde</b> fica essa fila dentro do equipamento, o que ele faz quando ela enche e por que uma fila grande demais também é um problema.</p>
<p>A regra básica: <b>só há fila onde há um gargalo</b>, um ponto em que chega mais do que sai. Uma LAN de 1 Gb/s que entrega tráfego a uma WAN de 50 Mb/s é o exemplo clássico.</p>
<p>Isso importa porque "<i>output drops</i>" (descartes de saída) é um dos contadores mais vistos em chamados de lentidão, e ele <b>não</b> indica defeito físico.</p>`},
{t:"Fila na saída e na entrada",html:`
<ul><li><b>Na saída:</b> chega mais tráfego para uma porta do que ela transmite. É o caso mais comum: a WAN lenta da filial, ou vários servidores respondendo ao mesmo tempo para um só.</li>
<li><b>Na entrada:</b> o elemento de comutação (aula 6.1) é mais lento que as portas. Surge o <b>bloqueio no início da fila</b> (HOL, <i>head-of-line blocking</i>): o primeiro pacote espera por uma saída ocupada e trava os que estão atrás dele, mesmo que estes sigam para saídas livres.</li></ul>
<p>O efeito do HOL não é pequeno: num modelo clássico citado por Kurose e Ross, a fila de entrada pode crescer sem limite com a carga em apenas 58% da capacidade. Por isso, os equipamentos modernos usam, na entrada, uma fila separada para cada saída (<i>virtual output queues</i>): quem espera uma saída ocupada não trava quem vai para outra.</p>`},
{t:"Fila cheia: o descarte no fim",html:`
<p>A política mais simples é o <b>descarte no fim da fila</b> (<i>tail drop</i>): se a fila está cheia, o pacote que chega é jogado fora.</p>
<p>O problema aparece com o TCP, que reduz a velocidade quando perde pacotes (Módulo 9). Quando a fila enche, ela descarta pacotes de <b>muitos fluxos ao mesmo tempo</b>. Todos reduzem a velocidade juntos, o enlace fica ocioso, todos voltam a acelerar juntos e a fila enche de novo. Esse vaivém se chama <b>sincronização global</b>: o enlace alterna entre cheio e vazio, e a média de uso cai.</p>`},
{t:"RED, WRED e ECN",html:`
<table><tr><th>Política</th><th>Como funciona</th><th>Efeito</th></tr>
<tr><td><b>RED</b> (<i>Random Early Detection</i>, detecção antecipada aleatória)</td><td>Começa a descartar ao acaso <b>antes</b> de a fila encher, com probabilidade crescente</td><td>Os fluxos reduzem em momentos diferentes; a fila fica mais curta</td></tr>
<tr><td><b>WRED</b> (<i>Weighted RED</i>, RED ponderado)</td><td>RED com limites diferentes por classe, pelo DSCP (aula 6.4)</td><td>Descarta primeiro o tráfego menos importante</td></tr>
<tr><td><b>ECN</b></td><td>Em vez de descartar, <b>marca</b> o pacote; o destino avisa a origem, que reduz a velocidade</td><td>Sinaliza congestionamento sem perda; exige suporte nas pontas e no roteador do gargalo (Módulo 9)</td></tr></table>
<p>O RED e seus sucessores formam a família da <b>gerência ativa de fila</b> (AQM, <i>Active Queue Management</i>): o equipamento age antes de a fila transbordar, em vez de só esperar ela encher.</p>`},
{t:"Lendo os contadores",html:`
<p>No IOS, <code>show interfaces</code> mostra as filas:</p>
<ul><li><b>Input queue 0/75/0:</b> tamanho atual, máximo e descartes da fila de entrada.</li>
<li><b>Total output drops:</b> pacotes descartados na fila de saída. Indica <b>congestionamento</b>, não defeito de cabo.</li>
<li><b>Output queue 39/40:</b> a fila de saída quase cheia no momento da leitura.</li>
<li><b>Queueing strategy: fifo:</b> uma fila só, na ordem de chegada.</li></ul>
<p>Erros físicos aparecem em outro lugar: CRC e erros de entrada (Módulo 2). Se o chamado mostra <i>output drops</i> crescendo e CRC parado, o problema é de capacidade, não de cabo.</p>`},
{t:"Quanto buffer?",html:`
<ul><li><b>Regra clássica:</b> buffer ≈ capacidade × RTT. É o que um fluxo TCP precisa para manter o enlace cheio enquanto reduz a velocidade.</li>
<li><b>Com muitos fluxos</b> (N): basta capacidade × RTT ÷ √N, porque os fluxos não reduzem todos ao mesmo tempo (Appenzeller, 2004).</li></ul>
<p>No Exemplo 6.2.1, um enlace de 10 Gb/s com RTT de 250 ms daria 2,5 Gbit (≈ 312,5 MB) pela regra clássica. Com 10 000 fluxos, a divisão por √10 000 = 100 leva a ≈ 3,1 MB. Num núcleo com milhares de fluxos, um buffer de centenas de megabytes só acrescentaria atraso.</p>`},
{t:"Bufferbloat",html:`
<p>Buffer demais não aumenta a vazão: o enlace já está cheio. Ele só <b>aumenta o atraso</b>, porque cada pacote espera atrás de todos os que estão na fila:</p>
<p style="text-align:center"><b>espera com a fila cheia = tamanho do buffer ÷ capacidade do enlace</b></p>
<p>Exemplo 6.2.2: 1 MB (8 Mbit) num enlace de 10 Mb/s dá 0,8 s; 256 KiB (≈ 2,1 Mbit) num upload de 2 Mb/s dá ≈ 1,05 s. Durante um backup para a nuvem, a chamada de vídeo fica inutilizável <b>sem perder nenhum pacote</b>.</p>
<p>As soluções: AQM moderna, como o CoDel (<i>Controlled Delay</i>) e o FQ-CoDel (<i>Flow Queue CoDel</i>, com uma fila por fluxo), que controlam o <b>tempo</b> na fila e não o tamanho dela (<b>além do CCNA</b>); e a QoS (aula 6.4), que tira o tráfego interativo da fila longa.</p>`},
{t:"A fila medida e as microrrajadas",html:`
<p>No Lab 6.2 (EVE-NG), a mesma rajada de 42 Mb/s passou <b>sem descarte de saída no R1</b> enquanto a saída não tinha limite. Com uma moldagem de 10 Mb/s e fila de 64 pacotes, a voz de teste perdeu 64% e o RTT médio dela subiu de 1 ms para 24 ms (o máximo, de 26 para 86 ms).</p>
<p>A conta confere: 64 pacotes de 1500 bytes a 10 Mb/s são 64 × 1500 × 8 ÷ 10 000 000 ≈ 77 ms de espera para o último da fila. (O "backup" do lab foi um ping em rajada, que não reduz a velocidade como o TCP.)</p>
<p><b>Microrrajadas.</b> Um gráfico com média de 30% pode esconder rajadas de milissegundos a 100%, que enchem a fila e geram descartes. Os gráficos de 5 minutos não as mostram; os contadores de descarte, sim.</p>
<ul><li><b>"Aumentar o buffer resolve os descartes."</b> Pode trocar perda por atraso, que é tão ruim quanto para tráfego interativo.</li>
<li><b>"Média de 30%, logo não há congestionamento."</b> Veja os descartes.</li></ul>`},
{t:"Na profissão",html:`
<ul><li><b>Filial com WAN lenta:</b> o tráfego da LAN chega a 1 Gb/s e sai a dezenas de Mb/s. A fila de saída da WAN é <b>o</b> ponto de congestionamento, e é lá que se aplica a QoS (aulas 6.3 e 6.4).</li>
<li><b>Datacenter:</b> descartes em portas de servidor com utilização média baixa costumam ser microrrajadas, vários servidores respondendo ao mesmo tempo. A solução passa por buffers adequados no switch e pelo desenho da aplicação.</li>
<li><b>Chamado de lentidão:</b> leia <i>output drops</i>, a fila e o CRC antes de trocar cabo ou equipamento.</li></ul>`}
];
