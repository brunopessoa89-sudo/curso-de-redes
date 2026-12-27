/* Explicação do professor própria de cada recurso — Aula 9.4. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa parte da janela deslizante e separa as duas estratégias: o que cada uma faz com o ACK, com o pacote fora de ordem e com o temporizador. No fim, o limite da janela e o TCP.</p>`,
anim:`<p><b>GBN × SR com perdas escolhidas.</b> Escolha a janela, a quantidade de pacotes e quais dados ou ACKs se perdem. A ferramenta roda as duas estratégias no mesmo cenário e compara transmissões, descartes e buffer; a linha do tempo de cada uma fica logo abaixo.</p>
<p><b>Limite da janela.</b> Escolha os bits de sequência, a janela e a estratégia e repita o Exemplo 9.4.3: todos os ACKs se perdem, e o 0 antigo volta. Veja se o receptor o aceita como novo.</p>
<p><b>Perdas aleatórias.</b> Muitos pacotes, uma taxa de perda e várias janelas: veja quantas transmissões cada estratégia gasta por pacote útil e como isso cresce com a janela.</p>`,
info:`<p>Consulta rápida: a comparação das estratégias, os limites de janela, o TCP e os filtros de captura.</p>`,
sim:`<p>Situações com janelas e retransmissões. Escolha a melhor resposta.</p>`,
pratica:`<p>O desafio 3 da Trilha Python: Go-Back-N e repetição seletiva em código, executados num PC com Windows, com o resultado medido.</p>`};
