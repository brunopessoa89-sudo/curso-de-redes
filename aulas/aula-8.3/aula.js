/* Aula do professor — Aula 8.3. Uma seção por slide. Base: Aula 8.3 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8c.
   Relações entre ASs (8.1), sessões, atributos, ordem de seleção, RPKI por extenso e famílias de endereços (8.2), ACLs (Módulo 4) e endereços de documentação e privados (Módulo 4) já foram apresentados. */
window.AULA=[
{t:"Política é segurança",html:`<p>Um erro de BGP de uma única empresa já tirou do ar serviços usados por milhões de pessoas. Os dois erros típicos são anunciar rotas que não eram dela e repassar rotas de um provedor para outro.</p>
<p>A política é o que separa uma configuração BGP correta de um incidente. Uma política errada também custa dinheiro: o tráfego passa pelo provedor caro.</p>
<p>Esta aula traz as três ferramentas de filtro do IOS, o controle da saída e da entrada do tráfego e as práticas de segurança do roteamento.</p>
<p class="muted">Além do CCNA.</p>`},
{t:"A regra de ouro",html:`<p><b>Nenhum AS anuncia a um provedor ou a um par as rotas aprendidas de outro provedor ou par.</b> Aos provedores e pares, anunciam-se só as próprias rotas e as dos clientes. Aos clientes, anuncia-se tudo.</p>
<p>Quem desrespeita a regra passa a carregar de graça o tráfego dos outros: vira trânsito. Também pode congestionar os próprios enlaces.</p>
<p><b>Medido no Lab 8.2</b> (EVE-NG, IOL 15.5): sem filtros, a BORDA repassou ao P2 a rota que aprendeu do P1. O P2 a mostrou com o caminho <span class="mono">64500 64501 64503</span>. Ela não era a melhor do P2, mas estava lá.</p>
<p>O lado do vazamento depende da escolha da BORDA. Depois que a melhor rota passou a ser via P2, a rota vazada apareceu no P1.</p>`},
{t:"Lista de prefixos",html:`<pre class="cfg">ip prefix-list MEUS seq 5 permit 198.51.100.0/24</pre>
<ul><li>As linhas são lidas na ordem do <span class="mono">seq</span>. A primeira que casar decide.</li>
<li>No fim, há um <b>deny implícito</b>: o que não casar com nenhuma linha é recusado.</li>
<li><span class="mono">ge</span> e <span class="mono">le</span> aceitam faixas de tamanho. <span class="mono">permit 10.0.0.0/8 le 24</span> casa qualquer prefixo dentro de 10.0.0.0/8 com tamanho de 8 a 24.</li></ul>
<p>Sem <span class="mono">ge</span> nem <span class="mono">le</span>, o tamanho precisa ser exatamente o da linha: <span class="mono">198.51.100.0/24</span> não casa com uma /25 dentro dele.</p>`},
{t:"Lista de AS_PATH",html:`<p>A <i>as-path access-list</i> usa expressões regulares sobre o AS_PATH:</p>
<div class="tw"><table><tr><th>Expressão</th><th>Casa com</th><th>Leitura</th></tr>
<tr><td class="mono">^$</td><td>AS_PATH vazio</td><td>Rotas originadas no <b>próprio</b> AS</td></tr>
<tr><td class="mono">^64501_</td><td>Começa com 64501</td><td>Aprendidas diretamente do AS 64501</td></tr>
<tr><td class="mono">_64503$</td><td>Termina com 64503</td><td><b>Originadas</b> pelo AS 64503</td></tr>
<tr><td class="mono">_64503_</td><td>Contém 64503</td><td>Passaram pelo AS 64503</td></tr>
<tr><td class="mono">.*</td><td>Qualquer</td><td>Tudo</td></tr></table></div>
<p><span class="mono">^</span> é o início; <span class="mono">$</span>, o fim; <span class="mono">_</span>, um separador ou a borda; <span class="mono">.</span>, qualquer caractere; <span class="mono">*</span>, repetição.</p>
<p><b>Exemplo 8.3.1:</b> <span class="mono">ip as-path access-list 1 permit ^$</span> aplicada na saída para os dois provedores deixa sair só o que nasceu no próprio AS. <b>Medido no Lab 8.2:</b> depois dela, cada provedor passou a receber da BORDA um único prefixo, o 198.51.100.0/24.</p>`},
{t:"Route-map",html:`<p>Uma sequência de cláusulas <b>se… então</b>:</p>
<pre class="cfg">route-map NOME permit 10
 match &lt;condição&gt;
 set &lt;ação&gt;
route-map NOME permit 20</pre>
<ul><li>As cláusulas são lidas na ordem do número de sequência.</li>
<li><span class="mono">permit</span> com <span class="mono">match</span> que casa: a rota é aceita e recebe os <span class="mono">set</span>.</li>
<li><span class="mono">deny</span> com <span class="mono">match</span> que casa: a rota é recusada.</li>
<li>Cláusula sem <span class="mono">match</span>: casa com tudo.</li>
<li>No fim, <b>deny implícito</b>. Para mudar só algumas rotas e aceitar as demais, termine com uma cláusula <span class="mono">permit</span> vazia.</li></ul>
<p><b>Reproduzido no Lab 8.2:</b> com um <span class="mono">match</span> que não casava e sem a cláusula final, a rota via P1 sumiu da tabela da BORDA. Uma mudança de LOCAL_PREF virou um filtro.</p>`},
{t:"Aplicar e reaplicar",html:`<pre class="cfg">router bgp 64500
 neighbor 192.0.2.1 prefix-list MEUS out
 neighbor 192.0.2.1 filter-list 1 out
 neighbor 192.0.2.1 route-map DE-P1 in</pre>
<p>Os filtros de um mesmo vizinho se somam: a rota precisa passar por todos. Um vizinho tem um route-map só em cada sentido.</p>
<p>Depois de mudar uma política, <span class="mono">clear ip bgp * soft</span> reaplica os filtros sem derrubar as sessões.</p>
<p><b>Observado no Lab 8.2</b> (IOL 15.5): ao pôr ou tirar um route-map no vizinho, nada mudou em mais de 30 s até o <span class="mono">clear</span>. Ao mudar só o conteúdo de um route-map já aplicado, a mudança entrou sozinha em até 20 s. A causa não foi conferida em fonte; o <span class="mono">clear ip bgp * soft</span> continua sendo a forma garantida.</p>`},
{t:"Controlar a saída, influenciar a entrada",html:`<div class="tw"><table><tr><th>Objetivo</th><th>Técnica</th><th>Controle</th></tr>
<tr><td>Sair por P1</td><td>LOCAL_PREF maior nas rotas de P1</td><td><b>Total</b>: a decisão é nossa</td></tr>
<tr><td>Entrar por P1</td><td>Alongar o AS_PATH nos anúncios a P2 (<i>prepend</i>)</td><td><b>Parcial</b>: os outros decidem pela política deles</td></tr>
<tr><td>Idem</td><td>Prefixos mais específicos só por P1</td><td>Mais forte, mas aumenta a tabela global; muitos provedores recusam IPv4 mais longo que /24</td></tr>
<tr><td>Idem, mesmo provedor em dois enlaces</td><td>MED</td><td>Só entre os enlaces com aquele vizinho</td></tr></table></div>
<p><b>Medido no Lab 8.2:</b> com LOCAL_PREF 200 nas rotas do P1, a BORDA passou a usar <span class="mono">192.0.2.1 … 200 … 64501 64503</span>. Com o prepend para o P2, o INT viu <span class="mono">64501 64500</span> (a melhor) e <span class="mono">64502 64500 64500 64500</span>.</p>
<p><b>Cuidado:</b> o <span class="mono">advertised-routes</span> para o P2 não mostrou o prepend. O efeito só aparece no vizinho.</p>`},
{t:"Communities",html:`<p>A <b>community</b> é uma etiqueta de 32 bits (RFC 1997), escrita como <i>AS:valor</i>. Ela não entra na seleção: só tem efeito quando uma política a lê.</p>
<p><b>Exemplo 8.3.3</b> (conferido no EVE-NG): o P1 marca com 64501:100 as rotas dos clientes dele, e a BORDA dá LOCAL_PREF 200 a essas rotas.</p>
<ul><li><span class="mono">neighbor … send-community</span> no P1: sem ele, a marcação não é enviada. Conferido: sem ele, as rotas chegaram sem community e com LocPrf 100.</li>
<li><span class="mono">ip bgp-community new-format</span>: faz o IOS usar o formato AS:valor. Os valores que começam com 0 (0:0 a 0:65535) são reservados.</li>
<li>A cláusula final vazia no route-map da BORDA evita descartar as rotas não marcadas.</li>
<li><b>NO_EXPORT</b>, uma community padronizada: quem a recebe não anuncia a rota para fora do próprio AS.</li></ul>
<p>Com <span class="mono">no bgp default ipv4-unicast</span>, essas linhas vão dentro de <span class="mono">address-family ipv4 unicast</span>. Fora dela, o IOS respondeu <span class="mono">% Policy commands not allowed without an address family</span>.</p>`},
{t:"Segurança do roteamento",html:`<p>Por tradição, o BGP aceita o que o vizinho anuncia, se ninguém configurar uma política (foi assim no IOL do Lab 8.2; a RFC 8212 pede o contrário). As defesas são de operação:</p>
<ul><li><b>Filtros de entrada por cliente:</b> o provedor só aceita os prefixos que o cliente comprovadamente tem. Eles são gerados a partir das bases de registro de rotas (IRR, <i>Internet Routing Registry</i>) e das ROAs.</li>
<li><b>Bogons:</b> endereços privados, de documentação e não alocados não se aceitam nem se anunciam.</li>
<li><b>Limite de prefixos:</b> <span class="mono">neighbor … maximum-prefix 10</span>. Medido: <span class="mono">Maximum prefixes allowed 10</span>, com aviso padrão em 75%.</li>
<li><b>RPKI e ROV</b> (<i>Route Origin Validation</i>): o dono do bloco publica uma <b>ROA</b> (<i>Route Origin Authorization</i>), que diz qual AS pode originar o prefixo e até qual tamanho. A rota fica <b>válida</b>, <b>inválida</b> ou <b>não encontrada</b>, e as inválidas se descartam. No Brasil, a ROA se cria no Registro.br.</li>
<li><b>MANRS</b> (<i>Mutually Agreed Norms for Routing Security</i>): práticas mínimas para operadores.</li></ul>
<p><b>Sequestro</b> (<i>hijack</i>): um AS anuncia um prefixo que não é dele. A ROV barra a origem errada, mas não quem forja o AS certo no fim do AS_PATH.</p>
<p><b>Vazamento</b> (<i>route leak</i>): a regra de ouro desrespeitada. A ROV <b>não</b> o detecta, porque a origem continua certa. O que protege é o filtro de saída e o limite de prefixos.</p>`}];
