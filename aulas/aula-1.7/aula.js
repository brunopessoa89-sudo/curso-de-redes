/* Aula do professor — Aula 1.7. Uma seção por slide. Conteúdo baseado só na Aula 1.7 do curso v2. */
window.AULA=[
{t:"Por que a CLI importa",html:`
<p>Até aqui estudamos como as redes funcionam. Agora vamos aprender a <b>conversar com os equipamentos</b>. Os laboratórios deste curso usam equipamentos Cisco, e a forma principal de configurá-los e de verificar o que está acontecendo dentro deles é a <b>linha de comando</b>, a CLI (do inglês <i>command-line interface</i>).</p>
<p>A CLI pode assustar no começo: uma tela preta, um cursor piscando e nenhum botão. Mas ela tem uma lógica muito organizada, e, depois que você entende essa lógica, ela se torna mais rápida e mais precisa do que qualquer tela gráfica.</p>
<p>Ao final desta aula, você vai conseguir:</p>
<ol><li>acessar o equipamento pela console e reconhecer os <b>modos</b> da CLI;</li>
<li>usar a <b>ajuda</b>, o <b>autocompletar</b> e os principais comandos <code>show</code>;</li>
<li>fazer uma <b>configuração básica</b> e <b>salvá-la</b>;</li>
<li>diferenciar a configuração <b>em execução</b> da configuração de <b>inicialização</b>.</li></ol>
<p>Por que isso é tão importante? Porque a CLI é a principal ferramenta de <b>verificação</b> de quem opera redes. Você pode até ouvir que hoje “tudo é automatizado” ou “gerenciado por controladoras” — e isso é verdade em muitas redes, como você verá no Módulo 13. Mesmo assim, quando algo dá errado, o diagnóstico fino ainda passa pelos comandos <code>show</code>. É ali que você vê o estado real de cada interface, de cada rota, de cada vizinho.</p>
<p>Esta aula se relaciona com os tópicos 5.4 e 5.5 do CCST e com o 2.4 do CCNA (<i>Cisco Certified Network Associate</i>). A melhor forma de estudá-la é com as mãos no teclado: o simulador desta página permite praticar os modos, a ajuda e o salvamento antes de ir para o Packet Tracer, o simulador de redes da Cisco: um programa em que você monta a rede na tela e digita os comandos. Alguns laboratórios citam também o EVE-NG (<i>Emulated Virtual Environment – Next Generation</i>), um emulador: ele executa versões virtuais dos sistemas dos equipamentos.</p>
<div class="quadro"><b>Para levar desta parte:</b> a CLI é a ferramenta de verificação do profissional de redes. Mesmo em redes automatizadas, o diagnóstico fino passa pelos comandos show.</div>`},
{t:"Formas de acesso",html:`
<p>Antes de digitar qualquer comando, você precisa chegar até a CLI. Existem três formas de acesso, e cada uma tem o seu momento.</p>
<p><b>Console.</b> Você liga um cabo na <b>porta de console</b> do equipamento e, do outro lado, no computador, abre um <b>emulador de terminal</b> — programas como PuTTY, Tera Term ou o comando <code>screen</code>. A velocidade de comunicação costuma ser <b>9600 bps</b>. A console tem uma característica muito importante: ela fica <b>fora da rede de dados</b>. Por isso é usada:</p>
<ul><li>na <b>primeira configuração</b>, quando o equipamento ainda não tem endereço nenhum;</li>
<li>quando a <b>rede está fora do ar</b> — se a rede caiu, você não consegue entrar pela rede, mas consegue pela console.</li></ul>
<p><b>SSH.</b> É o acesso <b>pela rede</b>, de forma <b>cifrada</b>, pela porta TCP 22. É a forma usada na <b>operação do dia a dia</b>: você está na sua mesa e entra no roteador que está em outro prédio, ou em outra cidade.</p>
<p><b>Telnet.</b> Também é acesso pela rede, pela porta TCP 23, mas <b>em claro</b>: tudo o que você digita — inclusive a senha — trafega legível pela rede. Qualquer pessoa capturando o tráfego no caminho consegue ler. Por isso a regra é clara: <b>não usar Telnet em produção</b>. Lembra da captura de tráfego da Aula 1.6? Ela atinge a confidencialidade, e o Telnet entrega tudo de bandeja.</p>
<p>No laboratório do Packet Tracer, a aba “CLI” do roteador faz o papel da console. A configuração completa do SSH, com usuários e o chamado AAA (<i>Authentication, Authorization and Accounting</i>: autenticação, autorização e registro), fica para o Módulo 12.</p>
<div class="quadro"><b>Para levar desta parte:</b> console (fora da rede, 9600 bps) para a primeira configuração e emergências; SSH (TCP 22, cifrado) no dia a dia; Telnet (TCP 23, em claro) nunca em produção.</div>`},
{t:"Os modos da CLI",html:`
<p>A CLI do Cisco IOS é organizada em <b>modos</b>, como os andares de um prédio. Cada andar permite fazer certas coisas, e você precisa subir ou descer até o andar certo para fazer o que quer. O <b>prompt</b> — o texto antes do cursor — diz em que andar você está.</p>
<ul><li><code>R1&gt;</code> — <b>EXEC (de <i>execute</i>, executar) de usuário.</b> É onde você chega ao fazer login. Permite só consultas limitadas. O sinal <code>&gt;</code> é a marca desse modo.</li>
<li><code>R1#</code> — <b>EXEC privilegiado.</b> Você chega aqui com o comando <code>enable</code>. Permite todos os <code>show</code>, além de <code>copy</code> (copiar configurações), <code>reload</code> (reiniciar) e os comandos de diagnóstico. O sinal <code>#</code> indica poder — por isso esse modo costuma ser protegido por senha.</li>
<li><code>R1(config)#</code> — <b>configuração global.</b> Você entra com <code>configure terminal</code>. Aqui se fazem as configurações que valem para o equipamento todo, como o nome dele.</li>
<li><code>R1(config-if)#</code> — <b>configuração de interface.</b> Você entra com <code>interface g0/0</code>, por exemplo. Aqui se configura uma interface específica: endereço, descrição, ligar e desligar.</li>
<li><code>R1(config-line)#</code> — <b>configuração de linha.</b> Você entra com <code>line console 0</code> ou <code>line vty 0 4</code>. Aqui se configura o acesso: pela console ou remoto.</li></ul>
<p>E para voltar? Dentro da configuração, há dois comandos: <code>exit</code> volta <b>um nível</b>; <code>end</code> (ou Ctrl+Z) volta <b>direto ao EXEC privilegiado</b>, de qualquer modo de configuração. Cuidado: no EXEC privilegiado, <code>exit</code> <b>encerra a sessão</b>; para voltar ao modo usuário, use <code>disable</code>.</p>
<p>Um exemplo de caminho completo: <code>R1&gt;</code> → <code>enable</code> → <code>R1#</code> → <code>configure terminal</code> → <code>R1(config)#</code> → <code>interface g0/0</code> → <code>R1(config-if)#</code> → <code>end</code> → <code>R1#</code>.</p>
<p>O infográfico desta página desenha esses modos e os comandos que levam de um ao outro. No simulador, observe como o prompt muda a cada comando: essa é a melhor forma de fixar.</p>
<div class="quadro"><b>Para levar desta parte:</b> &gt; usuário; # privilegiado (enable); (config)# global (configure terminal); (config-if)# interface; (config-line)# linha. Na configuração, exit volta um nível e end volta ao #. No #, exit encerra a sessão; disable volta ao &gt;.</div>`},
{t:"Ajuda e atalhos",html:`
<p>Ninguém decora todos os comandos do IOS. Os profissionais experientes usam a ajuda da própria CLI o tempo todo. Vamos ver as ferramentas que tornam isso possível.</p>
<p><b>O ponto de interrogação, <code>?</code>.</b> Ele lista os comandos possíveis <b>naquele ponto</b>. Digite <code>show ?</code> e você vê tudo o que pode vir depois de <code>show</code>. Digite <code>show ip ?</code> e você vê tudo o que pode vir depois de <code>show ip</code>. É como perguntar ao equipamento: “o que eu posso escrever agora?”. Se você não lembra o nome de um comando, comece pelo <code>?</code>.</p>
<p><b>A tecla Tab.</b> Ela <b>completa</b> um comando digitado em parte. Digite <code>conf</code> e aperte Tab: aparece <code>configure</code>. Além de economizar digitação, o Tab confirma que você está escrevendo um comando que existe.</p>
<p><b>Abreviações.</b> Comandos podem ser <b>abreviados</b>, desde que não haja ambiguidade. Por exemplo, <code>sh ip int br</code> é o mesmo que <code>show ip interface brief</code>. Mas atenção à condição: “sem ambiguidade”. Se você digitar só <code>s</code>, o equipamento não sabe se você quer <code>show</code> ou outro comando que comece com “s”, e reclama.</p>
<p><b>Ctrl+Shift+6.</b> Interrompe um <code>ping</code> ou um <code>traceroute</code> em andamento — útil quando um teste fica rodando por muito tempo.</p>
<p><b>O prefixo <code>do</code>.</b> Dentro do modo de configuração, os comandos <code>show</code> não funcionam diretamente, porque pertencem ao modo EXEC. O <code>do</code> resolve isso: <code>do show ip interface brief</code> executa o show sem você precisar sair da configuração. É muito usado para conferir uma mudança logo depois de fazê-la.</p>
<p>No simulador desta página, aperte <b>?</b> em vários momentos e use o <b>Tab</b>. Duas das missões pedem exatamente isso.</p>
<div class="quadro"><b>Para levar desta parte:</b> ? lista as opções; Tab completa; abreviar vale sem ambiguidade; Ctrl+Shift+6 interrompe ping/traceroute; do roda um comando EXEC dentro da configuração.</div>`},
{t:"As duas configurações",html:`
<p>Este é um dos conceitos mais importantes da aula, e o responsável por muitos sustos de iniciantes. O equipamento tem <b>duas configurações</b> ao mesmo tempo.</p>
<p><b>running-config</b> — a configuração <b>em execução</b>. Ela fica na <b>memória RAM</b> (<i>Random Access Memory</i>, memória de acesso aleatório). Toda mudança que você faz na CLI entra nela e <b>vale na hora</b>: deu <code>no shutdown</code>, a interface liga imediatamente. Mas a RAM tem uma característica: ela se apaga quando o equipamento desliga. Então, se você não salvar, toda mudança <b>se perde ao reiniciar</b>.</p>
<p><b>startup-config</b> — a configuração <b>salva</b>. Ela fica na <b>NVRAM</b> (<i>Non-Volatile RAM</i>), uma memória não volátil, que não se apaga sem energia. É a configuração <b>carregada na inicialização</b>: quando o equipamento liga, ele lê a startup-config e a coloca para rodar.</p>
<p>Para passar da running para a startup — ou seja, para <b>salvar</b> —, o comando é:</p>
<p style="text-align:center"><code>copy running-config startup-config</code></p>
<p>Ou a forma antiga, que ainda funciona: <code>write memory</code>.</p>
<p>Uma comparação ajuda: a running-config é o documento aberto no editor de texto; a startup-config é o arquivo salvo no disco. Você pode escrever à vontade no documento aberto, mas, se a energia cair antes de você salvar, perde tudo o que não foi salvo.</p>
<p>Isso tem dois lados. O lado ruim: esquecer de salvar faz a configuração sumir no próximo reinício. O lado bom: se você fez uma mudança que deu errado e ainda não salvou, um reinício volta à última configuração salva. Por isso, profissionais experientes só salvam depois de conferir que a mudança funcionou.</p>
<p>A animação “RAM × NVRAM” desta página mostra as duas memórias lado a lado enquanto você usa o simulador. Faça uma mudança, reinicie sem salvar e veja o que acontece; depois salve e reinicie de novo.</p>
<div class="quadro"><b>Para levar desta parte:</b> running-config (RAM) vale na hora e se perde no reinício; startup-config (NVRAM) é carregada ao ligar. Salvar: copy running-config startup-config.</div>`},
{t:"Comandos show essenciais",html:`
<p>Os comandos <code>show</code> são os seus olhos dentro do equipamento. Eles não mudam nada; só mostram. Por isso você pode usá-los à vontade, sem medo de quebrar a rede. Vamos conhecer os essenciais, todos rodados no modo EXEC privilegiado.</p>
<ul><li><code>show version</code> — modelo, versão do software, tempo ligado, memória e registro de configuração. É o “documento de identidade” do equipamento.</li>
<li><code>show running-config</code> — a configuração em execução.</li>
<li><code>show startup-config</code> — a configuração salva. Comparar as duas mostra se há mudanças não salvas.</li>
<li><code>show ip interface brief</code> — <b>todas as interfaces</b>, com IP e estado (as colunas Status e Protocol). É provavelmente o comando mais usado do dia a dia: em uma tela, você vê o resumo do equipamento inteiro.</li>
<li><code>show interfaces g0/0</code> — os <b>detalhes de uma interface</b>: velocidade, duplex, MTU e contadores de erro. Lembra dos erros de CRC da Aula 1.3? É aqui que eles aparecem.</li>
<li><code>show interfaces status</code> — em <b>switches</b>: porta, VLAN, duplex, velocidade e tipo, uma linha por porta.</li>
<li><code>show ip route</code> — a <b>tabela de roteamento</b> (Módulo 4).</li>
<li><code>show cdp neighbors</code> — os equipamentos Cisco vizinhos (Módulo 2).</li>
<li><code>show mac address-table</code> — em switches, a tabela de endereços MAC (Módulo 2).</li>
<li><code>show inventory</code> — os componentes físicos, com números de série.</li>
<li><code>show logging</code> — as mensagens de log guardadas em memória.</li></ul>
<p>Uma dica do mundo profissional, que aparece na aplicação da aula: no suporte técnico, o engenheiro pode pedir “me passe o <code>show interfaces status</code> do switch do 3º andar”. Você precisa saber entrar no modo certo, rodar o comando e copiar a saída. E no NOC, antes de qualquer mudança, guarde a saída de <code>show running-config</code> e dos <code>show</code> relevantes: é o “antes” que permite comparar e desfazer.</p>
<div class="quadro"><b>Para levar desta parte:</b> show só mostra, não muda nada. Os mais usados: show ip interface brief (resumo), show interfaces (detalhes e erros), show running-config e show startup-config.</div>`},
{t:"Como ler o show ip interface brief",html:`
<p>O <code>show ip interface brief</code> merece uma parte só para ele, porque saber lê-lo resolve muitos problemas em segundos. Ele mostra, para cada interface, duas colunas de estado: <b>Status</b> e <b>Protocol</b>. E elas indicam <b>camadas diferentes</b>: o Status está ligado à camada física; o Protocol, à camada de enlace.</p>
<p>São quatro combinações principais:</p>
<ul><li><b>up / up</b> — a interface está funcionando nas camadas 1 e 2. Tudo certo.</li>
<li><b>administratively down / down</b> — a interface foi <b>desligada por configuração</b>, com o comando <code>shutdown</code>. A solução é o <code>no shutdown</code>. Repare na palavra “administratively”: não é defeito, é decisão — de alguém ou do padrão de fábrica.</li>
<li><b>down / down</b> — <b>sem sinal físico</b>. As causas típicas: cabo solto ou rompido, porta da outra ponta desligada, transceptor com problema. É hora de voltar à Aula 1.3 e olhar a camada física.</li>
<li><b>up / down</b> — <b>há sinal</b>, mas a camada 2 não se estabeleceu. As causas típicas: encapsulamento diferente entre as duas pontas, ou um problema do outro lado.</li></ul>
<p>Veja como isso conversa com a Aula 1.2: as camadas dividem o problema. Ao ler as duas colunas, você já sabe por qual camada começar, antes mesmo de abrir a configuração.</p>
<p>Um caso clássico: o técnico configura o IP na interface do roteador, mas nada funciona. Ele roda o <code>show ip interface brief</code> e vê <i>administratively down / down</i>. Em roteadores, as interfaces <b>vêm desligadas</b>; faltou o <code>no shutdown</code>.</p>
<p>No Exemplo 1.7.1, o resultado esperado é a G0/0 com 10.1.1.1, Status <i>up</i> e Protocol <i>up</i> — se houver um equipamento ligado e ativo na outra ponta do cabo. No simulador, a G0/1 está sem cabo de propósito: ligue-a e veja o que aparece. Use também o “Leitor” da animação.</p>
<div class="quadro"><b>Para levar desta parte:</b> up/up ok; administratively down → falta no shutdown; down/down → físico; up/down → sinal sem camada 2.</div>`},
{t:"Segurança mínima e conforto",html:`
<p>Mesmo num laboratório, vale criar hábitos corretos de segurança desde o primeiro dia. A aula destaca três pontos.</p>
<p><b>1. Use <code>enable secret</code>, e não <code>enable password</code>.</b> Os dois protegem o modo privilegiado com senha, mas de formas diferentes. O <code>enable secret</code> guarda a senha como <b>hash</b> — uma transformação de mão única, que não permite recuperar a senha a partir do que está guardado. O <code>enable password</code> não tem essa proteção.</p>
<p><b>2. Não confie no <code>service password-encryption</code>.</b> Esse comando apenas <b>esconde</b> as outras senhas na configuração, com uma codificação fraca. Ele evita que alguém leia a senha olhando por cima do seu ombro, mas <b>não é proteção forte</b>.</p>
<p><b>3. Acesso remoto por SSH.</b> Como vimos, o Telnet trafega tudo em claro. A configuração completa do SSH, com usuários e AAA, fica para o Módulo 12; nesta aula fazemos só o mínimo do laboratório.</p>
<p>Além da segurança, há dois <b>comandos de conforto</b>, usados em todos os laboratórios do curso:</p>
<ul><li><code>no ip domain-lookup</code> — sem ele, quando você digita um comando errado, o equipamento acha que pode ser o nome de outro computador e tenta resolvê-lo pelo DNS. A CLI trava alguns segundos esperando uma resposta que nunca vem. Com esse comando, o erro aparece na hora.</li>
<li><code>logging synchronous</code> (dentro de <code>line console 0</code>) — sem ele, as mensagens de log aparecem no meio do que você está digitando, bagunçando a linha. Com ele, o equipamento reescreve a sua linha depois da mensagem.</li></ul>
<p>No Exemplo 1.7.1, aparece também o <code>banner motd</code>, que mostra um aviso legal antes do login — “acesso restrito a pessoas autorizadas”. E as linhas <code>line console 0</code>, <code>password</code> e <code>login</code> exigem senha no acesso pela console. Use sempre uma senha de laboratório criada por você, nunca uma senha real.</p>
<div class="quadro"><b>Para levar desta parte:</b> enable secret (hash) em vez de enable password; password-encryption só esconde; SSH no acesso remoto. Conforto: no ip domain-lookup e logging synchronous.</div>`},
{t:"Erros comuns",html:`
<p>Vamos fechar com os três erros mais comuns de quem está começando na CLI — e que, honestamente, também acontecem com quem já tem experiência.</p>
<p><b>1. Esquecer de salvar.</b> A mudança funciona, você vai embora satisfeito, e ela some no próximo reinício — às vezes semanas depois, numa queda de energia, quando ninguém lembra mais o que foi feito. Lembre: <code>copy running-config startup-config</code> depois de conferir.</p>
<p><b>2. Configurar no modo errado.</b> Um <code>ip address</code> digitado no modo global dá erro, porque ele pertence ao modo de interface. Sempre olhe o prompt antes de digitar: ele diz onde você está. Se aparecer um erro, a primeira pergunta é “estou no modo certo?”.</p>
<p><b>3. Achar que a interface está ativa porque tem IP configurado.</b> Em roteadores, as interfaces vêm <b>desligadas</b>. Ter IP não basta: é preciso o <code>no shutdown</code>. O <code>show ip interface brief</code> denuncia isso na hora com o <i>administratively down</i>.</p>
<p>Agora vamos rever o <b>Exemplo 1.7.1</b> como um roteiro, linha a linha:</p>
<ul><li><code>enable</code> e <code>configure terminal</code> — entram no EXEC privilegiado e na configuração global;</li>
<li><code>hostname R1</code> — dá nome ao equipamento, e o prompt muda;</li>
<li><code>no ip domain-lookup</code> — evita a espera ao digitar errado;</li>
<li><code>enable secret</code> — protege o modo privilegiado com hash;</li>
<li><code>banner motd</code> — mostra o aviso legal;</li>
<li><code>line console 0</code>, <code>password</code>, <code>login</code>, <code>logging synchronous</code> — exigem senha na console e organizam os logs;</li>
<li><code>interface g0/0</code>, <code>description</code>, <code>ip address 10.1.1.1 255.255.255.0</code>, <code>no shutdown</code> — descrevem, endereçam e ligam a interface;</li>
<li><code>copy running-config startup-config</code> — salva.</li></ul>
<p>Uma última observação profissional: em muitos provedores, as mudanças em produção seguem <b>janela de manutenção</b> e <b>roteiro aprovado</b>. A CLI é usada com o roteiro na mão, comando por comando. Treine essa disciplina desde já, no simulador e no laboratório desta página.</p>
<div class="quadro"><b>Para levar desta parte:</b> salve depois de conferir; olhe o prompt antes de digitar; interface de roteador precisa de no shutdown.</div>`}];
