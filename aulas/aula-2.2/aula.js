/* Aula do professor — Aula 2.2. Uma seção por slide. Conteúdo baseado só na Aula 2.2 do curso v2.
   O serviço "controle de acesso ao meio" foi apresentado na Aula 2.1; aqui ele é desenvolvido, sem repetir a tabela de serviços. */
window.AULA=[
{t:"Colisão: normal ou erro?",html:`
<p>Na aula anterior, o controle de acesso ao meio apareceu com uma ressalva: na Ethernet, só em half-duplex. Agora vamos entender de onde vem essa ressalva.</p>
<p>As primeiras redes Ethernet dividiam um <b>único cabo</b> entre todos os computadores. Nesse cenário, colisões eram parte do funcionamento normal. Hoje, cada computador tem o seu próprio enlace com o switch. Essa mudança tem uma consequência prática que você vai usar no NOC: <b>colisão em rede moderna é sinal de erro</b>.</p>
<p>Ao final, você vai conseguir:</p>
<ul><li>descrever as três famílias de acesso múltiplo;</li><li>explicar o CSMA/CD (<i>Carrier Sense Multiple Access with Collision Detection</i>, acesso múltiplo com escuta da portadora e detecção de colisão) e o recuo exponencial;</li><li>diferenciar half-duplex e full-duplex;</li><li>concluir quando as colisões são normais e quando indicam um problema.</li></ul>
<p>O contador de colisões ainda aparece em todas as interfaces. Saber quando ele deveria ser zero é o que vai permitir diagnosticar um duplex errado na aula 2.6. As fórmulas de eficiência que aparecem no fim vão além do CCNA.</p>`},
{t:"Três famílias de acesso múltiplo",html:`
<p>O problema é simples de enunciar: quando vários nós dividem o mesmo meio, dois podem transmitir ao mesmo tempo, e os sinais se misturam. Isso é a <b>colisão</b>. As soluções se agrupam em três famílias.</p>
<ul><li><b>Divisão do canal.</b> Cada nó recebe uma fatia fixa: de tempo (TDM), de frequência (FDM) ou de código (CDMA). É justa e não tem colisões. O preço aparece quando poucos transmitem: as fatias dos que estão calados ficam vazias, e a capacidade é desperdiçada.</li>
<li><b>Acesso aleatório.</b> Quem tem algo a enviar tenta, e trata a colisão se ela acontecer: ALOHA (rede de rádio pioneira da Universidade do Havaí; o nome não é sigla), CSMA, CSMA/CD, CSMA/CA (<i>with Collision Avoidance</i>, com prevenção de colisão; é o do Wi-Fi). É eficiente com pouca carga, porque ninguém espera a sua vez à toa. Quando a carga sobe, as colisões aumentam.</li>
<li><b>Revezamento.</b> Os nós se alternam: um mestre consulta cada um (<i>polling</i>) ou uma ficha passa de nó em nó (<i>token</i>). Não há colisões, mas há espera pela vez, e o mestre ou a ficha viram pontos de falha.</li></ul>
<p>A Ethernet clássica escolheu o acesso aleatório. O próximo slide mostra como.</p>`},
{t:"CSMA/CD",html:`
<p>O CSMA/CD é o método da Ethernet clássica, em meio compartilhado. O nome descreve as regras:</p>
<ol><li><b>Escuta antes de transmitir</b> (<i>carrier sense</i>). Se o meio está ocupado, espera. É a regra da boa educação numa reunião: não comece a falar enquanto alguém fala.</li>
<li><b>Detecta a colisão enquanto transmite</b> (<i>collision detection</i>). Dois nós podem escutar o meio livre no mesmo instante e começar juntos. Ao perceber a mistura, o nó para e envia um sinal de reforço, o <i>jam</i>, para que todos percebam a colisão.</li>
<li><b>Recua</b> por um tempo aleatório e tenta de novo. O sorteio é o que evita que os dois voltem juntos e colidam outra vez.</li></ol>
<p>Repare no ponto fraco: detectar a colisão “enquanto transmite” só é possível se o nó consegue ouvir o meio ao mesmo tempo em que fala. Isso vai importar no slide sobre duplex.</p>`},
{t:"Half-duplex × full-duplex",html:`
<p>Há dois modos de usar um enlace.</p>
<ul><li><b>Half-duplex:</b> o equipamento transmite <b>ou</b> recebe, nunca os dois ao mesmo tempo. Como num rádio comunicador. Nesse modo, colisões são possíveis, e o CSMA/CD as trata.</li>
<li><b>Full-duplex:</b> o equipamento transmite <b>e</b> recebe ao mesmo tempo, porque cada sentido tem o seu caminho: pares de fios diferentes, fibras diferentes ou, em 1000BASE-T, os mesmos pares com os sinais separados nas pontas. Como numa ligação telefônica.</li></ul>
<p>Em full-duplex, as colisões <b>não existem</b>, por dois motivos que se somam: o enlace tem só dois nós, e cada sentido tem o seu próprio caminho. Não há meio compartilhado para disputar.</p>`},
{t:"A Ethernet de hoje",html:`
<p>A Ethernet de hoje é <b>comutada e full-duplex</b>: cada porta do switch liga um único equipamento. Cada computador tem o seu enlace exclusivo.</p>
<p>O CSMA/CD não foi apagado da norma: ele continua lá, mas <b>fica inativo</b> em full-duplex, porque não há o que disputar. E, nas velocidades de <b>10 Gb/s em diante</b>, a norma só define o full-duplex.</p>
<p>A consequência para o diagnóstico é direta: numa porta full-duplex, o contador de colisões deveria ficar em zero. Se ele cresce, a porta está trabalhando em half-duplex.</p>`},
{t:"Recuo exponencial binário",html:`
<p>Voltemos ao terceiro passo do CSMA/CD: recuar por um tempo aleatório. A regra é o <b>recuo exponencial binário</b>.</p>
<ul><li>Depois da <b>n-ésima colisão seguida</b> do mesmo quadro, o nó sorteia um número K entre 0 e 2ᵐ − 1, com m = mín(n, 10).</li>
<li>Ele espera K × 512 tempos de bit antes de tentar de novo.</li>
<li>Depois de <b>16 tentativas</b>, desiste do quadro.</li></ul>
<p>A ideia é elegante: na primeira colisão, a faixa é pequena (0 ou 1), e a espera é curta. Se as colisões se repetem, é sinal de disputa, e a faixa dobra a cada vez. Com mais números para sortear, a chance de dois nós escolherem o mesmo K cai. A partir da 10ª colisão, a faixa para de crescer.</p>`},
{t:"Colisão tardia",html:`
<p>Numa rede half-duplex bem dimensionada, toda colisão acontece nos primeiros <b>512 bits</b> (64 bytes) do quadro. Esse é o tempo que o sinal leva para ir ao ponto mais distante da rede e voltar. Depois disso, todos já ouviram o transmissor e respeitam o meio ocupado.</p>
<p>Uma colisão depois dos 512 bits é chamada de <b>tardia</b> (<i>late collision</i>). Ela indica um de dois problemas:</p>
<ul><li><b>cabo acima do comprimento máximo:</b> o sinal demora mais que o previsto para chegar à outra ponta;</li>
<li><b>duplex incompatível:</b> o outro lado está em full-duplex e transmite sem escutar. A aula 2.6 mostra como confirmar esse caso pelas duas pontas.</li></ul>`},
{t:"Exemplo 2.2.1: eficiência e recuo",html:`
<p>Este exemplo vai além do CCNA, mas mostra em números o que as regras significam.</p>
<p><b>ALOHA com intervalos.</b> Com N = 10 nós e cada um transmitindo com probabilidade p = 1/N = 0,1, a eficiência é N · p · (1 − p)^(N−1) = 10 × 0,1 × 0,9⁹ ≈ <b>0,39</b>. Com muitos nós, ela tende a 1/e ≈ <b>0,37</b>: no máximo 37% do tempo do canal carrega quadros com sucesso. O ALOHA puro, sem intervalos, chega no máximo a 1/(2e) ≈ 0,18. É por isso que escutar antes de transmitir, como faz o CSMA, foi um avanço.</p>
<p><b>CSMA/CD a 100 Mb/s.</b> 512 tempos de bit valem 512 ÷ 100.000.000 = 5,12 µs. Depois da 3ª colisão, m = 3, e K vai de 0 a 7. A espera máxima é 7 × 5,12 µs = <b>35,84 µs</b>.</p>`},
{t:"Erros comuns e campo",html:`
<p>Dois erros de interpretação aparecem com frequência.</p>
<ul><li><b>“Colisões indicam rede sobrecarregada.”</b> Em full-duplex não existem colisões. Se o contador cresce, há um sinal de que a porta está em half-duplex, não de excesso de tráfego.</li>
<li><b>“Switch e hub são parecidos.”</b> O hub repete tudo para todos, num único domínio de colisão. O switch separa cada porta.</li></ul>
<p>No campo, duas situações reais:</p>
<ul><li><b>Suporte e NOC:</b> um equipamento antigo, como uma impressora, um relógio de ponto ou uma máquina industrial, que só negocia 10 ou 100 Mb/s em half-duplex ainda aparece em redes reais. Nessas portas, algumas colisões são normais; nas outras, não.</li>
<li><b>Redes industriais e legadas:</b> hubs e repetidores ainda existem em alguns ambientes. Ao encontrar um, registre e planeje a troca.</li></ul>`}];
