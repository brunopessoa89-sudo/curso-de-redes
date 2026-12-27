/* Explicação do professor própria de cada recurso — Aula 2.2. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa segue a ordem do raciocínio da aula.</p>
<ul><li><i>O problema</i> abre três caminhos de solução: <i>Divisão do canal</i>, <i>Acesso aleatório</i> e <i>Revezamento</i>. Compare a terceira linha de cada um: é o custo de cada escolha.</li>
<li>Do acesso aleatório sai o que a Ethernet usou: <i>CSMA/CD</i> e o seu <i>Recuo</i>.</li>
<li><i>Duplex</i> explica por que tudo isso ficou inativo na rede de hoje, e <i>Diagnóstico</i> transforma essa conclusão em leitura de contador.</li></ul>`,
anim:`<p><b>Barramento.</b> Comece com “A transmite sozinho” e veja o quadro chegar a todos. Depois, faça A e C transmitirem juntos várias vezes: o sorteio de K muda a cada rodada, e às vezes eles sorteiam o mesmo número e colidem de novo. Por fim, troque para a Ethernet comutada e repita: compare o terminal dos dois modos.</p>
<p><b>Calculadora do recuo.</b> Aumente n de 1 a 15 e observe a faixa de K dobrar e parar de crescer a partir de 10. Na 16ª colisão, o nó desiste. Troque a velocidade e veja só o tempo de bit mudar.</p>
<p><b>ALOHA.</b> Aumente N e observe a eficiência se aproximar do limite.</p>`,
info:`<p><b>Famílias.</b> Leia as colunas de vantagem e desvantagem lado a lado: cada família troca um problema por outro.</p>
<p><b>Half × full.</b> A última coluna é a que importa no NOC.</p>
<p><b>Tabela do recuo.</b> Os valores são contas da fórmula da aula a 100 Mb/s; a linha de n = 3 é a do Exemplo 2.2.1.</p>
<p><b>O que o contador diz.</b> Use como tabela de consulta: localize a situação da porta e leia a interpretação.</p>`,
sim:`<p>Cada situação mostra uma porta, um contador ou um equipamento. Antes de responder, pergunte-se primeiro: essa porta está em half ou em full-duplex?</p>`,
pratica:`<p>As Partes 1 e 2 treinam a fórmula; faça as contas no papel e confira nas calculadoras. A Parte 3 é a que você vai usar no trabalho: para cada porta, ligue o contador ao modo de duplex antes de concluir.</p>`};
