/* Aula do professor — Aula 1.1. Uma seção por slide. Conteúdo baseado só na Aula 1.1 do curso v2. */
window.AULA=[
{t:"Antes de diagnosticar, descrever",html:`
<p>Vamos começar com uma situação que você vai viver muitas vezes. O telefone toca e alguém diz: “a rede caiu”. O que isso quer dizer? Caiu para quem? Para uma pessoa, para um andar inteiro, para todos que usam um sistema? Caiu o Wi-Fi, o cabo, o acesso à Internet ou o próprio sistema que a pessoa tentava abrir?</p>
<p>Repare que, antes de consertar qualquer coisa, você precisa conseguir <b>descrever</b> a rede: quem faz parte dela, o que ela entrega e quem definiu as regras de funcionamento. Sem esse vocabulário, você não consegue nem fazer a primeira pergunta de um atendimento: <b>onde está o problema?</b></p>
<p>Esta aula existe para dar esse vocabulário. Ao final, você deve ser capaz de:</p>
<ol><li>descrever a Internet de dois jeitos: pelas peças que a formam e pelo serviço que ela presta;</li>
<li>explicar o que é um protocolo e saber quem escreve os protocolos;</li>
<li>classificar uma rede pelo tamanho da área que ela cobre (PAN, LAN, WLAN, CAN, MAN, WAN) e pelo desenho das ligações (topologia);</li>
<li>diferenciar um serviço que roda dentro da empresa de um serviço em nuvem.</li></ol>
<p>Pense nisso como aprender o mapa antes de dirigir. Quando o chamado chegar, você vai situar o serviço afetado em uma de quatro regiões: a rede local, o provedor, um serviço em nuvem ou o próprio dispositivo do usuário. Cada região tem responsáveis e ferramentas diferentes, e errar a região faz você perder tempo procurando no lugar errado.</p>
<div class="quadro"><b>Para levar desta parte:</b> diagnosticar começa por descrever. A aula inteira serve para você conseguir dizer, com precisão, onde está cada coisa.</div>`},
{t:"Duas formas de ver a Internet",html:`
<p>Existe uma maneira simples de entender a Internet: olhá-la de dois ângulos diferentes. Os dois estão certos e se completam.</p>
<p><b>Primeiro ângulo: as peças.</b> Imagine que você pudesse ver todos os equipamentos ao mesmo tempo. Você veria bilhões de <b>sistemas finais</b>: computadores, celulares, servidores, câmeras, sensores. São chamados assim porque ficam nas pontas, onde as aplicações rodam. Esses sistemas estão ligados por <b>enlaces</b> de comunicação — cabos de cobre, fibras ópticas, rádio. E, no meio do caminho, há os <b>comutadores de pacotes</b>: roteadores e switches, que recebem os dados e decidem para onde mandá-los.</p>
<p>Tudo isso está organizado em <b>provedores</b>, os ISPs. Cada provedor tem a sua rede, e as redes dos provedores se interligam. Por isso se diz que a Internet é uma <b>rede de redes</b>: não existe “uma” rede gigante com um dono só, e sim milhares de redes independentes que combinaram se conectar.</p>
<p><b>Segundo ângulo: o serviço.</b> Agora esqueça os cabos e pense como quem escreve um programa. Para o aplicativo de mensagens do seu celular, a Internet é uma infraestrutura que <b>entrega dados</b> a outras aplicações, onde quer que elas estejam. O aplicativo não sabe — e não precisa saber — por quais cabos, roteadores e provedores os dados vão passar.</p>
<p>Como o aplicativo faz isso? Ele usa uma interface de programação chamada <b>sockets</b>. É como uma tomada: o programa “pluga” ali os dados que quer enviar e o sistema operacional cuida do resto. Uma boa comparação é o correio: você entrega a carta no balcão e não precisa saber quais caminhões e centros de triagem ela vai percorrer.</p>
<p>Por que aprender os dois ângulos? Porque cada problema pede um deles. Quando um cabo está com defeito, você pensa em peças. Quando um sistema “não conecta”, muitas vezes você precisa pensar no serviço: a aplicação conseguiu entregar os dados ao sistema operacional? O resto do curso vai alternar o tempo todo entre essas duas visões.</p>
<div class="quadro"><b>Para levar desta parte:</b> pelas peças, a Internet é uma rede de redes (sistemas finais, enlaces, comutadores e provedores). Pelo serviço, é uma infraestrutura que entrega dados a aplicações, que a usam pelos sockets.</div>`},
{t:"O que um protocolo define",html:`
<p>Você vai ouvir a palavra <b>protocolo</b> em praticamente todas as aulas deste curso. Então vale fixar desde já o que ela quer dizer.</p>
<p>Pense numa ligação telefônica entre duas pessoas. Existe um combinado implícito: quem atende diz “alô”, quem ligou se apresenta, as pessoas se revezam para falar e, no fim, alguém se despede antes de desligar. Se uma das pessoas falasse outra língua, ou se as duas falassem ao mesmo tempo sem parar, a conversa não funcionaria. Um protocolo de rede é exatamente esse tipo de combinado, só que escrito com precisão para que máquinas o sigam.</p>
<p>Todo protocolo define <b>três coisas</b>:</p>
<ol><li><b>O formato das mensagens.</b> Quais campos existem, em que ordem aparecem, quantos bits cada um ocupa. É a “língua” da conversa.</li>
<li><b>A ordem em que as mensagens são trocadas.</b> Quem fala primeiro, o que se responde a cada mensagem, qual é a sequência esperada. É o “revezamento”.</li>
<li><b>As ações tomadas</b> ao enviar ou receber cada mensagem, ou quando acontece um evento — por exemplo, quando um temporizador vence porque a resposta não chegou a tempo. É o “o que fazer se”.</li></ol>
<p>Esses três elementos não são só teoria: eles viram um roteiro de investigação. Veja o Exemplo 1.1.1 da aula. Dois roteadores ligados pelo mesmo enlace não conseguem formar vizinhança de roteamento. Por onde começar? Pelos três elementos:</p>
<ul><li><b>Formato:</b> os campos trazem valores compatíveis? Um lado pode estar configurado com um parâmetro de área diferente do outro.</li>
<li><b>Ordem:</b> a troca segue a sequência esperada? Pode ser que uma etapa da negociação nunca aconteça porque um filtro descarta a mensagem.</li>
<li><b>Ações:</b> os dois lados reagem igual aos eventos? Se os tempos de espera forem diferentes, um lado considera o outro ausente cedo demais.</li></ul>
<p>Na animação desta página você pode ver cada um desses cenários acontecendo. E no Módulo 7 você vai ver que os dois lados precisam ter a mesma área e os mesmos temporizadores no OSPF (<i>Open Shortest Path First</i>, um protocolo de roteamento), já com os comandos reais.</p>
<div class="quadro"><b>Para levar desta parte:</b> protocolo = formato + ordem + ações. Quando dois equipamentos “não se entendem”, verifique esses três pontos.</div>`},
{t:"Quem padroniza",html:`
<p>Se um protocolo é um combinado, alguém precisa escrever esse combinado e publicá-lo, para que fabricantes diferentes construam equipamentos que conversem entre si. Um roteador de um fabricante só fala com o de outro porque os dois seguem o mesmo documento.</p>
<p>Na prática, você vai lidar com cinco organizações principais. Não é preciso decorar tudo agora, mas é importante saber a quem pertence cada assunto, porque é lá que você vai buscar a fonte oficial:</p>
<ul><li><b>IETF</b> (<i>Internet Engineering Task Force</i>, força-tarefa de engenharia da Internet) — padroniza os protocolos da Internet: IP (<i>Internet Protocol</i>, protocolo da Internet), TCP (<i>Transmission Control Protocol</i>, protocolo de controle de transmissão), UDP (<i>User Datagram Protocol</i>, protocolo de datagramas do usuário), DNS (<i>Domain Name System</i>, sistema de nomes de domínio), HTTP (<i>Hypertext Transfer Protocol</i>, o protocolo da Web), OSPF, BGP (<i>Border Gateway Protocol</i>, o roteamento entre provedores). Os documentos se chamam <b>RFCs</b> (<i>Request for Comments</i>, “pedido de comentários”) e são gratuitos. “RFC” seguida de um número é um documento dessa série. Os padrões do IETF saem nela, mas nem toda RFC é um padrão: algumas só informam.</li>
<li><b>IEEE</b> (<i>Institute of Electrical and Electronics Engineers</i>) — padroniza as redes locais e sem fio: a Ethernet (802.3), as VLANs (<i>Virtual LAN</i>, rede local virtual; 802.1Q), o Wi-Fi (802.11). São as normas da família 802.</li>
<li><b>ITU-T</b> (setor de normalização da <i>International Telecommunication Union</i>) — cuida das telecomunicações: acesso DSL (<i>Digital Subscriber Line</i>, linha digital do assinante), fibra PON (<i>Passive Optical Network</i>, rede óptica passiva) e parâmetros de desempenho de redes IP, nas recomendações das séries G e Y.</li>
<li><b>3GPP</b> (<i>3rd Generation Partnership Project</i>) — escreve as especificações técnicas (TS) das redes celulares, como 4G e 5G.</li>
<li><b>ISO/IEC</b> (<i>International Organization for Standardization</i> e <i>International Electrotechnical Commission</i>) — publicou o modelo de referência OSI (<i>Open Systems Interconnection</i>, interconexão de sistemas abertos), no documento ISO/IEC 7498-1, que você estuda na próxima aula.</li></ul>
<p>Uma dica de quem trabalha na área: quando houver dúvida sobre como algo funciona, a palavra final é do documento da organização responsável, não de um fórum ou de um vídeo. Este curso, por exemplo, lista no fim de cada aula as fontes usadas — RFCs, normas IEEE, recomendações ITU-T.</p>
<p>Também vale perceber como as organizações se dividem pelas camadas: o IEEE fica perto do cabo e do rádio da rede local; o IETF cuida do que roda por cima, de ponta a ponta na Internet; ITU-T e 3GPP cuidam do acesso das operadoras. Essa divisão vai fazer mais sentido depois que você estudar as camadas na Aula 1.2.</p>
<div class="quadro"><b>Para levar desta parte:</b> IETF (RFCs, protocolos da Internet), IEEE (802: Ethernet, VLAN, Wi-Fi), ITU-T (telecom), 3GPP (celular), ISO/IEC (modelo OSI).</div>`},
{t:"Tipos de rede por abrangência",html:`
<p>Uma forma muito usada de classificar redes é pelo tamanho da área que elas cobrem. As siglas parecem muitas, mas seguem uma lógica de “anéis” que vão crescendo — a animação desta página mostra exatamente isso.</p>
<ul><li><b>PAN — rede pessoal.</b> Alcance de alguns metros, em volta de uma pessoa. Exemplo: o fone Bluetooth ligado ao seu celular.</li>
<li><b>LAN — rede local.</b> Um andar, um prédio. Exemplo: a rede cabeada de um escritório.</li>
<li><b>WLAN — rede local sem fio.</b> A mesma área de uma LAN, só que pelo rádio. Exemplo: o Wi-Fi do escritório. Repare que a WLAN não é “maior” que a LAN; ela é uma LAN sem fio.</li>
<li><b>CAN — rede de campus.</b> Vários prédios próximos. Exemplos: uma universidade, uma fábrica, um hospital.</li>
<li><b>MAN — rede metropolitana.</b> Uma cidade. Exemplo: um anel de fibra que liga as unidades de uma prefeitura.</li>
<li><b>WAN — rede de longa distância.</b> Cidades e países. Exemplo: a ligação entre a matriz e as filiais de uma empresa.</li></ul>
<p>Por que isso importa no trabalho? Porque o tipo de rede indica <b>quem é responsável</b> e <b>que tecnologia está envolvida</b>. Um problema numa LAN normalmente é resolvido pela equipe da própria empresa, no switch do andar. Um problema na MAN ou na WAN muitas vezes envolve uma operadora. Quando o help desk classifica o chamado — “só um usuário”, “o andar todo”, “todas as filiais” —, ele já está, sem perceber, apontando a abrangência do problema.</p>
<p>Um exemplo concreto: um cliente corporativo de um provedor pode estar ligado por fibra metropolitana (uma MAN) e, ao mesmo tempo, usar serviços em nuvem. Se algo para de funcionar, delimitar o que é do cliente, o que é do provedor e o que é da nuvem define quem precisa agir.</p>
<div class="quadro"><b>Para levar desta parte:</b> PAN (pessoa) → LAN/WLAN (prédio) → CAN (campus) → MAN (cidade) → WAN (cidades e países). A abrangência ajuda a saber quem atua.</div>`},
{t:"Topologia física × lógica",html:`
<p>Outra forma de descrever uma rede é pelo desenho das ligações: a <b>topologia</b>. Aqui existe uma distinção que confunde muita gente no começo, então vamos devagar.</p>
<p>A <b>topologia física</b> é como os cabos e os equipamentos estão ligados de verdade — o que você veria se seguisse cada cabo com a mão. A <b>topologia lógica</b> é como os dados circulam. As duas podem ser diferentes.</p>
<p>As topologias que você vai encontrar:</p>
<ul><li><b>Estrela:</b> todos ligados a um ponto central. É a rede local com switch, a mais comum hoje. Se um cabo quebra, só aquele computador sai do ar.</li>
<li><b>Estrela estendida (hierárquica):</b> várias estrelas ligadas entre si. Aparece nos campus, com switches de acesso, de distribuição e de núcleo.</li>
<li><b>Malha completa ou parcial:</b> há vários caminhos entre os nós. Aparece no núcleo dos provedores e em WANs com redundância: se um caminho cai, o tráfego usa outro.</li>
<li><b>Ponto a ponto:</b> dois nós num único enlace, como a ligação entre dois roteadores.</li>
<li><b>Barramento e anel:</b> meio compartilhado ou circular. São típicos de redes antigas, mas anéis de fibra ainda existem em redes metropolitanas.</li></ul>
<p>Agora o ponto principal: <b>física e lógica não são a mesma coisa</b>. Uma rede em estrela física — todos os cabos indo para o mesmo switch — pode ter várias redes lógicas separadas por VLANs, que você estuda no Módulo 3. Fisicamente, os computadores do financeiro e do RH (recursos humanos) estão no mesmo switch; logicamente, eles estão em redes diferentes e não se enxergam diretamente.</p>
<p>No infográfico desta página há um desenho de cada topologia. Vale olhar com calma e perguntar, para cada uma: o que acontece se um cabo quebrar?</p>
<div class="quadro"><b>Para levar desta parte:</b> física = como os cabos estão ligados; lógica = como os dados circulam. A estrela com switch é a mais comum, e uma mesma estrela física pode conter várias redes lógicas.</div>`},
{t:"Local × nuvem",html:`
<p>Hoje boa parte dos sistemas que uma empresa usa não está dentro da empresa. Por isso é preciso saber diferenciar serviços locais e em nuvem.</p>
<p>No modelo <b>local</b> (em inglês, <i>on-premises</i>), o servidor fica dentro da própria organização. Ela cuida de tudo: do hardware, do software e da rede até o servidor.</p>
<p>Na <b>nuvem</b>, o serviço roda na infraestrutura de um provedor e é acessado pela rede. A grande pergunta passa a ser: quem cuida de quê? Há três modelos, e uma forma fácil de lembrar é pensar em quanto trabalho fica com você:</p>
<ul><li><b>IaaS — infraestrutura como serviço.</b> Você recebe máquinas virtuais e redes, e cuida do sistema operacional para cima. É como alugar um terreno com a casa construída, mas você mobília tudo.</li>
<li><b>PaaS — plataforma como serviço.</b> Você entrega a sua aplicação, e o provedor cuida da plataforma onde ela roda.</li>
<li><b>SaaS — software como serviço.</b> Você usa a aplicação pronta. Um webmail é o exemplo típico: você só abre e usa.</li></ul>
<p>Também há tipos de nuvem: a <b>pública</b>, compartilhada entre clientes; a <b>privada</b>, dedicada a uma organização; a <b>comunitária</b>, dividida entre organizações com interesses em comum; e a <b>híbrida</b>, que combina duas ou mais nuvens.</p>
<p>E o que isso muda para quem cuida da rede? Muda o diagnóstico. Quando o serviço está em nuvem, o caminho até ele inclui o acesso à Internet da própria organização e a rede do provedor de nuvem. Um “sistema lento” pode ser quatro coisas diferentes:</p>
<ol><li>a rede local;</li><li>o enlace de saída da empresa;</li><li>o caminho na Internet;</li><li>o próprio serviço.</li></ol>
<p>A terceira animação desta página percorre esse caminho, trecho a trecho, mostrando quem atua em cada um. E a Aula 1.8 vai ensinar um método justamente para separar essas hipóteses. Guarde um alerta: mesmo usando a nuvem, o acesso até o provedor continua sendo responsabilidade da organização.</p>
<div class="quadro"><b>Para levar desta parte:</b> local = a empresa cuida de tudo. Nuvem = IaaS (você cuida do sistema para cima), PaaS (você entrega a aplicação), SaaS (você só usa). Com nuvem, o caminho até o serviço tem mais trechos a investigar.</div>`},
{t:"O que a Internet promete — e o que não promete",html:`
<p>Esta parte é um pouco mais profunda, mas explica muita coisa que você vai ver ao longo do curso.</p>
<p>O protocolo que leva os dados pela Internet, o IP, oferece um serviço chamado de <b>melhor esforço</b>. O nome é honesto: a rede <b>tenta</b> entregar cada pacote, mas não garante quatro coisas:</p>
<ul><li>não garante a <b>entrega</b> — um pacote pode se perder;</li>
<li>não garante a <b>ordem</b> — pacotes podem chegar trocados;</li>
<li>não garante o <b>atraso</b> — um pacote pode demorar mais que outro;</li>
<li>não garante a <b>banda</b> — a velocidade disponível varia.</li></ul>
<p>Então como um download chega inteiro e na ordem certa? As garantias vêm de outro lugar. Vêm de outras camadas — o TCP, por exemplo, garante entrega e ordem, e você o estuda no Módulo 9 — ou de mecanismos adicionais na rede, como a qualidade de serviço (QoS), assunto do Módulo 6.</p>
<p>Por que a Internet foi desenhada assim? Esse princípio aparece nas arquiteturas descritas nas RFCs 1958 e 1122: <b>manter o núcleo simples e pôr a inteligência nas pontas</b>. Os roteadores do meio do caminho só precisam encaminhar pacotes depressa; o trabalho de conferir, reordenar e pedir de novo fica nos sistemas finais. Isso permitiu que a Internet crescesse sem que cada roteador tivesse de entender cada aplicação.</p>
<p>Na prática, isso significa que perda, atraso variável e pacotes fora de ordem são comportamentos <b>previstos</b> da rede, não defeitos em si. O seu trabalho, mais adiante, será descobrir quando eles passam do normal — e as contas da Aula 1.5 vão ajudar nisso.</p>
<div class="quadro"><b>Para levar desta parte:</b> o IP é melhor esforço: sem garantia de entrega, ordem, atraso ou banda. As garantias vêm de camadas acima (TCP) ou de mecanismos como QoS. Núcleo simples, inteligência nas pontas.</div>`},
{t:"Erros comuns",html:`
<p>Para fechar, vamos olhar três confusões que aparecem muito — em provas, em entrevistas e em chamados reais. Se você as evitar, já estará à frente de muita gente.</p>
<p><b>1. “A Internet é a Web.”</b> Não é. A Web — as páginas que você abre no navegador, usando o protocolo HTTP — é <b>uma</b> das aplicações que usam a Internet. E-mail, DNS, voz e vídeo também usam. A Internet é a infraestrutura; a Web é um dos serviços que rodam sobre ela. Quando alguém diz “a Internet caiu” porque um site não abre, pode ser só aquele site, ou o DNS, e não a Internet inteira.</p>
<p><b>2. “Topologia física e lógica são a mesma coisa.”</b> Já vimos que não. Uma rede em estrela física pode ter várias redes lógicas separadas por VLANs. Olhar só os cabos não conta toda a história de como os dados circulam.</p>
<p><b>3. “Na nuvem, a rede não é problema meu.”</b> Esse é perigoso. O acesso até o provedor de nuvem continua sendo responsabilidade da organização. Se o enlace de saída da empresa está congestionado, o serviço em nuvem vai parecer lento, por melhor que seja o provedor.</p>
<p>Por fim, um olhar para o trabalho real. No help desk e no NOC (<i>Network Operations Center</i>, centro de operações de rede), classificar o chamado — “só um usuário”, “o andar todo”, “todos os usuários de um serviço em nuvem” — já aponta a abrangência do problema e o tipo de rede envolvido. É exatamente o que você praticou nesta aula: descrever antes de diagnosticar.</p>
<p>Agora vale passar pela simulação de chamados e pelo questionário desta página. Se errar alguma questão, volte à parte correspondente desta explicação.</p>
<div class="quadro"><b>Para levar desta parte:</b> Internet ≠ Web; física ≠ lógica; nuvem não tira de você a responsabilidade pelo acesso. Classificar o chamado é o primeiro passo do diagnóstico.</div>`}];
