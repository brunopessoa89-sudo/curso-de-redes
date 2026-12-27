/* Explicação do professor própria de cada recurso — Aula 5.1. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa parte da pergunta "por que mudar?" e se abre em três direções: o que o cabeçalho ganhou e perdeu, o que mudou no funcionamento e como as duas versões convivem.</p>`,
anim:`<p><b>Monte o cabeçalho.</b> Altere os campos e veja os 40 bytes mudarem, em hexadecimal, e a leitura que o Wireshark faria. Valores fora do tamanho do campo são recusados. Use os modelos para comparar um ping, um TCP e um pacote fragmentado.</p>
<p><b>Para onde foi cada campo?</b> Clique num campo do cabeçalho IPv4 e veja o que aconteceu com ele no IPv6: ficou, mudou de nome, sumiu ou foi para um cabeçalho de extensão.</p>
<p><b>Atravesse o túnel.</b> Siga o ping do Exemplo 5.1.2 trecho a trecho. Mude o MTU do caminho para ver quanto sobra para o IPv6 e bloqueie o protocolo 41 para ver onde o pacote morre.</p>`,
info:`<p>Três quadros de consulta: os valores do próximo cabeçalho que mais aparecem, os números que o exame costuma cobrar e as mensagens ICMPv6 que não podem ser bloqueadas.</p>`,
sim:`<p>As situações vêm de quem opera redes com IPv6 ligado. Em cada uma, pergunte o que mudou em relação ao IPv4.</p>`,
pratica:`<p>A prática é o Lab 5.1, feito num Windows 11 real. Antes de capturar, preveja o "próximo cabeçalho" e o limite de saltos que vão aparecer, e depois confira no Monte o cabeçalho.</p>`};
