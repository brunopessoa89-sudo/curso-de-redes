/* Explicação do professor própria de cada recurso — Aula 3.2. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O centro é o trunk. Três ramos dizem <i>o que viaja</i> (etiqueta, nativa, lista permitida); três dizem <i>como a porta chega lá</i> (modo, DTP, encapsulamento); o último, <i>Verificar</i>, junta tudo nos quatro blocos do comando.</p>`,
anim:`<p><b>Simulador do enlace SW1–SW2.</b> Comece por um cenário pronto e, antes de testar, diga qual VLAN vai falhar e em qual bloco do <code>show interfaces trunk</code> ela vai sumir. Depois mude uma coisa de cada vez:</p>
<ul><li>os modos das duas pontas, para conferir a tabela do DTP (inclua o <code>nonegotiate</code>);</li>
<li>o modelo do SW1 para 3560, com e sem <code>encapsulation dot1q</code>;</li>
<li>a nativa de um lado só;</li>
<li>a lista permitida com e sem <code>add</code>.</li></ul>
<p><b>Montador da etiqueta.</b> Escreva a etiqueta em hexadecimal à mão primeiro e só depois confira.</p>`,
info:`<p><b>Tabela do DTP.</b> Leia pela linha do seu lado e pela coluna do vizinho.</p>
<p><b>Comandos.</b> A coluna da direita diz o que muda no <code>show interfaces trunk</code>.</p>`,
sim:`<p>Para cada situação, decida primeiro se o problema está na negociação (o trunk não subiu) ou no que o trunk carrega (subiu, mas a VLAN não passa).</p>`,
pratica:`<p>A atividade continua a da aula 3.1: os mesmos switches, agora ligados por trunk. Cada passo tem um teste de ping que prova o resultado.</p>
<p>O roteiro ainda não foi executado nesta página.</p>`};
