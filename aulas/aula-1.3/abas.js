/* Explicação do professor própria de cada recurso — Aula 1.3. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Os ramos se agrupam pelas decisões que um projeto de cabeamento exige, na ordem em que você as toma.</p>
<ul><li><b>Qual meio?</b> <i>Par trançado</i> ou <i>Fibra</i>. A escolha vem da distância e da taxa; os dois ramos são alternativas, não etapas.</li>
<li><b>Como ligar o meio ao equipamento?</b> No cobre, a <i>Pinagem</i>; na fibra, <i>Conectores</i> e <i>Transceptores</i>. Repare que o transceptor amarra os dois lados: ele precisa combinar com a fibra e com a porta.</li>
<li><b>Por onde o equipamento é acessado e alimentado?</b> <i>Portas</i> e <i>PoE</i>. O PoE só existe no ramo do par trançado: é uma consequência da escolha do cobre.</li>
<li><b>E fora do prédio?</b> <i>Acesso</i> fecha o mapa: as mesmas perguntas (meio, distância, compartilhamento) aplicadas à ligação com o provedor.</li></ul>`,
anim:`<p><b>Escolha o meio físico.</b> Mova a distância, escolha a taxa e marque se precisa de PoE. A resposta muda nos limites que a aula estabelece; tente achar esses pontos de virada arrastando devagar. Quando a página disser que não é possível, leia o motivo: ele aponta qual requisito entrou em conflito.</p>
<p><b>Por que a multimodo alcança menos.</b> Cada traço é um modo de luz. Os rastros mostram que caminhos diferentes chegam em momentos diferentes: é isso que espalha o pulso. Depois troque para “Monomodo” e compare: um único caminho, sem esse espalhamento. O desenho não está em escala.</p>
<p><b>Orçamento de potência do PoE.</b> Escolha quantos aparelhos e quanto cada um ocupa na porta. Cada quadradinho é uma porta do switch: verde recebe energia, vermelho ficou sem energia porque o orçamento acabou. Compare 15 W e 30 W com o mesmo número de aparelhos e veja quantos deixam de caber.</p>`,
info:`<p><b>PoE: na porta × no aparelho.</b> Para cada norma há duas barras: a de cima é o que a porta entrega; a de baixo, o que chega garantido ao aparelho. A diferença entre elas é perda no cabo. Para escolher a norma, olhe a barra de baixo; para somar o orçamento, a de cima.</p>
<p><b>Cobre: categoria × taxa × distância.</b> Cruze a linha da categoria com a coluna da taxa. Um traço significa que a categoria não é especificada para aquela taxa; um valor menor que 100 m é um limite que você precisa respeitar.</p>
<p><b>Fibra: multimodo × monomodo.</b> Compare os dois quadros linha a linha: núcleo, fonte de luz, alcance e uso típico. O alcance depende do tipo de fibra e do transceptor juntos.</p>
<p><b>Redes de acesso.</b> A coluna que mais importa para o diagnóstico é “dedicada ou compartilhada”: ela explica por que a velocidade de alguns acessos varia com o horário.</p>`,
sim:`<p>Cada chamado traz um sintoma físico. Escolha a causa mais provável ou a melhor ação, pensando primeiro no que pode ser visto ou medido na camada física. A correção indica de qual erro comum ou exemplo da aula o caso saiu.</p>`,
pratica:`<p>Este laboratório treina o hábito central da aula: conferir o estado físico do link antes de culpar a configuração. Você vai ler, na CLI do switch, o estado da porta, a velocidade e o duplex negociados e os contadores de erro.</p>
<p>A falha simulada com <code>shutdown</code> mostra como o equipamento distingue uma porta desligada por configuração de um link sem sinal — uma leitura que será aprofundada na Aula 1.7.</p>
<p>O roteiro ainda não foi executado. Anote o que vir em cada passo, mesmo que pareça óbvio.</p>`};
