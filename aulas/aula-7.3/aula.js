/* Aula do professor — Aula 7.3. Uma seção por slide. Base: Aula 7.3 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7c.
   OSPF (Módulo 1), multicast e MTU (Módulos 5 e 6), SPF (aula 7.2) e AD (Módulo 4) já foram apresentados. */
window.AULA=[
{t:"Antes de calcular, encontrar-se",html:`
<p>Antes do Dijkstra (aula 7.2), os roteadores OSPF precisam se encontrar, concordar com uma série de parâmetros e trocar os mapas. A maioria dos problemas de OSPF acontece nessa etapa.</p>
<p>O OSPF roda direto sobre o IP, como protocolo <b>89</b>, sem TCP nem UDP. Por isso ele mesmo confirma o que recebe (o pacote LSAck). Os pacotes vão para os grupos multicast <b>224.0.0.5</b> (todos os roteadores OSPF) e <b>224.0.0.6</b> (DR e BDR).</p>
<p>Mesmo sem mudança nenhuma, cada roteador reenvia seus anúncios pelo menos a cada 30 minutos: a RFC 2328 diz que isso dá robustez ao algoritmo.</p>
<p>Exame: CCNA v2.0 3.3.</p>`},
{t:"Cinco pacotes, sete estados",html:`
<table><tr><th>Tipo</th><th>Pacote</th><th>Função</th></tr>
<tr><td>1</td><td>Hello</td><td>Descobrir e manter vizinhos</td></tr><tr><td>2</td><td>DBD (<i>database description</i>)</td><td>Resumo do banco</td></tr>
<tr><td>3</td><td>LSR (<i>link-state request</i>)</td><td>Pedir o que falta</td></tr><tr><td>4</td><td>LSU (<i>link-state update</i>)</td><td>Enviar LSAs</td></tr><tr><td>5</td><td>LSAck (<i>link-state acknowledgment</i>)</td><td>Confirmar</td></tr></table>
<p>Os estados seguem a conversa: <b>Down</b> (nenhum hello) → <b>Init</b> (recebi, mas não me listam) → <b>2-Way</b> (um lista o outro) → <b>ExStart</b> → <b>Exchange</b> (trocam DBDs) → <b>Loading</b> (pedem o que falta) → <b>Full</b> (bancos iguais).</p>
<p>Entre dois roteadores que não são DR nem BDR, a vizinhança <b>para em 2-Way</b>, e isso é normal.</p>`},
{t:"O que precisa coincidir",html:`
<ul><li>mesma <b>sub-rede e máscara</b> (em ponto a ponto, a RFC 2328 manda ignorar a máscara; use a mesma assim mesmo);</li><li>mesma <b>área</b> e mesmo tipo de área (por exemplo, <i>stub</i>);</li>
<li>mesmos <b>hello</b> e <b>dead</b> (padrão 10 s e 40 s: quatro hellos sem resposta derrubam a vizinhança);</li>
<li>mesma autenticação, se houver;</li><li><b>router IDs diferentes</b>;</li><li>e, para passar da troca de DBD, o mesmo <b>MTU</b>.</li></ul>
<p>Nos laboratórios do curso, a falha apareceu assim: com hello 5 num lado, a vizinhança caiu cerca de 30 s depois com <span class="mono">Dead timer expired</span>; com a interface em <span class="mono">mtu 1400</span>, o vizinho ficou preso em <span class="mono">EXSTART</span>. O diagnóstico completo é da aula 7.8 e do Lab 7.5.</p>`},
{t:"Router ID",html:`
<p>Um número de 32 bits, escrito como endereço IPv4, que identifica o roteador. É escolhido nesta ordem:</p>
<ol><li>o configurado com <span class="mono">router-id</span>;</li><li>o maior IPv4 de uma <b>loopback</b> ativa;</li><li>o maior IPv4 de uma interface física ativa.</li></ol>
<p>O RID é escolhido quando o processo inicia. Mudar o <span class="mono">router-id</span> depois não tem efeito até <span class="mono">clear ip ospf process</span>, que pergunta <span class="mono">Reset ALL OSPF processes? [no]:</span> e derruba as vizinhanças daquele roteador.</p>
<p>Por isso, em produção, o RID é sempre configurado: não depende de qual interface estava ativa na hora.</p>`},
{t:"Tipos de rede",html:`
<table><tr><th>Tipo</th><th>Padrão em</th><th>DR/BDR</th></tr>
<tr><td><b>Broadcast</b></td><td>Ethernet</td><td>Sim</td></tr>
<tr><td><b>Ponto a ponto</b></td><td>Seriais (HDLC, <i>High-Level Data Link Control</i>; PPP, <i>Point-to-Point Protocol</i>)</td><td>Não</td></tr></table>
<p>Num enlace Ethernet que liga só dois roteadores, <span class="mono">ip ospf network point-to-point</span> nas duas pontas dispensa a eleição e acelera a adjacência. No Lab 7.1, o vizinho aparece como <span class="mono">4.4.4.4 0 FULL/ -</span>: prioridade 0 e nenhum papel, porque não há eleição.</p>`},
{t:"DR e BDR",html:`
<p>Num segmento broadcast com N roteadores, adjacência de todos com todos seriam N(N−1)/2 adjacências. Em vez disso, elege-se um <b>DR</b> (<i>designated router</i>, roteador designado) e um <b>BDR</b> (<i>backup designated router</i>, o reserva). Os demais (<b>DROTHER</b>) ficam Full só com DR e BDR, e 2-Way entre si. Os DROTHERs enviam a 224.0.0.6, e o DR repassa a todos em 224.0.0.5.</p>
<p><b>Eleição:</b> maior prioridade (padrão 1; 0 = nunca participa); em empate, maior RID.</p>
<p><b>Não é preemptiva.</b> Ao entrar num segmento, o roteador espera o <i>wait timer</i> (igual ao dead, 40 s) ouvindo hellos. Se já houver DR e BDR, ele aceita. No Lab 7.1, configurando um de cada vez, o R1 (menor RID) virou DR. Depois, o R3 reiniciado por último ficou DROTHER mesmo com o maior RID.</p>`},
{t:"Os LSAs",html:`
<table><tr><th>Tipo</th><th>Nome</th><th>Quem gera</th></tr>
<tr><td>1</td><td>Router</td><td>Todo roteador: os seus enlaces na área</td></tr>
<tr><td>2</td><td>Network</td><td>O DR de cada segmento broadcast</td></tr>
<tr><td>3</td><td>Summary</td><td>O ABR (borda de área): rotas <b>O IA</b></td></tr>
<tr><td>5</td><td>External</td><td>O ASBR (traz rotas de fora): <b>O E2</b>/<b>O E1</b></td></tr></table>
<p>No Lab 7.1, <span class="mono">show ip ospf database</span> mostrou exatamente isso: quatro tipo 1 (um por roteador; o ISP não roda OSPF), um tipo 2 gerado pelo DR do segmento e um tipo 5, a rota padrão anunciada pelo R2.</p>`},
{t:"Áreas e rotas externas",html:`
<ul><li>A <b>área 0</b> (<i>backbone</i>) é obrigatória; as outras se ligam a ela.</li>
<li>O <b>ABR</b> (<i>area border router</i>) fica entre áreas e pode resumir (<span class="mono">area 1 range</span>).</li>
<li>Uma mudança dentro de uma área provoca recálculo completo só nela.</li></ul>
<p><b>Rota padrão:</b> <span class="mono">default-information originate</span> anuncia 0.0.0.0/0 se o roteador tiver uma rota padrão (ou com <span class="mono">always</span>). Nos outros, aparece como <b>O*E2</b>. E2 mantém o custo do ASBR; E1 soma o custo interno.</p>
<p><b>Área stub:</b> bloqueia as externas (tipo 5), e o ABR injeta a rota padrão como <b>O*IA</b>. Conferido no EVE-NG: configurar a stub num lado só derrubou a vizinhança (<span class="mono">Adjacency forced to reset</span>). O CCNA cobra área única; multiárea é além do CCNA.</p>`},
{t:"Erros comuns e projeto",html:`
<ul><li><b>"2-Way é problema."</b> Entre DROTHERs, é o estado final correto.</li>
<li><b>"Aumentei a prioridade e nada mudou."</b> A eleição não é preemptiva: reinicie o processo nos roteadores do segmento. No Lab 7.1, só depois do reinício o R1 com prioridade 255 virou DR.</li>
<li><b>"O DR é o roteador mais importante da rede."</b> É o DR daquele segmento; cada segmento tem sua eleição.</li>
<li><b>"A rota padrão da stub é externa."</b> É de resumo (O*IA).</li></ul>
<p><b>Na profissão:</b> escolha o DR de propósito (o roteador mais robusto, prioridade alta) e deixe os de acesso com prioridade 0. Entre dois roteadores, configure ponto a ponto: sem eleição e sem LSA tipo 2.</p>`}];
