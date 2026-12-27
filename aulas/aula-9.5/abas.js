/* Explicação do professor própria de cada recurso — Aula 9.5. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa segue a vida de uma conexão: o cabeçalho que a descreve, a abertura com as opções, a troca de dados e o encerramento com os estados de cada lado.</p>`,
anim:`<p><b>Numerar uma conexão.</b> Escolha os números iniciais, quantos bytes cada lado envia, o MSS, quem fecha e como o outro lado reage. A ferramenta escreve todos os segmentos, com flags, seq, ack e os estados dos dois lados depois de cada um.</p>
<p><b>Opções do SYN.</b> Informe o MTU, a versão do IP e o que cada lado anuncia e veja o MSS, o MSS efetivo, se a escala e o SACK valem e qual a maior janela possível.</p>
<p><b>Pedido de conexão sem resposta.</b> Escolha se a porta está aberta, fechada ou filtrada e os parâmetros de repetição do SYN, e veja quando cada SYN sai e quando o cliente desiste.</p>`,
info:`<p>Consulta rápida: campos e flags, opções do SYN, estados e os números que aparecem no diagnóstico.</p>`,
sim:`<p>Situações reais de abertura e encerramento de conexões. Escolha a melhor resposta.</p>`,
pratica:`<p>Os passos do Lab 9.1 sobre handshake, números e encerramento e os do Lab 9.2 sobre a porta filtrada, com o que foi medido no Ubuntu. Inclui também os estados de uma conexão observados num PC com Windows.</p>`};
