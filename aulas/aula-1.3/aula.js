/* Aula do professor — Aula 1.3. Uma seção por slide. Conteúdo baseado só na Aula 1.3 do curso v2. */
window.AULA=[
{t:"A camada física vem primeiro",html:`
<p>Quem trabalha com redes aprende cedo uma lição meio humilhante: boa parte dos chamados de “rede lenta” ou “rede caindo” termina num <b>cabo</b>, num <b>conector</b> ou num <b>transceptor</b>. Não era o roteador, não era a configuração, não era o firewall. Era um pedaço de cobre ou de vidro.</p>
<p>Por isso a camada física — a dos sinais elétricos, da luz e do rádio — é a primeira a ser verificada. E o motivo de ela enganar tanto é que os defeitos físicos produzem sintomas parecidos com problemas de configuração. Um cabo de categoria errada, um conector mal crimpado ou uma fibra do tipo errado podem causar:</p>
<ul><li><b>erros de interface</b> — o equipamento recebe quadros corrompidos e os descarta;</li>
<li><b>velocidade negociada abaixo do esperado</b> — a placa é de 1 Gb/s, mas o link sobe a 100 Mb/s;</li>
<li><b>quedas intermitentes</b> — o link cai e volta, às vezes só quando alguém mexe na mesa.</li></ul>
<p>Nesta aula você vai aprender a:</p>
<ol><li>identificar os principais cabos e conectores das redes locais;</li>
<li>escolher o meio físico certo para uma distância e uma taxa;</li>
<li>reconhecer as portas dos equipamentos e o PoE, que leva energia pelo cabo;</li>
<li>comparar as tecnologias de acesso dos provedores e entender o que cada uma significa para o desempenho.</li></ol>
<p>Uma atitude que vale a pena criar desde já: diante de qualquer problema, pergunte primeiro “o físico está bom?”. Olhe a luz do link, a velocidade negociada e os contadores de erro antes de mergulhar na configuração. Você vai economizar horas.</p>
<div class="quadro"><b>Para levar desta parte:</b> muitos problemas de rede são físicos e se disfarçam de configuração. Comece sempre verificando cabo, conector e transceptor.</div>`},
{t:"Par trançado",html:`
<p>O cabo de rede mais comum que você vai encontrar é o <b>par trançado</b>. Dentro dele há <b>quatro pares de fios de cobre</b>, e cada par é trançado em volta de si mesmo. Esse trançado não é enfeite: ele reduz a interferência eletromagnética, porque o ruído que atinge um fio do par atinge o outro de forma parecida e acaba se cancelando.</p>
<p>Na ponta do cabo fica o conector <b>RJ-45</b> (RJ: <i>Registered Jack</i>, um padrão de conectores), com oito vias — uma para cada fio. É aquele conector que você já viu encaixar com um “clique” no computador.</p>
<p>Nem todo par trançado é igual. A norma <b>ANSI/TIA-568</b> (ANSI: <i>American National Standards Institute</i>; TIA: <i>Telecommunications Industry Association</i>) define <b>categorias</b>, que indicam o desempenho do cabo. Três delas importam para você:</p>
<ul><li><b>Cat5e:</b> leva até 1 Gb/s (o padrão 1000BASE-T) a 100 metros.</li>
<li><b>Cat6:</b> leva 1 Gb/s a 100 m. Leva também 10 Gb/s (10GBASE-T), mas <b>só em distância reduzida</b>: até 55 metros.</li>
<li><b>Cat6A:</b> leva 10 Gb/s a 100 metros.</li></ul>
<p>Repare no detalhe da Cat6, porque ele cai em prova e em projeto: muita gente acha que “Cat6 é 10 gigabit” e pronto. Não é bem assim. Para 10 Gb/s a 100 metros, o certo é Cat6A.</p>
<p>Outro detalhe importante: os 100 metros são do <b>canal inteiro</b>, e isso inclui os cordões de manobra (os <i>patch cords</i>) nas duas pontas — o cabinho da tomada até o computador e o do patch panel até o switch. Se o cabo da parede já tem 95 metros, somar dois cordões de 3 metros estoura o limite.</p>
<p>Na animação desta página, a ferramenta “escolha o meio” aplica exatamente essas regras: experimente pedir 10 Gb/s a 40 m e depois a 90 m e veja a recomendação mudar.</p>
<div class="quadro"><b>Para levar desta parte:</b> 4 pares trançados, RJ-45. Cat5e: 1 Gb/s/100 m. Cat6: 1 Gb/s/100 m e 10 Gb/s só até 55 m. Cat6A: 10 Gb/s/100 m. Os 100 m incluem os cordões.</div>`},
{t:"Pinagem",html:`
<p>Se você abrir um conector RJ-45, vai ver oito fios coloridos numa ordem certa. Essa ordem não é escolhida na hora: duas normas, a <b>T568A</b> e a <b>T568B</b>, definem a sequência das cores.</p>
<p>A partir disso surgem dois tipos de cabo:</p>
<ul><li><b>Cabo direto:</b> usa o <b>mesmo padrão</b> nas duas pontas (por exemplo, T568B dos dois lados).</li>
<li><b>Cabo cruzado:</b> usa <b>padrões diferentes</b> nas pontas (T568A de um lado e T568B do outro).</li></ul>
<p>Antigamente essa diferença dava muita dor de cabeça, porque ligar dois equipamentos do mesmo tipo exigia cabo cruzado, e o cabo errado simplesmente não funcionava. Hoje isso quase acabou, graças ao <b>Auto-MDIX</b> (<i>Automatic Medium-Dependent Interface Crossover</i>): os equipamentos atuais detectam a pinagem do outro lado e se ajustam sozinhos. Resultado: o cabo direto funciona em quase todos os casos.</p>
<p>Então por que estudar isso? Por dois motivos. Primeiro, porque você ainda pode encontrar equipamentos antigos sem Auto-MDIX. Segundo, porque, quando você mesmo crimpar um cabo, precisa seguir a ordem das cores com cuidado: um fio fora do lugar pode fazer o link não subir, ou subir numa velocidade menor.</p>
<p>No laboratório desta aula, no Packet Tracer, você vai ligar os PCs ao switch com o cabo de cobre direto — o tipo que funciona na maioria das situações.</p>
<div class="quadro"><b>Para levar desta parte:</b> mesmo padrão nas duas pontas = direto; padrões diferentes = cruzado. Com Auto-MDIX, o cabo direto funciona quase sempre.</div>`},
{t:"Fibra óptica",html:`
<p>Quando a distância passa dos 100 metros do cobre, entra em cena a <b>fibra óptica</b>. Em vez de sinais elétricos, ela transporta <b>luz</b> por um núcleo de vidro muito fino. Existem dois grandes tipos, e saber diferenciá-los é essencial.</p>
<p><b>Fibra multimodo (MMF, <i>multimode fiber</i>)</b> — as mais comuns são a OM3 e a OM4 (OM indica as classes de fibra óptica multimodo). Nos nomes 10GBASE-SR e 10GBASE-LR, que aparecem a seguir, SR é <i>short reach</i> (curto alcance) e LR é <i>long reach</i> (longo alcance):</p>
<ul><li>núcleo de <b>50 µm</b> (micrômetros), relativamente “largo”;</li>
<li>usa como fonte de luz um laser do tipo VCSEL (<i>Vertical-Cavity Surface-Emitting Laser</i>), em <b>850 nm</b>;</li>
<li>a 10 Gb/s, com o padrão 10GBASE-SR, alcança <b>300 m na OM3</b> e <b>400 m na OM4</b>;</li>
<li>é usada <b>dentro de prédios e datacenters</b>.</li></ul>
<p><b>Fibra monomodo (SMF, <i>single-mode fiber</i>)</b> — a mais comum é a OS2 (OS indica as classes de fibra óptica monomodo):</p>
<ul><li>núcleo de cerca de <b>9 µm</b>, muito mais fino;</li>
<li>laser em <b>1310 ou 1550 nm</b>;</li>
<li>alcança <b>10 km</b> com o padrão 10GBASE-LR, e mais com outras ópticas;</li>
<li>é usada <b>entre prédios, em redes metropolitanas e nos provedores</b>.</li></ul>
<p>Por que a multimodo alcança menos? Por causa da <b>dispersão modal</b>. No núcleo largo, a luz pode seguir vários caminhos: alguns raios vão quase retos, outros vão batendo nas paredes em zigue-zague. Os caminhos têm comprimentos diferentes, então os raios chegam em momentos diferentes e o pulso de luz se “espalha”. Depois de certa distância, um pulso começa a se misturar com o seguinte. Na monomodo, o núcleo é tão fino que só um modo se propaga, e o alcance chega a dezenas de quilômetros. A animação desta página mostra isso lado a lado.</p>
<p>Por fim, os <b>conectores de fibra</b>: o <b>LC</b>, pequeno, é o mais comum nos transceptores; há também o SC (quadrado, de encaixe), o ST (redondo, de baioneta, antigo) e o <b>MPO/MTP</b> (<i>multi-fiber push-on</i>), que junta vários pares num só conector e é usado em 40 e 100 Gb/s. Esses nomes designam formatos; no campo, o que importa é que o conector do cordão combine com o do equipamento.</p>
<div class="quadro"><b>Para levar desta parte:</b> multimodo (50 µm, 850 nm, 300–400 m a 10 Gb/s) dentro de prédios; monomodo (≈9 µm, 1310/1550 nm, 10 km com LR) entre prédios e provedores. Dispersão modal limita a multimodo.</div>`},
{t:"Transceptores",html:`
<p>Muitos switches e roteadores não têm a porta de fibra “pronta”. Em vez disso, têm uma porta chamada <b>SFP</b> (<i>Small Form-factor Pluggable</i>, módulo encaixável de formato pequeno), onde você encaixa um pequeno módulo, o <b>transceptor</b>. É ele que define o meio físico daquela porta.</p>
<p>A ideia é muito prática. A mesma porta SFP pode receber:</p>
<ul><li>um transceptor de <b>cobre RJ-45</b>;</li>
<li>um transceptor de <b>fibra multimodo</b>;</li>
<li>um transceptor de <b>fibra monomodo</b>.</li></ul>
<p>Assim o equipamento se adapta à ligação que você precisa fazer, sem trocar o switch. Existem variantes para taxas maiores: <b>SFP+</b>, <b>SFP28</b> e <b>QSFP</b> (<i>Quad SFP</i>, quatro canais num módulo).</p>
<p>Agora a regra de ouro, que evita muita dor de cabeça: <b>o transceptor e a fibra precisam combinar</b> em duas coisas — no <b>tipo de fibra</b> (multimodo ou monomodo) e no <b>comprimento de onda</b>. Um transceptor de multimodo não funciona numa fibra monomodo, e vice-versa. Nas ligações comuns, com duas fibras, os dois lados usam o mesmo comprimento de onda: SR com SR, LR com LR. A exceção são os módulos bidirecionais, de uma fibra só: eles são vendidos em pares, com comprimentos de onda diferentes, e você precisa usar o par certo.</p>
<p>Imagine o caso, que aparece na simulação desta página: alguém liga um SFP de multimodo numa fibra monomodo entre prédios, e o link não sobe. A configuração está perfeita; o problema é físico. Por isso, ao receber um chamado de “link de fibra não sobe”, uma das primeiras perguntas é: que transceptor está em cada ponta, e que fibra está instalada?</p>
<p>No Exemplo 1.3.1, a ligação de 180 m a 10 Gb/s usa fibra OM4 com <b>SFP+ SR</b>, e a ligação de 2 km usa fibra monomodo com <b>SFP+ LR</b>. Repare como o nome do transceptor (SR, LR) acompanha o tipo de fibra e o alcance.</p>
<div class="quadro"><b>Para levar desta parte:</b> a porta SFP recebe um transceptor que define o meio. Transceptor e fibra precisam combinar no tipo e no comprimento de onda.</div>`},
{t:"Portas do equipamento",html:`
<p>Olhe a parte da frente ou de trás de um switch ou roteador e você vai ver vários tipos de porta. Cada uma tem uma função, e confundi-las é um erro comum de quem está começando.</p>
<ul><li><b>Ethernet RJ-45:</b> a ligação de dados em cobre — onde vão os cabos dos computadores, por exemplo.</li>
<li><b>SFP / SFP+:</b> ligação de dados com transceptor, que pode ser de fibra ou de cobre.</li>
<li><b>Console (RJ-45 ou USB):</b> acesso <b>local</b> à linha de comando do equipamento, <b>fora da rede de dados</b>. É por ela que você faz a primeira configuração de um equipamento novo, ou entra quando a rede está fora do ar. Atenção: apesar de muitas vezes ter o formato RJ-45, ela não é uma porta de rede.</li>
<li><b>Serial:</b> aparece em equipamentos antigos, para enlaces WAN legados.</li>
<li><b>USB:</b> serve para armazenamento — guardar imagens do sistema e configurações — e, em alguns modelos, como console.</li>
<li><b>Gerência (management):</b> uma porta Ethernet dedicada à gerência do equipamento, separada do tráfego de dados.</li></ul>
<p>Por que é importante saber isso? Porque, num atendimento em campo, você vai receber um diagrama dizendo “ligue o cordão na porta tal”. Ligar o cabo de dados na porta de console não funciona. Ligar o de gerência numa porta de dados pode até acender a luz, mas deixa a gerência na rede errada.</p>
<p>Outra dica de campo: o técnico costuma conferir o <b>LED de link</b> depois de ligar o cabo. Mas atenção: o significado das cores e do piscar dos LEDs <b>varia de modelo para modelo</b>. Confira sempre no guia de instalação de hardware do equipamento antes de concluir qualquer coisa pela cor da luz.</p>
<p>Na Aula 1.7 você vai usar a porta de console para entrar na linha de comando do Cisco IOS (<i>Internetwork Operating System</i>, o sistema dos equipamentos Cisco).</p>
<div class="quadro"><b>Para levar desta parte:</b> RJ-45 e SFP levam dados; console dá acesso local à CLI (<i>command-line interface</i>, interface de linha de comando), fora da rede; gerência é dedicada; USB guarda arquivos. LEDs variam por modelo: confira o guia.</div>`},
{t:"PoE: energia pelo cabo de rede",html:`
<p>Pense num ponto de acesso Wi-Fi preso no teto, ou numa câmera no alto de uma parede. Levar uma tomada de energia até lá seria caro e trabalhoso. A solução é o <b>PoE</b> (<i>Power over Ethernet</i>): o switch fornece energia pelo <b>próprio cabo de rede</b>. Um só cabo leva dados e energia. É assim que funcionam telefones IP, pontos de acesso e câmeras.</p>
<p>Existem várias normas do IEEE, cada uma com uma potência:</p>
<ul><li><b>802.3af</b> (PoE, tipo 1): <b>15,4 W</b> na porta do switch; <b>12,95 W</b> garantidos no aparelho.</li>
<li><b>802.3at</b> (PoE+, tipo 2): <b>30 W</b> na porta; <b>25,5 W</b> no aparelho.</li>
<li><b>802.3bt</b> (PoE++, tipo 3): <b>60 W</b> na porta; <b>51 W</b> no aparelho.</li>
<li><b>802.3bt</b> (PoE++, tipo 4): <b>90 W</b> na porta; <b>71,3 W</b> no aparelho.</li></ul>
<p>Repare que há sempre dois números. O primeiro é a potência que sai da <b>porta do switch</b> (chamado de PSE, o equipamento que fornece). O segundo é a potência <b>garantida no aparelho</b> (o PD, o dispositivo alimentado). A diferença é a <b>perda no cabo</b>: parte da energia se transforma em calor no caminho.</p>
<p>Esse detalhe gera um erro clássico, que aparece na simulação desta página: “PoE+ entrega 30 W ao aparelho”. Não entrega. Os 30 W são na porta; o aparelho tem garantidos 25,5 W. Se o ponto de acesso precisa de 28 W, o PoE+ não basta — é preciso PoE++.</p>
<p>E há mais um limite, o <b>orçamento de potência</b>. O switch tem um total de potência para dividir entre todas as portas. No exemplo da aula, um switch de 48 portas com orçamento de 370 W (valor ilustrativo) consegue alimentar 24 aparelhos que ocupam 15 W cada na porta, mas não 48. Esgotado o orçamento, as novas portas deixam de receber energia — mesmo que as antigas continuem funcionando. Experimente isso no interativo da animação.</p>
<div class="quadro"><b>Para levar desta parte:</b> PoE leva energia pelo cabo. Sempre distinga a potência na porta da potência no aparelho (a diferença é perda no cabo). O switch tem um orçamento total que pode se esgotar.</div>`},
{t:"Redes de acesso",html:`
<p>Até aqui falamos das ligações dentro da empresa. Agora vamos olhar para fora: como o cliente chega ao <b>primeiro roteador do provedor</b>? Esse trecho se chama <b>rede de acesso</b>, e cada tecnologia tem consequências para o desempenho.</p>
<p>A pergunta-chave para cada uma é: a capacidade é <b>dedicada</b> (só sua) ou <b>compartilhada</b> (dividida com outros)?</p>
<ul><li><b>DSL:</b> usa o par telefônico, com o conector RJ-11, menor que o RJ-45. A capacidade é <b>dedicada até a central</b>. Pontos de atenção: a taxa cai com a distância até a central e, na versão assimétrica, a subida é menor que a descida.</li>
<li><b>Cabo (DOCSIS):</b> fibra até um nó do bairro e coaxial (conector F) até a casa. A capacidade é <b>compartilhada no segmento</b>, então varia com a carga dos vizinhos.</li>
<li><b>Fibra até a casa (PON):</b> fibra com um divisor óptico passivo que reparte o sinal entre vários clientes. Alta capacidade, mas <b>compartilhada</b> entre os usuários do divisor.</li>
<li><b>Ethernet corporativa:</b> cobre ou fibra até o switch. <b>Dedicada por porta</b>; velocidade e duplex são negociados.</li>
<li><b>Wi-Fi:</b> rádio não licenciado (2,4, 5 e 6 GHz), <b>compartilhado no canal</b>. Sofre com interferência e com o número de usuários (Módulo 11).</li>
<li><b>Celular (4G/5G):</b> rádio licenciado, <b>compartilhado na célula</b>. Latência e vazão variam com o sinal e a carga (Módulo 11).</li></ul>
<p>Por que isso importa no diagnóstico? Porque, numa tecnologia compartilhada, é <b>normal</b> a velocidade cair no horário de pico. No acesso PON, por exemplo, o número de clientes por divisor define a banda disponível quando todos estão usando ao mesmo tempo. Isso não é defeito: é a natureza do meio. Já num acesso dedicado, uma queda forte merece investigação.</p>
<p>O infográfico desta página separa as tecnologias por cor: verde para dedicadas, laranja para compartilhadas.</p>
<div class="quadro"><b>Para levar desta parte:</b> dedicadas: DSL (até a central) e Ethernet corporativa (por porta). Compartilhadas: cabo, PON, Wi-Fi e celular — nelas, variar com a carga é esperado.</div>`},
{t:"Erros comuns",html:`
<p>Vamos fechar a aula com um aprofundamento e com os erros que mais aparecem.</p>
<p><b>Interferência no cobre.</b> O trançado reduz a interferência, mas não faz milagre. Cabos não blindados passando junto a cabos de energia, motores ou reatores de iluminação podem sofrer ruído. O sintoma típico são <b>erros de CRC</b> (<i>Cyclic Redundancy Check</i>, verificação cíclica de redundância) nos contadores da interface — o CRC é uma verificação que detecta quadros corrompidos, e você o estuda no Módulo 2. Então, se os contadores mostram muitos erros de CRC, olhe por onde o cabo passa.</p>
<p>Agora os erros de interpretação:</p>
<ul><li><b>“Cat6 sempre dá 10 Gb/s.”</b> Só até cerca de 55 m. Para 10 Gb/s a 100 m, use Cat6A.</li>
<li><b>“Qualquer fibra serve em qualquer SFP.”</b> Um transceptor de multimodo não funciona numa fibra monomodo, e vice-versa. Os comprimentos de onda também precisam combinar.</li>
<li><b>“O link subiu, então o cabo está bom.”</b> Um link pode subir com velocidade menor — 100 Mb/s num cabo ruim — ou acumular erros. Sempre confira a velocidade negociada e os contadores.</li>
<li><b>“PoE+ entrega 30 W ao aparelho.”</b> Os 30 W são na porta do switch; o aparelho tem garantidos 25,5 W.</li></ul>
<p>Para consolidar, reveja o Exemplo 1.3.1, que junta tudo:</p>
<ul><li>da mesa ao rack do andar, 70 m a 1 Gb/s: <b>Cat6 (ou Cat5e)</b> — dentro dos 100 m, e a Cat6 dá folga;</li>
<li>do rack do andar ao rack central, 180 m a 10 Gb/s: <b>fibra multimodo OM4 + SFP+ SR</b> — passa dos 100 m do cobre, e a OM4 alcança 400 m;</li>
<li>do prédio A ao prédio B, 2 km a 10 Gb/s: <b>fibra monomodo + SFP+ LR</b> — passa do alcance da multimodo;</li>
<li>ponto de acesso no teto, 40 m, 2,5 Gb/s com alimentação: <b>Cat6A com PoE+ ou PoE++</b> — um só cabo para dados e energia.</li></ul>
<p>No mundo profissional, essas escolhas aparecem em todo lugar: no datacenter, escolher entre DAC (cabo de cobre com transceptores integrados), multimodo e monomodo define custo e alcance; no provedor, o número de clientes por divisor PON define a banda no pico. Agora faça o laboratório e o questionário desta página.</p>
<div class="quadro"><b>Para levar desta parte:</b> erros de CRC sugerem ruído no cobre. Não confie só no “link subiu”: confira velocidade e contadores. Escolha o meio pela distância e pela taxa.</div>`}];
