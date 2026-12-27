/* Aula do professor — Aula 1.2. Uma seção por slide. Base: Aula 1.2 do curso v2, ampliada com exemplos de empresa, provedor, datacenter e NOC. */
window.AULA=[
{t:"Por que camadas?",html:`
<p>Se você conversar cinco minutos com qualquer profissional de redes, vai ouvir frases como “isso é problema de camada 1” ou “esse switch é de camada 2”. Todo diagnóstico de rede usa camadas. Esta aula dá a referência comum para você entender — e usar — essa linguagem.</p>
<p>Ao final, você vai conseguir:</p>
<ol><li>descrever as camadas dos modelos OSI e TCP/IP e a correspondência entre eles;</li>
<li>nomear a unidade de dados de cada camada;</li>
<li>dizer até qual camada cada equipamento processa;</li>
<li>calcular a sobrecarga dos cabeçalhos.</li></ol>
<p>Mas, antes, a pergunta mais importante: <b>por que dividir a rede em camadas?</b></p>
<p>A ideia é que <b>cada camada oferece um serviço à camada de cima e usa o serviço da camada de baixo</b>. Uma camada não precisa saber como a outra faz o seu trabalho; só precisa saber o que pode pedir a ela. Pense numa empresa: o setor de vendas pede ao setor de logística que entregue um produto; vendas não precisa saber se a logística vai usar caminhão ou moto.</p>
<p>Essa divisão traz duas grandes vantagens:</p>
<ul><li><b>Dá para trocar uma tecnologia sem mexer nas outras.</b> A mesma aplicação funciona sobre cabo ou sobre Wi-Fi, porque só a camada de enlace e a física mudam. O seu navegador não precisa ser reescrito quando você troca o cabo pelo Wi-Fi.</li>
<li><b>As camadas dividem o problema.</b> Um link sem luz é camada 1; um endereço MAC (<i>Media Access Control</i>: o endereço físico da placa de rede) errado, camada 2; uma rota faltando, camada 3. Em vez de olhar “a rede” inteira, você investiga uma camada por vez. O método da Aula 1.8 percorre a pilha exatamente assim.</li></ul>
<p>Esta aula se relaciona com o tópico 1.1 do CCST (<i>Cisco Certified Support Technician</i>).</p>
<h3>Isso acontece de verdade?</h3>
<p>Acontece toda semana. Quando um provedor troca o acesso de um cliente de rádio para fibra, as camadas 1 e 2 mudam por completo, e o site que o cliente visita não percebe nada. Num datacenter, trocar um cabo de cobre por fibra e por um transceptor (a peça encaixada na porta que converte eletricidade em luz) não exige mexer no banco de dados que usa aquele enlace.</p>
<p>O inverso também vale, e é o que um NOC (<i>Network Operations Center</i>, centro de operações de rede) usa todos os dias: se a camada 1 parou, tudo o que está acima para junto. Por isso, dez alarmes ao mesmo tempo podem ter uma causa só, na camada mais baixa que falhou.</p>
<div class="quadro"><b>Para levar desta parte:</b> cada camada serve a de cima e usa a de baixo. Isso permite trocar tecnologias sem mexer nas outras e dividir o diagnóstico em partes.</div>`},
{t:"Os dois modelos",html:`
<p>Existem dois modelos de camadas que você precisa conhecer, e a relação entre eles confunde muita gente. Vamos com calma.</p>
<p>O <b>modelo OSI</b> (<i>Open Systems Interconnection</i>, interconexão de sistemas abertos) tem <b>7 camadas</b>. De cima para baixo:</p>
<ul><li><b>7. Aplicação:</b> atende o programa que a pessoa usa — pede a página, envia o e-mail, traduz o nome do site. Exemplos: HTTP (<i>Hypertext Transfer Protocol</i>, as páginas da web), DNS (<i>Domain Name System</i>, a tradução de nomes em endereços), SMTP (<i>Simple Mail Transfer Protocol</i>, envio de e-mail), SSH (<i>Secure Shell</i>, acesso remoto cifrado).</li>
<li><b>6. Apresentação:</b> põe os dados num formato que os dois lados entendem; cifra e comprime. O TLS (<i>Transport Layer Security</i>, a cifra por trás do cadeado do navegador) e formatos como JSON (<i>JavaScript Object Notation</i>, um formato de texto para dados) fazem esse papel.</li>
<li><b>5. Sessão:</b> mantém a conversa entre as duas aplicações do começo ao fim. Na prática, isso é tratado pelas próprias aplicações.</li>
<li><b>4. Transporte:</b> entrega ao programa certo dentro do aparelho; no TCP, garante que tudo chegue e na ordem. Exemplos: TCP (<i>Transmission Control Protocol</i>, entrega confirmada e em ordem) e UDP (<i>User Datagram Protocol</i>, entrega simples, sem confirmação).</li>
<li><b>3. Rede:</b> dá o endereço de cada aparelho (IP) e escolhe o caminho entre redes diferentes. Exemplos: IPv4, IPv6, ICMP (<i>Internet Control Message Protocol</i>: mensagens de erro e de teste, como as do ping).</li>
<li><b>2. Enlace:</b> entrega de um aparelho ao vizinho no mesmo trecho — mesmo cabo, switch ou Wi-Fi —, pelo endereço MAC. Exemplos: Ethernet e Wi-Fi (802.11).</li>
<li><b>1. Física:</b> transforma os bits em sinal — eletricidade no cobre, luz na fibra, ondas de rádio.</li></ul>
<p>Já a <b>pilha TCP/IP</b>, que leva o nome de dois dos seus protocolos, o TCP e o IP (<i>Internet Protocol</i>, o protocolo do endereço), é a que <b>funciona de verdade</b> na Internet. Neste curso, usamos a versão de <b>5 camadas</b>: aplicação, transporte, rede, enlace e física. A diferença principal é que as camadas 5, 6 e 7 do OSI ficam todas juntas na camada de aplicação do TCP/IP.</p>
<p>Então qual usar? Os dois, cada um para uma coisa. O OSI é um <b>modelo de referência</b>: serve para descrever e ensinar. O TCP/IP é a pilha real. E o mercado fala com os <b>números do OSI</b>: “camada 2”, “camada 3”. Por isso, neste curso, estudamos a pilha de 5 camadas, mas usamos os números do OSI para falar de equipamentos e de problemas.</p>
<p>Uma frase para memorizar as camadas do OSI de baixo para cima — física, enlace, rede, transporte, sessão, apresentação, aplicação — é criar a sua própria, com as iniciais. O importante é saber o que cada uma faz.</p>
<h3>Por que alguns livros falam em 4 camadas?</h3>
<p>A RFC 1122 (RFC é a sigla de <i>Request for Comments</i>, os documentos que definem os protocolos da Internet), que diz o que um computador ligado à Internet precisa cumprir, descreve <b>quatro</b> camadas: aplicação, transporte, Internet e enlace. Ela não separa a física do enlace. O curso separa, porque no trabalho “cabo rompido” e “porta configurada no grupo errado” são problemas diferentes, resolvidos por ações diferentes. O desenho comparativo na aba do infográfico põe as três versões lado a lado.</p>
<h3>As camadas dependem umas das outras</h3>
<p>Cada camada só trabalha se a de baixo entregar o que prometeu. O TCP consegue pedir de novo um segmento perdido, mas não consegue inventar uma rota. O IP escolhe o caminho, mas precisa que o enlace entregue o pacote ao próximo roteador. É por isso que o diagnóstico anda com uma pergunta por vez: “a camada de baixo está entregando?”.</p>
<div class="quadro"><b>Para levar desta parte:</b> OSI = 7 camadas, modelo de referência. TCP/IP = a pilha real (5 camadas no curso; aplicação = 7+6+5 do OSI). O mercado usa os números do OSI.</div>`},
{t:"Uma analogia: a encomenda pelos Correios",html:`
<p>Camadas podem parecer abstratas no começo. Uma analogia ajuda muito: mandar um presente pelos Correios segue uma lógica parecida com a de uma rede.</p>
<ul><li><b>O presente</b> é a mensagem — a camada de <b>aplicação</b>.</li>
<li><b>O embrulho e o cartão escrito numa língua que o destinatário lê</b> são o formato combinado — a <b>apresentação</b>.</li>
<li><b>O nome de quem vai receber dentro da casa</b> é a porta. A encomenda é para uma pessoa específica, não para a casa inteira — a camada de <b>transporte</b>. Do mesmo jeito, um pacote que chega ao seu celular é para um aplicativo específico.</li>
<li><b>O endereço com CEP</b> (Código de Endereçamento Postal) é o endereço IP. Ele permite aos Correios escolher o caminho entre cidades, passando por vários centros de distribuição — como o pacote passa por vários roteadores. É a camada de <b>rede</b>.</li>
<li><b>Cada trecho do caminho</b> — do centro de distribuição até o caminhão, do caminhão até a rua — tem a sua própria entrega local, como cada salto da rede tem o seu quadro e os seus endereços MAC. É a camada de <b>enlace</b>.</li>
<li><b>A estrada, o caminhão e a moto do carteiro</b> são o meio físico — a camada <b>física</b>.</li></ul>
<p>Repare numa coisa interessante: o endereço com CEP (o IP) não muda durante a viagem, mas cada trecho tem um “de” e “para” local diferente (os MACs). Guarde isso, porque vai aparecer de novo no Exemplo 1.2.2.</p>
<p>Toda analogia tem limite, e esta também. Nos Correios, a encomenda segue inteira. Na rede, a mensagem é dividida em vários pacotes (Aula 1.4), e a rede pode perder alguns ou entregá-los fora de ordem. No destino, o TCP pede de novo o que faltou e põe tudo de volta na ordem (Módulo 9).</p>
<p>No infográfico desta página, cada camada aparece com exemplos do dia a dia e com o que costuma acontecer quando ela falha. Vale a pena ler os sete cartões com calma, porque eles conectam a teoria às situações que você vive.</p>
<div class="quadro"><b>Para levar desta parte:</b> presente = aplicação; embrulho/língua = apresentação; destinatário na casa = porta (transporte); CEP = IP (rede); cada trecho = quadro e MACs (enlace); estrada e veículos = física.</div>`},
{t:"Encapsulamento",html:`
<p>Agora vamos ver o que acontece com os dados quando eles descem pelas camadas. O nome desse processo é <b>encapsulamento</b>.</p>
<p>A regra é simples: <b>ao descer pela pilha, cada camada acrescenta o seu cabeçalho</b> na frente do que recebeu da camada de cima. O cabeçalho carrega as informações que aquela camada precisa — portas, endereços, verificações. E a camada de enlace acrescenta, além do cabeçalho, um <b>trailer</b> no fim, com a verificação de erros, chamado FCS (<i>Frame Check Sequence</i>, sequência de verificação do quadro).</p>
<p>Passo a passo, seguindo a animação desta página:</p>
<ol><li><b>Aplicação:</b> os dados, por exemplo o pedido de uma página.</li>
<li><b>Transporte:</b> cabeçalho TCP + dados = <b>segmento</b> (ou, no UDP, datagrama).</li>
<li><b>Rede:</b> cabeçalho IP + segmento inteiro = <b>pacote</b> (o datagrama IP). Repare que a camada de rede não abre o segmento; ela o embrulha inteiro.</li>
<li><b>Enlace:</b> cabeçalho Ethernet + pacote inteiro + trailer FCS = <b>quadro</b>.</li>
<li><b>Física:</b> o quadro vira <b>bits</b>, sinal no meio.</li></ol>
<p>É como bonecas russas: cada camada põe a anterior dentro de uma nova embalagem. Por isso cada unidade tem um nome — mensagem (ou dados), segmento ou datagrama, pacote, quadro e bits. Essas são as <b>unidades de dados</b>, ou PDUs (<i>Protocol Data Units</i>, unidades de dados do protocolo), de cada camada.</p>
<p>E no destino? Acontece o contrário: o <b>desencapsulamento</b>. Cada camada lê e retira o seu cabeçalho e entrega o restante à camada de cima, até os dados chegarem à aplicação.</p>
<p>Uma última pergunta: quem lê cada cabeçalho no caminho? Depende do equipamento. O <b>hub</b> (obsoleto) trabalha só na camada 1: repete o sinal. O <b>switch</b> chega à camada 2 e decide pelo MAC de destino. O <b>roteador</b> chega à camada 3 e decide pelo IP de destino. O <b>switch de camada 3</b> usa o MAC dentro da VLAN (<i>Virtual Local Area Network</i>, uma rede local separada por configuração) e o IP entre VLANs. <b>Firewalls, balanceadores e proxies</b> olham das camadas 3 a 7 — endereços, portas e conteúdo. E o <b>sistema final</b> processa todas.</p>
<h3>Quem abre o envelope no caminho</h3>
<p>Imagine o acesso a um sistema interno. O switch do andar olha só o MAC e passa adiante. O roteador retira o cabeçalho Ethernet, consulta o IP, e coloca <b>outro</b> cabeçalho Ethernet para o trecho seguinte. O firewall pode ir além e conferir a porta. Só o servidor abre tudo até chegar ao pedido. Repare: o roteador desencapsula até a camada 3 e encapsula de novo, a cada pacote.</p>
<div class="quadro"><b>Para levar desta parte:</b> descendo, cada camada põe o seu cabeçalho (o enlace põe também o FCS). Unidades: dados → segmento/datagrama → pacote → quadro → bits. No destino, desencapsulamento. Switch decide por MAC; roteador, por IP.</div>`},
{t:"Quanto custa o envelope",html:`
<p>Cada cabeçalho ocupa espaço. Isso significa que, de tudo o que passa pelo cabo, só uma parte são os dados da aplicação. Vamos aprender a fazer essa conta.</p>
<p>Primeiro, os tamanhos dos cabeçalhos mais comuns, sem opções:</p>
<ul><li><b>TCP:</b> 20 bytes (RFC 9293);</li>
<li><b>UDP:</b> 8 bytes (RFC 768);</li>
<li><b>IPv4:</b> 20 bytes (RFC 791);</li>
<li><b>IPv6:</b> 40 bytes (RFC 8200);</li>
<li><b>Ethernet:</b> 14 bytes de cabeçalho e 4 bytes de FCS (IEEE 802.3).</li></ul>
<p>Segundo, um limite importante: o <b>MTU</b> (<i>Maximum Transmission Unit</i>, unidade máxima de transmissão). O quadro Ethernet carrega de 46 a 1500 bytes de dados. O máximo, <b>1500 bytes</b>, é o MTU padrão — o maior datagrama IP que cabe num quadro Ethernet comum. Se faltar para os 46 bytes mínimos, a placa completa com preenchimento.</p>
<p>Agora o <b>Exemplo 1.2.1</b>. Uma aplicação envia 1460 bytes por TCP sobre IPv4 e Ethernet:</p>
<ol><li>dados da aplicação: <b>1460 B</b>;</li>
<li>+ 20 B de TCP = <b>1480 B</b> (o segmento);</li>
<li>+ 20 B de IPv4 = <b>1500 B</b> (o datagrama — cabe exatamente no MTU);</li>
<li>+ 14 B de Ethernet + 4 B de FCS = <b>1518 B</b> (o quadro).</li></ol>
<p>Eficiência: 1460 ÷ 1518 ≈ <b>96,2%</b>. Ótimo: quase tudo são dados. (No fio ainda entram 8 bytes de preâmbulo e 12 de intervalo entre quadros, assunto do Módulo 2.)</p>
<p>Mas com <b>mensagens pequenas</b> a conta muda muito. 50 bytes de dados por UDP dão 50 + 8 + 20 + 14 + 4 = <b>96 bytes</b> de quadro — uma eficiência de cerca de <b>52%</b>. Quase metade do que passa no cabo é embalagem.</p>
<p>Isso tem consequência prática: no datacenter, a eficiência do encapsulamento pesa em tráfego de mensagens pequenas, como as de bancos de dados e de monitoramento, e entra no dimensionamento dos enlaces. Na animação, marque “Mensagem pequena” para ver a diferença.</p>
<h3>Envelopes a mais: empresa, provedor e datacenter</h3>
<p>Em redes reais aparecem cabeçalhos extras, e quem projeta precisa contar cada um:</p>
<ul><li><b>Etiqueta de VLAN (802.1Q): 4 bytes.</b> Entra no quadro quando ele passa por um <i>trunk</i>, o enlace que carrega várias VLANs. O quadro máximo passa de 1518 para 1522 bytes.</li>
<li><b>PPPoE (<i>Point-to-Point Protocol over Ethernet</i>): 8 bytes.</b> Usado por provedores para autenticar clientes. Ele ocupa parte dos 1500 bytes, e o pacote IP cabe em 1492.</li>
<li><b>VXLAN (<i>Virtual Extensible LAN</i>): 50 bytes sobre IPv4.</b> Usado em datacenters para carregar um quadro inteiro dentro de um datagrama UDP. São 14 de Ethernet, 20 de IPv4, 8 de UDP e 8 de VXLAN. Por isso a rede que transporta VXLAN costuma usar um MTU maior.</li></ul>
<p>Esquecer esses bytes gera um problema curioso: o ping comum funciona, porque é pequeno, e o download trava, porque os pacotes grandes não cabem. O Módulo 6 trata desse caso em detalhe.</p>
<div class="quadro"><b>Para levar desta parte:</b> TCP 20, UDP 8, IPv4 20, IPv6 40, Ethernet 14+4. MTU 1500. 1460 B por TCP → quadro de 1518 B (96,2%); 50 B por UDP → 96 B (≈52%).</div>`},
{t:"Do clique à tela",html:`
<p>Vamos juntar tudo num exemplo que você faz dezenas de vezes por dia: <b>abrir um site no celular</b>. Acompanhe cada camada entrando em ação.</p>
<ol><li><b>Aplicação:</b> a pessoa digita <code>www.exemplo.com</code>. O celular pergunta ao <b>DNS</b> qual é o endereço IP desse nome e, com a resposta, o navegador monta o pedido <b>HTTP</b> da página.</li>
<li><b>Apresentação:</b> o <b>TLS</b> cifra o pedido. É o cadeado que aparece no navegador.</li>
<li><b>Transporte:</b> o pedido vai para a <b>porta 443</b> do servidor, a porta do HTTPS (o HTTP protegido pelo TLS) — por TCP, ou por UDP no HTTP/3.</li>
<li><b>Rede:</b> o pedido recebe o <b>IP do celular</b> como origem e o <b>IP do servidor</b> como destino.</li>
<li><b>Enlace:</b> pelo <b>Wi-Fi</b>, o pacote segue até o roteador de casa, o primeiro salto do caminho.</li>
<li><b>Física:</b> tudo isso viaja como <b>ondas de rádio</b> até o roteador; depois, por cabo ou fibra até a operadora e pela Internet até o servidor.</li>
<li><b>No servidor</b>, o caminho se inverte: cada camada retira o que é seu e entrega o resto à de cima. A página volta pelo mesmo processo, no sentido contrário.</li></ol>
<p>Agora, um detalhe que só fica claro com as camadas: <b>o que muda a cada salto</b>? Veja o <b>Exemplo 1.2.2</b>. Um PC envia um pacote a um servidor em outra rede, passando por dois roteadores (PC → R1 → R2 → servidor):</p>
<ul><li>trecho PC → R1: MAC de origem PC, destino R1; IP do PC para o servidor; TTL (<i>Time to Live</i>, tempo de vida) 64;</li>
<li>trecho R1 → R2: MAC de R1 para R2; IP <b>o mesmo</b>; TTL 63;</li>
<li>trecho R2 → servidor: MAC de R2 para o servidor; IP <b>o mesmo</b>; TTL 62.</li></ul>
<p>(O TTL inicial é ilustrativo; cada sistema operacional usa o seu.) A regra: <b>o MAC muda a cada salto; o IP se mantém; o TTL cai 1 em cada roteador.</b> Lembra da analogia? O CEP não muda; cada trecho tem a sua entrega local. A segunda animação desta página mostra esses três trechos.</p>
<h3>O passo escondido: achar o MAC do vizinho</h3>
<p>Entre o passo 4 e o passo 5 há um trabalho rápido que quase ninguém vê. O aparelho sabe o <b>IP</b> do servidor, mas o quadro precisa de um <b>MAC</b>. Primeiro ele compara o IP de destino com a própria máscara. Se o destino está na mesma rede, pergunta pelo MAC do destino. Se está em outra rede, pergunta pelo MAC do <b>gateway</b>, o roteador que é a saída da rede local. Quem faz a pergunta é o ARP (<i>Address Resolution Protocol</i>, protocolo de resolução de endereços).</p>
<p>Guarde este detalhe, porque ele explica muitos chamados: o <b>MAC de destino</b> pode ser o do gateway enquanto o <b>IP de destino</b> continua sendo o do servidor. O fluxograma da aba do infográfico mostra essa decisão.</p>
<div class="quadro"><b>Para levar desta parte:</b> DNS e HTTP (aplicação), TLS (apresentação), porta 443 (transporte), IPs (rede), Wi-Fi (enlace), rádio/cabo/fibra (física). A cada salto: MAC muda, IP fica, TTL − 1.</div>`},
{t:"Como uma camada chama a outra",html:`
<p>Quando o quadro chega ao servidor, como a placa de rede sabe que ali dentro há um pacote IP, e não outra coisa? E como o IP sabe se deve entregar ao TCP ou ao UDP? A resposta é uma corrente: <b>cada cabeçalho tem um campo que diz qual é o próximo</b>.</p>
<ol><li><b>No quadro Ethernet</b>, o campo <b>Tipo</b> aponta para a camada 3: <code>0x0800</code> é IPv4, <code>0x86DD</code> é IPv6 e <code>0x0806</code> é ARP. O <code>0x</code> indica um número em hexadecimal.</li>
<li><b>No pacote IPv4</b>, o campo <b>Protocolo</b> aponta para o conteúdo: 1 é ICMP, 6 é TCP e 17 é UDP.</li>
<li><b>No segmento ou datagrama</b>, a <b>porta de destino</b> aponta para o programa: 53 costuma ser DNS, 80 é HTTP e 443 é HTTPS.</li></ol>
<h3>Os protocolos desta corrente, um a um</h3>
<ul><li><b>Ethernet</b> leva o quadro até o vizinho e descarta o que chegou com erro. Ela <b>não</b> pede de novo.</li>
<li><b>ARP</b> descobre o MAC de um IP da mesma rede. A pergunta vai para todos (<i>broadcast</i>); a resposta vem só do dono do endereço. Ele trabalha na fronteira entre as camadas 2 e 3, e não atravessa roteadores.</li>
<li><b>IP</b> leva o pacote de uma rede a outra, sem garantir a chegada. Quem precisa de garantia usa o TCP.</li>
<li><b>ICMP</b> avisa sobre problemas do IP: “não há rota”, “o TTL acabou”. O ping e o traceroute usam essas mensagens. Ele viaja dentro do IP, mas é parte da camada de rede.</li>
<li><b>UDP</b> acrescenta portas e quase nada mais. Serve para trocas curtas, como uma consulta DNS, e para voz e vídeo, em que repetir um pedaço atrasado não ajuda.</li>
<li><b>TCP</b> combina a conversa antes de enviar dados, em três mensagens: <b>SYN</b> (quero conversar), <b>SYN-ACK</b> (aceito) e <b>ACK</b> (combinado). Depois numera os dados, confirma e repete o que faltou.</li>
<li><b>DNS</b> e <b>HTTP</b> são conversas entre programas. Eles usam as portas das camadas de baixo e nem sabem se há cabo ou Wi-Fi.</li></ul>
<h3>O que essa corrente explica no trabalho</h3>
<p>Se a porta TCP de destino não tem nenhum programa esperando, o servidor responde com um <b>RST</b> (<i>reset</i>), e a pessoa vê “conexão recusada”. Se um filtro descarta o pedido em silêncio, não volta nada, e a pessoa vê o tempo se esgotar. As duas falhas são na camada 4, mas pedem ações diferentes: num caso você liga para quem cuida do servidor; no outro, para quem cuida do filtro.</p>
<div class="quadro"><b>Para levar desta parte:</b> Tipo → Protocolo → Porta: cada cabeçalho aponta para o próximo. Recusada = alguém respondeu “não”; tempo esgotado = ninguém respondeu.</div>`},
{t:"As camadas no provedor, na empresa e no datacenter",html:`
<p>As mesmas camadas aparecem em lugares muito diferentes. Mudam os equipamentos e a primeira coisa que você olha.</p>
<h3>No provedor de Internet</h3>
<p>O cliente de fibra usa uma <b>ONT</b> (<i>Optical Network Terminal</i>, o aparelho óptico da casa). A fibra passa por um <b>divisor óptico</b>, uma peça sem energia que reparte a luz entre vários clientes, e chega à <b>OLT</b> (<i>Optical Line Terminal</i>, o equipamento da central). Depois vêm os roteadores.</p>
<p>Um chamado típico: “estou sem Internet”. Se a ONT indica perda de sinal óptico, a camada 1 está com problema, e não adianta testar o DNS. Se <b>doze clientes do mesmo divisor</b> caíram juntos, a causa provável está antes do divisor, na fibra comum a todos. Se só um caiu, comece pelo trecho dele. Contar quantos foram afetados é uma pista de camada 1 que não exige nenhum comando.</p>
<h3>Na empresa</h3>
<p>Em geral há um firewall na saída, um switch de camada 3 no núcleo e switches de camada 2 no acesso. Quando <b>um setor inteiro</b> para e os outros seguem, desconfie do que aquele setor tem em comum: a VLAN, o switch do andar ou o trunk que leva essa VLAN. Quando <b>uma pessoa</b> para, comece pela porta e pelo cabo dela.</p>
<h3>No datacenter</h3>
<p>Os servidores ficam ligados a switches no topo do rack, quase sempre com dois caminhos. A perda de um enlace pode não derrubar nada, só reduzir a capacidade. O chamado então não é “parou”, é “ficou lento”. A camada 1 continua sendo a origem, mas o sintoma aparece lá em cima, na aplicação.</p>
<h3>No NOC</h3>
<p>O NOC olha os três mundos ao mesmo tempo. Um bom registro de chamado diz <b>a camada confirmada como boa</b>, e não só o sintoma: “porta conectada, VLAN certa, gateway responde; servidor não responde a partir da rede 192.168.20.0/24”. Quem recebe esse texto já sabe onde começar.</p>
<div class="quadro"><b>Para levar desta parte:</b> pergunte primeiro quantos foram afetados e o que eles têm em comum. A resposta aponta a camada antes do primeiro comando.</div>`},
{t:"Diagnóstico por camadas",html:`
<p>Agora o método, na forma curta que você vai usar nos laboratórios e nos chamados desta página. A Aula 1.8 mostra o processo completo.</p>
<ol><li><b>Camada 1: há sinal?</b> No switch Cisco, <code>show interfaces status</code>. <i>connected</i> é bom; <i>notconnect</i> indica que não chega sinal do outro lado; <i>disabled</i> indica que alguém desligou a porta por configuração.</li>
<li><b>Camada 2: o vizinho está no mesmo grupo?</b> <code>show vlan brief</code> mostra a VLAN de cada porta de acesso, e <code>show interfaces trunk</code>, as VLANs que passam pelo trunk. No computador, <code>arp -a</code> mostra se o MAC do gateway foi descoberto. Essa lista pode estar velha: limpe com <code>arp -d</code> (no Windows, num Prompt aberto como administrador), repita o ping e só então olhe.</li>
<li><b>Camada 3: há endereço e caminho?</b> <code>ipconfig</code> para IP, máscara e gateway; <code>ping</code> no gateway e depois no destino; <code>tracert</code> para ver onde para; <code>show ip route</code> para conferir a rota <b>de ida e a de volta</b>.</li>
<li><b>Camada 4: a porta aceita conexão?</b> <code>telnet 192.168.50.10 80</code> testa a porta 80. Abriu: há programa ouvindo. Recusou: não há. Tempo esgotado: desconfie de filtro.</li>
<li><b>Camada 7: o nome e o programa respondem?</b> <code>nslookup</code> mostra para qual IP o nome aponta e <b>qual servidor DNS respondeu</b>.</li></ol>
<h3>De baixo para cima, de cima para baixo ou pelo meio?</h3>
<p>Com luz apagada, comece de baixo. Se só um site falha, comece de cima. Na dúvida, comece pelo meio, com um <code>ping</code> no destino por IP: se responde, as camadas 1, 2 e 3 estão boas naquele caminho e você sobe; se não responde, você desce.</p>
<h3>Três armadilhas</h3>
<ul><li><b>O primeiro ping pode falhar sem haver defeito.</b> Enquanto o ARP procura o MAC, o primeiro pacote pode se perder. Repita antes de concluir. Isso apareceu nos testes desta aula.</li>
<li><b>Ping sem resposta não é prova.</b> Há firewalls que bloqueiam o ICMP e deixam o site passar.</li>
<li><b>A ida pode estar boa e a volta não.</b> O servidor recebe o pedido, mas a resposta se perde porque falta uma rota no caminho de volta. Para quem está no computador, parece igual a “não chegou”.</li></ul>
<div class="quadro"><b>Para levar desta parte:</b> uma pergunta e um comando por camada. Anote o que está provado como bom e confira sempre os dois sentidos do caminho.</div>`},
{t:"Erros comuns",html:`
<p>Para fechar, os erros de interpretação que a aula destaca e algumas dicas de uso profissional.</p>
<p><b>1. “O switch olha o IP.”</b> Um switch de camada 2 encaminha pelo <b>MAC</b>. Ele não lê o IP para decidir.</p>
<p><b>2. “O roteador muda o IP de destino a cada salto.”</b> Não muda — exceto com NAT (<i>Network Address Translation</i>, tradução de endereços), assunto do Módulo 10. O que muda a cada salto é o cabeçalho de <b>enlace</b>: os MACs de origem e destino.</p>
<p><b>3. “O OSI é obsoleto e não serve para nada.”</b> Ele não é a pilha em uso, mas os números das camadas dele são a <b>linguagem comum do diagnóstico</b>. Quando alguém diz “é camada 3”, todo mundo entende.</p>
<p>Agora um alerta importante sobre os sintomas do dia a dia: <b>sintomas são pistas, não diagnóstico</b>. Um mesmo sintoma pode ter causas em camadas diferentes. “Conectado, sem internet”, por exemplo, sugere camada 3 — o aparelho está no Wi-Fi, então as camadas 1 e 2 funcionam, mas não alcança outras redes —, porém você precisa confirmar. A Aula 1.8 mostra como confirmar camada por camada.</p>
<p>No mundo profissional, pensar em camadas economiza trabalho. No NOC, um alarme de “interface down” (camada 1 ou 2) e um de “vizinho OSPF caiu” (camada 3; o OSPF, <i>Open Shortest Path First</i>, é um protocolo com que os roteadores trocam rotas) no mesmo roteador costumam ter a mesma causa: a interface caiu, e por isso o vizinho caiu. Correlacionar por camada evita abrir dois chamados para um problema só.</p>
<p>Recapitulando:</p>
<ol><li>Camadas dividem o trabalho e o diagnóstico.</li>
<li>OSI (7) é referência; TCP/IP (5 no curso) é a pilha real; os números do OSI são a linguagem do mercado.</li>
<li>Encapsular: cada camada põe o seu cabeçalho; desencapsular: cada uma retira o seu.</li>
<li>Cabeçalhos custam espaço: mensagens pequenas têm eficiência baixa.</li>
<li>A cada salto, o MAC muda, o IP fica e o TTL cai 1.</li></ol>
<p>Agora resolva os chamados da simulação, escolhendo por qual camada começar, e faça os laboratórios no Packet Tracer.</p>
<div class="quadro"><b>Para levar desta parte:</b> switch = MAC; roteador não muda o IP (salvo NAT); OSI é a linguagem do diagnóstico; sintoma é pista, não diagnóstico.</div>`}];
