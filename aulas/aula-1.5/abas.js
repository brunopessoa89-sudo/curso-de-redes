/* Explicação do professor própria de cada recurso — Aula 1.5. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa separa duas perguntas que costumam ser confundidas: <b>quanto demora</b> e <b>quanto passa</b>.</p>
<ul><li><b>Quanto demora:</b> <i>Atraso no nó</i> é o ramo-mãe; <i>Transmissão</i> e <i>Propagação</i> detalham as duas parcelas que se calculam por fórmula, e <i>Intensidade</i> explica a parcela que varia, a fila.</li>
<li><b>Quanto passa:</b> <i>Vazão</i> e <i>Gargalo</i>. A ligação entre os dois lados é a intensidade: quando um trecho chega perto do seu limite, ele vira gargalo e, ao mesmo tempo, a fila faz o atraso crescer.</li>
<li><b>Como saber:</b> <i>Medição</i> liga cada ferramenta a uma das perguntas — o ping responde “quanto demora”; o teste de velocidade e o iperf3, “quanto passa”.</li></ul>
<p>O ramo <i>Erros comuns</i> mostra o que acontece quando as duas perguntas se misturam.</p>`,
anim:`<p><b>Calculadora.</b> As duas barras mostram a proporção de cada parcela no total. Use os botões dos exemplos e depois mude um valor de cada vez: só a taxa, só a distância, só o tamanho do pacote. Observe qual barra cresce em cada caso — é assim que se descobre qual parcela domina.</p>
<p><b>A fila ao vivo.</b> As barras são o tamanho da fila em cada instante; as vermelhas marcam instantes com perda. Comece pelos dois casos da aula e depois teste valores entre eles. Note que, perto do limite, a fila oscila muito mesmo sem perda: é o atraso variável que o usuário percebe. O buffer de 100 pacotes e o passo de 10 ms foram escolhidos só para a demonstração.</p>
<p><b>Onde está o gargalo.</b> Arraste cada trecho e observe qual fica destacado. Repare que aumentar um trecho que não é o gargalo não muda nada no resultado.</p>`,
info:`<p><b>Os quatro componentes.</b> Leia a coluna “depende de”: ela diz o que você precisa mudar para reduzir cada parcela. A coluna “ordem de grandeza” ajuda a descartar parcelas desprezíveis num cálculo rápido.</p>
<p><b>Intensidade de tráfego.</b> O termômetro vai de 0 a mais de 1. Posicione nele os dois casos do Exemplo 1.5.3 e leia o que a faixa diz sobre a fila. A nota do NOC mostra como esse termômetro aparece nos gráficos reais.</p>
<p><b>Da banda à taxa útil.</b> As barras ilustram só a ordem — banda ≥ vazão ≥ taxa útil —, não valores medidos.</p>
<p><b>Teste de velocidade × iperf3.</b> Compare as linhas “mede” e “bom para”: a escolha da ferramenta depende de qual trecho você quer medir.</p>`,
sim:`<p>Cada chamado traz uma reclamação de desempenho. Antes de escolher, pergunte qual componente do atraso ou qual trecho do caminho está em jogo. A correção mostra qual exemplo da aula resolve o caso.</p>`,
pratica:`<p>Esta atividade começa a sua linha de base: números da sua própria rede, com data e hora, para comparar com tudo o que vier depois no curso. Medir antes de ter um problema é o que permite reconhecer o problema quando ele aparecer.</p>
<p>Ao comparar os resultados, use a teoria para explicar as diferenças, e não só para registrá-las: por que o RTT ao gateway é tão menor? Por que o teste de velocidade e o iperf3 dão números diferentes?</p>
<p>A parte do iperf3 é opcional. Não instale programas só para esta atividade sem decidir antes.</p>`};
