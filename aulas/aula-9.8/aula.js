/* Aula do professor — Aula 9.8. Uma seção por slide. Base: Aula 9.8 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9h,
   a ficha dos Labs 9.1 a 9.4 (etapa3/fichas/lab-9.1-9.4.md, Ubuntu 26.04.1, 09/12/2026) e os sintomas de conexão medidos no Windows 11 (17/12/2026).
   Fontes conferidas em 17/12: Wireshark Display Filter Reference (tcp.analysis.flags, duplicate_ack, lost_segment, out_of_order, fast_retransmission,
   zero_window, window_full, keep_alive), página de manual ss(8) (campos de -i).
   Os sinais isolados já foram vistos: RST e porta filtrada (9.1, 9.5), janela e RTO (9.6), cwnd e Mathis (9.7). Aqui eles viram um roteiro de diagnóstico. */
window.AULA=[
{t:"Do sintoma à causa",html:`<p>Os chamados chegam assim: "a conexão não abre", "a transferência está lenta", "a chamada picota". Nenhum diz qual camada falhou.</p>
<p>Esta aula junta os sinais das aulas anteriores num <b>roteiro</b>: que evidência procurar, onde procurar e o que ela prova. O objetivo é não pedir mais banda quando o problema é a janela, nem trocar cabos quando o problema é a fila.</p>
<p>Um diagnóstico bem feito tem quatro partes: o <b>sintoma exato</b>, a <b>evidência</b> (captura, contadores, medida), a <b>conta</b> que liga uma à outra e a <b>causa</b>.</p>
<p class="muted">CCST 1.2 (banda × vazão, iperf), 5.2 (Wireshark) e 5.3 (efeito de firewalls); CCNA v2.0 2.4 (captura de pacotes).</p>`},
{t:"A conexão não abre",html:`<p>Quatro quadros diferentes, cada um com a sua assinatura:</p>
<ul><li><b>"Conexão recusada":</b> o SYN recebe um <b>RST</b>. Nada escuta na porta, ou o serviço recusa. No Linux do Lab 9.2, o erro foi imediato.</li>
<li><b>"Tempo esgotado"</b> depois de muitos segundos: o SYN se repete sem resposta. Firewall descartando, rota de volta ausente ou host desligado.</li>
<li><b>"Conexão reiniciada"</b> no meio: um RST chega com a conexão aberta. A aplicação abortou, um firewall encerrou a conexão, ou um equipamento intermediário interferiu.</li>
<li><b>O handshake completa, mas os dados grandes nunca são confirmados:</b> buraco negro de MTU (Módulo 6). Os segmentos pequenos passam; os grandes somem.</li></ul>
<p><b>Cuidado com o tempo no Windows.</b> Num Windows 11, mesmo em 127.0.0.1, a recusa levou cerca de <b>2 s</b> para aparecer (de 2,01 a 2,05 s em 5 tentativas), contra microssegundos no Linux. A mensagem diz que a máquina recusou "ativamente". Uma recusa "lenta" no Windows não é, por si só, sinal de firewall.</p>`},
{t:"Reinício no meio da conexão",html:`<p>Um RST com a conexão aberta encerra tudo na hora. Para a aplicação, a diferença é clara:</p>
<ul><li>no encerramento normal (FIN), a leitura devolve "fim dos dados", sem erro;</li>
<li>no RST, a leitura dá <b>erro</b>. No Windows, o código é 10054 ("o host remoto forçou o cancelamento"); no Linux, "Connection reset by peer".</li></ul>
<p><b>A causa mais comum em conexões longas e ociosas é um firewall com estado:</b> ele esquece a conexão depois de um tempo sem tráfego, e o próximo pacote recebe um RST, ou é descartado. As saídas:</p>
<ul><li>ajustar o tempo limite de inatividade no firewall;</li>
<li>ativar <i>keepalives</i> na aplicação, para que a conexão nunca fique ociosa tempo demais. Na captura, o filtro <span class="mono">tcp.analysis.keep_alive</span> mostra esses segmentos.</li></ul>
<p>Para descobrir quem enviou o RST, compare a captura nas duas pontas: se nenhuma delas o enviou, foi um equipamento no meio.</p>`},
{t:"Transferência lenta: as três causas",html:`<p>"Copia a 5 Mb/s num enlace de 1 Gb/s" tem três causas possíveis, cada uma com evidências diferentes:</p>
<ul><li><b>Janela:</b> nenhuma retransmissão; a vazão bate com janela ÷ RTT; o SYN sem escala de janela, ou uma janela anunciada pequena; marcas de janela cheia ou janela zero. Correção: escala, buffers, uma aplicação que leia mais depressa.</li>
<li><b>Perda:</b> retransmissões e ACKs duplicados, sem grande aumento do RTT. Correção: primeiro a camada física ou o rádio; depois, o algoritmo.</li>
<li><b>Gargalo com fila:</b> o RTT sobe muito durante a transferência, e as perdas vêm em rajadas. Correção: QoS, gerência ativa de fila, limitar a taxa.</li></ul>
<p>Cada causa tem a sua conta: janela × 8 ÷ RTT (aula 9.6), a fórmula de Mathis (aula 9.7) e a comparação entre o RTT em repouso e o RTT durante a transferência.</p>`},
{t:"Como testar cada causa",html:`<ol><li><b>Janela:</b> calcule janela × 8 ÷ RTT. Se o resultado bate com a vazão observada, e não há retransmissões, achou. Confirme no SYN e no SYN+ACK se a escala foi combinada.</li>
<li><b>Perda:</b> rode um <span class="mono">ping</span> longo e olhe os <b>contadores de erro</b> das interfaces do caminho (CRC, <i>input errors</i>; Módulos 1 e 2). Retransmissões com contadores zerados apontam para descarte em fila, não para erro físico.</li>
<li><b>Fila:</b> rode um <span class="mono">ping</span> <b>ao mesmo tempo</b> que a transferência. Se o RTT sobe de dezenas para centenas de milissegundos, a fila do gargalo está enchendo (<i>bufferbloat</i>, Módulo 6).</li></ol>
<p>Meça antes e depois de qualquer mudança, com a mesma ferramenta (<span class="mono">iperf3</span>, Lab 9.3).</p>`},
{t:"Exemplo 9.8.1",html:`<p>Três chamados, todos com "o arquivo copia a cerca de 5 Mb/s num enlace de 1 Gb/s":</p>
<ul><li><b>A:</b> RTT de 100 ms, nenhuma retransmissão, SYN+ACK do servidor <b>sem</b> escala de janela. <b>Janela:</b> 65.535 × 8 ÷ 0,1 ≈ 5,24 Mb/s, que bate com o observado.</li>
<li><b>B:</b> RTT de 100 ms, uma retransmissão a cada poucos milhares de segmentos e contadores de CRC subindo numa interface. <b>Perda física:</b> a fórmula de Mathis dá a mesma ordem de grandeza.</li>
<li><b>C:</b> o RTT sobe de 20 ms para 300 ms durante a cópia, com perdas em rajadas. <b>Fila no gargalo:</b> o enlace de 1 Gb/s não é o gargalo; há um trecho mais lento, com buffer grande.</li></ul>
<p>Mesmo sintoma, três causas, três correções diferentes. Aumentar o enlace de 1 Gb/s não resolveria nenhum dos três.</p>`},
{t:"Wireshark: filtros e gráficos",html:`<ul><li><span class="mono">tcp.flags.syn == 1 && tcp.flags.ack == 0</span>: inícios de conexão;</li>
<li><span class="mono">tcp.flags.reset == 1</span>: os RST;</li>
<li><span class="mono">tcp.analysis.flags</span>: tudo o que a análise marcou de uma vez;</li>
<li><span class="mono">tcp.analysis.retransmission</span>, <span class="mono">fast_retransmission</span> e <span class="mono">duplicate_ack</span>: perdas;</li>
<li><span class="mono">tcp.analysis.zero_window</span> e <span class="mono">window_full</span>: o receptor ou a janela limitando;</li>
<li><span class="mono">icmp.type == 3 && icmp.code == 3</span>: porta UDP inalcançável.</li></ul>
<p><b>Atenção a <span class="mono">tcp.analysis.lost_segment</span>:</b> ele indica segmentos que <b>não foram capturados</b>, comum no início da captura. Não prova perda na rede.</p>
<p><b>Gráficos</b> (<i>Statistics → TCP Stream Graphs</i>): <i>Time Sequence (Stevens)</i> mostra a partida lenta e as pausas; <i>Throughput</i>, a vazão; <i>Round Trip Time</i>, o RTT ao longo da conexão.</p>`},
{t:"ss -ti e o roteador",html:`<p>No Linux, <span class="mono">ss -ti</span> mostra o estado interno de cada conexão. Pela página de manual:</p>
<ul><li>o nome do algoritmo (por exemplo, <span class="mono">cubic</span>);</li>
<li><span class="mono">wscale:</span> os fatores de escala de envio e de recepção;</li>
<li><span class="mono">rto:</span> o temporizador, em ms;</li>
<li><span class="mono">rtt:</span> o RTT médio e o desvio, em ms;</li>
<li><span class="mono">mss</span>, <span class="mono">cwnd</span> e <span class="mono">ssthresh</span>. Um ssthresh presente indica que a conexão já saiu da primeira partida lenta: em geral, por perda, mas o CUBIC também pode sair ao perceber o RTT subindo (RFC 9438 e 9406).</li></ul>
<p>Com a cwnd, o MSS e o RTT, dá para estimar a vazão: cwnd × MSS × 8 ÷ RTT. No Chamado B do Lab 9.4, com a fila num roteador intermediário: cwnd 553, RTT 322 ms, estimativa de 19,9 Mb/s, contra 18,6 Mb/s medidos.</p>
<p><b>No roteador Cisco,</b> <span class="mono">show tcp brief</span> lista só as conexões do próprio equipamento (SSH, BGP). Para o tráfego que <b>passa</b> por ele, as evidências estão nos contadores de interface e de fila (Módulo 6).</p>`},
{t:"Erros comuns e o relatório",html:`<p><b>Erros comuns:</b></p>
<ul><li><b>Capturar no lugar errado.</b> A captura no remetente mostra o que foi enviado, inclusive o que se perderá adiante. Para provar perda, capture nas duas pontas ou compare com os contadores do caminho.</li>
<li><b>Tratar a banda do enlace como vazão do TCP.</b> A vazão é limitada por mín(cwnd, rwnd) ÷ RTT.</li>
<li><b>Ignorar o <i>offload</i>.</b> Com <i>segmentation offload</i>, a captura no remetente mostra "segmentos" maiores que o MSS (no Lab 9.1, até 65.160 bytes). A placa os divide depois.</li></ul>
<p><b>O relatório do chamado:</b> o sintoma exato; onde e quando foi feita a captura; o RTT; as retransmissões; a janela; o que mudou recentemente; e a conclusão sempre apoiada em evidência.</p>
<p><b>Pontes:</b> perda física → Módulos 1 e 2; fila e MTU → Módulo 6; NAT e serviços → Módulo 10; firewall → Módulo 12.</p>`}
];
