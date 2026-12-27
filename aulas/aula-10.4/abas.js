/* Explicação do professor própria de cada recurso — Aula 10.4. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa vai do caminho da mensagem às três defesas no DNS e ao suporte.</p>`,
anim:`<p><b>Ler um diálogo SMTP.</b> Cole o diálogo (do servidor de teste ou de um exemplo). A ferramenta separa o envelope do conteúdo e compara os domínios.</p>
<p><b>Avaliar o SPF.</b> Cole o registro e o IP de quem entrega. A ferramenta lê os mecanismos na ordem, conta as consultas e dá o resultado. O que depende de outra consulta DNS fica marcado.</p>
<p><b>Avaliar o DMARC.</b> Informe o <span class="mono">From:</span>, os resultados do SPF e do DKIM com os domínios verificados e o registro DMARC. A ferramenta confere o alinhamento e aplica a política.</p>`,
info:`<p>Consulta rápida: portas, registros e marcas.</p>`,
sim:`<p>Chamados reais de correio. Escolha a melhor resposta.</p>`,
pratica:`<p>Um servidor SMTP de teste no próprio PC, para ver o envelope e o cabeçalho separados; as consultas aos registros reais; e o chamado C do Lab 10.4.</p>`};
