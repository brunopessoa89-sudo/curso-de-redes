/* Aula do professor — Aula 4.6. Uma seção por slide. Base: Aula 4.6 da cópia de revisão (v2_revisao/modulo-04.md).
   A leitura da tabela, a AD e o prefixo mais longo são a aula 4.5 (aqui só são usados). As rotas estáticas IPv6 estão no Módulo 5. */
window.AULA=[
{t:"Quando a rota estática basta",html:`
<p>Na aula 4.5 você leu tabelas de roteamento. Agora vai escrever as rotas à mão. Uma <b>rota estática</b> é uma linha de configuração que diz ao roteador: "para tal rede, entregue ao vizinho X".</p>
<p>Ela resolve bem três situações:</p>
<ul><li><b>redes pequenas</b>, com poucos roteadores e caminhos que quase nunca mudam;</li>
<li><b>filiais com uma única saída</b>, onde uma rota padrão para o roteador da operadora resolve tudo;</li>
<li><b>reserva</b> de rotas dinâmicas, como você verá na rota flutuante.</li></ul>
<p>O preço: o roteador não descobre sozinho que um caminho mudou. Cada rota é responsabilidade de quem a escreveu.</p>
<p>Ao fim da aula, você vai configurar rotas de rede, de host e padrão; escolher entre próximo salto e interface de saída; configurar uma rota flutuante; e diagnosticar a causa mais frequente de "o ping sai e não volta". Tópico CCNA v2.0 3.2 (as rotas estáticas IPv6 estão no Módulo 5).</p>`},
{t:"A sintaxe e os quatro tipos",html:`
<p>O comando, no modo de configuração global:</p>
<p class="mono">ip route &lt;rede&gt; &lt;máscara&gt; &lt;próximo-salto | interface [próximo-salto]&gt; [distância]</p>
<p>A máscara vai escrita por extenso (255.255.255.0), não como /24. A distância, opcional, é a AD da rota; sem ela, vale 1.</p>
<ul><li><b>De rede:</b> <code>ip route 10.2.2.0 255.255.255.0 10.0.12.2</code> — alcançar uma rede remota.</li>
<li><b>De host:</b> <code>ip route 10.2.2.50 255.255.255.255 10.0.13.2</code> — máscara de 32 bits, um único endereço por outro caminho. Pelo prefixo mais longo, ela vence a rota da rede inteira só para esse endereço.</li>
<li><b>Padrão:</b> <code>ip route 0.0.0.0 0.0.0.0 203.0.113.1</code> — tudo o que não tem rota mais específica, como a Internet.</li>
<li><b>Flutuante:</b> <code>ip route 0.0.0.0 0.0.0.0 10.0.13.2 5</code> — o 5 no fim é a AD. Fica de reserva e só entra se a principal sair.</li></ul>
<p>Na tabela, a rota aparece com o código <b>S</b> (ou <b>S*</b>, se for candidata a padrão) e <code>[1/0]</code>: AD 1, métrica 0.</p>`},
{t:"Próximo salto, interface ou os dois",html:`
<p>A rota pode apontar para um endereço, para uma interface ou para os dois. A diferença aparece em Ethernet.</p>
<ul><li><b>Próximo salto</b> (<code>… 10.0.12.2</code>): o roteador procura na própria tabela como chegar a 10.0.12.2 (uma <b>consulta recursiva</b>), encontra a rede conectada e faz ARP (<i>Address Resolution Protocol</i>, Módulo 2) só por esse endereço. <b>É a forma recomendada em Ethernet.</b></li>
<li><b>Só a interface</b> (<code>… GigabitEthernet0/1</code>): o roteador trata cada destino como se estivesse na própria rede e faz ARP <b>por cada destino</b>. Só funciona se o vizinho responder em nome deles (<b>proxy ARP</b>, Módulo 2), e enche a tabela ARP. Na tabela, a rota aparece como "is directly connected". É aceitável em enlaces seriais ponto a ponto, onde só existe um vizinho.</li>
<li><b>Totalmente especificada</b> (<code>… GigabitEthernet0/1 10.0.12.2</code>): interface e próximo salto juntos. Evita a consulta recursiva e não depende do proxy ARP.</li></ul>
<p>Um próximo salto que não está numa rede conhecida não é recusado na hora: a rota fica na configuração, mas só entra na tabela quando houver como chegar a ele. É um erro que passa despercebido.</p>`},
{t:"Toda rota precisa de volta",html:`
<p>O pacote vai de A até B passando pela tabela de cada roteador do caminho. A resposta de B volta para A passando pela tabela de cada roteador do caminho de volta, que pode nem ser o mesmo. <b>As duas direções precisam de rota.</b></p>
<p><b>Exemplo 4.6.1.</b> O R1 tem a LAN 10.1.1.0/24 e uma única saída, para o R2 (enlace 10.0.12.0/30). O R2 tem a LAN 10.2.2.0/24 e o provedor (203.0.113.1).</p>
<ul><li><b>R1:</b> <code>ip route 0.0.0.0 0.0.0.0 10.0.12.2</code>. Tudo que não é local vai ao R2, inclusive a LAN 10.2.2.0/24.</li>
<li><b>R2:</b> <code>ip route 10.1.1.0 255.255.255.0 10.0.12.1</code> (a volta para a LAN do R1) e <code>ip route 0.0.0.0 0.0.0.0 203.0.113.1</code> (a saída para a Internet).</li></ul>
<p>Um PC da 10.1.1.0/24 alcança a 10.2.2.0/24: a ida usa a padrão do R1 e a volta usa a estática do R2. Tire a rota do R2 para 10.1.1.0/24 e o sintoma é clássico: o pacote chega ao destino, a resposta chega ao R2, e o R2 a manda pela rota padrão para o provedor. O ping "sai e não volta".</p>
<p>A Internet ainda depende do NAT no R2 (Módulo 10): endereços 10.x não são roteados na Internet.</p>`},
{t:"A rota flutuante",html:`
<p>Uma rota <b>flutuante</b> é uma estática com AD maior que a da rota principal. Enquanto a principal existe, a flutuante fica só na configuração; quando a principal sai da tabela, a flutuante entra.</p>
<p><b>Exemplo 4.6.2.</b> O R1 ganha um enlace de reserva para o R3 (10.0.13.0/30):</p>
<p class="mono">ip route 0.0.0.0 0.0.0.0 10.0.12.2<br>ip route 0.0.0.0 0.0.0.0 10.0.13.2 5</p>
<ul><li>Normal: só a primeira está na tabela, <code>[1/0]</code>.</li>
<li>Com a G0/1 do R1 desligada: a primeira sai, e entra <code>S* 0.0.0.0/0 [5/0] via 10.0.13.2</code>.</li>
<li>O R2 e o R3 também precisam de rotas de volta coerentes com o novo caminho.</li></ul>
<p><b>Reserva de uma rota dinâmica.</b> Silvério (<i>Guia definitivo CCNA 200-301</i>, pp. 321–323) mostra um R1 que aprende 192.168.23.0/24 por RIP, <code>[120/1]</code>. Uma estática para a mesma rede, com a AD padrão 1, <b>tira a rota RIP da tabela</b>, o contrário do que se queria. Com AD 121, acima dos 120 do RIP, ela fica de reserva. Quando o vizinho cai, a estática <code>[121/0]</code> só entra depois que o RIP retira a sua rota, o que leva alguns segundos.</p>
<p>A regra: a AD da flutuante fica <b>acima</b> da AD da rota que ela protege. Para proteger uma rota OSPF (Módulo 7), acima de 110.</p>`},
{t:"Quando a rota sai da tabela",html:`
<p>Uma rota estática é retirada da tabela em dois casos:</p>
<ul><li>a <b>interface de saída</b> cai;</li><li>o <b>próximo salto</b> deixa de ser alcançável pela tabela.</li></ul>
<p>Nenhum dos dois cobre uma falha <b>além</b> do vizinho. Pense no R1 ligado ao R2 por um switch: o R2 trava, ou o cabo do lado dele se solta. A interface do R1 continua <code>up</code>, porque o enlace até o switch está bom; o próximo salto 10.0.12.2 continua dentro de uma rede conectada. A rota principal fica na tabela, e a flutuante nunca entra.</p>
<p>O mesmo vale para o provedor que perde a conexão com a Internet, com o cabo até ele intacto.</p>
<p>No Lab 4.2, com cabo direto entre os roteadores, desligar qualquer ponta derruba as duas interfaces, e a flutuante entra. O problema aparece quando há um equipamento no meio. A solução é testar o caminho (próxima seção) ou usar roteamento dinâmico (Módulo 7).</p>`},
{t:"Teste ativo: IP SLA e track",html:`
<p>Este recurso vai <b>além do CCNA v2.0</b>. O <b>IP SLA</b> (<i>Service Level Agreement</i>, a função do IOS que mede alcance e tempo de resposta) manda pings periódicos; um objeto <b>track</b> acompanha o resultado; e a rota principal só fica na tabela enquanto o objeto estiver <i>Up</i>.</p>
<p><b>Exemplo 4.6.3</b> (conferido no EVE-NG, com IOL 15.5, <i>IOS on Linux</i>; não conferido no Packet Tracer 9.0.1):</p>
<p class="mono">ip sla 1<br>&nbsp;icmp-echo 10.0.12.2 source-interface g0/1<br>&nbsp;frequency 5<br>ip sla schedule 1 life forever start-time now<br>track 1 ip sla 1 reachability<br>no ip route 0.0.0.0 0.0.0.0 10.0.12.2<br>ip route 0.0.0.0 0.0.0.0 10.0.12.2 track 1</p>
<ul><li><code>icmp-echo</code>: um ping ao R2 pela G0/1, a cada 5 s.</li><li><code>ip sla schedule</code>: liga o teste agora e para sempre.</li><li><code>track 1 … reachability</code>: <i>Up</i> enquanto o teste responde.</li><li><code>ip route … track 1</code>: sem o objeto <i>Up</i>, a rota sai, e a flutuante (AD 5) entra.</li></ul>
<p>Verificação: <code>show track 1</code>, <code>show ip route track-table</code> e <code>show ip route</code>.</p>
<p>Cuidados: o R2 precisa do mesmo teste no sentido contrário; com dois provedores, teste um destino além do roteador do provedor e prenda o teste ao link principal com uma rota de host, senão a rota oscila. No IOS 12.x a sintaxe era <code>track 1 rtr 1 state</code>, recusada no IOS 15.5 conferido.</p>`},
{t:"Null0 e os erros de configuração",html:`
<p><b>Rota para Null0.</b> <code>ip route 10.32.0.0 255.255.240.0 Null0</code> manda para uma interface "lixeira" o tráfego que cair no agregado e não tiver rota mais específica. É a solução do agregado que cobre demais (aula 4.4): sem ela, com uma rota padrão, esse tráfego volta para o provedor e faz laço. As sub-redes reais, mais longas, continuam vencendo.</p>
<p>Três erros comuns:</p>
<ul><li><b>Máscara que não combina com a rede.</b> <code>ip route 10.2.2.0 255.255.0.0 …</code> é recusada com <code>%Inconsistent address and mask</code>: a rede de um /16 que contém 10.2.2.0 é 10.2.0.0. No Lab 4.2 a mensagem apareceu exatamente assim no Packet Tracer.</li>
<li><b>Próximo salto inalcançável.</b> A rota é aceita, mas não entra na tabela. Confira com <code>show ip route static</code> se ela está lá.</li>
<li><b>Rota estática para o próprio enlace conectado.</b> Desnecessária: a rota C já existe e tem AD 0.</li></ul>`},
{t:"Verificar e documentar",html:`
<ul><li><code>show ip route static</code>: só as rotas estáticas instaladas.</li>
<li><code>show ip route &lt;destino&gt;</code>: a rota escolhida para um endereço (aula 4.5).</li>
<li><code>show running-config | include ip route</code>: todas as rotas configuradas, inclusive as flutuantes que não estão na tabela.</li>
<li><code>ping</code> e <code>traceroute</code> a partir do roteador, com <b>origem</b> escolhida (Módulo 1). No Packet Tracer, <code>traceroute … source</code> não existe: use o traceroute estendido (<code>traceroute</code> + Enter) ou o <code>tracert</code> do PC.</li></ul>
<p>Quando "o ping sai e não volta", siga o traceroute e, no último salto que responde, rode <code>show ip route &lt;origem&gt;</code>: quase sempre falta a rota de volta.</p>
<p>No trabalho real, a rota padrão estática para a operadora é a configuração mais comum de filiais; provedores instalam uma estática para o bloco de cada cliente sem roteamento dinâmico. E uma rota "temporária" esquecida é causa clássica de tráfego por caminho inesperado meses depois: documente cada rota, com o motivo.</p>
<p>O <b>Lab 4.2</b> junta tudo: rotas de rede, padrão, flutuante, de host e o laço que a flutuante do R2 evita.</p>`}
];
