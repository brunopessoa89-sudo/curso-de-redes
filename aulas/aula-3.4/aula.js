/* Aula do professor — Aula 3.4. Uma seção por slide. Base: Aula 3.4 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 224–245 impressas; Fey e Gauer, 3. ed., p. 193.
   Inundação e tabela MAC (aula 2.5), broadcast e ARP (aula 2.4), TTL (aula 1.2) só são retomados. RSTP e configuração da raiz ficam para a 3.5. */
window.AULA=[
{t:"Redundância que derruba a rede",html:`
<p>Imagine dois switches ligados por um cabo. Se o cabo rompe, os dois lados ficam isolados. A ideia natural é pôr um segundo cabo, como reserva. Sem proteção, esse segundo cabo <b>derruba a rede em segundos</b>.</p>
<p>Esta aula explica por quê, e como o Spanning Tree resolve. Ao fim, você vai saber explicar os efeitos de um laço de camada 2, descrever a eleição da ponte raiz e das portas raiz, designadas e bloqueadas, calcular o custo até a raiz para prever qual porta bloqueia, e descrever os estados e temporizadores do STP 802.1D.</p>
<p>Por que isso importa: um laço de camada 2 é uma das falhas mais graves de uma rede local. Tudo para ao mesmo tempo, e a causa costuma ser um único cabo, às vezes ligado por alguém de boa-fé “para melhorar a rede”.</p>
<p>Esta aula se relaciona com o tópico 2.5 do CCNA.</p>`},
{t:"O que acontece num laço",html:`
<p>Lembre da aula 2.5: o switch <b>inunda</b> o broadcast por todas as portas, menos a de entrada. Agora siga um pedido ARP, que é um broadcast, num laço de dois switches com dois cabos. O SW1 manda o quadro pelos dois cabos. O SW2 recebe as duas cópias e devolve cada uma pelo outro cabo. O SW1 recebe de volta e repete. E assim por diante, para sempre (Silvério, p. 224–225).</p>
<p>Por que para sempre? Porque o quadro Ethernet <b>não tem TTL</b>. O pacote IP tem um contador que diminui a cada roteador e mata o pacote perdido. O quadro não tem nada disso. São três efeitos:</p>
<ul><li><b>tempestade de broadcast:</b> cada broadcast é inundado e volta, multiplicando-se até ocupar todos os enlaces;</li>
<li><b>instabilidade da tabela MAC:</b> o mesmo MAC de origem chega ora por uma porta, ora por outra, e o switch fica reaprendendo. É o <i>MAC flapping</i>;</li>
<li><b>quadros duplicados</b> chegam aos computadores.</li></ul>
<p>O resultado típico: CPU dos switches em 100%, LEDs piscando sem parar e a rede inteira inacessível. Para parar um laço já formado, é preciso interromper o caminho: tirar um cabo ou desligar uma das portas.</p>`},
{t:"A solução: uma árvore",html:`
<p>O <b>Spanning Tree Protocol</b> (STP, IEEE 802.1D) resolve isso <b>bloqueando logicamente</b> as portas que formariam laços. Sobra <b>um único caminho ativo</b> entre quaisquer dois pontos, e a topologia vira uma árvore. Se um enlace ativo cai, uma porta bloqueada passa a encaminhar: a redundância continua lá, só que de reserva.</p>
<p>O STP vem <b>ligado por padrão</b> nos switches Cisco (Fey e Gauer, p. 193). Ninguém precisa configurar nada para ele funcionar. O que se configura é <b>onde</b> fica a raiz, assunto da aula 3.5.</p>
<p>Os switches conversam por mensagens chamadas <b>BPDUs</b> (<i>Bridge Protocol Data Units</i>, unidades de dados do protocolo de ponte). “Ponte”, <i>bridge</i>, é o nome antigo do switch, e por isso ele aparece em todo o vocabulário do STP. Os BPDUs são enviados a cada 2 segundos.</p>
<p>Com eles, o STP segue quatro passos: eleger a ponte raiz, escolher uma porta raiz em cada switch que não é a raiz, escolher uma porta designada em cada enlace e bloquear o resto. Os próximos slides tratam de cada um.</p>`},
{t:"Passo 1: a ponte raiz",html:`
<p>A <b>ponte raiz</b> é o centro da árvore. É eleita pelo <b>menor Bridge ID</b>.</p>
<p>O <b>Bridge ID</b> é formado por duas partes, nesta ordem:</p>
<ul><li>a <b>prioridade</b>: padrão 32768. No Cisco, soma-se o número da VLAN, e por isso a VLAN 1 aparece como 32769;</li>
<li>o <b>MAC</b> do switch.</li></ul>
<p>Compara-se primeiro a prioridade. Só se houver empate entra o MAC, e vence o menor.</p>
<p>Veja o Exemplo 3.4.1: SW1, SW2 e SW3 em triângulo, todos com 32769. O desempate vai para o MAC: <code>0000.5e00.5301</code> é o menor, então o <b>SW1 é a raiz</b>.</p>
<p>Uma consequência prática: se ninguém mexer nas prioridades, a raiz é o switch de menor MAC, que costuma ser o <b>mais antigo</b>. Todo o tráfego passa a convergir para ele, mesmo que esteja num canto da rede. Por isso a raiz deve ser escolhida de propósito, na distribuição ou no núcleo (aula 3.5).</p>`},
{t:"Passo 2: o custo e a porta raiz",html:`
<p>Cada switch que <b>não</b> é a raiz escolhe <b>uma porta raiz</b>: a de <b>menor custo até a raiz</b>. O custo de cada enlace depende da velocidade. No método “curto” (IEEE 802.1D-1998), os valores são:</p>
<ul><li>10 Mb/s: 100;</li><li>100 Mb/s: 19;</li><li>1 Gb/s: 4;</li><li>10 Gb/s: 2.</li></ul>
<p>Existe também o método “longo” (IEEE 802.1t), com valores maiores, como 20.000 para 1 Gb/s. O padrão varia com o modelo, e <code>show spanning-tree summary</code> mostra qual está em uso.</p>
<p><b>Como o custo é somado.</b> Ninguém enxerga a topologia inteira: cada switch decide só pelos BPDUs que recebe. A raiz anuncia custo 0 no campo <i>root path cost</i>. Quem recebe soma o custo da porta de entrada e repassa o total. Um switch a dois enlaces de 100 Mb/s da raiz anuncia 19 + 19 = 38 (Silvério, p. 242–244).</p>
<p>No triângulo do Exemplo 3.4.1, o SW2 pode chegar ao SW1 direto, com custo 4, ou passando pelo SW3, com 8. A porta raiz é a direta. O SW3 faz o mesmo raciocínio.</p>`},
{t:"Passos 3 e 4: designadas e bloqueadas",html:`
<p><b>Passo 3.</b> Em <b>cada enlace</b>, uma das duas pontas é a <b>porta designada</b>: a que oferece o menor custo até a raiz naquele enlace. Ela é quem encaminha naquele segmento. Todas as portas da raiz são designadas, porque o custo dela é zero.</p>
<p><b>Passo 4.</b> Toda porta que não é raiz nem designada é <b>bloqueada</b>.</p>
<p>No Exemplo 3.4.1, os enlaces SW1–SW2 e SW1–SW3 têm as portas do SW1 como designadas. No enlace SW2–SW3, os dois anunciam custo 4 até a raiz: empate. Entra o desempate, e vence o menor Bridge ID de quem envia. O <b>SW2</b> fica designado, e a porta do <b>SW3 para o SW2 é bloqueada</b>.</p>
<p><b>Critérios de desempate</b>, sempre nesta ordem:</p>
<ol><li>menor Bridge ID da raiz;</li><li>menor custo até a raiz;</li><li>menor Bridge ID de quem envia o BPDU;</li><li>menor ID de porta de quem envia: a prioridade da porta, padrão 128, mais o número da porta.</li></ol>
<p>O quarto critério aparece com <b>dois cabos entre os mesmos dois switches</b>. Os dois BPDUs empatam em tudo, até no switch de origem, e vence a porta ligada à de menor ID <b>do vizinho</b> (Silvério, p. 244).</p>`},
{t:"Mudando a raiz muda tudo",html:`
<p>No Exemplo 3.4.2, o administrador configura no SW3 a prioridade <b>24576</b> na VLAN 1. O Bridge ID do SW3 passa a 24577, menor que o dos outros dois.</p>
<ul><li><b>Nova raiz:</b> SW3.</li>
<li><b>Portas raiz:</b> SW1 e SW2 agora apontam para o SW3.</li>
<li><b>Enlace SW1–SW2:</b> empate de custo (4); vence o menor Bridge ID de quem envia, o SW1, que fica designado. A <b>porta do SW2 para o SW1 bloqueia</b>.</li></ul>
<p>A leitura é importante: mudar a raiz muda o enlace bloqueado e, portanto, o caminho de <b>todo</b> o tráfego.</p>
<p>Um erro comum ajuda a fixar isso: “o STP escolhe o caminho mais rápido de ponta a ponta”. Não escolhe. Ele escolhe o menor custo <b>até a raiz</b>. Entre dois switches de acesso, o tráfego pode passar pela raiz mesmo havendo um cabo direto entre eles, se esse cabo estiver bloqueado.</p>`},
{t:"Estados e temporizadores do 802.1D",html:`
<p>Uma porta não passa de bloqueada para encaminhando de uma vez. No 802.1D ela atravessa estados:</p>
<ul><li><b>bloqueio</b> (<i>blocking</i>): não encaminha nem aprende MACs; só escuta BPDUs;</li>
<li><b>escuta</b> (<i>listening</i>): 15 s, o <b>Forward Delay</b>. Troca BPDUs, mas ainda não aprende nem encaminha;</li>
<li><b>aprendizado</b> (<i>learning</i>): mais 15 s. Aprende MACs, para não começar inundando tudo, mas ainda não encaminha;</li>
<li><b>encaminhamento</b> (<i>forwarding</i>): encaminha e aprende;</li>
<li><b>desativada</b> (<i>disabled</i>): porta em <code>shutdown</code>.</li></ul>
<p>Os temporizadores são três. O <b>Hello</b>, de 2 s, é o intervalo entre BPDUs. O <b>Max Age</b>, de 20 s, é quanto tempo a porta espera, sem BPDUs, antes de concluir que algo mudou. O <b>Forward Delay</b>, de 15 s, é a duração da escuta e do aprendizado.</p>
<p><b>Convergência:</b> uma porta bloqueada pode levar até 20 + 15 + 15 = <b>50 segundos</b> para encaminhar. É por isso que o LED da porta de um switch Cisco fica âmbar um bom tempo antes de ficar verde (Silvério, p. 227). Para redes atuais, é lento demais, e daí veio o RSTP (<i>Rapid Spanning Tree Protocol</i>, STP rápido), assunto da aula 3.5.</p>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Erros comuns.</b></p>
<ul><li><b>“A porta bloqueada está com defeito.”</b> Ela está fazendo exatamente o que deve: é a reserva.</li>
<li><b>“Desligar o STP melhora o desempenho.”</b> Sem ele, o primeiro cabo redundante derruba a rede.</li>
<li><b>“O STP escolhe o caminho mais rápido.”</b> Ele escolhe o menor custo até a raiz.</li></ul>
<p><b>No trabalho.</b></p>
<ul><li><b>NOC:</b> um alarme frequente de <i>topology change</i> indica uma porta subindo e caindo em algum lugar. A cada mudança, os switches limpam parte da tabela MAC, e há inundação.</li>
<li><b>Campus:</b> a raiz e a raiz secundária de cada VLAN fazem parte do projeto e ficam nos switches de distribuição.</li>
<li><b>Incidente:</b> num laço, o procedimento é isolar. Desligue os enlaces redundantes um a um, começando pelo recém-ligado, até a tempestade parar. Depois descubra por que o STP não bloqueou.</li></ul>`}];
