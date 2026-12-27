/* Aula do professor — Aula 4.2. Uma seção por slide. Base: Aula 4.2 da cópia de revisão (v2_revisao/modulo-04.md).
   Complementos com citação: Kurose e Ross, seção 4.3.2 (pp. 442–445), já na aula; Silvério, Guia Definitivo CCNA 200-301, p. 132–133 impressas.
   O cálculo de sub-redes é a aula 4.3; o VLSM, a 4.4; o NAT, o Módulo 10; o IPv6, o Módulo 5. */
window.AULA=[
{t:"Nem todo endereço serve em qualquer lugar",html:`
<p>Todo dispositivo ligado a uma rede IP precisa de um endereço. Mas quem já olhou o <code>ipconfig</code> de um notebook sem rede e viu um 169.254 alguma coisa sabe que nem todo endereço é "bom". Alguns só funcionam dentro de casa, outros só no próprio computador, outros existem apenas em manuais.</p>
<p>Esta aula mostra como o endereço IPv4 é feito, como ele se divide em rede e host, que faixas são especiais e de onde os endereços vêm. Reconhecer um 169.254.x.x, um 100.64.x.x ou um 127.0.0.1 numa tela já é meio diagnóstico.</p>
<p>Ao fim, você vai saber converter entre decimal e binário, ler máscara e prefixo, reconhecer as classes históricas e os endereços especiais, diferenciar público de privado e explicar quem distribui os endereços. Tópicos CCST 2.1 e 2.2 e CCNA v2.0 1.3.</p>`},
{t:"32 bits em quatro números",html:`
<p>Um endereço IPv4 tem <b>32 bits</b>. Para ficar legível, ele é escrito em quatro grupos de 8 bits, os <b>octetos</b>, cada um convertido para decimal, de 0 a 255, separados por ponto. São 2<sup>32</sup> = 4.294.967.296 endereços no total.</p>
<p>A conversão usa o valor de cada posição do octeto, da esquerda para a direita: <b>128, 64, 32, 16, 8, 4, 2, 1</b>.</p>
<ul><li><b>Do decimal para o binário:</b> vá subtraindo as posições que cabem. 200 = 128 + 64 + 8, então os bits dessas posições são 1: <code>11001000</code>.</li>
<li><b>Do binário para o decimal:</b> some as posições com 1. <code>00010100</code> = 16 + 4 = 20.</li></ul>
<p><b>Exemplo 4.2.2.</b> 172.20.99.17 fica <code>10101100.00010100.01100011.00010001</code>: 172 = 128 + 32 + 8 + 4; 20 = 16 + 4; 99 = 64 + 32 + 2 + 1; 17 = 16 + 1.</p>`},
{t:"Rede, host e máscara",html:`
<p>O endereço tem duas partes. Os bits da esquerda são a <b>rede</b>, iguais para todas as interfaces da mesma sub-rede. Os da direita são o <b>host</b>, diferentes para cada interface.</p>
<p>Onde fica a divisão? Quem diz é a <b>máscara</b>: uma sequência de bits 1 (a parte de rede) seguida de bits 0 (a parte de host). A máscara 255.255.255.0 tem 24 bits 1, e por isso também se escreve <b>/24</b>, a notação de barra ou <b>prefixo</b>. A máscara 255.255.240.0 tem 20 bits 1: /20. Como os 1 vêm sempre juntos à esquerda, um octeto de máscara só pode valer 0, 128, 192, 224, 240, 248, 252, 254 ou 255.</p>
<p>Dois endereços de cada sub-rede não vão para hosts: o <b>endereço de rede</b>, com todos os bits de host em 0, e o <b>de broadcast</b>, com todos em 1. Por isso, hosts utilizáveis = 2<sup>bits de host</sup> − 2. Num /24, 2<sup>8</sup> − 2 = 254.</p>
<p>E o endereço é <b>da interface</b>, não do equipamento: um roteador com três interfaces tem três endereços, um em cada rede.</p>`},
{t:"Quantas sub-redes? A receita das ilhas",html:`
<p>Antes de calcular qualquer endereço, é preciso contar as sub-redes de uma topologia. A receita (Kurose e Ross, seção 4.3.2) é visual:</p>
<ol><li>separe cada interface de host e de roteador do enlace em que ela está ligada;</li>
<li>as regiões que sobram ligadas entre si são as "ilhas": cada ilha é uma sub-rede;</li>
<li>cada ilha recebe um prefixo próprio, compartilhado por todas as interfaces dentro dela.</li></ol>
<p>Dois detalhes evitam erros. Um enlace ponto a ponto entre dois roteadores também é uma ilha, com só dois endereços (/30 ou /31). E um switch não cria fronteira dentro da mesma VLAN: tudo o que está nele é uma ilha só. Mas cada VLAN é uma ilha à parte (Módulo 3).</p>
<p><b>Exemplo 4.2.3</b> (resolvido na animação): três roteadores ligados entre si, duas LANs, um servidor ligado direto e um trunk com as VLANs 10 e 20 dão <b>8 sub-redes</b>: 3 enlaces entre roteadores, LAN-A, LAN-B, LAN-C e as duas VLANs.</p>`},
{t:"As classes e o desperdício que acabou com elas",html:`
<p>Até 1993, o tamanho da rede vinha do primeiro octeto, nas <b>classes</b>:</p>
<ul><li><b>A</b>, de 1 a 126: /8, redes muito grandes;</li>
<li><b>B</b>, de 128 a 191: /16, redes médias;</li>
<li><b>C</b>, de 192 a 223: /24, redes pequenas;</li>
<li><b>D</b>, de 224 a 239: multicast; <b>E</b>, de 240 a 255: reservada.</li></ul>
<p>O problema era o tamanho fixo. Uma organização com 2.000 hosts não cabia numa classe C, de 254 hosts, e recebia uma classe B, de 65.534. Mais de 63 mil endereços ficavam parados, sem poder ser entregues a ninguém (Kurose e Ross, seção 4.3.2).</p>
<p>O <b>CIDR</b> (<i>Classless Inter-Domain Routing</i>, roteamento entre domínios sem classes, RFC 4632) liberou o prefixo para qualquer tamanho: a mesma organização recebe um /21, com 2.046 hosts. As classes deixaram de definir o tamanho da rede, mas o nome ainda aparece em equipamentos e provas.</p>`},
{t:"Os endereços especiais",html:`
<p>Algumas faixas têm uso reservado. As que mais aparecem no dia a dia:</p>
<ul><li><b>Privados</b> (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Uso interno, não roteados na Internet.</li>
<li><b>100.64.0.0/10</b>: espaço compartilhado do provedor, para o CGNAT (<i>Carrier-Grade NAT</i>, a tradução de endereços feita pela operadora, Módulo 10).</li>
<li><b>127.0.0.0/8</b>: <i>loopback</i>, o próprio host. 127.0.0.1 é "eu mesmo".</li>
<li><b>169.254.0.0/16</b>: <i>link-local</i>, o endereço que o host dá a si mesmo quando o DHCP não responde. No Windows o recurso se chama APIPA (<i>Automatic Private IP Addressing</i>, endereçamento privado automático).</li>
<li><b>192.0.2.0/24, 198.51.100.0/24 e 203.0.113.0/24</b>: documentação e exemplos. Não existem na Internet.</li>
<li><b>224.0.0.0/4</b>: multicast. <b>240.0.0.0/4</b>: reservado.</li>
<li><b>0.0.0.0</b>: "este host nesta rede", como a origem de um pedido DHCP de quem ainda não tem endereço. <b>255.255.255.255</b>: broadcast limitado, toda a rede local.</li></ul>
<p>A lista completa é o registro de endereços para fins especiais da IANA (RFC 6890). DHCP é o <i>Dynamic Host Configuration Protocol</i>, que entrega endereços automaticamente (aula 4.7).</p>`},
{t:"Públicos e privados",html:`
<p>Os endereços <b>públicos</b> são únicos na Internet e são atribuídos por um registro ou por um provedor. Os <b>privados</b> podem se repetir: a sua casa e a do vizinho provavelmente usam a mesma faixa 192.168.x.x. Para sair à Internet, eles são traduzidos para um endereço público pelo <b>NAT</b> (<i>Network Address Translation</i>, Módulo 10).</p>
<p>O tamanho de cada bloco privado (Silvério, p. 132):</p>
<ul><li>10.0.0.0/8: 2<sup>24</sup> = 16.777.216 endereços, o mais usado em empresas, por caber qualquer plano;</li>
<li>172.16.0.0/12: 2<sup>20</sup> = 1.048.576, de 172.16.0.0 a 172.31.255.255;</li>
<li>192.168.0.0/16: 2<sup>16</sup> = 65.536, o de quase todo roteador doméstico.</li></ul>
<p>Atenção ao limite do bloco do meio: 172.31.200.5 é privado, mas <b>172.32.0.5 é público</b>, porque 172.32 já está fora do /12. E a repetição tem um custo: duas redes com a mesma faixa só se falam com NAT nas duas pontas (Silvério, p. 133), e fusões de empresas com a mesma faixa exigem renumeração.</p>`},
{t:"De onde vêm os endereços",html:`
<p>A distribuição é em três níveis:</p>
<ol><li>A <b>IANA</b> (<i>Internet Assigned Numbers Authority</i>, autoridade de números atribuídos da Internet), função operada sob a ICANN (<i>Internet Corporation for Assigned Names and Numbers</i>), entrega grandes blocos aos <b>cinco registros regionais</b>, os RIRs (<i>Regional Internet Registries</i>): AFRINIC (África), APNIC (Ásia e Pacífico), ARIN (América do Norte), <b>LACNIC</b> (América Latina e Caribe) e RIPE NCC (Europa, Oriente Médio e parte da Ásia Central).</li>
<li>Os RIRs distribuem aos provedores e a grandes organizações. No Brasil, o <b>NIC.br</b>, pelo Registro.br, atua como registro nacional junto ao LACNIC.</li>
<li>Os provedores atribuem blocos menores aos clientes.</li></ol>
<p>Cuidado com um erro comum, que a versão anterior deste curso cometia: quem distribui é a IANA, não a ICANN. A ICANN é a organização responsável pela função IANA.</p>
<p>A IANA entregou os últimos blocos IPv4 livres aos RIRs em fevereiro de 2011. Desde então os registros operam com políticas de esgotamento, e essa escassez explica o NAT, o CGNAT e a adoção do IPv6 (Módulo 5).</p>`},
{t:"/31, /32, erros comuns e o trabalho real",html:`
<p><b>Prefixos extremos.</b> Um <b>/32</b> é um endereço só, usado em loopbacks de roteador e em rotas para um host. A <code>interface loopback 0</code> de um roteador é uma interface virtual sempre ativa, usada como identificador e para gerência (Módulo 7). Um <b>/31</b> tem dois endereços, sem rede nem broadcast, e é permitido em enlaces ponto a ponto (RFC 3021): economiza dois endereços em relação ao /30.</p>
<p><b>Erros comuns.</b></p>
<ul><li><b>"192.168.x.x é classe C, então a máscara é /24."</b> A máscara é a configurada; o 192.168.0.0/16 pode ser dividido como se quiser.</li>
<li><b>"169.254.x.x é um IP válido da rede."</b> É o sinal de que o DHCP <b>não respondeu</b>.</li>
<li><b>"100.64.x.x na WAN do roteador é um IP público."</b> A WAN (<i>Wide Area Network</i>, rede de longa distância) é a interface voltada à operadora. Esse endereço é espaço de CGNAT: conexões vindas da Internet não chegam.</li></ul>
<p><b>No trabalho.</b> O pedido de blocos a um registro exige justificativa de uso, e um bom plano interno (aula 4.4) faz parte dela. Em empresas, escolher faixas privadas menos óbvias que 10.0.0.0/8 e 192.168.0.0/24 evita conflitos em fusões e nas VPNs (<i>Virtual Private Networks</i>, redes privadas virtuais, Módulo 12) com parceiros. O multicast além da rede local, com os protocolos que inscrevem os hosts nos grupos e montam a árvore de distribuição, está no texto da aula como aprofundamento, além do CCNA.</p>`}];
