/* Aula do professor — Aula 9.5. Uma seção por slide. Base: Aula 9.5 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9e,
   a ficha dos Labs 9.1 a 9.4 (etapa3/fichas/lab-9.1-9.4.md, Ubuntu 26.04.1, 09/12/2026) e os estados observados no Windows 11 em 17/12/2026.
   Fontes conferidas em 17/12: RFC 9293 (flags, estados), docs.kernel.org ip-sysctl (ip_local_port_range, tcp_syncookies,
   tcp_syn_retries, tcp_syn_linear_timeouts), include/net/tcp.h do Linux (TCP_TIMEWAIT_LEN = 60 s).
   Portas, sockets e o RST da porta fechada (9.1), checksum (9.2), janela e SACK (9.4) já foram apresentados. */
window.AULA=[
{t:"Por que olhar o TCP por dentro",html:`<p>O TCP entrega um <b>fluxo de bytes</b> confiável e ordenado entre dois processos. Ele usa as peças das aulas 9.3 e 9.4 (checksum, ACK, número de sequência, temporizador e janela), mas acrescenta uma coisa: antes de enviar dados, os dois lados <b>abrem uma conexão</b> e combinam números e opções.</p>
<p>Tudo isso fica escrito nos cabeçalhos e aparece numa captura. É o que você lê quando:</p>
<ul><li>uma conexão não abre;</li>
<li>chega um RST inesperado;</li>
<li>um servidor acumula conexões presas.</li></ul>
<p class="muted">CCST 1.5; estados e opções vão além do CCNA.</p>`},
{t:"O cabeçalho TCP",html:`<p>O cabeçalho tem <b>20 bytes</b> sem opções e pode chegar a <b>60</b> com elas:</p>
<ul><li><b>portas de origem e destino</b> (16 bits cada): identificam os processos;</li>
<li><b>número de sequência</b> (32 bits): a posição do <b>primeiro byte</b> deste segmento no fluxo;</li>
<li><b>número de ACK</b> (32 bits): o <b>próximo byte esperado</b>. É cumulativo, como no Go-Back-N;</li>
<li><b>comprimento do cabeçalho</b> (4 bits): em palavras de 32 bits, de 5 a 15, ou seja, de 20 a 60 bytes;</li>
<li><b>flags</b> (8 bits), explicadas a seguir;</li>
<li><b>janela</b> (16 bits): quanto o receptor ainda aceita (aula 9.6);</li>
<li><b>checksum</b> (16 bits): como no UDP, com pseudocabeçalho, mas aqui obrigatório;</li>
<li><b>ponteiro de urgência</b> (16 bits): raramente usado;</li>
<li><b>opções</b>: de 0 a 40 bytes.</li></ul>
<p>Os números contam <b>bytes</b>, não segmentos. Um segmento de 500 bytes que começa em 1001 é seguido por outro que começa em 1501.</p>`},
{t:"As flags",html:`<p>Cada flag é um bit que liga ou desliga um significado:</p>
<ul><li><b>SYN</b> (<i>synchronize</i>): abre a conexão e sincroniza o número inicial;</li>
<li><b>ACK</b>: o campo de ACK é válido. Depois do primeiro segmento, vai ligado em todos;</li>
<li><b>FIN</b> (<i>finish</i>): "terminei de enviar" neste sentido;</li>
<li><b>RST</b> (<i>reset</i>): aborta a conexão na hora, ou recusa uma que não existe;</li>
<li><b>PSH</b> (<i>push</i>): pede que os dados sejam entregues já à aplicação;</li>
<li><b>URG</b>: o ponteiro de urgência é válido;</li>
<li><b>ECE</b> e <b>CWR</b>: sinais do ECN (<i>Explicit Congestion Notification</i>, aviso explícito de congestionamento; aula 9.7).</li></ul>
<p>Na captura, as combinações dizem muito: SYN sozinho é um pedido de conexão; SYN+ACK é o aceite; RST+ACK em resposta a um SYN é uma recusa.</p>`},
{t:"O handshake de três vias",html:`<p>Antes dos dados, três segmentos:</p>
<ol><li><b>Cliente → servidor: SYN</b>, com o número inicial x e as opções do cliente.</li>
<li><b>Servidor → cliente: SYN+ACK</b>, com o número inicial y, ACK = x + 1 e as opções do servidor.</li>
<li><b>Cliente → servidor: ACK</b>, com seq = x + 1 e ACK = y + 1. A conexão está estabelecida.</li></ol>
<p>Dois detalhes importam:</p>
<ul><li>O SYN e o FIN <b>consomem um número de sequência</b>, mesmo sem dados. Por isso o ACK do SYN é x + 1.</li>
<li>Os números iniciais são <b>imprevisíveis</b> (RFC 9293). Quem quisesse injetar um segmento falso precisaria adivinhar o número certo.</li></ul>
<p>O Wireshark mostra números <b>relativos</b>, começando em 0, para facilitar a leitura. O número real (absoluto) também aparece no detalhe do pacote.</p>`},
{t:"As opções do SYN",html:`<p>No SYN e no SYN+ACK, cada lado anuncia o que suporta:</p>
<ul><li><b>MSS</b> (<i>Maximum Segment Size</i>): o maior bloco de dados que o lado aceita. Na Ethernet com IPv4: 1500 − 20 (IP) − 20 (TCP) = <b>1460</b>; com IPv6, 1440.</li>
<li><b>Escala de janela</b>: multiplica a janela de 16 bits por 2ˢ, com s de 0 a 14. Só vale se <b>os dois</b> lados a enviarem no SYN.</li>
<li><b>SACK permitido</b>: autoriza os blocos SACK da aula 9.4.</li>
<li><b><i>Timestamps</i></b>: servem para medir o RTT e para o PAWS. Ocupam 12 bytes em cada segmento, e por isso o Linux mostra um MSS efetivo de 1460 − 12 = <b>1448</b>.</li></ul>
<p><b>No Lab 9.1</b>, as duas pontas anunciaram MSS 1460, escala 9, SACK e <i>timestamps</i>. Com o <i>offload</i> desligado, os 50 MB foram em segmentos de 1448 bytes.</p>
<p><b>No Lab 9.4</b>, o servidor deixou de enviar a escala. Ela ficou desligada nos dois sentidos, e a vazão caiu para 5,2 Mb/s.</p>`},
{t:"Sequência e ACK na prática",html:`<p><b>Exemplo 9.5.1:</b> o cliente escolhe x = 1000, e o servidor y = 5000. O cliente envia 500 bytes, o servidor responde com 1200, e o cliente fecha.</p>
<ol><li>Handshake: SYN seq 1000; SYN+ACK seq 5000, ack 1001; ACK seq 1001, ack 5001.</li>
<li>O cliente envia 500 bytes com seq 1001.</li>
<li>O servidor responde com seq 5001 e ack <b>1501</b> (1001 + 500), levando os seus 1200 bytes.</li>
<li>O cliente envia FIN com seq 1501 e ack <b>6201</b> (5001 + 1200).</li>
<li>O servidor envia FIN com seq 6201 e ack <b>1502</b>: o FIN do cliente consumiu um número.</li>
<li>O cliente confirma com ack <b>6202</b>.</li></ol>
<p>A regra para conferir qualquer captura: <b>ACK = seq + bytes de dados</b> (+ 1 se houver SYN ou FIN). No Lab 9.1: o segmento com seq 1 e 206 bytes recebeu ACK 207.</p>`},
{t:"Encerramento e estados",html:`<p>Cada sentido fecha separadamente: FIN de um lado e ACK do outro; depois, FIN do outro lado e ACK. O <b>RST</b> encerra de imediato, sem essa troca.</p>
<p>No caminho, cada ponta passa por estados (RFC 9293):</p>
<ul><li><b>LISTEN</b>: o servidor espera conexões;</li>
<li><b>SYN-SENT</b> e <b>SYN-RECEIVED</b>: o handshake está em andamento;</li>
<li><b>ESTABLISHED</b>: a conexão está aberta;</li>
<li>quem fecha primeiro passa por <b>FIN-WAIT-1</b> e <b>FIN-WAIT-2</b> e termina em <b>TIME-WAIT</b>;</li>
<li>quem recebe o primeiro FIN vai para <b>CLOSE-WAIT</b>: o outro lado fechou, e <b>a aplicação local ainda precisa fechar</b>. Quando ela fecha, envia o seu FIN e espera em <b>LAST-ACK</b>;</li>
<li>se os dois fecham ao mesmo tempo, passam por <b>CLOSING</b>.</li></ul>
<p><b>Por que o TIME-WAIT existe:</b> para poder repetir o último ACK, se ele se perder, e para que segmentos atrasados da conexão antiga não sejam aceitos por uma nova com a mesma quádrupla. A norma fala em 2 × MSL (<i>Maximum Segment Lifetime</i>, o tempo máximo de vida de um segmento na rede). O Linux usa 60 segundos.</p>`},
{t:"Porta fechada, porta filtrada e SYN flood",html:`<p>Você já viu na aula 9.1 que uma porta <b>fechada</b> responde ao SYN com RST, e o erro é imediato. Uma porta <b>filtrada</b> por um firewall que descarta não responde nada. O cliente repete o SYN com intervalos crescentes até desistir. O resultado é um "tempo esgotado".</p>
<p>No Linux recente, as primeiras repetições saem a cada segundo e só depois os intervalos dobram (parâmetro <span class="mono">tcp_syn_linear_timeouts</span>, padrão 4). No Lab 9.2, os SYN saíram com intervalos de 1, 1, 1, 1, 1, 2, 4 e 8 s, e o <span class="mono">curl</span> sem limite próprio desistiu em 135 s.</p>
<p>No UDP, a porta fechada responde ICMP 3/3, e a filtrada não responde. As ferramentas de varredura classificam as portas assim. Use-as <b>só em redes com autorização</b>.</p>
<p><b>SYN flood:</b> o atacante envia muitos SYN, em geral com origem falsa, e nunca completa o handshake. O servidor guarda estado de cada conexão pendente até esgotar a fila. A defesa clássica são os <b>SYN cookies</b>: o servidor codifica o estado no número de sequência do SYN+ACK e não guarda nada até o ACK final. Somam-se a ela limites e filtragem na borda (RFC 4987; Módulo 12).</p>`},
{t:"Na profissão e erros comuns",html:`<p><b>"Não conecta":</b></p>
<ul><li>recusa imediata indica RST: porta fechada ou recusada pelo serviço;</li>
<li>espera longa indica SYN sem resposta: firewall, rota de volta, ou serviço inexistente atrás de NAT.</li></ul>
<p><b>CLOSE-WAIT acumulado:</b> é a aplicação local que não fecha os sockets depois que o outro lado encerrou, um defeito de software. <span class="mono">ss -tan state close-wait</span> com números crescentes vai para o desenvolvimento.</p>
<p><b>TIME-WAIT acumulado</b> é normal em quem abre muitas conexões curtas. Só vira problema se esgotar as portas efêmeras. <b>Exemplo 9.5.2:</b> no Linux, a faixa padrão é 32768 a 60999, ou seja, 28.232 portas. Com 60 s em TIME-WAIT, o limite é de cerca de <b>470 conexões novas por segundo</b> para um mesmo destino. Acima disso, a aplicação dá "não foi possível atribuir o endereço", sem nada de errado na rede. As saídas:</p>
<ul><li>reutilizar conexões (<i>pool</i>);</li>
<li>ampliar a faixa efêmera;</li>
<li>usar mais endereços de origem;</li>
<li>deixar o outro lado fechar primeiro.</li></ul>
<p><b>Captura:</b> o filtro <span class="mono">tcp.flags.syn == 1</span> mostra os handshakes, e as opções de cada lado aparecem no SYN e no SYN+ACK.</p>`}
];
