/* Explicação do professor própria de cada recurso — Aula 2.1. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Leia o mapa em três blocos.</p>
<ul><li><b>O que a camada faz:</b> <i>Serviços</i> e <i>Não faz na Ethernet</i>. Os dois ramos juntos formam a tabela dos cinco serviços: o que entra num ramo não entra no outro.</li>
<li><b>Onde ela roda:</b> <i>Onde fica</i>. Ele liga o bloco anterior ao seguinte: o CRC está no hardware da placa.</li>
<li><b>Como ela percebe o erro:</b> <i>Paridade</i>, <i>Checksum</i> e <i>CRC</i>, do mais simples ao mais forte; <i>FCS</i> e <i>No campo</i> mostram onde o CRC aparece no quadro e no contador da interface.</li></ul>
<p>Siga o caminho <i>CRC</i> → <i>FCS</i> → <i>No campo</i>: é a cadeia que vai da conta ao chamado no NOC.</p>`,
anim:`<p><b>Grade de paridade.</b> Comece trocando um único bit e veja a linha e a coluna acenderem. Depois, troque dois bits na mesma linha e, em seguida, quatro bits nos cantos de um retângulo: observe quando as marcas deixam de apontar um único bit e quando desaparecem.</p>
<p><b>CRC passo a passo.</b> Com os valores da aula, avance um XOR por vez e compare com o Exemplo 2.1.2. No fim, troque um bit da transmissão e veja o resto mudar no receptor. Experimente também os dados dos exercícios.</p>
<p><b>Receptor e contador.</b> Envie alguns quadros íntegros e alguns corrompidos e observe qual contador sobe. Repare que nada volta ao emissor.</p>`,
info:`<p><b>Serviços.</b> Leia a última coluna: ela separa o que a Ethernet com fio faz do que fica para outras tecnologias ou para camadas de cima.</p>
<p><b>Formas de detectar erros.</b> Compare a coluna “onde é usado”: o método escolhido depende de onde a conta é feita, em software (checksum) ou em hardware (CRC).</p>
<p><b>Onde cada parte roda.</b> As duas colunas são complementares: tudo o que é por quadro está no hardware.</p>
<p><b>Sequência do NOC.</b> Use a lista na ordem, como roteiro, sem pular etapas.</p>`,
sim:`<p>Cada situação descreve um quadro, um contador ou uma decisão de campo. Escolha a resposta e leia a justificativa antes de passar para a próxima.</p>`,
pratica:`<p>Os exercícios repetem à mão o que a animação mostra. Faça primeiro no papel, com todos os XOR escritos, e só depois confira no simulador.</p>
<p>A Parte 3 não pede cálculo: pede a ordem de trabalho. Escreva-a como se fosse orientar um colega no plantão.</p>`};
