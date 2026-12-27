/* Aula do professor — Aula 6.5. Uma seção por slide. Base: Aula 6.5 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6e.
   O MTU de 1500 B é do Módulo 1; o cabeçalho IPv4, do Módulo 4; o IPv6, do Módulo 5; o TCP e o SYN, do Módulo 9; o ICMP e os filtros, da aula 6.6. */
window.AULA=[
{t:"O site abre, mas trava",html:`
<p>"O site abre, o login funciona, mas a página trava no meio." "O ping responde, mas a cópia de arquivo para no início." Muitos desses chamados são problemas de <b>MTU</b>: pacotes grandes que não passam por algum trecho do caminho.</p>
<p>VPNs, PPPoE e túneis reduzem o MTU, e os sintomas confundem até técnicos experientes. Do CCNA v2.0, o tópico ligado é o 2.4: o ping estendido.</p>`},
{t:"MTU e MSS",html:`
<ul><li><b>MTU</b> (Módulo 1): o maior pacote IP que cabe num quadro do enlace. Na Ethernet, <b>1500 B</b>.</li>
<li><b>MSS</b> (<i>Maximum Segment Size</i>): o maior bloco de <b>dados</b> que o TCP põe num segmento. Com IPv4 e TCP sem opções, <b>MSS = MTU − 40</b> (20 do IP + 20 do TCP). Para MTU 1500, MSS 1460.</li></ul>
<p>Cada encapsulamento a mais come bytes do MTU:</p>
<ul><li><b>PPPoE</b> (<i>Point-to-Point Protocol over Ethernet</i>, usado na banda larga): 8 B → MTU 1492, MSS 1452;</li>
<li>túnel <b>GRE</b> (<i>Generic Routing Encapsulation</i>, encapsulamento genérico de roteamento): 24 B → MTU 1476, MSS 1436;</li>
<li><b>IPsec</b>: sobrecarga variável, que depende dos algoritmos e do modo.</li></ul>`},
{t:"Fragmentação IPv4",html:`
<p>Quando um datagrama é maior que o MTU do enlace de saída e <b>pode</b> ser fragmentado, o roteador o divide:</p>
<ul><li>cada fragmento tem cabeçalho IP próprio, e todos levam a mesma <b>identificação</b>;</li>
<li>o <b>deslocamento</b> (<i>offset</i>) dá a posição dos dados em <b>unidades de 8 bytes</b>; por isso os dados de cada fragmento, menos o último, são múltiplos de 8;</li>
<li>o flag <b>MF</b> (<i>more fragments</i>) vale 1 em todos, menos no último;</li>
<li>a remontagem acontece <b>só no destino</b>.</li></ul>
<p>Exemplo 6.5.1: 3000 B (20 + 2980 de dados) num MTU de 1400. Cabem 1380 B de dados, mas o múltiplo de 8 é <b>1376</b>. Fragmentos de 1376, 1376 e 228 B de dados, com deslocamentos 0, 172 e 344.</p>`},
{t:"DF e a PMTUD",html:`
<p>Se o datagrama tem o flag <b>DF</b> (<i>don't fragment</i>) ligado e não cabe, o roteador o <b>descarta</b> e devolve o ICMP tipo 3, código 4, "fragmentação necessária e DF ligado", com o MTU do próximo salto.</p>
<p>É nisso que se apoia a <b>PMTUD</b> (<i>Path MTU Discovery</i>, descoberta do MTU do caminho, RFC 1191): o TCP dos sistemas atuais envia com DF ligado e, ao receber o ICMP 3/4, reduz o tamanho dos segmentos para o MTU informado. Descobre o MTU do caminho sem fragmentar.</p>
<p>No <b>IPv6</b> (Módulo 5), os roteadores não fragmentam: sempre descartam e enviam o ICMPv6 "pacote muito grande" (tipo 2). Todo enlace IPv6 aceita pelo menos 1280 B.</p>`},
{t:"O buraco negro de MTU",html:`
<p>Se um firewall do caminho bloqueia o ICMP 3/4 (ou o ICMPv6 tipo 2), a origem não recebe o aviso de que precisa reduzir (alguns sistemas percebem sozinhos: RFC 4821). O resultado:</p>
<ul><li>a conexão TCP abre, porque os pacotes da abertura são pequenos;</li>
<li>pedidos pequenos funcionam;</li>
<li>assim que os dados enchem segmentos de tamanho máximo, eles somem sem aviso, e a conexão trava.</li></ul>
<p>No Lab 6.3 (EVE-NG), com o aviso bloqueado, o ping de 1500 B com DF deixou de mostrar <code>M</code> e passou a mostrar <code>.....</code>: nenhuma resposta e nenhum aviso. O de 1400 B continuou respondendo.</p>`},
{t:"As correções",html:`
<p>Da melhor para a pior:</p>
<ol><li><b>Permitir o ICMP necessário</b> (aula 6.6). É a correção na causa.</li>
<li><b><code>ip tcp adjust-mss</code></b> na interface do túnel ou da WAN: o roteador reescreve o MSS anunciado nos pacotes SYN, os de abertura da conexão TCP (Módulo 9). Os dois lados passam a usar segmentos menores. Só funciona para TCP.</li>
<li><b><code>ip mtu</code></b> na interface: define o MTU IP sem mudar o MTU físico.</li></ol>
<p>Para túneis GRE com IPsec, guias da Cisco recomendam <code>ip mtu 1400</code> e <code>ip tcp adjust-mss 1360</code> (1400 − 40).</p>
<p>Fragmentar tem custo: perder <b>um</b> fragmento obriga a retransmitir o datagrama inteiro; firewalls e balanceadores muitas vezes não inspecionam fragmentos, porque só o primeiro tem as portas; e a remontagem consome memória no destino.</p>`},
{t:"Testar o MTU do caminho",html:`
<p>O ping com DF e tamanho escolhido mostra o maior pacote que passa. Para 1500 de MTU:</p>
<ul><li>Windows: <code>ping -f -l 1472</code>; Linux: <code>ping -M do -s 1472</code>; macOS: <code>ping -D -s 1472</code>. O número é só de <b>dados</b>: 1472 + 8 do ICMP + 20 do IP = 1500;</li>
<li>Cisco IOS: <code>ping &lt;destino&gt; size 1500 df-bit</code>. O <code>size</code> do IOS é o <b>datagrama inteiro</b>.</li></ul>
<p>No IOS, <code>M</code> na saída do ping indica que o pacote não pôde ser fragmentado. O ping estendido também <b>varre</b> uma faixa de tamanhos (<i>sweep range of sizes</i>). A pergunta do DF vem antes da varredura, com outras no meio.</p>`},
{t:"O que a execução mostrou",html:`
<ul><li><b>Windows, Wi-Fi:</b> <code>ping -l 4000</code> saiu em fragmentos de 1500, 1500 e 1068 B, com a mesma identificação, MF = 1 nos dois primeiros e deslocamento 185 e 370 no campo (o Wireshark mostra 1480 e 2960, em bytes). O gateway não respondeu ao eco de 4000 B, mas respondeu ao de 1472: muitos equipamentos descartam ecos fragmentados.</li>
<li><b>EVE-NG, IOL 15.5:</b> com <code>ip mtu 1400</code> no caminho, a varredura de 1350 a 1450, de 10 em 10, deu <code>!!!!!!M.M.M</code>: passam os seis tamanhos até 1400.</li>
<li><b>Packet Tracer 9.0.1:</b> não tem o DF no ping, a varredura, o <code>packet-too-big</code> nas listas nem o <code>ip tcp adjust-mss</code>, e o <code>ip mtu</code> é aceito sem efeito. Este lab é no EVE-NG.</li></ul>`},
{t:"Erros comuns e profissão",html:`
<ul><li><b>"O ping funciona, então não é a rede":</b> o ping padrão é pequeno. Teste com DF no tamanho máximo.</li>
<li><b>Confundir os tamanhos:</b> <code>-l 1472</code> no Windows equivale a <code>size 1500</code> no IOS.</li>
<li><b>"Aumentar o MTU resolve":</b> o MTU do caminho é o <b>menor</b> de todos os enlaces; aumentar num ponto não muda os outros.</li></ul>
<p>Na profissão: numa VPN, ajuste <code>ip mtu</code> e <code>ip tcp adjust-mss</code> no túnel desde o início e teste com ping DF no tamanho máximo antes de liberar. Num datacenter com jumbo frames, o ping DF com 8972 B de dados (9000 de MTU) confirma que todo o caminho aceita jumbo.</p>`}
];
