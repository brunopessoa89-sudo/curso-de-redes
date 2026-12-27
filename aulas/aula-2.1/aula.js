/* Aula do professor — Aula 2.1. Uma seção por slide. Conteúdo baseado só na Aula 2.1 do curso v2.
   O Módulo 1 apresentou as camadas; aqui não se repete o modelo, só o que a camada de enlace faz. */
window.AULA=[
{t:"O que são os “erros de CRC”?",html:`
<p>Abra a saída de uma interface de switch ou de roteador e você vai encontrar, entre muitos números, um contador chamado <b>CRC</b>. Em quase toda rede, um dia alguém pergunta: “esses erros de CRC são graves? O que exatamente aconteceu?”.</p>
<p>Para responder, precisamos entender duas coisas: o que a camada de enlace faz com cada quadro e como ela percebe que um quadro chegou corrompido. É disso que trata esta aula, a porta de entrada do Módulo 2.</p>
<p>Ao final, você vai conseguir:</p>
<ul><li>listar os serviços que a camada de enlace pode oferecer;</li><li>dizer onde ela é implementada;</li><li>comparar paridade, checksum e CRC;</li><li>calcular a paridade bidimensional e o CRC de um exemplo pequeno.</li></ul>
<p>Uma observação sobre os exames: os erros de interface aparecem no CCST e no CCNA. O <b>cálculo</b> do CRC vai além do CCNA. Ele está aqui porque é o que explica o contador: quem entende a conta entende por que o CRC detecta e não corrige, e por que o quadro some sem aviso.</p>`},
{t:"Serviços possíveis da camada de enlace",html:`
<p>A camada de enlace cuida de levar um quadro de um equipamento ao vizinho, num único enlace. Para isso, ela <b>pode</b> oferecer cinco serviços. O verbo importa: nem toda tecnologia de enlace oferece todos.</p>
<ul><li><b>Enquadramento:</b> montar o quadro, com cabeçalho, dados e trailer. A Ethernet faz sempre.</li>
<li><b>Controle de acesso ao meio:</b> decidir quem transmite quando o meio é compartilhado. Na Ethernet, só tem papel em <b>half-duplex</b>; a próxima aula, 2.2, conta essa história.</li>
<li><b>Entrega confiável:</b> confirmar e retransmitir quadros perdidos. A Ethernet com fio <b>não</b> faz, e o motivo é prático: a taxa de erros no cabo é muito baixa, e confirmar cada quadro custaria mais do que ganharia.</li>
<li><b>Detecção de erros:</b> perceber que o quadro chegou corrompido. A Ethernet faz, com o CRC-32 (o CRC de 32 bits).</li>
<li><b>Correção de erros:</b> consertar bits trocados sem retransmitir. A Ethernet não faz no quadro. Alguns padrões corrigem no nível físico, mas isso é invisível para o quadro.</li></ul>
<p>Guarde o contraste: no <b>sem fio</b>, onde a perda é frequente, a entrega confiável na camada de enlace é comum. O Módulo 11 volta a esse ponto.</p>`},
{t:"Onde fica a camada de enlace",html:`
<p>A camada de enlace mora na <b>placa de rede</b>, a NIC. Mas não inteira no mesmo lugar.</p>
<ul><li>Em <b>hardware</b>, na própria placa, ficam o enquadramento, o cálculo do CRC e o acesso ao meio. São tarefas feitas em cada quadro, na velocidade da linha.</li>
<li>Em <b>software</b>, no driver e no sistema operacional, fica a ligação com a camada de rede: entregar para cima o que chegou e receber de cima o que deve sair.</li></ul>
<p>Essa divisão explica uma coisa que você vai ver nos contadores: quando o CRC não confere, o descarte acontece no hardware, antes de qualquer programa ver o quadro.</p>`},
{t:"Formas de detectar erros",html:`
<p>Todas as formas de detectar erros seguem a mesma ideia: o emissor calcula alguns bits extras a partir dos dados e os envia junto; o receptor refaz a conta e compara. O que muda é a conta.</p>
<ul><li><b>Paridade simples:</b> um único bit extra deixa a soma dos bits par (ou ímpar). Detecta um número <b>ímpar</b> de bits trocados. Se dois bits trocarem, a soma volta a ser par e o erro passa. Por isso é pouco usada em redes.</li>
<li><b>Paridade bidimensional:</b> organiza os dados num bloco e calcula a paridade de cada linha e de cada coluna. Detecta e <b>corrige</b> um bit trocado. O próximo slide mostra como.</li>
<li><b>Checksum:</b> soma os dados em palavras de 16 bits. É leve em software, e por isso é o que aparece no IPv4 (só no cabeçalho), no TCP e no UDP (cabeçalho e dados; Módulo 9).</li>
<li><b>CRC:</b> o resto de uma divisão polinomial. É o usado na Ethernet (CRC-32) e no Wi-Fi, feito em hardware.</li></ul>`},
{t:"Paridade bidimensional",html:`
<p>No Exemplo 2.1.1, os dados formam um bloco de 3 linhas por 4 colunas. Com paridade par, cada linha ganha um bit que deixa a sua soma par, e cada coluna também.</p>
<p>Agora, no caminho, o bit da linha 2, coluna 3 é trocado de 1 para 0. O receptor refaz as somas:</p>
<ul><li>a linha 2 passa a somar 1, um número ímpar;</li><li>a coluna 3 passa a somar 1, também ímpar.</li></ul>
<p>Nenhuma outra linha ou coluna mudou. O <b>cruzamento</b> da linha errada com a coluna errada aponta exatamente o bit trocado, e basta invertê-lo de volta. É por isso que esse método, além de detectar, <b>corrige</b> um bit trocado, sem pedir nada ao emissor.</p>`},
{t:"Como o CRC funciona",html:`
<p>O CRC parece assustador por causa da palavra “polinomial”, mas a mecânica é simples.</p>
<ol><li>Os dados D são tratados como um polinômio cujos coeficientes são só 0 e 1. Na prática, é a própria sequência de bits.</li>
<li>Emissor e receptor combinam um <b>gerador</b> G com r + 1 bits.</li>
<li>O emissor acrescenta r zeros a D e divide o resultado por G em <b>aritmética módulo 2</b>. Nessa aritmética, a “subtração” é um <b>XOR</b> (<i>exclusive OR</i>, “ou exclusivo”: 1 quando os bits são diferentes): bit igual dá 0, bit diferente dá 1, sem vai-um.</li>
<li>O resto R, de r bits, é transmitido junto com D.</li>
<li>O receptor divide D seguido de R por G. <b>Resto zero:</b> nenhum erro detectado. <b>Resto diferente de zero:</b> o quadro é descartado.</li></ol>
<p>A força do CRC está no que ele garante: detecta <b>todas as rajadas de erro com menos de r + 1 bits</b>, além de muitos outros padrões. A Ethernet usa um gerador de 33 bits, o CRC-32, definido na IEEE 802.3. O campo que leva o resultado no quadro chama-se <b>FCS</b>, de <i>Frame Check Sequence</i>.</p>`},
{t:"Exemplo 2.1.2: CRC",html:`
<p>Vamos fazer a conta com números pequenos: D = 101101 e G = 1011. Como G tem 4 bits, r = 3.</p>
<p>Primeiro, acrescentamos três zeros a D: 101101<b>000</b>. Depois, percorremos da esquerda para a direita: sempre que o bit da frente for 1, fazemos o XOR com 1011 naquela posição.</p>
<ul><li>O primeiro bit é 1: o XOR com 1011 zera os quatro primeiros bits e deixa 000001000.</li>
<li>Os próximos bits são 0 até a sexta posição, onde aparece um 1: novo XOR, que deixa 000000011.</li>
<li>Não há mais espaço para o gerador: o resto é <b>R = 011</b>.</li></ul>
<p>Transmite-se D seguido de R: <b>101101011</b>. O receptor divide isso por 1011 e obtém resto <b>000</b>: nenhum erro detectável. Se um bit for trocado no caminho, o resto deixa de ser 000, e o quadro é descartado.</p>`},
{t:"Por que o quadro “some”",html:`
<p>Juntando as peças: a Ethernet detecta erros, mas não confirma nem retransmite. Então, quando o FCS não confere, o receptor faz só duas coisas:</p>
<ul><li><b>descarta</b> o quadro;</li><li><b>incrementa o contador de CRC</b> da interface.</li></ul>
<p>O emissor <b>não</b> é avisado. Quem percebe a falta é uma camada de cima, como o TCP (Módulo 9), que retransmite, ou o próprio usuário, que vê lentidão.</p>
<p>Dois erros de interpretação aparecem sempre:</p>
<ul><li><b>“O CRC corrige erros.”</b> Não corrige: só detecta. Quem recupera é a retransmissão de uma camada de cima.</li>
<li><b>“Alguns erros de CRC não fazem mal.”</b> O número isolado diz pouco; o que importa é a tendência. Um contador que <b>cresce</b> indica um problema físico ativo: cabo, conector, transceptor, interferência ou duplex errado.</li></ul>`},
{t:"No campo",html:`
<p>No NOC, um alarme de “CRC crescente” numa porta de uplink é tratado como <b>problema físico até prova em contrário</b>. A sequência típica vai do mais barato ao mais caro:</p>
<ol><li>limpar os contadores;</li><li>observar se voltam a crescer;</li><li>trocar o cordão;</li><li>depois, o transceptor.</li></ol>
<p>No datacenter, nos enlaces de fibra, os erros de CRC costumam vir de <b>conectores sujos</b>. Por isso a limpeza dos conectores faz parte do procedimento padrão antes da troca de qualquer peça.</p>
<p>Repare como a aula inteira sustenta essa rotina: como o quadro com erro some sem aviso, o contador é a única evidência na camada de enlace; e como o CRC só detecta, a solução é sempre remover a causa física.</p>`}];
