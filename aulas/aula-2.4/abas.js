/* Explicação do professor própria de cada recurso — Aula 2.4. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Os três primeiros ramos — <i>Endereço MAC</i>, <i>Formatos</i> e <i>Tipos</i> — tratam do endereço em si. Os ramos <i>ARP</i> e <i>Regra do gateway</i> mostram como ele é descoberto e usado.</p>
<p><i>Variações</i> e <i>Riscos</i> são os casos em que o ARP se comporta de um jeito inesperado. <i>Comandos</i> liga tudo à prática: é por eles que você enxerga os outros ramos num equipamento real.</p>`,
anim:`<p><b>Leitor de MAC.</b> Clique nos quatro exemplos do Exemplo 2.4.1 e observe os dois bits coloridos do primeiro byte. Depois, cole o MAC do seu gateway em qualquer formato.</p>
<p><b>ARP passo a passo.</b> Envie primeiro para B e acompanhe as duas tabelas. Envie de novo: agora ninguém pergunta, porque as entradas já existem. Teste também o gateway, um IP da LAN 1 que não está no cenário e um IP de outra rede. Por último, limpe as tabelas e repita.</p>
<p><b>show ip arp.</b> Clique em cada linha e compare a coluna Age das duas entradas.</p>`,
info:`<p><b>MAC e formatos.</b> Reconheça o mesmo endereço nas três formas da tabela.</p>
<p><b>Classificar pelo primeiro byte.</b> O bit em negrito é o que decide o tipo.</p>
<p><b>Os dois trechos.</b> Compare as duas linhas: as colunas de MAC mudam, a de IP não.</p>
<p><b>Comandos.</b> Use-a como consulta rápida na atividade prática.</p>`,
sim:`<p>As situações vêm do help desk, do NOC e da segurança. Antes de escolher, pergunte-se: o destino está na mesma rede ou em outra?</p>`,
pratica:`<p>A atividade usa a tabela ARP do seu próprio computador. O ponto central é o passo 2: explique, com a regra do gateway, por que o IP de um site nunca aparece na tabela.</p>
<p>O roteiro ainda não foi executado. Não publique MACs nem IPs da sua rede.</p>`};
