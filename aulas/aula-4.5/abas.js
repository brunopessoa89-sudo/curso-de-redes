/* Explicação do professor própria de cada recurso — Aula 4.5. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa separa o que o roteador faz uma vez (montar a tabela) do que faz a cada pacote (procurar o prefixo mais longo). A leitura do <code>show ip route</code> liga os dois.</p>`,
anim:`<p><b>Para onde vai?</b> Escreva ou escolha uma tabela e um destino. A página compara os bits do destino com os de cada rota e mostra quais contêm o destino e qual vence. No desafio, responda antes de conferir.</p>
<p><b>Quem é instalado?</b> Aqui entram rotas candidatas, de várias fontes. A página monta a tabela como o roteador faz (métrica, depois AD) e diz por que cada candidata ficou de fora. Depois, encaminhe um destino pela tabela montada.</p>
<p><b>Leia a linha.</b> Cole uma linha do <code>show ip route</code> de um equipamento real ou do Packet Tracer e veja cada campo explicado.</p>`,
info:`<p>Consulte a tabela de distâncias e os códigos quando estiver lendo uma saída real. A ordem dos três níveis está no último quadro.</p>`,
sim:`<p>Cada situação descreve uma tabela ou um sintoma. Decida primeiro se os prefixos são iguais ou diferentes: isso diz qual regra vale.</p>`,
pratica:`<p>A prática é a leitura de tabelas do Lab 4.2, já testado no Packet Tracer 9.0.1. A configuração das rotas é o assunto da aula 4.6; aqui, o foco é prever o caminho antes do traceroute.</p>`};
