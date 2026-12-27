/* Aula do professor — Aula 6.3. Uma seção por slide. Base: Aula 6.3 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6c.
   A fila e o descarte são da aula 6.2; a configuração MQC, da 6.4; o RTP e o tamanho dos cabeçalhos, do Módulo 4. */
window.AULA=[
{t:"Quem sai primeiro?",html:`
<p>A aula 6.2 mostrou onde a fila se forma. Quando há fila, alguém precisa decidir <b>qual pacote sai em seguida</b>. Essa decisão é o <b>escalonamento</b>, e é ela que define quem sofre com o congestionamento.</p>
<p>É a base da QoS (qualidade de serviço): sem escalonamento por classe, um pacote de voz espera atrás de um download inteiro.</p>
<p>Este assunto é <b>além do CCNA</b>: não consta dos tópicos da v2.0, mas é usado em toda rede com voz e vídeo.</p>`},
{t:"FIFO e prioridade estrita",html:`
<ul><li><b>FIFO</b> (<i>First In, First Out</i>): o primeiro a entrar é o primeiro a sair. Ninguém tem preferência; a voz espera como qualquer outro pacote.</li>
<li><b>Prioridade estrita:</b> a classe de maior prioridade sai <b>sempre</b> primeiro. As outras só são atendidas quando ela está vazia.</li></ul>
<p>O risco da prioridade estrita é a <b>inanição</b> (<i>starvation</i>): se a classe prioritária tiver tráfego sem parar, as outras nunca saem. Por isso, na prática, limita-se a taxa da classe prioritária.</p>`},
{t:"Round robin e filas ponderadas",html:`
<ul><li><b>Round robin</b> (varredura cíclica): atende uma vez cada classe, em rodízio. Cuidado: uma classe com pacotes grandes leva mais banda que uma com pacotes pequenos.</li>
<li><b>WFQ / WRR</b> (<i>Weighted Fair Queuing</i> / <i>Weighted Round Robin</i>, filas ponderadas): cada classe tem um peso. No WFQ, a fração da banda segue o peso; o WRR simples conta pacotes, e o tamanho deles ainda pesa.</li></ul>
<p>A conta do WFQ: num enlace de banda R, a classe i, com peso wᵢ, recebe pelo menos <b>R · wᵢ ÷ Σw</b>, em que Σw é a soma dos pesos das classes com pacotes na fila.</p>
<p>Essas disciplinas são de <b>conservação de trabalho</b>: o enlace nunca fica ocioso enquanto houver pacote em alguma fila. É por isso que a banda que uma classe não usa vai para as outras.</p>`},
{t:"No IOS: CBWFQ e LLQ",html:`
<ul><li><b>CBWFQ</b> (<i>Class-Based Weighted Fair Queuing</i>, filas ponderadas por classe): garante uma banda mínima a cada classe, com o comando <code>bandwidth</code>.</li>
<li><b>LLQ</b> (<i>Low Latency Queuing</i>, fila de baixa latência): acrescenta uma fila de prioridade estrita, com o comando <code>priority</code>, que tem um <b>policiamento embutido</b>.</li></ul>
<p>Durante o congestionamento, o que passar do limite da classe prioritária é descartado. Assim, a voz sai primeiro, mas as outras classes nunca ficam sem serviço. A configuração completa, com classes e marcação, é a aula 6.4.</p>`},
{t:"Garantia mínima, não máxima",html:`
<p>No CBWFQ, o <code>bandwidth</code> é o mínimo garantido <b>durante o congestionamento</b>. Sem congestionamento, qualquer classe pode usar a banda livre.</p>
<p>No Exemplo 6.3.1, uma porta de 100 Mb/s tem a voz em prioridade (10 Mb/s) e os 90 Mb/s restantes divididos entre "dados críticos" (peso 3) e "melhor esforço" (peso 1):</p>
<ul><li>com as duas classes saturadas: 90 × 3/4 = <b>67,5 Mb/s</b> e 90 × 1/4 = <b>22,5 Mb/s</b>;</li>
<li>com a classe crítica ociosa, o melhor esforço pode usar os 90 Mb/s.</li></ul>
<p>Erro comum: <b>"o <code>bandwidth</code> limita a classe"</b>. Ele garante um mínimo; quem limita é o policiamento (aula 6.4).</p>`},
{t:"Por que limitar a prioridade",html:`
<p>Uma classe prioritária sem limite pode ocupar 100% do enlace. Por isso:</p>
<ul><li>na LLQ, o limite é aplicado durante o congestionamento;</li>
<li>os guias de projeto de QoS da Cisco recomendam que a fila prioritária não passe de cerca de <b>um terço</b> da banda do enlace.</li></ul>
<p>No Lab 6.2 (EVE-NG), a classe prioritária de 1 Mb/s mostrou <code>b/w exceed drops: 29</code> com média de 382 kb/s (a média inclui as pausas; enquanto envia, o teste usa cerca de 800 kb/s). A voz de teste perdeu 1,7%, contra 64% sem a QoS. O limite vale <b>a cada rajada</b>, não só na média; a causa provável das perdas foi essa, mas não foi verificada.</p>
<p>Outro erro comum: <b>"prioridade estrita para tudo que é importante"</b>. Se tudo é prioritário, nada é. A fila prioritária é para tráfego pequeno e sensível ao atraso, como a voz.</p>`},
{t:"Esperar o pacote que já saiu",html:`
<p>Mesmo com prioridade, um pacote de voz que chega logo depois de um pacote de dados de 1500 B precisa esperar ele terminar de sair. A transmissão que já começou não é interrompida: a prioridade é <b>não preemptiva</b>.</p>
<p>Essa espera é o <b>atraso de serialização</b> do pacote grande, 1500 × 8 bits ÷ velocidade do enlace:</p>
<ul><li>12 ms a 1 Mb/s;</li><li>1,2 ms a 10 Mb/s;</li><li>12 µs a 1 Gb/s.</li></ul>
<p>Em enlaces lentos, isso pesa na voz; em enlaces rápidos, não.</p>`},
{t:"Quanta banda para a voz?",html:`
<p>O <b>codec</b> é o método que converte a voz em bits. O G.711 gera 64 kb/s: a cada 20 ms, são 64 000 × 0,020 ÷ 8 = 160 B de voz.</p>
<p>Cada pacote leva ainda os cabeçalhos RTP (12 B), UDP (8), IP (20) e Ethernet (18: 14 de cabeçalho e 4 do FCS), num total de 218 B, 50 vezes por segundo:</p>
<ul><li>218 × 8 × 50 = <b>87,2 kb/s</b> por chamada, em cada sentido;</li>
<li>10 chamadas: <b>872 kb/s</b>, que cabem numa classe prioritária de 1 Mb/s;</li>
<li>com o G.729 (20 B de voz por pacote), a conta dá 31,2 kb/s por chamada.</li></ul>
<p>Os cabeçalhos e o FCS pesam muito: no G.729, são 58 dos 78 bytes de cada quadro.</p>`},
{t:"Na profissão",html:`
<ul><li><b>Projeto de QoS de WAN:</b> a soma das bandas garantidas e da prioridade não pode passar da banda contratada. Documente a conta de cada filial.</li>
<li><b>Capacidade de voz:</b> o número máximo de chamadas simultâneas define o tamanho da classe prioritária. Chamadas acima do limite precisam ser recusadas pelo sistema de telefonia (<b>controle de admissão</b>); senão, todas as chamadas da classe sofrem, porque o policiamento da LLQ descarta o excesso de todas.</li></ul>`}
];
