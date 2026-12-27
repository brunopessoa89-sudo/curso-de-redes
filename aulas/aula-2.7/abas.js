/* Explicação do professor própria de cada recurso — Aula 2.7. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa começa pelo mecanismo comum, <i>Mensagem</i>. Depois abre nos dois protocolos, <i>CDP</i> e <i>LLDP</i>, e no uso que os une, <i>Telefonia</i>.</p>
<p>Os quatro ramos de baixo são o uso profissional: os <i>Comandos</i> produzem a informação, e ela serve para <i>Validar a documentação</i>, para o <i>Diagnóstico</i> e para decisões de <i>Segurança</i>.</p>`,
anim:`<p><b>Simulador.</b> Comece com as tabelas vazias e avance o tempo de 30 em 30 segundos:</p>
<ul><li>observe quando cada vizinho aparece no CDP, que fala a cada 60 s;</li>
<li>ligue o LLDP no SW1 e veja o roteador do cliente aparecer, porque ele só fala LLDP;</li>
<li>aplique o Exemplo 2.7.3 e avance 3 minutos: a entrada do cliente vence;</li>
<li>marque o defeito na fibra e compare a visão do SW1 com a do SW2.</li></ul>
<p><b>Validar a documentação.</b> Classifique as três linhas antes de conferir.</p>
<p><b>Deixar ligado ou desligar.</b> Para cada tipo de porta, diga a sua decisão antes de clicar.</p>
<p><b>show cdp neighbors.</b> Leia o cabeçalho com atenção: é nele que mora o erro de Local Intrfce e Port ID.</p>`,
info:`<p><b>Lado a lado.</b> Use a tabela para responder “qual protocolo usar”: só Cisco ou vários fabricantes?</p>
<p><b>Códigos de capacidade.</b> Decore as três diferenças entre o CDP e o LLDP: elas confundem na prova e no campo.</p>
<p><b>Comandos.</b> Repare na simetria entre o comando global e o comando de porta de cada protocolo.</p>
<p><b>Onde ligar e onde desligar.</b> Esta tabela é a política de segurança da aula em quatro linhas.</p>`,
sim:`<p>As situações vêm da implantação, do NOC e da segurança. Em cada uma, pergunte: o problema é de leitura da saída, de protocolo desligado ou de política?</p>`,
pratica:`<p>A atividade é o Lab 2.3 do curso: a documentação recebida tem um erro de propósito. Encontre-o pelo CDP, confirme pelo LLDP e meça quanto tempo a entrada leva para sumir quando o CDP é desligado numa ponta.</p>
<p>O roteiro ainda não foi executado nesta página.</p>`};
