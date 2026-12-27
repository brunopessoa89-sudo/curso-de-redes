/* Explicação do professor própria de cada recurso — Aula 9.6. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa junta as duas decisões do remetente: quando retransmitir (sinais de perda e temporizador) e quanto enviar (janela do receptor e o teto que ela impõe à vazão).</p>`,
anim:`<p><b>Temporizador passo a passo.</b> Informe as amostras de RTT e veja SRTT, RTTVAR e RTO depois de cada uma, com o mínimo da norma ou o do Linux. Compare com a ordem errada de cálculo e veja o efeito das expirações seguidas.</p>
<p><b>Perdas e ACKs duplicados.</b> Escolha quais segmentos se perdem e se há SACK. A ferramenta mostra os ACKs do receptor, se a retransmissão é rápida ou espera o temporizador e quantos RTTs a recuperação leva.</p>
<p><b>O que limita a vazão.</b> Informe a banda, o RTT, a janela e a velocidade de leitura da aplicação. Veja o teto de cada um, o BDP e a escala necessária.</p>`,
info:`<p>Consulta rápida: fórmulas do RTO, limites, sinais de perda e as contas de janela.</p>`,
sim:`<p>Chamados de lentidão e retransmissão. Escolha a melhor resposta.</p>`,
pratica:`<p>Os passos do Lab 9.3 sobre atraso e janela e os do Chamado A do Lab 9.4, com o que foi medido no Ubuntu, mais o controle de fluxo observado num PC com Windows.</p>`};
