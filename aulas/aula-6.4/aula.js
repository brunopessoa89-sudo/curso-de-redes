/* Aula do professor — Aula 6.4. Uma seção por slide. Base: Aula 6.4 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6d.
   O escalonamento (LLQ e CBWFQ) é da aula 6.3; o WRED, da 6.2; o DSCP e o PCP, dos Módulos 4 e 3; as listas de acesso, do Módulo 12. */
window.AULA=[
{t:"A QoS não cria banda",html:`
<p>A QoS (qualidade de serviço) não cria banda. Ela decide <b>quem sofre</b> quando a banda falta. Para isso, a rede precisa:</p>
<ul><li>reconhecer cada tipo de tráfego;</li><li>marcá-lo de um jeito que os outros equipamentos entendam;</li><li>tratá-lo em cada ponto de congestionamento.</li></ul>
<p>A aula 6.3 mostrou o tratamento na fila. Esta aula junta tudo numa política de verdade, com MQC (<i>Modular QoS CLI</i>, a forma modular de configurar QoS no IOS). É conteúdo <b>além do CCNA</b>.</p>`},
{t:"As etapas",html:`
<ul><li><b>Classificação:</b> reconhece o tráfego por endereço, porta, aplicação ou marcação já existente. Faz-se o mais perto possível da origem.</li>
<li><b>Marcação:</b> grava a classe no pacote (DSCP) ou no quadro (PCP), na entrada da rede.</li>
<li><b>Enfileiramento e escalonamento:</b> fila por classe, com prioridade e pesos (aula 6.3), em cada saída congestionada.</li>
<li><b>Descarte seletivo:</b> WRED por classe (aula 6.2).</li>
<li><b>Policiamento</b> (<i>policing</i>): limita a taxa <b>descartando</b> ou remarcando o excesso.</li>
<li><b>Moldagem</b> (<i>shaping</i>): limita a taxa <b>atrasando</b> o excesso numa fila, normalmente na saída para a WAN.</li></ul>`},
{t:"DSCP e PCP",html:`
<ul><li><b>DSCP</b> (Módulo 4): 6 bits do cabeçalho IPv4 ou IPv6. Vale de ponta a ponta na rede IP.</li>
<li><b>PCP</b>, ou CoS (<i>Class of Service</i>, classe de serviço) (Módulo 3): 3 bits da etiqueta 802.1Q. Só existe em quadro com etiqueta e se perde ao passar por um roteador.</li></ul>
<p>Os valores mais usados (RFC 4594): voz <b>EF</b> (<i>Expedited Forwarding</i>, encaminhamento acelerado) = 46; videoconferência AF41 = 34; sinalização CS3 = 24; dados críticos AF31 = 26; controle da rede CS6 = 48; melhor esforço 0; abaixo do melhor esforço (backups) CS1 = 8.</p>
<p>A regra dos <b>AF</b> (<i>Assured Forwarding</i>, encaminhamento assegurado): AF<i>xy</i>, com <i>x</i> a classe (1 a 4) e <i>y</i> a probabilidade de descarte (1 baixa, 3 alta), vale <b>8x + 2y</b>. Os <b>CS</b><i>n</i> (<i>Class Selector</i>, seletor de classe) valem <b>8n</b>.</p>
<p>No byte inteiro do campo (o antigo ToS), o DSCP ocupa os 6 bits mais altos: EF = 46 × 4 = 184 = 0xB8, o valor do <code>-S 0xb8</code> do iperf3 e do <code>tos 184</code> do IP SLA.</p>`},
{t:"Fronteira de confiança",html:`
<p>Qualquer computador pode marcar os próprios pacotes como EF. Por isso a rede define <b>onde passa a confiar</b> na marcação:</p>
<ul><li><b>telefones IP:</b> confia-se na marcação deles, em geral conferindo por CDP ou LLDP (Módulo 2) que há um telefone na porta;</li>
<li><b>computadores:</b> o switch de acesso sobrescreve ou reclassifica a marcação;</li>
<li><b>enlaces de terceiros</b> (provedor, parceiro): remarca-se conforme o contrato.</li></ul>
<p>Lembre: a marcação sozinha não faz nada. Cada equipamento precisa de uma política que trate a classe.</p>`},
{t:"Policiamento × moldagem",html:`
<p>Os dois medem a taxa contra o <b>CIR</b> (<i>Committed Information Rate</i>, a taxa contratada), em intervalos de tempo Tc. Em cada intervalo, podem passar <b>Bc = CIR × Tc</b> bits (Bc: <i>committed burst</i>, a rajada contratada).</p>
<p>Pense num balde de fichas: a cada Tc entram Bc fichas, e cada bit enviado gasta uma. A diferença está no que acontece com o tráfego que chega sem ficha:</p>
<ul><li><b>policiamento:</b> é descartado (ou remarcado). Não acrescenta atraso, mas o TCP sofre perdas e retransmite. É o que o provedor usa para limitar o cliente;</li>
<li><b>moldagem:</b> espera numa fila até haver fichas. Acrescenta atraso, mas o fluxo fica mais suave. É o que o cliente usa para caber na banda contratada.</li></ul>
<p>O Be (<i>excess burst</i>, rajada em excesso) permite ao <i>shaper</i> mandar bits a mais logo depois de um período ocioso.</p>`},
{t:"MQC: três partes",html:`
<ol><li><b>class-map:</b> como reconhecer cada classe (<code>match dscp ef</code>).</li>
<li><b>policy-map:</b> o que fazer com cada classe (<code>priority</code>, <code>bandwidth</code>, <code>police</code>, <code>shape</code>, <code>set dscp</code>).</li>
<li><b>service-policy:</b> em qual interface e em qual sentido aplicar (<code>input</code> ou <code>output</code>).</li></ol>
<p>Uma interface aceita <b>uma</b> política de entrada e <b>uma</b> de saída, e cada uma age num sentido só. Na saída da interface da LAN, uma política limita o que o usuário <b>recebe</b>; o que ele envia entra por essa interface e sai por outra.</p>
<p>Para marcar na entrada um tráfego que chega sem marcação, a classe pode usar uma lista de acesso (Módulo 12) e a política, <code>set dscp ef</code>.</p>`},
{t:"A política hierárquica",html:`
<p>Uma porta de 1 Gb/s ligada a uma WAN de 10 Mb/s nunca congestiona no seu roteador: a fila se forma <b>no provedor</b>, fora do seu controle.</p>
<p>A solução é a política hierárquica:</p>
<ul><li>a política pai (WAN-SHAPE) molda a saída a 10 Mb/s com <code>shape average 10000000</code>, e o congestionamento passa a acontecer no seu roteador;</li>
<li>a política filha (WAN-FILAS) decide quem sai primeiro: <code>priority percent 10</code> para a voz, <code>bandwidth percent</code> para vídeo e dados críticos, <code>fair-queue</code> e WRED na class-default.</li></ul>
<p>As porcentagens da filha valem sobre a banda moldada: no Lab 6.2, <code>bandwidth percent 25</code> apareceu como <code>bandwidth 25% (2500 kbps)</code>.</p>`},
{t:"Verificar e medir",html:`
<p><code>show policy-map interface</code> mostra, por classe, os pacotes classificados, a taxa oferecida, os descartes e o estado da fila.</p>
<ul><li>No Lab 6.2 (EVE-NG, IOL 15.5), a voz marcada com <code>tos 184</code> foi contada em <code>Match: dscp ef (46)</code>.</li>
<li>O <i>shaper</i> de 10 Mb/s mostrou <code>bc 40000, be 40000</code>: 40 000 ÷ 10 000 000 = 4 ms de Tc.</li>
<li>Limitando um host a 128 kb/s, o policiador mostrou <code>bc 4000 bytes</code> (em bytes), e o <i>shaper</i>, <code>bc 512</code> (em bits). Leia a unidade antes de comparar.</li></ul>
<p>Metas comuns para voz: atraso de boca a ouvido de até 150 ms num sentido (ITU-T G.114); <i>jitter</i> de até cerca de 30 ms e perda de até cerca de 1% (guias de projeto de QoS da Cisco).</p>`},
{t:"Erros comuns e profissão",html:`
<ul><li><b>"QoS só no roteador da WAN":</b> ela precisa existir em todo ponto de congestionamento: uplinks do acesso, WAN, Wi-Fi.</li>
<li><b>"Marquei EF, a voz está protegida":</b> sem política que trate a classe, a marcação não faz nada.</li>
<li><b>"O provedor respeita minhas marcações":</b> só se o contrato disser. Muitos zeram ou remarcam o DSCP.</li>
<li><b>Política de saída sem moldagem numa porta mais rápida que o contrato:</b> a fila nunca enche, e a política não tem efeito.</li></ul>
<p>Nos switches Catalyst, os comandos de QoS variam muito entre famílias e versões; consulte o guia da plataforma.</p>
<p>Na profissão, a <b>política de QoS da empresa</b> é um documento com as classes, as marcações, a fronteira de confiança e a banda de cada classe por tipo de enlace. E, nos contratos de WAN, confira quantas classes o provedor oferece, com quais marcações, e o que acontece com o excesso.</p>`}
];
