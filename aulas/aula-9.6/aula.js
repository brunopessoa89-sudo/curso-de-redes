/* Aula do professor — Aula 9.6. Uma seção por slide. Base: Aula 9.6 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9f,
   a ficha dos Labs 9.1 a 9.4 (etapa3/fichas/lab-9.1-9.4.md, Ubuntu 26.04.1, 09/12/2026) e o teste de controle de fluxo no Windows 11 (17/12/2026).
   Fontes conferidas em 17/12: RFC 6298 (RTO), RFC 5681 (3 ACKs duplicados), RFC 2018 (uma perda por RTT sem SACK),
   include/net/tcp.h do Linux (TCP_RTO_MIN = HZ/5, TCP_RTO_MAX_SEC = 120, TCP_DELACK_MAX = HZ/5).
   A janela deslizante e o SACK (9.4) e a opção de escala no SYN (9.5) já foram apresentados; aqui se usa o que eles permitem. */
window.AULA=[
{t:"Quando retransmitir e quanto enviar",html:`<p>O TCP toma duas decisões o tempo todo:</p>
<ul><li><b>quando retransmitir</b>: cedo demais repete à toa; tarde demais deixa a conexão parada;</li>
<li><b>quanto enviar</b> sem esgotar o buffer do receptor.</li></ul>
<p>A primeira depende de uma estimativa do RTT (<i>round-trip time</i>, tempo de ida e volta). A segunda depende da <b>janela anunciada</b> pelo receptor. Juntas, explicam muitos chamados de "transferência lenta", como o clássico "temos 1 Gb/s e o backup anda a 5 Mb/s".</p>
<p class="muted">Além do CCNA.</p>`},
{t:"Duas formas de detectar perda",html:`<p>O remetente percebe que um segmento se perdeu de duas maneiras:</p>
<ul><li><b>ACKs duplicados.</b> Os segmentos seguintes chegaram, e o receptor repete o ACK do byte que falta. Com <b>3 ACKs duplicados</b> (RFC 5681), o remetente retransmite na hora, sem esperar o temporizador. É a <b>retransmissão rápida</b>.</li>
<li><b>Temporizador esgotado.</b> Nenhum ACK novo chegou dentro do prazo, o RTO (<i>retransmission timeout</i>). O remetente retransmite e <b>dobra</b> o RTO a cada nova expiração (<i>backoff</i>).</li></ul>
<p>A retransmissão rápida custa cerca de um RTT. O temporizador costuma custar muito mais. Mas ela precisa de segmentos <b>depois</b> do perdido: se a perda é o último segmento de uma resposta, não há quem gere os ACKs duplicados, e, no TCP clássico, sobra o temporizador. A RFC 8985 (RACK-TLP) acrescenta uma sonda: depois de cerca de 2 RTTs sem ACK, o remetente reenvia o último segmento: se era só ele que faltava, está resolvido; se faltava mais, a resposta mostra o quê.</p>`},
{t:"Exemplo 9.6.1 e o ganho do SACK",html:`<p><b>Exemplo 9.6.1:</b> segmentos de 1000 bytes a partir de seq 5001; o de seq 6001 se perde.</p>
<ol><li>O 5001 chega: ACK 6001.</li>
<li>O 7001, o 8001 e o 9001 chegam fora de ordem: três ACKs 6001 duplicados. Com SACK, eles levam os blocos 7001–8001, 7001–9001 e 7001–10001.</li>
<li>O remetente retransmite o 6001. O receptor já guardava 7001 a 10000, então o ACK salta para <b>10001</b>.</li></ol>
<p><b>Quando o SACK faz diferença:</b> com várias perdas na mesma janela. Só com o ACK cumulativo, o remetente descobre <b>uma perda por RTT</b> (RFC 2018): retransmite o primeiro buraco, espera o ACK e só então vê o próximo. Com SACK, os blocos mostram todos os buracos de uma vez, e eles são retransmitidos no mesmo RTT.</p>`},
{t:"Medir o RTT",html:`<p>O RTT muda o tempo todo, e o RTO precisa acompanhar. A RFC 6298 mantém duas médias. Para cada nova amostra R:</p>
<ol><li><b>RTTVAR</b>, a variação do RTT: (1 − β) · RTTVAR + β · |SRTT − R|, com β = 0,25. Usa o SRTT <b>anterior</b>.</li>
<li><b>SRTT</b>, o RTT suavizado: (1 − α) · SRTT + α · R, com α = 0,125.</li>
<li><b>RTO</b> = SRTT + 4 · RTTVAR.</li></ol>
<p>Na primeira amostra: SRTT = R e RTTVAR = R ÷ 2. Antes de qualquer amostra, o RTO é de 1 s.</p>
<p>O termo 4 · RTTVAR é a margem: num caminho estável, o RTO fica perto do RTT; num caminho que oscila, ele se afasta, para não disparar à toa.</p>
<p><b>Algoritmo de Karn:</b> não se mede o RTT em segmentos retransmitidos, porque não dá para saber a qual dos envios o ACK responde. A exceção é o uso da opção de <i>timestamps</i>, que identifica o envio.</p>`},
{t:"Exemplo 9.6.2 e os limites do RTO",html:`<p><b>Exemplo 9.6.2:</b> SRTT = 100 ms, RTTVAR = 10 ms, nova amostra de 140 ms.</p>
<ul><li>RTTVAR = 0,75 × 10 + 0,25 × |100 − 140| = <b>17,5 ms</b>;</li>
<li>SRTT = 0,875 × 100 + 0,125 × 140 = <b>105 ms</b>;</li>
<li>RTO = 105 + 4 × 17,5 = <b>175 ms</b>.</li></ul>
<p>Se o temporizador expirar, o próximo RTO é 350 ms, depois 700 ms, até chegar uma nova amostra válida.</p>
<p><b>Limites:</b></p>
<ul><li>a RFC 6298 recomenda arredondar o RTO para no mínimo <b>1 s</b>, e permite um máximo, desde que de pelo menos 60 s;</li>
<li>o Linux usa mínimo de <b>200 ms</b> e máximo de <b>120 s</b>.</li></ul>
<p>Numa LAN com RTT de 1 ms, uma perda recuperada pelo temporizador custa pelo menos 200 vezes o RTT. Por isso a retransmissão rápida é tão importante.</p>`},
{t:"Controle de fluxo",html:`<p>O receptor guarda os bytes num buffer até a aplicação lê-los. Em cada segmento, ele anuncia na <b>janela</b> quanto ainda cabe:</p>
<p class="mono">rwnd = buffer − (último byte recebido − último byte lido pela aplicação)</p>
<p>O remetente mantém os <b>bytes não confirmados ≤ rwnd</b>.</p>
<p>Se a aplicação do receptor para de ler, o buffer enche e a janela chega a <b>zero</b>. O remetente para e envia <b>sondas</b> periódicas, pequenas, até a janela abrir. Nada se perde: é a aplicação, e não a rede, que dita o ritmo.</p>
<p>Na captura, o Wireshark separa os dois casos com os filtros <span class="mono">tcp.analysis.zero_window</span> (o segmento que anuncia janela zero) e <span class="mono">tcp.analysis.zero_window_probe</span> (as sondas).</p>`},
{t:"A janela limita a vazão",html:`<p>Com uma janela de W bytes, o remetente envia no máximo W por RTT:</p>
<p class="mono">vazão ≤ janela × 8 ÷ RTT</p>
<p><b>Exemplo 9.6.3:</b> sem escala de janela (65.535 bytes) e com RTT de 50 ms, 65.535 × 8 ÷ 0,05 ≈ <b>10,5 Mb/s</b>, mesmo num enlace de 1 Gb/s.</p>
<p><b>Produto banda × atraso (BDP, <i>bandwidth-delay product</i>):</b> para ocupar um caminho de banda B e RTT T, a janela precisa ser de pelo menos B × T. Para 1 Gb/s e 50 ms: 10⁹ × 0,05 = 50 Mbit = <b>6,25 MB</b>. Isso pede escala 7 (6,25 MB ÷ 65.535 ≈ 95,4 → 2⁷ = 128).</p>
<p>Os sistemas atuais ajustam os buffers sozinhos (<i>autotuning</i>). Mas limites configurados, aplicações que fixam o buffer e equipamentos que removem a opção de escala impedem a janela de crescer.</p>`},
{t:"ACK atrasado e Nagle",html:`<p><b>ACK atrasado:</b> o receptor pode esperar um pouco antes de confirmar. Em geral, confirma pelo menos a cada 2 segmentos completos e nunca espera 0,5 s ou mais (RFC 9293). O Linux espera no máximo 200 ms. Isso reduz o número de ACKs pela metade.</p>
<p><b>Algoritmo de Nagle:</b> o remetente segura pedaços pequenos enquanto houver dados sem confirmação, para juntá-los num segmento só.</p>
<p>Os dois juntos podem travar uma aplicação interativa: o remetente espera o ACK para enviar o resto, e o receptor espera mais dados para enviar o ACK. Por isso aplicações sensíveis a atraso (terminais remotos, jogos, alguns protocolos de banco de dados) ligam a opção <span class="mono">TCP_NODELAY</span>, que desliga o Nagle.</p>`},
{t:"Na profissão e erros comuns",html:`<ul><li><b>Backup lento entre sites distantes:</b> antes de pedir mais banda, confira a escala de janela no SYN e os limites de buffer dos servidores. A conta janela ÷ RTT dá o teto.</li>
<li><b>Janela zero no servidor:</b> a aplicação ou o disco do receptor não acompanha. A rede está bem.</li>
<li><b>Retransmissões:</b> combine a captura com os contadores das interfaces do caminho (<span class="mono">show interfaces</span>, Módulos 1 e 6) para separar erro físico de descarte em fila.</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li>"Retransmissão significa enlace com erro." A causa mais comum é a <b>fila cheia</b> no gargalo, não o erro físico.</li>
<li>"A janela é a do cabeçalho." É preciso multiplicar pelo fator de escala do SYN. Sem ver o SYN, o Wireshark não sabe o fator e avisa que ele é desconhecido.</li>
<li>"Calcular primeiro o SRTT e depois o RTTVAR." O RTTVAR usa o SRTT anterior. Inverter a ordem muda o resultado.</li></ul>`}
];
