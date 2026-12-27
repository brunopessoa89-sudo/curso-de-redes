/* Aula do professor — Aula 4.5. Uma seção por slide. Base: Aula 4.5 da cópia de revisão (v2_revisao/modulo-04.md).
   A configuração de rotas estáticas é a aula 4.6; OSPF e BGP são os Módulos 7 e 8 (aqui só aparecem como fontes de rotas). */
window.AULA=[
{t:"Por onde o pacote vai sair?",html:`
<p>Cada pacote que chega a um roteador provoca a mesma pergunta: <b>por qual interface ele sai, e para quem é entregue?</b> A resposta está na <b>tabela de roteamento</b>, a lista de redes que o roteador conhece e do caminho para cada uma.</p>
<p>A tabela não é consultada "por aproximação". Ela segue regras precisas, e quem as conhece consegue prever o caminho de um pacote só lendo a tabela, sem testar nada.</p>
<p>Ao fim da aula, você vai ler a saída do <code>show ip route</code> do IOS (<i>Internetwork Operating System</i>, o sistema operacional dos roteadores e switches Cisco), aplicar a regra do prefixo mais longo, explicar como o roteador escolhe entre fontes diferentes para a mesma rede e reconhecer a rota padrão.</p>
<p>Ler a tabela é o principal teste da camada 3 em qualquer equipamento. Tópicos CCST 4.4 e CCNA v2.0 3.1.</p>`},
{t:"O que entra na tabela",html:`
<p>As rotas vêm de quatro origens, e cada uma recebe um código de uma ou duas letras no começo da linha:</p>
<ul><li><b>C — diretamente conectada.</b> A rede de uma interface que tem endereço IP e está <code>up/up</code>. Junto com ela aparece uma linha <b>L — local</b>, com o próprio endereço da interface em /32. Interface <code>down</code>: as duas linhas somem.</li>
<li><b>S — estática.</b> Configurada à mão pelo administrador. É o assunto da aula 4.6.</li>
<li><b>Dinâmicas.</b> Aprendidas de outros roteadores por um protocolo de roteamento: <b>O</b> para OSPF (<i>Open Shortest Path First</i>, Módulo 7), <b>B</b> para BGP (<i>Border Gateway Protocol</i>, Módulo 8), <b>D</b> para EIGRP, <b>R</b> para RIP.</li>
<li><b>Rota padrão.</b> O prefixo 0.0.0.0/0, marcado com asterisco (<b>S*</b>, <b>O*E2</b>…). Ela contém todos os destinos e só é usada quando nenhuma outra rota serve.</li></ul>
<p>Um roteador recém-ligado, só com endereços nas interfaces, já tem tabela: as redes C e os endereços L. Ele alcança os vizinhos diretos e nada além deles.</p>`},
{t:"A regra do prefixo mais longo",html:`
<p>Uma rota "contém" um destino quando os primeiros bits do destino, tantos quantos o prefixo indica, são iguais aos da rede da rota. Um mesmo destino costuma estar contido em várias rotas ao mesmo tempo. A regra principal é: <b>vence a rota de prefixo mais longo</b>, isto é, a mais específica.</p>
<p><b>Exemplo 4.5.1.</b> A tabela tem 10.0.0.0/8 → if0, 10.20.0.0/16 → if1, 10.20.30.0/24 → if2 e 0.0.0.0/0 → if3.</p>
<ul><li><b>10.20.30.77</b> está contido no /8 (primeiro octeto 10), no /16 (10.20) e no /24 (10.20.30). Vence o /24: sai por <b>if2</b>.</li>
<li><b>10.20.99.1</b> está no /8 e no /16, mas não no /24 (o terceiro octeto é 99). Sai por <b>if1</b>.</li>
<li><b>10.5.5.5</b> só está no /8: <b>if0</b>.</li>
<li><b>192.0.2.1</b> não está em nenhuma rota de 10: só resta a padrão, <b>if3</b>.</li></ul>
<p>Os dois extremos: uma rota de <b>host</b> (/32) é a mais específica possível e vence qualquer outra para aquele endereço; a rota <b>padrão</b> (/0) tem prefixo zero, contém tudo e perde para qualquer outra que também sirva.</p>
<p>É essa regra que permite a exceção a um agregado da aula 4.4: o específico convive com o agregado e vence para os seus endereços.</p>`},
{t:"Montar a tabela e encaminhar: dois momentos",html:`
<p>A regra completa tem três níveis: prefixo mais longo; para o mesmo prefixo vindo de fontes diferentes, a menor distância administrativa; para o mesmo prefixo da mesma fonte, a menor métrica. Os três níveis não acontecem ao mesmo tempo. Silvério (<i>Guia definitivo CCNA 200-301</i>, pp. 316–319) separa dois momentos:</p>
<ul><li><b>Ao montar a tabela</b>, a ordem é inversa. Cada protocolo escolhe o seu melhor caminho pela métrica. Se duas fontes oferecem o <b>mesmo prefixo</b>, a distância administrativa decide qual entra. Só a vencedora é <b>instalada</b>; a outra não aparece no <code>show ip route</code>.</li>
<li><b>Ao encaminhar cada pacote</b>, a tabela já contém só as vencedoras. Resta uma pergunta, feita pacote a pacote: entre as rotas que contêm o destino, qual tem o prefixo mais longo?</li></ul>
<p>Consequência prática: uma rota OSPF para 10.1.1.0/24 e uma estática para 10.0.0.0/8 <b>convivem</b> na tabela. São prefixos diferentes, nenhuma tira a outra, e cada pacote escolhe a que for mais longa para o seu destino.</p>`},
{t:"Distância administrativa: a confiança na fonte",html:`
<p>A <b>distância administrativa</b> (AD, <i>administrative distance</i>) é um número de 0 a 255 que mede a confiança do roteador numa fonte de rotas. Menor é melhor. Ela só compara rotas para o <b>mesmo prefixo</b>.</p>
<p>Valores padrão no IOS: conectada 0; estática 1; eBGP (BGP externo, entre organizações) 20; EIGRP interno 90; OSPF 110; IS-IS 115; RIP 120; iBGP (BGP interno, dentro de uma organização) 200; 255 significa "não confiável" e a rota nunca entra.</p>
<p>As siglas: <b>EIGRP</b> (<i>Enhanced Interior Gateway Routing Protocol</i>) é um protocolo de roteamento da Cisco; <b>IS-IS</b> (<i>Intermediate System to Intermediate System</i>) é usado em provedores; <b>RIP</b> (<i>Routing Information Protocol</i>) é um protocolo antigo, que conta saltos. Só o OSPF e o BGP são estudados no curso.</p>
<p><b>Exemplo 4.5.3.</b> O R1 conhece 10.9.0.0/16 por OSPF, [110/20], e por uma estática, [1/0]. Mesmo prefixo: decide a AD, e a estática (1) vence; só ela aparece na tabela. Se a estática for configurada com AD 120, o OSPF (110) vence, e a estática fica guardada, pronta para entrar se a rota OSPF sumir. É a <b>rota flutuante</b>, que você configura na aula 4.6.</p>`},
{t:"Métrica e caminhos iguais",html:`
<p>A <b>métrica</b> é o custo que um protocolo calcula para chegar a uma rede. Cada protocolo mede de um jeito: o RIP conta saltos (roteadores no caminho); o OSPF soma custos derivados da largura de banda dos enlaces; o EIGRP combina atraso e largura de banda.</p>
<p>Por isso <b>métricas de protocolos diferentes não se comparam</b>: 2 saltos do RIP e custo 20 do OSPF são unidades diferentes. Entre fontes diferentes, quem decide é a AD. A métrica só desempata rotas para o mesmo prefixo vindas do mesmo protocolo.</p>
<p>Uma estática não tem métrica calculada: aparece como <code>[1/0]</code>. O primeiro número é a AD, o segundo a métrica.</p>
<p>Se duas rotas do mesmo protocolo para o mesmo prefixo empatam na métrica, as duas são instaladas e usadas juntas: é o <b>ECMP</b> (<i>Equal-Cost Multi-Path</i>, múltiplos caminhos de custo igual). Na tabela, a rota aparece com duas linhas <code>via</code>, uma para cada próximo salto.</p>`},
{t:"Lendo o show ip route",html:`
<p>Uma linha típica: <code>O 10.2.2.0/24 [110/2] via 10.0.12.2, 00:05:31, GigabitEthernet0/1</code></p>
<ul><li><b>O:</b> aprendida por OSPF.</li><li><b>10.2.2.0/24:</b> o prefixo.</li><li><b>[110/2]:</b> AD 110, métrica 2.</li><li><b>via 10.0.12.2:</b> o próximo salto, o roteador vizinho que recebe o pacote.</li><li><b>00:05:31:</b> há quanto tempo a rota está estável.</li><li><b>GigabitEthernet0/1:</b> a interface de saída.</li></ul>
<p>No topo da saída, a linha <b>Gateway of last resort</b> diz se há rota padrão: "is 10.0.12.2 to network 0.0.0.0" (há) ou "is not set" (não há). "Not set" não é erro por si: só é problema se a rede precisa de uma saída padrão, por exemplo para a Internet.</p>
<p>A linha "10.0.0.0/8 is variably subnetted, 5 subnets, 3 masks" é só um cabeçalho, não uma rota: o IOS agrupa as rotas pela rede de classe que as contém (aqui 10.0.0.0/8, classe A, aula 4.2) e avisa que elas usam máscaras diferentes. Quando todas usam a mesma máscara, o cabeçalho diz só "is subnetted" e as linhas de baixo vêm sem o "/".</p>
<p>Para saber qual rota um destino usa, sem fazer a conta, peça ao roteador: <code>show ip route 10.20.30.77</code> mostra a rota escolhida para aquele endereço, com fonte, AD, métrica e próximo salto.</p>
<p>O computador também tem uma tabela de roteamento: <code>route print</code> no Windows e <code>ip route</code> no Linux. A rota padrão aponta para o gateway, e a rede local aparece como diretamente conectada.</p>`},
{t:"Quando a regra é outra: roteamento por política",html:`
<p>A tabela decide só pelo <b>destino</b>. Às vezes a regra é outra: "a LAN da diretoria sai pelo provedor A, a dos visitantes pelo B". Isso é o <b>PBR</b> (<i>policy-based routing</i>, roteamento por política), um assunto além do CCNA.</p>
<ul><li>Um <b>route-map</b> casa os pacotes, normalmente por uma ACL (<i>Access Control List</i>, lista de controle de acesso) de <b>origem</b>, e define o próximo salto com <code>set ip next-hop</code>.</li>
<li>Ele é aplicado com <code>ip policy route-map</code> na interface por onde os pacotes <b>entram</b>.</li>
<li>Pacote que não casa, ou que casa com uma cláusula <code>deny</code>, segue a tabela normal. O tráfego gerado pelo próprio roteador só passa pela política com <code>ip local policy route-map</code>.</li></ul>
<p>Cuidado com a <b>falha silenciosa</b>: <code>set ip next-hop</code> só percebe a queda do enlace. Se o provedor falhar com o enlace no ar, o tráfego daquela LAN se perde. O IOS pode testar o próximo salto com <code>set ip next-hop verify-availability</code>, ligado a um objeto <code>track</code> e a um teste de IP SLA (<i>Service Level Agreement</i>, a função do IOS que mede alcance e tempo de resposta), como no Exemplo 4.6.3.</p>
<p>O Exemplo 4.5.4 do texto (cada LAN pelo seu provedor) foi conferido no EVE-NG, com IOL 15.5 (<i>IOS on Linux</i>). Sem uma cláusula <code>deny</code> para os destinos internos, um traceroute da LAN-A para a LAN-B passou pelo provedor A e voltou; com ela, foi direto.</p>`},
{t:"Erros comuns e o trabalho real",html:`
<ul><li><b>"A AD decide entre 10.0.0.0/8 e 10.20.0.0/16."</b> São prefixos diferentes: decide o prefixo mais longo. A AD só compara rotas para o mesmo prefixo.</li>
<li><b>"O custo do OSPF é menor que os saltos do RIP, então o OSPF vence."</b> O OSPF vence, mas pela AD (110 contra 120), não pela métrica.</li>
<li><b>"Gateway of last resort is not set é erro."</b> Só se a rede precisa de uma rota padrão.</li>
<li><b>"A rota flutuante sumiu da configuração."</b> Ela continua na configuração; só não está instalada enquanto a principal existe.</li></ul>
<p>No <b>NOC</b> (<i>Network Operations Center</i>, a central que monitora a rede), <code>show ip route &lt;destino&gt;</code> é o primeiro comando quando "o tráfego para X está indo pelo caminho errado".</p>
<p>Nos <b>provedores</b>, um cliente que anuncia um prefixo mais específico do que deveria pode desviar tráfego de outros, porque o prefixo mais longo vence em qualquer roteador que receba o anúncio. Os filtros de anúncio existem por isso (Módulo 8).</p>
<p>No <b>Lab 4.2</b>, passo 9, você cria uma rota de host 10.3.3.50/32 por outro caminho e vê, no traceroute, o /32 vencer o /24 da LAN-B só para aquele endereço.</p>`}
];
