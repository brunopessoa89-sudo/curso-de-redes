/* Explicação do professor própria de cada recurso — Aula 1.7. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Os ramos seguem a ordem em que você usa a CLI numa sessão de trabalho.</p>
<ul><li><b>Chegar:</b> <i>Acesso</i>. A forma de acesso depende da situação, e a escolha tem consequências de segurança — por isso este ramo conversa diretamente com <i>Segurança</i>.</li>
<li><b>Orientar-se:</b> <i>Modos</i> e <i>Navegar</i>. Um diz onde você está; o outro, como mudar de lugar. <i>Ajuda</i> é o que permite descobrir o que fazer em cada modo sem decorar.</li>
<li><b>Agir e guardar:</b> <i>Configurações</i>. Tudo o que você muda nos modos de configuração cai na running-config; salvar é a ponte para a startup-config.</li>
<li><b>Verificar:</b> <i>show</i> e <i>Status/Protocol</i>. O segundo é a leitura mais usada do primeiro, e liga a CLI às camadas 1 e 2 das aulas anteriores.</li></ul>`,
anim:`<p><b>Simulador.</b> Ele imita a lógica da CLI — modos, prompt, ajuda e salvamento —, mas não reproduz as saídas completas do IOS. Use-o para treinar os movimentos até ficarem automáticos. Faça as missões na ordem sugerida e, depois, de propósito, tente errar: digite um comando no modo errado e leia a dica. Errar aqui, sem consequência, é o melhor treino para não errar no equipamento.</p>
<p><b>RAM × NVRAM.</b> Os dois quadros mudam enquanto você usa o simulador. Observe o aviso abaixo deles a cada comando: ele diz se um reinício agora perderia alguma coisa. O teste mais instrutivo é mudar o nome, reiniciar sem salvar e ver qual quadro “venceu”.</p>
<p><b>Leitor de Status e Protocol.</b> Clique em cada combinação e, antes de ler a resposta, tente dizer qual camada falhou.</p>`,
info:`<p><b>Os modos.</b> As caixas são os modos; os textos entre elas, os comandos que levam de um ao outro. A interface e a linha ficam no mesmo nível, abaixo da configuração global: as duas se alcançam a partir de <code>R1(config)#</code>. A frase no rodapé resume como voltar.</p>
<p><b>Formas de acesso.</b> Leia a última coluna primeiro: ela diz quando usar cada forma, e a do Telnet diz quando <b>não</b> usar.</p>
<p><b>Comandos show.</b> A tabela é de consulta, não de memorização. Volte a ela durante os laboratórios; os comandos marcados com “Módulo 2” serão explicados lá.</p>`,
sim:`<p>Cada situação descreve algo que acontece na CLI. Escolha o diagnóstico ou o comando certo. Se errar, leia a correção e refaça o caso no simulador da aba Animação.</p>`,
pratica:`<p>Este laboratório leva para o Packet Tracer o que você treinou no simulador, agora com um roteador de verdade simulado e um PC para testar. Repare que o roteador do laboratório usa nomes de interface com três números, como <code>G0/0/0</code>: adapte os comandos da aula a isso.</p>
<p>A parte mais importante é a prova da running × startup: ela transforma uma regra que você leu numa coisa que você viu acontecer. Faça-a com atenção e responda com suas palavras por que o nome voltou como voltou.</p>
<p>Use uma senha de laboratório inventada na hora e não a registre no relatório. O roteiro ainda não foi executado.</p>`};
