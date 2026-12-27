/* Aula do professor — Aula 2.3. Uma seção por slide. Conteúdo baseado só na Aula 2.3 do curso v2.
   O FCS/CRC (Aula 2.1) e as distâncias dos meios (Aula 1.3) só são citados, não reexplicados. */
window.AULA=[
{t:"Tudo passa num quadro",html:`
<p>Nas duas primeiras aulas do módulo vimos o que a camada de enlace faz e como a Ethernet deixou de disputar o meio. Agora vamos abrir a caixa: <b>tudo o que passa por um switch está dentro de um quadro Ethernet</b>.</p>
<p>Conhecer os campos e os tamanhos do quadro tem dois usos práticos. Primeiro, ler uma captura sem se perder. Segundo, dimensionar um equipamento: a capacidade de um switch é medida em <b>quadros por segundo</b>, e comparar esse número com a taxa máxima dos enlaces diz se ele aguenta o tráfego no pior caso.</p>
<p>Ao final, você vai conseguir:</p>
<ul><li>identificar os campos do quadro e os seus tamanhos;</li><li>reconhecer os EtherTypes mais comuns;</li><li>calcular a taxa de quadros por segundo de um enlace;</li><li>relacionar nomes como 1000BASE-T e 10GBASE-SR ao meio e à taxa.</li></ul>`},
{t:"Campos do quadro Ethernet II",html:`
<p>Leia o quadro da esquerda para a direita, na ordem em que os bits saem pelo fio.</p>
<ul><li><b>Preâmbulo e SFD</b> (<i>Start Frame Delimiter</i>, delimitador de início de quadro; 7 B + 1 B): uma sequência de sincronização seguida de um byte que marca o início do quadro. Eles <b>não contam</b> no tamanho do quadro.</li>
<li><b>MAC de destino</b> (6 B): quem deve receber. Vem primeiro por um bom motivo: quem recebe pode decidir logo se o quadro é para ele.</li>
<li><b>MAC de origem</b> (6 B): quem enviou.</li>
<li><b>Tipo</b>, ou EtherType (2 B): qual protocolo está dentro do quadro.</li>
<li><b>Dados</b> (46 a 1500 B): o pacote da camada de rede. Se ele tiver menos de 46 B, a placa completa com <b>preenchimento</b>.</li>
<li><b>FCS</b> (4 B): o CRC-32 que você calculou em miniatura na aula 2.1.</li></ul>`},
{t:"EtherTypes comuns",html:`
<p>O campo de tipo é o que permite a um único enlace carregar vários protocolos: o receptor olha esses 2 bytes e sabe a quem entregar o conteúdo.</p>
<p>Cinco valores aparecem o tempo todo:</p>
<ul><li><b>0x0800:</b> IPv4;</li><li><b>0x0806:</b> ARP (<i>Address Resolution Protocol</i>, protocolo de resolução de endereços), assunto da aula 2.4;</li><li><b>0x86DD:</b> IPv6;</li><li><b>0x8100:</b> etiqueta de VLAN 802.1Q, que o Módulo 3 detalha;</li><li><b>0x88CC:</b> LLDP (<i>Link Layer Discovery Protocol</i>), da aula 2.7.</li></ul>
<p>O prefixo “0x” indica hexadecimal. Vale a pena decorar os três primeiros: eles aparecem em quase toda captura.</p>`},
{t:"Tamanhos",html:`
<p>Com os campos, as contas de tamanho saem sozinhas.</p>
<ul><li><b>Quadro mínimo:</b> 6 + 6 + 2 + 46 + 4 = <b>64 B</b>. É por isso que existe o preenchimento: o quadro nunca pode ser menor. Um quadro abaixo de 64 B é um <i>runt</i>, um dos contadores de erro da aula 2.6.</li>
<li><b>Quadro máximo:</b> 6 + 6 + 2 + 1500 + 4 = <b>1518 B</b>. Com a etiqueta de VLAN, que acrescenta 4 B, chega a <b>1522 B</b>.</li>
<li><b>Jumbo frames:</b> alguns equipamentos aceitam quadros com até cerca de 9000 B de dados. Atenção a dois pontos: eles <b>não fazem parte da norma IEEE 802.3</b> e precisam ser configurados igualmente em todo o caminho.</li></ul>`},
{t:"Os nomes dos padrões",html:`
<p>Nomes como 1000BASE-T parecem códigos, mas seguem uma regra: <b>taxa</b>, <b>sinalização</b> e <b>meio</b>.</p>
<ul><li><b>1000BASE-T:</b> 1000 Mb/s, banda base (BASE), par trançado (T, de <i>twisted pair</i>).</li>
<li><b>10GBASE-SR:</b> 10 Gb/s, banda base, fibra multimodo de curto alcance (SR, <i>short reach</i>).</li>
<li><b>10GBASE-LR:</b> 10 Gb/s, fibra monomodo de longo alcance (LR, <i>long reach</i>).</li>
<li><b>2.5GBASE-T e 5GBASE-T</b> (IEEE 802.3bz): 2,5 e 5 Gb/s sobre Cat5e e Cat6. São comuns em pontos de acesso Wi-Fi 6 e 7, que precisam de mais de 1 Gb/s sem trocar o cabeamento.</li></ul>
<p>As distâncias de cada meio já foram estudadas na aula 1.3; aqui o foco é ler o nome.</p>`},
{t:"Ethernet II × IEEE 802.3",html:`
<p>Há um detalhe no campo de 2 bytes depois dos MACs: ele tem <b>dois usos</b>, e o valor diz qual.</p>
<ul><li>Valor <b>maior ou igual a 0x0600</b> (1536 em decimal): é um <b>EtherType</b>. Esse é o formato <b>Ethernet II</b>, o usado pelo IP.</li>
<li>Valor <b>até 1500</b>: é o <b>comprimento</b> dos dados. Esse é o formato <b>IEEE 802.3</b>, e o protocolo vem num cabeçalho LLC (<i>Logical Link Control</i>, controle lógico do enlace) logo depois. O CDP (<i>Cisco Discovery Protocol</i>) e o STP (<i>Spanning Tree Protocol</i>, que evita laços entre switches) usam esse formato.</li></ul>
<p>Repare por que a fronteira funciona: a norma IEEE 802.3 usa o campo como comprimento só até 1500 B. A partir de 1536, o valor é sempre um tipo.</p>`},
{t:"Ocupação no fio",html:`
<p>O quadro não é tudo o que ocupa o enlace. Cada transmissão soma mais <b>8 B</b> de preâmbulo e SFD e <b>12 B</b> de intervalo entre quadros (IFG), um silêncio obrigatório entre um quadro e o seguinte.</p>
<p>Um quadro mínimo ocupa, portanto, 64 + 8 + 12 = <b>84 B</b> no fio. Esse número é a base do cálculo de quadros por segundo.</p>
<p>Dois erros de interpretação aparecem sempre:</p>
<ul><li><b>“O MTU é 1518.”</b> O MTU, de 1500 B, é o tamanho dos <b>dados</b> do quadro, isto é, do pacote IP. Os 1518 B são o quadro inteiro.</li>
<li><b>“Jumbo frames sempre melhoram o desempenho.”</b> Se um único equipamento do caminho não aceitar, os quadros grandes são descartados. O sintoma típico é “pings pequenos funcionam, transferências grandes travam”, que o Módulo 6 volta a analisar.</li></ul>`},
{t:"Exemplo 2.3.1: quadros por segundo",html:`
<p>Vamos calcular quantos quadros cabem num segundo de enlace.</p>
<p><b>A 1 Gb/s com quadros mínimos:</b> cada quadro ocupa 84 B no fio, ou seja, 672 bits. Em um segundo passam 10⁹ bits; dividindo, 10⁹ ÷ 672 ≈ <b>1,49 milhão de quadros por segundo</b>. A 10 Gb/s, dez vezes mais: cerca de <b>14,88 milhões</b>.</p>
<p><b>A 1 Gb/s com quadros máximos (1518 B):</b> no fio, 1518 + 20 = 1538 B, ou 12.304 bits. Então 10⁹ ÷ 12.304 ≈ <b>81.274 quadros por segundo</b>. Repare: quadros pequenos geram muito mais quadros por segundo, e é isso que pesa no processador de encaminhamento.</p>
<p><b>Uso em projeto:</b> um switch de 24 portas de 1 Gb/s precisa encaminhar até 24 × 1,49 ≈ <b>35,7 milhões de quadros por segundo</b> para não perder quadros no pior caso. Esse é o número a comparar com a “capacidade de encaminhamento” do datasheet.</p>`},
{t:"Exemplo 2.3.2 e campo",html:`
<p>No Wireshark, um quadro de ping aparece com uma linha <code>Ethernet II</code>, com os MACs de origem e de destino, e logo abaixo <code>Type: IPv4 (0x0800)</code>. O tipo 0x0800 diz que, dentro do quadro, há um pacote IPv4, que aparece na linha seguinte.</p>
<p>Um detalhe que confunde iniciantes: o Wireshark <b>não mostra o preâmbulo nem, em geral, o FCS</b>. A placa de rede os retira antes de entregar o quadro ao sistema.</p>
<p>No trabalho, esta aula aparece em dois momentos:</p>
<ul><li><b>Compras e projeto:</b> comparar a capacidade de encaminhamento (Mpps) e a de comutação (Gb/s) do datasheet com a soma das portas evita comprar um switch que perde quadros sob carga.</li>
<li><b>Datacenter:</b> com jumbo frames na rede de armazenamento, o MTU precisa ser igual nos servidores, nos switches e no armazenamento. Uma única porta diferente causa falhas difíceis de diagnosticar.</li></ul>`}];
