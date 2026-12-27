/* Explicação do professor própria de cada recurso — Aula 1.8. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa responde a três perguntas de quem atende um chamado.</p>
<ul><li><b>Como pensar?</b> <i>Ciclo</i> e <i>Abordagens</i>. O ciclo é o roteiro geral; a abordagem decide por onde o ciclo começa a coletar e testar.</li>
<li><b>Com o que testar?</b> <i>Sistema</i>, <i>IOS</i> e <i>Wireshark</i>, do mais simples ao mais detalhado. Cada ferramenta serve a uma abordagem: o ping divide ao meio, o traceroute segue o caminho, o Wireshark mostra os pacotes quando os comandos não bastam.</li>
<li><b>Como não se enganar e como deixar registro?</b> <i>Limites</i>, <i>Erros</i> e <i>Chamado</i>. Os limites corrigem as leituras das ferramentas; os erros corrigem o método; o chamado guarda a evidência de tudo.</li></ul>
<p>Repare que o ramo <i>Chamado</i> fecha o ciclo: “documentar” é o último passo do ciclo e o conteúdo do chamado.</p>`,
anim:`<p><b>O ciclo.</b> Cada clique acende um passo. Antes de clicar, tente dizer qual é o próximo e por que ele vem naquela posição.</p>
<p><b>Exemplo 1.8.1 jogável.</b> Em cada passo, só uma opção avança. As outras não são “absurdas”: são atalhos tentadores, e a explicação diz por que não servem naquele momento. Leia o terminal ao final como se fosse o registro do chamado.</p>
<p><b>Leitor de traceroute.</b> Clique nos saltos na ordem, de 1 a 6, e só depois leia o salto 4 e o 5 de novo: são eles que mais enganam. Na calculadora, experimente o aumento de RTT do seu próprio <code>tracert</code>; lembre que o resultado é uma distância máxima, não exata.</p>
<p><b>Qual comando no meu sistema.</b> Escolha a tarefa e o sistema que você usa. O objetivo é que, ao fim do curso, você não precise mais deste seletor.</p>`,
info:`<p><b>Abordagens.</b> Leia a coluna “quando usar” como uma lista de gatilhos: ao ouvir o sintoma, procure nela o gatilho que combina.</p>
<p><b>Ferramentas por sistema.</b> Cada linha é uma tarefa; procure a coluna do seu sistema. A linha do DHCP é a única em que o macOS usa a interface gráfica.</p>
<p><b>Do sintoma ao primeiro teste.</b> Esta tabela é a aplicação prática da de abordagens: ela já diz qual comando rodar primeiro em cada caso típico.</p>
<p><b>O que um chamado registra.</b> Use a lista como checklist ao fechar um atendimento.</p>`,
sim:`<p>Cada chamado traz um sintoma ou um resultado de teste. Escolha a abordagem ou o teste certo. Nos casos com ping ou traceroute, lembre dos limites dessas ferramentas antes de concluir.</p>`,
pratica:`<p>Esta atividade junta o módulo inteiro no seu computador: a configuração IP, o alcance, o caminho, os nomes e o serviço. As partes seguem a mesma ordem do método — ver a configuração, testar e registrar.</p>
<p>A Parte 4, o chamado, é tão importante quanto os comandos: escreva-o como se outra pessoa fosse continuar o atendimento sem falar com você.</p>
<p>Use só comandos de consulta; o único passo que muda alguma coisa, renovar o DHCP, é opcional. Não publique IPs, nomes de rede ou capturas da sua casa ou do trabalho. O roteiro ainda não foi executado.</p>`};
