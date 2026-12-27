/* Aula do professor — Aula 6.7. Uma seção por slide. Base: Aula 6.7 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6g.
   RTT, vazão e gargalo são do Módulo 1; CRC e duplex, do Módulo 2; filas, QoS, LLQ e moldagem, das aulas 6.2 a 6.4; MTU, da 6.5; ICMP, da 6.6; o TCP, do Módulo 9. */
window.AULA=[
{t:"\"A rede está lenta\"",html:`
<p>É o chamado mais comum e o mais vago. Com o que o Módulo 6 ensinou, ele vira perguntas objetivas: há fila? há descarte? onde? de qual tráfego? é o tamanho dos pacotes?</p>
<p>Cada causa tem uma correção diferente. Aplicar a errada custa tempo e dinheiro: contratar mais banda não resolve um buraco negro de MTU nem um cabo ruim.</p>
<p>Exames: CCST 5.3; CCNA v2.0 2.4.</p>`},
{t:"Delimitar",html:`
<p>O primeiro passo não usa nenhum comando. Pergunte:</p>
<ul><li><b>Quem?</b> Um usuário, uma VLAN, uma filial inteira?</li>
<li><b>O quê?</b> Todas as aplicações ou uma só?</li>
<li><b>Quando?</b> Sempre, ou em certos horários?</li></ul>
<p>"Só a filial, só à tarde, todas as aplicações" já aponta para volume de tráfego num enlace. "Só um usuário, o tempo todo" aponta para o cabo, a placa ou o Wi-Fi dele.</p>`},
{t:"Medir o caminho",html:`
<ul><li><b>Ping com contagem maior:</b> <span class="mono">ping -n 100</span> no Windows, <span class="mono">ping -c 100</span> no Linux. Com perda de 2%, cinco pacotes quase nunca a mostram (cerca de 10% das vezes); cem mostram quase sempre (cerca de 87%). A diferença entre o RTT mínimo e o máximo mostra a variação.</li>
<li><b>Traceroute:</b> localiza o salto onde o atraso começa a subir. Só conta se os saltos seguintes também mostrarem o aumento: a fila varia de uma sonda para outra, e um roteador pode responder ao ICMP devagar sem atrasar o tráfego que passa por ele.</li>
<li><b>Ping com DF no tamanho máximo</b> (aula 6.5): separa um problema de tamanho de um problema de volume.</li></ul>`},
{t:"Ler os contadores",html:`
<table><tr><th>Onde olhar</th><th>O que indica</th></tr>
<tr><td><span class="mono">show interfaces</span>: Total output drops crescendo</td><td>Fila de saída cheia: congestionamento</td></tr>
<tr><td><span class="mono">show interfaces</span>: CRC e input errors crescendo</td><td>Erro físico: cabo, transceptor, duplex (Módulo 2)</td></tr>
<tr><td><span class="mono">show policy-map interface</span></td><td>Se há QoS, e em qual classe estão os descartes</td></tr>
<tr><td><span class="mono">show processes cpu</span></td><td>Plano de controle ou de gerência sobrecarregado (aula 6.1)</td></tr></table>
<p>Contadores valem pela <b>variação</b>: zere com <span class="mono">clear counters</span>, ou anote, e compare alguns minutos depois. Um número alto acumulado em meses não diz nada sobre agora. Depois, ponha os números ao lado dos gráficos de utilização do enlace nos mesmos horários.</p>`},
{t:"Sintomas e causas",html:`
<table><tr><th>Sintoma</th><th>Causa provável</th><th>Correção</th></tr>
<tr><td>Lento no pico, latência sobe</td><td>Congestionamento</td><td>QoS; mais banda; mudar o horário do tráfego pesado</td></tr>
<tr><td>Latência alta mesmo sem perda, durante uploads</td><td>Bufferbloat</td><td>Gerência ativa de fila; moldagem abaixo da banda do modem</td></tr>
<tr><td>Perda constante, também fora do pico</td><td>Erro físico</td><td>Cabo, transceptor, duplex</td></tr>
<tr><td>Ping ao roteador lento, tráfego através normal</td><td>ICMP com prioridade baixa na CPU</td><td>Nenhuma</td></tr>
<tr><td>Abre e trava em transferências grandes</td><td>Buraco negro de MTU</td><td>Liberar o 3/4; <span class="mono">ip tcp adjust-mss</span></td></tr>
<tr><td>Voz picota só com downloads</td><td>Sem QoS no ponto de congestionamento</td><td>LLQ para a voz</td></tr></table>`},
{t:"Medir a vazão",html:`
<p>O <b>iperf3</b> mede a vazão entre dois pontos seus: um roda <span class="mono">iperf3 -s</span> (servidor), o outro <span class="mono">iperf3 -c &lt;servidor&gt;</span>.</p>
<ul><li>TCP (padrão): mostra a vazão e as <b>retransmissões</b>;</li>
<li><span class="mono">-u -b 20M</span>: UDP numa taxa fixa; mostra <b>perda</b> e <b>jitter</b>;</li>
<li><span class="mono">-R</span>: inverte o sentido; <span class="mono">-t</span>: duração; <span class="mono">-P 4</span>: fluxos em paralelo; <span class="mono">-S</span> ou <span class="mono">--tos</span>: marca o byte TOS inteiro (para EF, 184).</li></ul>
<p>Os testes de velocidade da Internet medem só até um servidor do provedor de teste. Como o núcleo da Internet costuma ter folga, o gargalo costuma estar na rede de acesso (Kurose).</p>
<p><b>Cuidado:</b> o teste satura o enlace e cria fila. Ele mesmo afeta os usuários; faça fora do pico ou com limite de taxa.</p>`},
{t:"Exemplo: a voz da filial",html:`
<p>Exemplo 6.7.1, "as chamadas da filial picotam à tarde" (caso didático, valores ilustrativos):</p>
<ol><li>Delimitar: só a filial, de 14 h às 17 h, dados também lentos.</li>
<li><span class="mono">ping -n 100</span> às 15 h: 6% de perda, RTT de 25 a 380 ms. Fila e descarte no caminho.</li>
<li><span class="mono">show interfaces</span> na WAN da filial: output drops crescendo, saída perto de 100%.</li>
<li><span class="mono">show policy-map interface</span>: nenhuma política. A voz disputa a fila com o resto.</li>
<li>O tráfego: o backup diário para a matriz começa às 14 h.</li>
<li>Correção: política hierárquica, com moldagem na banda contratada, LLQ para a voz e CS1 para o backup.</li>
<li>Verificação: voz sem descarte, perda concentrada no backup, reclamações encerradas.</li></ol>`},
{t:"O que as medições mostraram",html:`
<p><b>Wi-Fi em repouso</b> (16/12): 30 pings ao gateway de casa, 0% de perda, mínimo 1 ms, máximo 23 ms, média 5 ms. Variação sem perda é típica de um meio compartilhado: compare com um computador no cabo antes de culpar a rede.</p>
<p><b>iperf3 entre um PC e um celular</b>, ambos no Wi-Fi (10/12):</p>
<ul><li>TCP: 39,5 Mb/s numa direção e 47,2 Mb/s na outra, com 266 retransmissões na primeira. Meça os dois sentidos.</li>
<li>UDP a 20 Mb/s: 3,1% de perda num sentido e 16% no outro, com até 47% num único segundo. Para voz, o limite é de cerca de 1% (aula 6.4).</li>
<li>5 MB a 20,9 Mb/s e 50 MB a 35,0 Mb/s: transferências curtas não chegam à vazão máxima, por causa do início lento do TCP (Módulo 9).</li></ul>
<p><b>Lab 6.2 (EVE-NG):</b> com a LLQ, a perda da voz caiu de 64% para 1,7%, e o RTT de 24 ms para 1 ms.</p>`},
{t:"Erros comuns e profissão",html:`
<ul><li><b>"Mais banda resolve lentidão."</b> Resolve congestionamento. Não resolve erro físico, MTU nem aplicação lenta.</li>
<li><b>"200 ms no salto 3 do traceroute: o problema é ali."</b> Só se os saltos seguintes também subirem.</li>
<li><b>"O teste de velocidade deu bom, então a rede está boa."</b> Ele mede até o servidor do provedor de teste, não até os seus servidores.</li></ul>
<p><b>Help desk:</b> o roteiro de lentidão pede horário, aplicação e local, e inclui um ping com DF. <b>NOC:</b> alarmes de descarte de saída por interface e por classe de QoS mostram o congestionamento antes da reclamação.</p>`}];
