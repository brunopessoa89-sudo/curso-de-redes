/* Explicação do professor própria de cada recurso — Aula 3.6. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Leia o mapa da esquerda para a direita: o problema que o canal resolve, como os dois lados combinam, o que precisa ser igual e, por fim, como o tráfego se divide e como verificar.</p>`,
anim:`<p><b>Monte o canal.</b> Comece com active × passive e veja o Po1 subir. Depois teste as combinações que não formam canal, como passive × passive, LACP × PAgP e on × nada, e repare no que acontece com o STP em cada uma. Por fim, mude a configuração de uma porta só e derrube outra: compare a letra <code>s</code> com a <code>D</code>.</p>
<p><b>Fluxos.</b> No cenário do escritório, troque o método entre dst-ip e src-dst-ip e veja quantas portas trabalham. No cenário do backup, aumente as portas: o resultado não muda.</p>
<p><b>Leitura de linhas.</b> Diga o diagnóstico em voz alta antes de clicar.</p>`,
info:`<p>A matriz responde de uma vez à pergunta “esses dois modos formam canal?”. A segunda tabela é o roteiro de verificação, do comando mais usado ao mais específico.</p>`,
sim:`<p>Cada situação é um chamado. Antes de escolher, pergunte-se: o problema é de negociação, de configuração de uma porta ou da forma como o tráfego se divide?</p>`,
pratica:`<p>A atividade é o Lab 3.4 do curso: o uplink entre dois switches em LACP, com trunk sobre o canal e testes de falha.</p>
<p>Leia antes a nota E.8 do Apêndice E: ela mostra o que muda entre o Packet Tracer 9.0.1 e o 9.2.0.</p>`};
