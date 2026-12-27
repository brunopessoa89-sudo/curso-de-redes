/* Aula do professor — Aula 1.6. Uma seção por slide. Conteúdo baseado só na Aula 1.6 do curso v2. */
window.AULA=[
{t:"Toda rede conectada está exposta",html:`
<p>Até agora você estudou redes que funcionam como deveriam. Mas existe um fato que todo profissional de redes precisa aceitar logo no começo: <b>toda rede conectada está exposta</b>. Se ela fala com o mundo, o mundo também pode tentar falar com ela — e nem todo mundo tem boas intenções.</p>
<p>O estudo das defesas vem mais tarde, no Módulo 12. Antes disso, é preciso aprender a <b>reconhecer as ameaças</b> e entender <b>o que cada uma atinge</b>. É como na medicina: antes de receitar, é preciso saber identificar a doença.</p>
<p>Nesta aula você vai aprender a:</p>
<ol><li>definir <b>confidencialidade, integridade e disponibilidade</b> — a chamada tríade CIA (<i>Confidentiality, Integrity, Availability</i>);</li>
<li>diferenciar <b>ameaça</b>, <b>vulnerabilidade</b> e <b>ataque</b>;</li>
<li>reconhecer malware, phishing, spam, DoS/DDoS, captura de tráfego e falsificação de endereço, e dizer <b>onde cada um age</b>.</li></ol>
<p>E por que isso importa para quem cuida da rede, e não só para a equipe de segurança? Porque muitos sintomas de rede podem ser ataques. “Tudo lento”, “um servidor inacessível” — esses chamados chegam ao suporte de rede, não à segurança. Se você não reconhecer o padrão de um ataque, vai tratá-lo como uma falha comum: vai reiniciar equipamentos, trocar cabos, aumentar a banda… e o problema continua, porque a causa é outra.</p>
<p>Esta aula se relaciona com o tópico 6.2 do CCST. Use a animação da página para ver como um DDoS se comporta e por que é difícil de filtrar.</p>
<div class="quadro"><b>Para levar desta parte:</b> toda rede conectada está exposta. Reconhecer ameaças evita tratar um ataque como falha comum.</div>`},
{t:"A tríade CIA",html:`
<p>Para falar de segurança com precisão, precisamos saber o que estamos protegendo. A resposta clássica são três propriedades, conhecidas pela sigla em inglês <b>CIA</b>:</p>
<ul><li><b>Confidencialidade:</b> só quem deve consegue <b>ler</b> a informação. O ataque típico contra ela é a <b>captura de tráfego</b> — alguém lendo os dados que passam pela rede.</li>
<li><b>Integridade:</b> os dados <b>não foram alterados</b> no caminho. O ataque típico é a <b>alteração de mensagens no caminho</b> — alguém mudando o conteúdo entre a origem e o destino.</li>
<li><b>Disponibilidade:</b> o serviço está <b>acessível quando necessário</b>. O ataque típico é a <b>negação de serviço</b> — tornar o serviço inacessível para quem precisa dele.</li></ul>
<p>Uma comparação ajuda a fixar. Pense numa carta enviada pelo correio:</p>
<ul><li>se alguém abre e lê a carta, foi quebrada a <b>confidencialidade</b>;</li>
<li>se alguém troca o conteúdo da carta, foi quebrada a <b>integridade</b>;</li>
<li>se alguém impede a carta de chegar — por exemplo, entupindo a caixa de correio com milhares de folhetos —, foi quebrada a <b>disponibilidade</b>.</li></ul>
<p>Essa tríade é útil porque organiza o raciocínio. Diante de qualquer incidente, pergunte: o que foi atingido — a leitura, a alteração ou o acesso? A resposta já indica que tipo de defesa vai ser necessária. No Módulo 12, por exemplo, você vai ver que a criptografia protege a confidencialidade e que os mecanismos de integridade detectam alterações.</p>
<p>No interativo da animação, clique em cada ameaça: quando a aula liga a ameaça a uma propriedade da tríade, ela acende.</p>
<div class="quadro"><b>Para levar desta parte:</b> confidencialidade (só quem deve lê) × captura; integridade (não alterado) × alteração no caminho; disponibilidade (acessível) × negação de serviço.</div>`},
{t:"Vulnerabilidade, ameaça e ataque",html:`
<p>Três palavras que, no dia a dia, as pessoas usam como sinônimos — mas que, em segurança, têm significados bem diferentes. Vamos separá-las.</p>
<ul><li>A <b>vulnerabilidade</b> é a <b>fraqueza</b>. Exemplos: um sistema sem atualização, uma senha fraca.</li>
<li>A <b>ameaça</b> é <b>quem ou o que pode explorar</b> essa fraqueza. Pode ser uma pessoa mal-intencionada ou um programa malicioso.</li>
<li>O <b>ataque</b>, também chamado de <b>exploração</b>, é a <b>ação</b> que usa a vulnerabilidade.</li></ul>
<p>Uma comparação com uma casa deixa tudo claro:</p>
<ul><li>a janela que ficou destrancada é a <b>vulnerabilidade</b>;</li>
<li>o ladrão que anda pelo bairro procurando janelas destrancadas é a <b>ameaça</b>;</li>
<li>o momento em que ele entra pela janela é o <b>ataque</b>.</li></ul>
<p>Por que essa distinção importa na prática? Porque cada uma pede uma resposta diferente. Você <b>corrige</b> vulnerabilidades (aplica a atualização, troca a senha fraca). Você <b>monitora</b> ameaças (sabe quem costuma atacar e como). E você <b>detecta e responde</b> a ataques. Se você só corrigir vulnerabilidades e nunca monitorar, não vai perceber um ataque em andamento; se só monitorar e nunca corrigir, vai deixar janelas abertas.</p>
<p>Repare também numa consequência: uma vulnerabilidade, sozinha, não causa estrago — precisa haver uma ameaça e um ataque. Mas, numa rede conectada, você deve assumir que a ameaça existe. Por isso corrigir vulnerabilidades rapidamente é tão importante.</p>
<p>Na animação há um exercício com seis itens para você classificar. Os exemplos foram montados a partir dessas definições.</p>
<div class="quadro"><b>Para levar desta parte:</b> vulnerabilidade = a fraqueza; ameaça = quem ou o que pode explorá-la; ataque = a ação que a usa.</div>`},
{t:"Ameaças ao usuário e aos sistemas",html:`
<p>Vamos conhecer as ameaças comuns. Começamos pelas que agem principalmente sobre as pessoas e sobre os computadores delas.</p>
<p><b>Malware.</b> São <b>programas maliciosos</b>: vírus, worms, ransomware. Eles agem nos <b>sistemas finais</b> — computadores, servidores, celulares. A rede entra na história porque a <b>propagação usa a rede</b>: um worm, por exemplo, se espalha procurando outros sistemas vulneráveis pela rede. Por isso, um surto de malware pode aparecer para a equipe de rede como um aumento estranho de tráfego.</p>
<p><b>Phishing.</b> É uma <b>mensagem enganosa</b> que leva a pessoa a entregar credenciais — usuário e senha — ou a instalar malware. Chega por e-mail ou por mensagem. O alvo aqui não é uma máquina, é o <b>usuário</b>: a mensagem imita um banco, um serviço conhecido ou um colega, e conta com a pressa ou a distração de quem lê.</p>
<p><b>Spam.</b> São <b>mensagens não solicitadas em massa</b>, no correio eletrônico. O spam é incômodo por si só, mas o problema maior é que ele <b>muitas vezes leva phishing</b>: é o veículo que entrega a isca a milhares de pessoas.</p>
<p>Repare que essas três ameaças têm uma coisa em comum: elas exploram, muitas vezes, o comportamento humano ou a falta de atualização dos sistemas. Isso explica um dos erros comuns da aula, que veremos no fim: um firewall, sozinho, não impede phishing nem impede um usuário de instalar malware.</p>
<p>Na atividade prática desta página você vai observar mensagens de spam na sua própria caixa de entrada — sem abrir links nem anexos — e tentar identificar o que denuncia o engano.</p>
<div class="quadro"><b>Para levar desta parte:</b> malware (age nos sistemas finais, propaga-se pela rede); phishing (engana o usuário para obter credenciais ou instalar malware); spam (mensagens em massa, veículo de phishing).</div>`},
{t:"Ameaças à rede",html:`
<p>Agora as ameaças que agem mais diretamente sobre a rede — as que um profissional de redes precisa reconhecer nos gráficos e nos contadores.</p>
<p><b>DoS — negação de serviço.</b> O objetivo é tornar o serviço indisponível. Para isso, o ataque <b>esgota</b> algum recurso: a <b>banda</b> do enlace, os <b>recursos do alvo</b> (como CPU, <i>Central Processing Unit</i>, o processador, e memória) ou as <b>conexões</b> que o servidor consegue manter. Age no enlace de acesso ou no próprio servidor.</p>
<p><b>DDoS — negação de serviço distribuída.</b> É um DoS vindo de <b>muitas origens ao mesmo tempo</b>. Age nos enlaces e servidores do alvo. Como veremos na próxima parte, ter muitas origens muda tudo na hora de se defender.</p>
<p><b>Captura de tráfego (sniffing).</b> É a <b>leitura do tráfego que passa</b>. Onde isso é possível? Num <b>meio compartilhado</b>, no <b>Wi-Fi</b> — onde o sinal está no ar para quem estiver por perto — ou por meio de um <b>equipamento comprometido</b> no caminho. Lembre da tríade: a captura ataca a confidencialidade.</p>
<p><b>Falsificação de IP (spoofing).</b> São pacotes com <b>endereço de origem falso</b>. Age na camada de rede e é a <b>base de vários ataques de DoS</b>: se a origem é falsa, a vítima não sabe de onde o ataque vem de verdade, e bloquear o endereço que aparece no pacote não adianta.</p>
<p>Um ponto importante sobre DoS, que a aula destaca como erro comum: <b>ataque não é sempre tráfego alto</b>. Um DoS pode esgotar conexões ou CPU com pouco tráfego. É o caso do Exemplo 1.6.1, que você encontra no painel da animação: o servidor está inacessível, mas o enlace está só a 20%. O problema não é banda — é a CPU em 100% e a tabela de conexões cheia de conexões incompletas. Isso sugere esgotamento de recursos do alvo, como uma inundação de pedidos de conexão (o mecanismo é explicado no Módulo 9). A resposta envolve o servidor e o firewall, não o enlace.</p>
<div class="quadro"><b>Para levar desta parte:</b> DoS esgota banda, recursos ou conexões; DDoS vem de muitas origens; sniffing lê o tráfego; spoofing falsifica a origem. DoS pode ter pouco tráfego.</div>`},
{t:"Por que o DDoS é difícil de filtrar",html:`
<p>Se um ataque vem de um único endereço, a defesa parece simples: bloqueie esse endereço no firewall. Com o DDoS, isso não funciona, por dois motivos que a aula explica.</p>
<p><b>Primeiro motivo: não há um endereço a bloquear.</b> Com milhares de origens, você teria de bloquear milhares de endereços — e, enquanto bloqueia uns, outros aparecem. Pior: no meio dessas origens pode haver tráfego legítimo.</p>
<p><b>Segundo motivo: o volume satura o enlace antes do firewall.</b> Este é o ponto que mais surpreende quem está começando. O firewall da vítima fica <b>dentro</b> da rede dela, depois do enlace de acesso. Se o volume do ataque é maior do que a capacidade desse enlace, o enlace congestiona <b>antes</b> de o tráfego chegar ao firewall. O firewall pode estar descartando o ataque perfeitamente — mas o tráfego legítimo já se perdeu no caminho, no enlace congestionado.</p>
<p>Pense numa estrada que leva até o portão de uma fábrica. Se milhares de carros falsos lotam a estrada, não adianta o porteiro barrar os falsos no portão: os caminhões legítimos ficaram presos no engarrafamento lá atrás.</p>
<p>Por isso a mitigação de um DDoS volumoso precisa acontecer <b>no provedor</b>, mais perto das origens, antes de o tráfego chegar ao enlace da vítima.</p>
<p>A animação desta página mostra exatamente isso. Escolha “DDoS” e ligue o bloqueio no firewall: o enlace continua saturado e o tráfego legítimo continua se perdendo. Ligue a mitigação no provedor: o ataque é descartado antes do enlace, e o tráfego legítimo volta a chegar.</p>
<p>Uma última observação, do mundo profissional: distinguir um pico <b>legítimo</b> — uma campanha de vendas, por exemplo — de um DDoS exige comparar com a <b>linha de base</b> do tráfego normal. Sem saber como é o “normal”, não dá para reconhecer o anormal.</p>
<div class="quadro"><b>Para levar desta parte:</b> no DDoS não há um endereço a bloquear e o volume satura o enlace antes do firewall. A mitigação precisa acontecer no provedor.</div>`},
{t:"Spoofing e a BCP 38",html:`
<p>Você pode estar se perguntando: como é possível mandar um pacote com o endereço de origem falso? A rede não confere?</p>
<p>Em geral, <b>não confere</b>. A razão está no próprio funcionamento do roteamento: o roteador encaminha o pacote olhando o <b>destino</b> — para onde ele vai. Em geral, ele não verifica a <b>origem</b> — de onde o pacote diz que vem. Para o roteador, o campo de origem é só uma informação que viaja junto. É como uma carta: o correio entrega no endereço do destinatário sem conferir se o remetente escrito no envelope é verdadeiro.</p>
<p>Existe uma boa prática para reduzir esse problema, chamada <b>BCP 38</b> (<i>Best Current Practice</i>, documento de boas práticas do IETF), publicada como RFC 2827. Ela recomenda que os <b>provedores descartem, na entrada da rede deles, os pacotes com origem que não pertence ao cliente</b>.</p>
<p>A lógica é simples. O provedor sabe quais endereços entregou a cada cliente. Se, pela ligação de um cliente, chega um pacote dizendo vir de um endereço que não é daquele cliente, o pacote é falso — e pode ser descartado ali mesmo, na borda, antes de entrar na Internet.</p>
<p>Na prática profissional, aplicar a BCP 38 nas bordas com clientes <b>reduz a origem de ataques falsificados</b>. Repare na palavra “reduz”: ela só funciona onde os provedores a aplicam. Um provedor que adota a BCP 38 impede que os seus clientes mandem pacotes falsificados, mas não controla o que sai das redes que não a adotam.</p>
<p>Na animação, escolha “DDoS com origem falsa” e ligue a BCP 38: os pacotes falsificados são descartados logo na borda. Para simplificar, a animação supõe que todas as bordas aplicam a BCP 38. E repare que, no cenário de DDoS com origens verdadeiras, ela não ajuda — não há o que filtrar.</p>
<div class="quadro"><b>Para levar desta parte:</b> o roteador encaminha pelo destino e, em geral, não verifica a origem. A BCP 38 (RFC 2827) manda o provedor descartar, na entrada, origens que não são do cliente.</div>`},
{t:"Erros comuns",html:`
<p>Para fechar, os erros de interpretação que a aula destaca e uma recapitulação.</p>
<p><b>1. “Firewall resolve tudo.”</b> Não resolve. Um firewall controla o tráfego que passa por ele, mas <b>não impede phishing</b> — a mensagem enganosa chega por um canal permitido, o e-mail — <b>nem impede um usuário de instalar malware</b>. Segurança é feita em camadas, com várias defesas, e você vai estudá-las no Módulo 12.</p>
<p><b>2. “Ataque é sempre tráfego alto.”</b> Não é. Um DoS pode esgotar conexões ou CPU com pouco tráfego, como no Exemplo 1.6.1. Se você só olhar o gráfico de banda, vai concluir que “está tudo normal” enquanto o servidor está fora do ar.</p>
<p>E duas aplicações profissionais que fecham o raciocínio:</p>
<ul><li>no <b>NOC e no centro de operações de segurança</b>, distinguir um pico legítimo de um DDoS exige comparar com a <b>linha de base</b> do tráfego normal;</li>
<li>no <b>provedor</b>, aplicar a <b>BCP 38</b> nas bordas com clientes reduz a origem de ataques falsificados.</li></ul>
<p>Recapitulando a aula:</p>
<ol><li>A tríade CIA diz o que proteger: confidencialidade, integridade e disponibilidade.</li>
<li>Vulnerabilidade é a fraqueza; ameaça, quem pode explorá-la; ataque, a ação.</li>
<li>Malware, phishing e spam agem sobre sistemas e usuários; DoS/DDoS, sniffing e spoofing agem sobre a rede.</li>
<li>O DDoS é difícil de filtrar: muitas origens e saturação antes do firewall; a mitigação vai para o provedor.</li>
<li>A BCP 38 reduz a falsificação de origem.</li></ol>
<p>Agora resolva os chamados do NOC na simulação e o questionário. As fontes da aula são a RFC 4949 (glossário de segurança), a RFC 4732 (negação de serviço), a RFC 2827 (BCP 38) e o NIST SP (NIST: <i>National Institute of Standards and Technology</i>, dos EUA; SP: <i>Special Publication</i>) 800-12.</p>
<div class="quadro"><b>Para levar desta parte:</b> firewall não resolve tudo; DoS pode ter pouco tráfego; compare sempre com a linha de base.</div>`}];
