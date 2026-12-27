/* Aula do professor — Aula 1.4. Uma seção por slide. Conteúdo baseado só na Aula 1.4 do curso v2. */
window.AULA=[
{t:"A pergunta da aula",html:`
<p>Vamos começar com uma pergunta que parece simples, mas que explica boa parte do comportamento da Internet: <b>por que a Internet divide tudo em pacotes, em vez de reservar uma linha para cada conversa, como a telefonia fazia?</b></p>
<p>Pense na telefonia tradicional. Quando você ligava para alguém, a rede montava um caminho exclusivo entre os dois telefones e o mantinha reservado durante toda a ligação, mesmo enquanto as duas pessoas ficavam em silêncio. A Internet faz outra coisa: corta a mensagem em pedaços, os pacotes, e manda cada um pela rede, compartilhando os enlaces com todo mundo.</p>
<p>Essas são as duas grandes formas de construir o “núcleo” de uma rede — a parte do meio, por onde os dados atravessam: a <b>comutação de circuitos</b> e a <b>comutação de pacotes</b>. Nesta aula você vai aprender a:</p>
<ol><li>explicar o <b>armazenar e repassar</b>, a regra de funcionamento de cada roteador;</li>
<li>comparar pacotes e circuitos com um <b>argumento numérico</b>, e não só com opinião;</li>
<li>descrever a Internet como uma <b>rede de provedores</b> que se interligam.</li></ol>
<p>Por que isso importa para quem vai cuidar de redes? Porque a escolha da comutação de pacotes tem consequências diretas: é ela que explica por que existem <b>filas</b>, <b>atraso variável</b> e <b>perda</b>. Esses são os temas da próxima aula, a 1.5, e de boa parte do troubleshooting que você vai fazer ao longo da carreira. Quando um usuário reclamar que “a rede às vezes fica lenta”, você vai entender que isso é uma consequência natural do modelo — e vai saber medir quando passa do normal.</p>
<p>Este assunto não aparece como tópico explícito nos exames, mas sustenta todos os temas de desempenho e de roteamento. É uma base conceitual.</p>
<div class="quadro"><b>Para levar desta parte:</b> há duas formas de construir o núcleo: circuitos (reserva) e pacotes (compartilhamento). A Internet escolheu pacotes, e isso explica filas, atraso variável e perda.</div>`},
{t:"Comutação de pacotes",html:`
<p>Vamos entender como a comutação de pacotes funciona, passo a passo.</p>
<p><b>Primeiro, a divisão.</b> A mensagem — um arquivo, uma página, um vídeo — é dividida em <b>pacotes</b>. Cada pacote leva junto as informações necessárias para chegar ao destino e viaja <b>de forma independente</b> pela rede.</p>
<p><b>Segundo, o armazenar e repassar</b> (em inglês, <i>store-and-forward</i>). Cada roteador do caminho faz sempre a mesma coisa:</p>
<ol><li><b>recebe o pacote inteiro</b> — não começa a reenviar enquanto o último bit não chegou;</li>
<li>consulta a sua <b>tabela de repasse</b>, que diz por qual saída mandar cada destino;</li>
<li><b>transmite</b> o pacote pela saída escolhida.</li></ol>
<p>Uma comparação útil é uma agência de correio no caminho de uma encomenda: ela recebe o pacote completo, lê o endereço, consulta para onde mandar e despacha. Não dá para despachar meia caixa.</p>
<p><b>Terceiro, o compartilhamento.</b> Os enlaces são <b>compartilhados sob demanda</b>. Quem tem dados para enviar transmite; quem está em silêncio <b>não consome nada</b>. Esse modo de dividir o enlace tem nome: <b>multiplexação estatística</b>. “Estatística” porque a rede aposta que nem todo mundo vai transmitir ao mesmo tempo — e, como você vai ver no Exemplo 1.4.1, essa aposta costuma dar muito certo.</p>
<p>Qual é o lado ruim? Se, num determinado momento, chegarem mais pacotes do que o enlace consegue transmitir, eles precisam esperar numa <b>fila</b>. E, se a fila encher, pacotes são descartados. É daí que vêm o atraso variável e a perda.</p>
<p>Na animação “armazenar e repassar” desta página, você pode ver cada roteador enchendo o buffer com o pacote inteiro antes de começar a transmitir no enlace seguinte.</p>
<div class="quadro"><b>Para levar desta parte:</b> pacotes independentes; cada roteador recebe o pacote inteiro, consulta a tabela de repasse e transmite; enlaces compartilhados sob demanda (multiplexação estatística).</div>`},
{t:"Comutação de circuitos",html:`
<p>Agora o outro modelo. Na <b>comutação de circuitos</b>, antes de transmitir qualquer dado, a rede <b>reserva recursos em todo o caminho</b> entre as duas pontas. Só depois de montado o circuito a conversa começa.</p>
<p>Como a rede divide um enlace entre vários circuitos? De duas formas:</p>
<ul><li><b>FDM (<i>Frequency Division Multiplexing</i>) — divisão de frequência:</b> cada circuito recebe uma faixa de frequências do enlace, como cada estação de rádio tem a sua frequência.</li>
<li><b>TDM (<i>Time Division Multiplexing</i>) — divisão de tempo:</b> o tempo é cortado em fatias, e cada circuito tem direito a fatias fixas, em rodízio.</li></ul>
<p>A grande vantagem: a banda fica <b>garantida</b> durante toda a conversa. Não há disputa, não há fila, o atraso é previsível.</p>
<p>A grande desvantagem: a banda reservada continua reservada <b>mesmo nos silêncios</b>, e nesses momentos ela é <b>desperdiçada</b>. Numa ligação telefônica, as pessoas passam boa parte do tempo ouvindo ou pensando; o circuito fica lá, ocupado, sem transportar nada. Ninguém mais pode usar aquela capacidade.</p>
<p>Na simulação ao vivo da animação desta página, o gráfico dos circuitos mostra isso visualmente: a área clara é a banda reservada, e só um pedacinho dela é usado de fato. O resto é desperdício.</p>
<p>Então a comparação fica assim: circuitos dão <b>garantia</b>, mas desperdiçam nos silêncios; pacotes <b>aproveitam</b> melhor o enlace, mas podem formar fila. Qual compensa mais? Para responder com seriedade, precisamos de números — e é isso que vem a seguir.</p>
<div class="quadro"><b>Para levar desta parte:</b> circuito = reserva prévia (FDM ou TDM) em todo o caminho; banda garantida, mas desperdiçada nos silêncios.</div>`},
{t:"A conta que decide (Exemplo 1.4.1)",html:`
<p>Vamos fazer a comparação com uma conta, como a aula propõe. O cenário é este:</p>
<ul><li>um enlace de <b>10 Mb/s</b>;</li>
<li>cada usuário precisa de <b>1 Mb/s</b> quando está ativo;</li>
<li>cada usuário fica ativo só <b>10% do tempo</b>, de forma independente dos outros.</li></ul>
<p><b>Com circuitos:</b> cada usuário reserva 1 Mb/s o tempo todo, esteja falando ou não. Então cabem 10 Mb/s ÷ 1 Mb/s = <b>10 usuários</b>. O décimo primeiro é recusado.</p>
<p><b>Com pacotes e 20 usuários:</b> agora ninguém reserva nada. Vamos raciocinar:</p>
<ol><li>em média, 20 × 0,1 = <b>2 usuários</b> estão ativos ao mesmo tempo;</li>
<li>o enlace só satura se <b>mais de 10</b> estiverem ativos juntos;</li>
<li>a chance disso, calculada pela distribuição binomial (n = 20, p = 0,1), é de cerca de <b>7 × 10⁻⁷</b> — menos de uma em um milhão.</li></ol>
<p>A distribuição binomial é a ferramenta matemática que conta “quantos de n eventos independentes acontecem”, quando cada um tem a mesma probabilidade p. Você não precisa saber fazer essa conta à mão; o importante é entender o resultado: ter 11 ou mais usuários ativos ao mesmo tempo, quando cada um só fala 10% do tempo, é extremamente raro.</p>
<p><b>A leitura:</b> a comutação de pacotes atende o <b>dobro de usuários</b> e quase nunca satura. O preço é que, nos raros momentos de pico, forma-se fila.</p>
<p>Na simulação ao vivo desta página você pode mudar o número de usuários. Com 20, as barras vermelhas (instantes com mais de 10 ativos) quase nunca aparecem. Aumente para 30 ou 35 e veja a chance subir — a tabela do infográfico mostra os valores calculados com a mesma conta. A multiplexação estatística funciona enquanto os picos simultâneos forem raros.</p>
<div class="quadro"><b>Para levar desta parte:</b> circuitos: 10 usuários. Pacotes: 20 usuários, com chance de saturar ≈ 7 × 10⁻⁷. Pacotes aproveitam melhor o enlace; o preço é a fila nos picos raros.</div>`},
{t:"O custo do armazenar e repassar",html:`
<p>O armazenar e repassar tem um custo de tempo, e vale entendê-lo com calma.</p>
<p>Lembre a regra: cada roteador <b>só começa a transmitir depois de receber o pacote inteiro</b>. Então, se o caminho tem vários enlaces, o pacote precisa ser “colocado no fio” inteiro em cada um deles, um depois do outro.</p>
<p>Quanto tempo leva para colocar um pacote no fio? Depende do tamanho do pacote e da taxa do enlace. Um pacote de <b>L</b> bits, num enlace de taxa <b>R</b> bits por segundo, leva <b>L/R</b> segundos para ser transmitido. Com <b>N</b> enlaces de mesma taxa, o total é:</p>
<p style="text-align:center;font-size:20px"><b>N · L / R</b></p>
<p>Atenção: essa conta deixa de fora a propagação (o tempo de o sinal atravessar a distância) e as filas, que você estuda na Aula 1.5. É só o custo do armazenar e repassar.</p>
<p>Vamos ao <b>Exemplo 1.4.2</b>. Um pacote de 1500 bytes atravessa 3 enlaces de 10 Mb/s.</p>
<ol><li>Primeiro, converta para bits: 1500 bytes × 8 = <b>12.000 bits</b>. (Lembre: 1 byte = 8 bits.)</li>
<li>Tempo em cada enlace: 12.000 ÷ 10.000.000 = <b>1,2 ms</b>.</li>
<li>Total com 3 enlaces: 3 × 1,2 ms = <b>3,6 ms</b>.</li></ol>
<p>Na animação desta página você pode mudar os valores. Experimente subir a taxa para 100 Mb/s: o tempo cai para 0,36 ms — dez vezes a taxa, um décimo do tempo. E experimente aumentar o número de enlaces: o tempo cresce na mesma proporção.</p>
<div class="quadro"><b>Para levar desta parte:</b> com N enlaces de taxa R, um pacote de L bits leva N·L/R (sem propagação e filas). Exemplo 1.4.2: 3 × 1,2 ms = 3,6 ms.</div>`},
{t:"A rede de redes",html:`
<p>Na Aula 1.1 você viu que a Internet é uma “rede de redes”. Agora vamos ver como essas redes se organizam.</p>
<p>Pense numa hierarquia, como a do desenho interativo desta página:</p>
<ul><li><b>Provedores de acesso</b> ligam os clientes — residências e empresas. É o provedor que você contrata em casa.</li>
<li>Os provedores de acesso se ligam a <b>provedores regionais</b>.</li>
<li>Os regionais, por sua vez, se ligam a <b>provedores globais</b>.</li></ul>
<p>Em cada degrau, o provedor menor <b>compra trânsito</b> do maior. <b>Trânsito</b> quer dizer: “eu te pago para você levar o meu tráfego para qualquer lugar da Internet”.</p>
<p>Mas nem tudo passa pelo topo. Provedores de porte parecido muitas vezes trocam tráfego <b>diretamente</b>, por meio do <b>peering</b>. No peering, duas redes combinam trocar apenas o tráfego dos próprios clientes, normalmente sem pagamento. Faz sentido: se os clientes de dois provedores conversam muito entre si, por que pagar alguém no meio?</p>
<p>Onde esses encontros acontecem? Muitas vezes em <b>pontos de troca de tráfego</b>, os <b>IXPs</b> (<i>Internet Exchange Point</i>, ponto de troca de tráfego): locais onde muitas redes se conectam para fazer peering. No Brasil, o <b>IX.br</b>, operado pelo NIC.br (Núcleo de Informação e Coordenação do Ponto BR), mantém pontos de troca em várias cidades.</p>
<p>Há ainda os grandes <b>provedores de conteúdo</b> — as empresas de vídeo, busca e redes sociais. Eles mantêm redes próprias e se ligam diretamente a muitos provedores e IXPs, para ficar perto dos usuários.</p>
<p>Na prática profissional, a decisão de fazer peering num IXP, em vez de pagar trânsito, reduz custo e latência para os destinos que estão lá. Ela é tomada pela engenharia de backbone, com dados de tráfego.</p>
<div class="quadro"><b>Para levar desta parte:</b> acesso → regional → global, comprando trânsito. Redes de porte parecido, ou com muito tráfego entre si, fazem peering, muitas vezes em IXPs (IX.br no Brasil). Provedores de conteúdo têm redes próprias.</div>`},
{t:"Quando os circuitos ainda fazem sentido",html:`
<p>Depois de tudo isso, você pode estar pensando que a comutação de circuitos é coisa do passado. Não é bem assim.</p>
<p>Os circuitos fazem sentido em um tipo específico de tráfego: <b>constante</b> e com <b>exigência de garantia</b>. Quando um fluxo usa sempre a mesma banda e não pode sofrer atraso variável, reservar recursos é justamente o que se quer — o “desperdício” deixa de existir, porque não há silêncios.</p>
<p>Exemplos que seguem essa lógica:</p>
<ul><li>a <b>voz tradicional</b>, da telefonia;</li>
<li>os <b>enlaces dedicados</b>: os circuitos E1/T1 e as linhas privadas, que as empresas contratam para ligar dois pontos com capacidade fixa.</li></ul>
<p>Na rede corporativa, uma combinação ainda encontrada é: um <b>enlace dedicado ponto a ponto</b> (um circuito) para a voz, e um <b>acesso à Internet compartilhado</b> para os dados. Cada tipo de tráfego no modelo que lhe serve melhor.</p>
<p>E na própria Internet, que é de pacotes? Quando é preciso algo parecido com garantia, ela usa outros mecanismos: <b>QoS</b> (qualidade de serviço), que dá prioridade a certos tráfegos, e <b>engenharia de tráfego</b>, que controla por onde os fluxos passam. Você estuda esses assuntos nos Módulos 6 e 8.</p>
<div class="quadro"><b>Para levar desta parte:</b> circuitos servem para tráfego constante com exigência de garantia (voz tradicional, E1/T1, linhas privadas). Na Internet, garantias parecidas vêm de QoS e engenharia de tráfego.</div>`},
{t:"Erros comuns",html:`
<p>Para fechar, dois erros de interpretação que aparecem bastante.</p>
<p><b>1. “Comutação de pacotes é sempre melhor.”</b> Ela é melhor para tráfego em <b>rajadas</b> — que fica um tempo calado e depois manda muito de uma vez. E a maior parte do tráfego de dados é assim: você abre uma página, lê por um minuto, abre outra. Mas, para tráfego <b>constante</b> com exigência <b>rígida</b> de atraso, a reserva tem vantagem. Não existe modelo melhor em tudo; existe o modelo certo para cada tipo de tráfego.</p>
<p><b>2. “Peering e trânsito são a mesma coisa.”</b> Não são. No <b>trânsito</b>, um provedor <b>vende</b> acesso à Internet inteira. No <b>peering</b>, duas redes trocam <b>apenas</b> o tráfego dos próprios clientes, normalmente sem pagamento. Se o provedor A faz peering com o B, os clientes de A chegam aos clientes de B por ali — mas A não chega ao resto da Internet através de B.</p>
<p>Recapitulando a aula inteira em quatro frases:</p>
<ol><li>A Internet usa comutação de pacotes: cada roteador armazena e repassa, e os enlaces são compartilhados sob demanda.</li>
<li>A comutação de circuitos reserva o caminho e garante a banda, mas desperdiça nos silêncios.</li>
<li>Com tráfego em rajadas, os pacotes atendem muito mais usuários (Exemplo 1.4.1); o preço são filas nos picos.</li>
<li>A Internet é uma hierarquia de provedores ligados por trânsito e por peering.</li></ol>
<p>Agora faça as decisões de engenharia da simulação e o questionário. Na atividade prática, um <code>tracert</code> vai mostrar os provedores de verdade no caminho até um site.</p>
<div class="quadro"><b>Para levar desta parte:</b> pacotes são melhores para rajadas, circuitos para tráfego constante com garantia. Trânsito vende a Internet inteira; peering troca só o tráfego dos clientes.</div>`}];
