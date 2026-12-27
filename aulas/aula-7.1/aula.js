/* Aula do professor — Aula 7.1. Uma seção por slide. Base: Aula 7.1 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7a.
   OSPF e BGP foram apresentados no Módulo 1; RIP, IS-IS, EIGRP, SDN e a distância administrativa (AD), no Módulo 4; o plano de controle, na aula 6.1. */
window.AULA=[
{t:"Por que roteamento dinâmico",html:`
<p>Com dez roteadores e rotas estáticas (Módulo 4), cada mudança exige configurar vários equipamentos. Uma falha só é contornada se alguém tiver previsto a rota flutuante certa.</p>
<p>Os <b>protocolos de roteamento dinâmico</b> descobrem as redes, calculam os caminhos e reagem às falhas sozinhos. A escolha do protocolo define quanto tempo a rede fica sem comunicação depois de uma falha.</p>
<p>Exame: CCNA v2.0 3.1.</p>`},
{t:"Quem calcula",html:`
<p>O protocolo de roteamento vive no <b>plano de controle</b> (aula 6.1): ele monta a tabela que o plano de dados usa para repassar. Há duas formas de organizar esse cálculo:</p>
<ul><li><b>Por roteador (distribuído):</b> cada roteador roda o algoritmo e troca mensagens com os vizinhos. É o caso do OSPF e do BGP.</li>
<li><b>Logicamente centralizado (SDN):</b> um controlador calcula as rotas e instala as regras em cada equipamento (Módulo 8).</li></ul>
<p>A tabela resultante é a mesma ideia nos dois casos. Muda <b>quem calcula</b> e <b>onde fica o estado da rede</b>.</p>`},
{t:"Estado de enlace",html:`
<ul><li>Cada roteador descreve os <b>próprios enlaces</b> e o custo de cada um.</li>
<li>Essa descrição é <b>inundada</b> para todos os roteadores da área.</li>
<li>Com a descrição de todos, cada roteador tem o <b>mapa inteiro</b> e calcula sozinho os melhores caminhos, com o algoritmo de Dijkstra (aula 7.2).</li></ul>
<p>Exemplos: <b>OSPF</b> e IS-IS. Como cada roteador faz a própria conta, um roteador com defeito só consegue mentir sobre os próprios enlaces: o erro fica mais contido.</p>`},
{t:"Vetor de distâncias",html:`
<p>Aqui ninguém tem o mapa. Cada roteador conhece só o custo até os vizinhos e o que eles anunciam: "chego a Y com custo tal".</p>
<p class="mono" style="font-size:15px">D<sub>x</sub>(y) = mín<sub>v</sub> { c(x,v) + D<sub>v</sub>(y) }</p>
<p>A distância de x até y é o menor valor, entre todos os vizinhos v, de "custo até v" mais "o que v diz que gasta até y". É a equação de <b>Bellman-Ford</b>, calculada de forma distribuída: cada roteador recalcula quando um vizinho anuncia algo novo e, se a sua distância mudar, anuncia aos vizinhos.</p>
<p>Exemplo 7.1.1: enlaces A–B = 1, B–C = 3, A–C = 6. A tinha C a 6 (direto). Ao ouvir de B "C a 3", calcula mín(6, 1 + 3) = <b>4, via B</b>. Exemplos de protocolo: RIP; o EIGRP evoluiu dessa família.</p>`},
{t:"Más notícias andam devagar",html:`
<p>Quando um custo <b>diminui</b>, a melhora se espalha em poucas trocas. Quando um enlace <b>piora</b> ou cai, os roteadores podem continuar acreditando em caminhos que passam por eles mesmos: a <b>contagem ao infinito</b>.</p>
<p>No Exemplo 7.1.1, o enlace B–C passa a custar 50:</p>
<ol><li>B ainda acredita em A ("C a 4"), sem saber que esse caminho passa por ele próprio: mín(50, 1 + 4) = 5, via A.</li>
<li>A ouve "C a 5" e vai a 6, via B; B vai a 7, via A.</li><li>A compara 1 + 7 = 8 com o caminho direto, 6, e troca para o direto: a contagem termina.</li></ol>
<p>Enquanto isso, os pacotes para C ficam em <b>laço</b> entre A e B. No cenário do Kurose, com um enlace subindo de 4 para 60, o laço dura 44 trocas de mensagens.</p>`},
{t:"As defesas",html:`
<ul><li><b>Horizonte dividido</b> (<i>split horizon</i>): não anunciar uma rota de volta ao vizinho de quem ela foi aprendida.</li>
<li><b>Reverso envenenado</b> (<i>poison reverse</i>): anunciar essa rota de volta com custo <b>infinito</b>. É uma "mentirinha" que impede o vizinho de tentar voltar pelo caminho que passa por quem anunciou.</li>
<li><b>Limite de infinito:</b> no RIP, 16 saltos significa "inalcançável". A contagem para no 16, mas a rede não pode ter caminhos com mais de 15 saltos.</li></ul>
<p>No Exemplo 7.1.1 com reverso envenenado, A anuncia a B "C a ∞". Quando B–C sobe para 50, B fica com 50 direto; A escolhe 6 direto; e B passa a 7 via A. Sem laço.</p>
<p><b>Limite:</b> essas técnicas resolvem laços entre dois vizinhos, mas <b>não</b> laços com três ou mais roteadores.</p>`},
{t:"Os dois lado a lado",html:`
<table><tr><th></th><th>Estado de enlace</th><th>Vetor de distâncias</th></tr>
<tr><td>Conhece</td><td>A topologia inteira da área</td><td>Só o que os vizinhos dizem</td></tr>
<tr><td>Divulga</td><td>Os próprios enlaces, para todos</td><td>A própria tabela, só aos vizinhos</td></tr>
<tr><td>Cálculo</td><td>Dijkstra, local</td><td>Bellman-Ford, distribuído</td></tr>
<tr><td>Convergência</td><td>Rápida</td><td>Mais lenta; laços temporários</td></tr>
<tr><td>Um roteador com defeito</td><td>Erra só sobre os próprios enlaces</td><td>Pode espalhar rotas erradas para toda a rede</td></tr></table>
<p>O último item não é teoria: em 1997, um roteador com defeito num pequeno provedor anunciou rotas erradas aos roteadores do núcleo da Internet, e grandes partes da Internet ficaram desconectadas por horas (relato citado pelo Kurose). Nenhum dos dois algoritmos ganha sempre: os dois são usados na Internet.</p>`},
{t:"IGP, EGP e a AD",html:`
<ul><li><b>IGP</b> (<i>interior gateway protocol</i>): dentro de uma organização, um sistema autônomo. OSPF, IS-IS, EIGRP, RIP.</li>
<li><b>EGP</b> (<i>exterior gateway protocol</i>): entre organizações. O BGP (Módulo 8).</li></ul>
<p><b>Distância administrativa</b> (aula 4.5): quando dois protocolos oferecem a mesma rede, vence o de menor AD. Guarde <b>OSPF 110</b> e <b>RIP 120</b>.</p>
<p><b>Cuidado:</b> a AD só desempata entre protocolos diferentes. Dentro do mesmo protocolo, decide a <b>métrica</b>; empate na métrica dá caminhos de custo igual (ECMP). E o roteamento dinâmico não dispensa as estáticas: rota padrão para o provedor, redes de terceiros, rotas flutuantes de reserva.</p>`},
{t:"O que as medições mostram",html:`
<p><b>Lab 7.1</b> (Packet Tracer 9.0.1): o R1 mostra <span class="mono">O 10.4.4.0 [110/2100]</span> e <span class="mono">O*E2 0.0.0.0/0 [110/1]</span>. O primeiro número entre colchetes é a AD do OSPF; o segundo, a métrica.</p>
<p><b>Lab 7.2</b> (Packet Tracer 9.0.1): com dois caminhos de custo 1020, o R1 instala os dois próximos saltos (ECMP). Com um ping de 60 pacotes e o <span class="mono">shutdown</span> de um enlace, o OSPF derrubou o vizinho no mesmo segundo e perdeu <b>1 resposta em 60</b>: o estado de enlace reagiu rápido a uma queda física.</p>
<p><b>Na profissão:</b> em redes corporativas multifabricante, o OSPF é a escolha mais comum por ser padrão aberto (RFC 2328); provedores grandes usam muito o IS-IS; o RIP aparece em equipamentos antigos e em casos muito simples. Numa migração, os dois protocolos convivem por um tempo, e a AD decide qual rota vale: planeje essa convivência para evitar laços.</p>`}];
