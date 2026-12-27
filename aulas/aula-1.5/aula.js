/* Aula do professor — Aula 1.5. Uma seção por slide. Conteúdo baseado só na Aula 1.5 do curso v2. */
window.AULA=[
{t:"“A rede está lenta”",html:`
<p>“A rede está lenta.” Essa é a reclamação mais comum que você vai ouvir — e também a mais vaga. Lenta como? Demora para abrir uma página? O download não passa de certa velocidade? A videochamada engasga? Cada uma dessas frases aponta para uma causa diferente.</p>
<p>Esta aula dá as <b>grandezas</b> e as <b>contas</b> que transformam a reclamação num diagnóstico. Ao final, você vai conseguir:</p>
<ol><li>calcular os <b>quatro componentes do atraso</b>;</li>
<li>relacionar a <b>intensidade de tráfego</b> à fila e à perda;</li>
<li>diferenciar <b>banda</b>, <b>vazão</b> e <b>taxa útil</b>, e achar o <b>gargalo</b>;</li>
<li>escolher a ferramenta de medição certa: teste de velocidade ou iperf3.</li></ol>
<p>Por que tanta conta? Porque saber <b>qual componente domina</b> diz <b>qual solução funciona</b>. Veja dois exemplos que a aula dá:</p>
<ul><li>aumentar a banda <b>não resolve</b> um problema de propagação — se o atraso vem da distância, um enlace mais rápido quase não muda nada;</li>
<li>trocar o servidor <b>não resolve</b> um gargalo no acesso do cliente — se o limite está na ponta do usuário, o servidor mais potente do mundo não ajuda.</li></ul>
<p>Sem as contas, as pessoas gastam dinheiro na solução errada. Com elas, você explica para o gestor, com números, onde investir. É isso que transforma um técnico num profissional de redes.</p>
<p>Esta aula se relaciona com o tópico 1.2 do CCST. As ferramentas interativas da página — a calculadora de atrasos, a fila ao vivo e o gargalo — reproduzem os exemplos da aula; use-as junto com esta explicação.</p>
<div class="quadro"><b>Para levar desta parte:</b> “lenta” é vago. Medir e calcular mostram qual componente domina, e só então se escolhe a solução.</div>`},
{t:"Os quatro atrasos em cada nó",html:`
<p>Quando um pacote passa por um roteador, ele sofre quatro atrasos diferentes. Somados, dão o atraso naquele nó:</p>
<p style="text-align:center;font-size:20px"><b>d_nó = d_proc + d_fila + d_trans + d_prop</b></p>
<p>Vamos ver cada um com calma:</p>
<ul><li><b>Processamento (d_proc):</b> o tempo para o roteador verificar o cabeçalho e decidir a saída. É muito pequeno: da ordem de <b>microssegundos</b>.</li>
<li><b>Fila (d_fila):</b> o tempo que o pacote espera porque há outros na frente, aguardando o mesmo enlace. Depende do tráfego no momento e <b>varia de pacote a pacote</b>: pode ser zero, se a fila estiver vazia, ou chegar a <b>centenas de milissegundos</b>, se ela estiver cheia. É o componente mais imprevisível.</li>
<li><b>Transmissão (d_trans):</b> o tempo para colocar todos os bits do pacote no enlace. A fórmula é <b>L ÷ R</b> — o tamanho do pacote em bits (L) dividido pela taxa do enlace (R). Exemplo de grandeza: <b>12 µs</b> para um pacote de 1500 bytes a 1 Gb/s.</li>
<li><b>Propagação (d_prop):</b> o tempo que o sinal leva para atravessar o enlace. A fórmula é <b>d ÷ s</b> — a distância (d) dividida pela velocidade no meio (s). Em fibra e cobre, s ≈ 2 × 10⁸ m/s, o que dá cerca de <b>5 ms por 1.000 km</b>.</li></ul>
<p>Uma comparação ajuda a guardar. Imagine um pedágio numa estrada:</p>
<ul><li>o processamento é o tempo de o atendente olhar o carro;</li>
<li>a fila é a espera atrás dos outros carros;</li>
<li>a transmissão é o tempo de o carro inteiro passar pela cancela — um caminhão comprido demora mais que uma moto;</li>
<li>a propagação é a viagem de um pedágio até o próximo.</li></ul>
<p>O infográfico desta página traz a tabela com os quatro componentes, a fórmula, do que cada um depende e a ordem de grandeza típica.</p>
<div class="quadro"><b>Para levar desta parte:</b> processamento (µs), fila (0 a centenas de ms, variável), transmissão (L ÷ R), propagação (d ÷ s, ≈5 ms por 1.000 km).</div>`},
{t:"Transmissão ≠ propagação",html:`
<p>Esta é provavelmente a distinção mais importante da aula, e a que mais gente confunde. Então vamos devagar.</p>
<p><b>Transmissão</b> é o tempo para <b>pôr</b> todos os bits no enlace. Depende de duas coisas: do <b>tamanho</b> do pacote e da <b>taxa</b> do enlace. Um enlace mais rápido “empurra” os bits para dentro do fio mais depressa.</p>
<p><b>Propagação</b> é o tempo que <b>cada bit</b> leva para <b>atravessar</b> o enlace, de uma ponta à outra. Depende <b>só da distância e do meio</b>. Não importa se o enlace é de 1 Mb/s ou de 10 Gb/s: o sinal viaja na mesma velocidade, perto de 2 × 10⁸ m/s.</p>
<p>Vamos ao <b>Exemplo 1.5.1</b>:</p>
<ol><li>Um pacote de 1500 bytes tem 1500 × 8 = <b>12.000 bits</b>.</li>
<li>Num enlace de 100 Mb/s: d_trans = 12.000 ÷ 100.000.000 = <b>120 µs</b>.</li>
<li>Em 1.000 km de fibra: d_prop = 1.000.000 m ÷ (2 × 10⁸ m/s) = <b>5 ms</b>.</li></ol>
<p>Compare os dois números: 120 microssegundos contra 5 milissegundos. A propagação é cerca de 40 vezes maior. A leitura que a aula tira disso:</p>
<ul><li>num enlace longo, <b>a propagação domina</b>;</li>
<li>trocar 1 Gb/s por 10 Gb/s <b>quase não muda</b> o RTT (<i>Round-Trip Time</i>, tempo de ida e volta) de uma rota continental — você só encolhe uma parcela que já era pequena;</li>
<li>mas, num enlace de 1 Mb/s, o mesmo pacote leva <b>12 ms</b> só na transmissão — aí sim a banda faz diferença.</li></ul>
<p>E se houver vários enlaces? O <b>Exemplo 1.5.2</b> tem 3 enlaces de 10 Mb/s e 100 km cada, com pacote de 1500 B, sem fila nem processamento: transmissão 3 × 1,2 ms = 3,6 ms; propagação 3 × 0,5 ms = 1,5 ms; <b>total 5,1 ms</b>.</p>
<p>Use a calculadora da animação: os botões refazem esses três casos e a barra mostra qual parcela domina.</p>
<div class="quadro"><b>Para levar desta parte:</b> transmissão depende de tamanho e taxa; propagação, só de distância e meio. Em rotas longas domina a propagação, e mais banda quase não ajuda.</div>`},
{t:"Intensidade de tráfego",html:`
<p>Agora vamos entender a fila, o componente mais imprevisível do atraso. A ferramenta para isso é a <b>intensidade de tráfego</b>:</p>
<p style="text-align:center;font-size:20px"><b>intensidade = L · a ÷ R</b></p>
<p>Onde <b>L</b> é o tamanho dos pacotes em bits, <b>a</b> é a taxa média de chegada de pacotes por segundo e <b>R</b> é a taxa do enlace. Repare: L · a é quantos bits por segundo estão chegando; dividir por R compara isso com o que o enlace consegue mandar embora.</p>
<p>A leitura é simples:</p>
<ul><li><b>perto de 0:</b> a fila é pequena — chega muito menos do que sai;</li>
<li><b>perto de 1:</b> o atraso de fila <b>cresce muito</b>;</li>
<li><b>acima de 1:</b> chega mais do que sai. A fila cresce sem limite, o buffer enche e há <b>perda</b>.</li></ul>
<p>Veja o <b>Exemplo 1.5.3</b>, com pacotes de 12.000 bits num enlace de 10 Mb/s:</p>
<ul><li>600 pacotes/s: 600 × 12.000 = 7,2 Mb/s; 7,2 ÷ 10 = <b>0,72</b> → fila moderada;</li>
<li>900 pacotes/s: 900 × 12.000 = 10,8 Mb/s; 10,8 ÷ 10 = <b>1,08</b> → a fila cresce sem limite, e há perda.</li></ul>
<p>Uma pergunta natural: se a intensidade for 0,9, ou seja, abaixo de 1, por que a fila cresce tanto? Porque as chegadas são <b>aleatórias</b>. A média pode estar abaixo de 1, mas há momentos em que chegam mais pacotes do que saem. Quanto mais perto de 1, mais longos e frequentes esses momentos, e a fila não tem tempo de esvaziar entre um e outro.</p>
<p>A simulação de fila da animação mostra isso ao vivo. Experimente 600 e 900 pacotes/s, os casos da aula, e depois 800. No mundo real, o NOC vê o mesmo padrão: um gráfico de utilização com picos perto de 100% e um aumento de latência nos mesmos horários indicam fila no enlace.</p>
<div class="quadro"><b>Para levar desta parte:</b> intensidade = L·a ÷ R. Perto de 0: fila pequena; perto de 1: fila cresce muito; acima de 1: perda. Chegadas aleatórias fazem a fila crescer mesmo abaixo de 1.</div>`},
{t:"Banda, vazão e taxa útil",html:`
<p>Três palavras que parecem sinônimos, mas não são. Usá-las com precisão evita muita confusão.</p>
<ul><li><b>Banda</b> (largura de banda) ou <b>taxa nominal:</b> a capacidade do enlace — por exemplo, “1 Gb/s”. É o que está escrito no contrato ou na porta.</li>
<li><b>Vazão</b> (<i>throughput</i>): quanto <b>efetivamente passa</b> por unidade de tempo, medido numa transferência real.</li>
<li><b>Taxa útil</b> (<i>goodput</i>): a vazão só dos <b>dados da aplicação</b>, sem cabeçalhos e sem retransmissões.</li></ul>
<p>A relação entre elas é sempre: banda ≥ vazão ≥ taxa útil. A vazão não passa da capacidade, e a taxa útil é menor que a vazão porque parte do que passa são cabeçalhos (lembra do encapsulamento da Aula 1.2?) e pacotes repetidos.</p>
<p>Duas ideias completam essa parte:</p>
<p><b>A vazão fim a fim é limitada pelo gargalo.</b> Quando os dados atravessam vários trechos, a vazão de ponta a ponta é limitada pelo trecho de <b>menor taxa disponível</b> no caminho. Pense numa tubulação com um cano fino no meio: não adianta os outros canos serem largos, a água só passa no ritmo do mais fino.</p>
<p><b>RTT</b> (tempo de ida e volta): o tempo de um pacote ir e a resposta voltar. É o número que o comando <code>ping</code> mostra. O RTT inclui os atrasos dos dois sentidos — por isso a propagação conta em dobro.</p>
<p>Um alerta sobre unidades, que causa muitos chamados falsos: taxas de rede são em <b>bits por segundo</b> (b/s), e arquivos são medidos em <b>bytes</b> (B). Como 1 byte = 8 bits, um plano de 100 Mb/s leva pelo menos 8 segundos para baixar um arquivo de 100 MB.</p>
<div class="quadro"><b>Para levar desta parte:</b> banda (capacidade) ≥ vazão (o que passa) ≥ taxa útil (só os dados da aplicação). O gargalo limita a vazão fim a fim. RTT é ida e volta, o que o ping mostra.</div>`},
{t:"Achar o gargalo (Exemplo 1.5.4)",html:`
<p>Saber achar o gargalo é uma das habilidades mais úteis desta aula, porque diz <b>onde investir</b>. Vamos ao <b>Exemplo 1.5.4</b>.</p>
<p>O cenário tem três trechos:</p>
<ul><li>o servidor tem acesso de <b>1 Gb/s</b> (1000 Mb/s);</li>
<li>o núcleo da rede tem 10 Gb/s, mas está dividido entre 20 fluxos, então cada um tem <b>500 Mb/s</b>;</li>
<li>o cliente tem acesso de <b>100 Mb/s</b>.</li></ul>
<p>A vazão fim a fim é o mínimo dos três: mín(1000; 500; 100) = <b>100 Mb/s</b>. O gargalo é o <b>acesso do cliente</b>.</p>
<p>Agora, se o cliente passar a 1 Gb/s: mín(1000; 500; 1000) = <b>500 Mb/s</b>. Repare que o gargalo <b>mudou de lugar</b>: agora é a fatia do núcleo. Melhorar um trecho pode revelar o próximo gargalo.</p>
<p>E a conclusão mais importante: <b>aumentar o acesso do servidor não mudaria nada</b> em nenhum dos dois casos. O servidor nunca foi o trecho mais estreito. Esse é exatamente o tipo de investimento errado que a conta evita.</p>
<p>No interativo da animação, você pode mover os três controles e ver o trecho destacado em vermelho mudar. Experimente o botão “Servidor a 10 Gb/s”: a vazão continua em 100 Mb/s.</p>
<p>Na vida real, o mesmo raciocínio vale para um usuário que reclama de download lento: antes de culpar o servidor, verifique o acesso dele, o Wi-Fi dele e o enlace de saída da empresa. O gargalo costuma estar mais perto do que se imagina.</p>
<div class="quadro"><b>Para levar desta parte:</b> vazão = mín(trechos). Melhorar um trecho que não é o gargalo não muda nada; melhorar o gargalo pode revelar o próximo.</div>`},
{t:"Teste de velocidade × iperf3",html:`
<p>Para medir vazão, você tem dois tipos de ferramenta, e cada uma responde a uma pergunta diferente.</p>
<p><b>Teste de velocidade</b> (os sites e aplicativos que você conhece):</p>
<ul><li><b>o que mede:</b> a vazão até um servidor do provedor do teste, pela Internet;</li>
<li><b>bom para:</b> verificar o serviço contratado com o provedor;</li>
<li><b>limitação:</b> o resultado depende do servidor escolhido e do caminho até ele.</li></ul>
<p><b>iperf3</b>:</p>
<ul><li><b>o que mede:</b> a vazão entre <b>dois pontos que você escolhe</b>;</li>
<li><b>bom para:</b> medir um trecho específico — por exemplo, a WAN entre a matriz e uma filial;</li>
<li><b>limitação:</b> exige rodar o servidor (<code>iperf3 -s</code>) na outra ponta.</li></ul>
<p>A diferença parece pequena, mas muda o diagnóstico. Imagine a cena, comum em empresas: o teste de velocidade deu 500 Mb/s, e mesmo assim o sistema da matriz, acessado pela WAN, está lento. Contradição? Não. O teste mediu <b>outro caminho</b> — até um servidor na Internet — e não o caminho até a matriz. A resposta certa é medir o trecho certo, com iperf3 entre a filial e a matriz.</p>
<p>A aula resume isso numa frase de aplicação profissional: um “speed test” bom e uma aplicação lenta, ao mesmo tempo, mandam medir o trecho certo com iperf3.</p>
<p>Na atividade prática desta página você compara o <code>ping</code> ao seu roteador com o <code>ping</code> a um site, faz um teste de velocidade e, se quiser, um iperf3 entre dois aparelhos seus.</p>
<div class="quadro"><b>Para levar desta parte:</b> speed test mede até um servidor do teste (bom para conferir o contrato); iperf3 mede entre dois pontos escolhidos (bom para um trecho específico).</div>`},
{t:"Erros comuns",html:`
<p>Vamos fechar com os quatro erros de interpretação que a aula destaca — todos aparecem em chamados reais.</p>
<p><b>1. Confundir bits e bytes.</b> Taxas de rede são em bits por segundo (b/s); arquivos, em bytes (B). 1 byte = 8 bits. O usuário que contratou “100 mega” e espera baixar 100 MB em 1 segundo vai se decepcionar: são pelo menos 8 segundos.</p>
<p><b>2. “Mais banda reduz o RTT.”</b> Reduz a transmissão e, quando há fila, a espera. Mas em rotas longas a propagação domina, e ela não depende da banda. A aula traz uma consequência forte disso, do mundo dos provedores: a latência entre duas cidades tem um <b>piso</b> definido pela propagação na rota de fibra. Nenhum aumento de capacidade baixa desse piso.</p>
<p><b>3. “O teste de velocidade deu 500 Mb/s, então a WAN corporativa está boa.”</b> O teste mediu outro caminho. Para a WAN, meça a WAN.</p>
<p><b>4. “Enlace a 80% de média está ótimo.”</b> Em média, talvez. Mas a média esconde os picos, e nos picos a intensidade passa de 1 — gerando fila e perda. Planeje com folga.</p>
<p>Recapitulando a aula:</p>
<ol><li>O atraso em cada nó tem quatro componentes: processamento, fila, transmissão e propagação.</li>
<li>Transmissão depende de tamanho e taxa; propagação, de distância e meio.</li>
<li>A intensidade de tráfego (L·a ÷ R) diz quando a fila cresce e quando há perda.</li>
<li>A vazão fim a fim é limitada pelo gargalo; ache-o antes de investir.</li>
<li>Meça o caminho certo: speed test para o contrato, iperf3 para um trecho.</li></ol>
<p>Agora resolva os chamados da simulação e o questionário. As fontes da aula são a ITU-T Y.1540, as RFCs 7679, 2681 e 7680 do grupo IPPM (<i>IP Performance Metrics</i>, métricas de desempenho do IP) do IETF e a documentação do iperf3.</p>
<div class="quadro"><b>Para levar desta parte:</b> bits ≠ bytes; banda não baixa o piso da propagação; meça o caminho certo; a média esconde os picos.</div>`}];
