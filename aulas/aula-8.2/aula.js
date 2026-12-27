/* Aula do professor — Aula 8.2. Uma seção por slide. Base: Aula 8.2 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8b.
   AS, ASN e AS_PATH (aula 8.1), AD de eBGP e iBGP e Null0 (Módulo 4), TCP e portas (Módulo 6), OSPF, custos e OSPFv3 (Módulo 7) já foram apresentados. */
window.AULA=[
{t:"Política, não custo",html:`<p>O OSPF busca o caminho de menor custo dentro de uma organização. Entre organizações, o critério é outro: <b>política</b>.</p>
<p>O BGP:</p>
<ul><li>recebe de cada AS vizinho as redes que ele alcança;</li>
<li>propaga essas informações dentro do próprio AS;</li>
<li>escolhe as rotas conforme os acordos da organização.</li></ul>
<p>Toda empresa com dois provedores e todo provedor usam BGP.</p>
<p class="muted">Além do CCNA.</p>`},
{t:"Sessões eBGP e iBGP",html:`<ul><li><b>eBGP</b> (BGP externo): entre ASs diferentes, normalmente entre roteadores ligados diretamente. AD <b>20</b>.</li>
<li><b>iBGP</b> (BGP interno): dentro do mesmo AS, para que todos os roteadores de borda conheçam as rotas externas. AD <b>200</b>.</li></ul>
<p>A sessão é uma conexão <b>TCP na porta 179</b>. O BGP não descobre vizinhos: cada um é configurado à mão.</p>
<p><b>Medido no Lab 8.1</b> (Packet Tracer): a rota aprendida por eBGP entrou na tabela como <span class="mono">B 203.0.113.0/24 [20/0] via 192.0.2.1</span>. O 20 é a AD do eBGP.</p>`},
{t:"Mensagens e estados",html:`<p><b>Mensagens:</b></p>
<ul><li><b>Open</b> abre a sessão;</li>
<li><b>Update</b> anuncia ou retira rotas;</li>
<li><b>Keepalive</b> mantém a sessão (no IOS, a cada 60 s, com espera de 180 s);</li>
<li><b>Notification</b> avisa um erro e fecha a sessão.</li></ul>
<p><b>Estados:</b> Idle, Connect, Active, OpenSent, OpenConfirm e <b>Established</b>. Quando o TCP abre de primeira, a sessão nem passa por Active. Uma sessão funcionando está em Established. "Active" quer dizer que o roteador ainda está <b>tentando</b> abrir a conexão TCP.</p>
<p><b>Medido no Lab 8.1</b> (Packet Tracer), com o <span class="mono">remote-as</span> errado de um lado:</p>
<pre class="cfg">%BGP-3-NOTIFICATION: sent to neighbor 192.0.2.5 2/2 (peer in wrong AS)</pre>
<p>O código 2/2 é erro no Open, subcódigo "AS do vizinho errado" (RFC 4271, 6.2). A sessão ficou em <b>Idle</b>, visível só em <span class="mono">show ip bgp neighbors</span>: no PT, a coluna de estado do <span class="mono">summary</span> não muda.</p>`},
{t:"Os atributos de uma rota",html:`<p>Uma rota BGP é um <b>prefixo mais atributos</b>:</p>
<div class="tw"><table><tr><th>Atributo</th><th>O que é</th><th>Uso</th></tr>
<tr><td><b>AS_PATH</b></td><td>Os ASs atravessados</td><td>Detectar laços (o AS descarta rotas que já têm o seu número) e escolher</td></tr>
<tr><td><b>NEXT_HOP</b></td><td>O roteador a usar para chegar ao prefixo</td><td>Repasse</td></tr>
<tr><td><b>LOCAL_PREF</b></td><td>Preferência válida só dentro do AS</td><td>Escolher por onde <b>sair</b></td></tr>
<tr><td><b>MED</b> (<i>Multi-Exit Discriminator</i>)</td><td>Sugestão ao vizinho de por onde <b>entrar</b></td><td>Desempate entre enlaces com o mesmo vizinho</td></tr>
<tr><td>ORIGIN</td><td>Como a rota entrou no BGP: IGP (<span class="mono">network</span>), EGP ou incompleta (redistribuída)</td><td>Desempate</td></tr>
<tr><td><i>Weight</i></td><td>Atributo da Cisco, local ao roteador</td><td>Preferência num único roteador</td></tr></table></div>
<p>IGP é <i>Interior Gateway Protocol</i>, protocolo de roteamento interno, como o OSPF. EGP é o antigo <i>Exterior Gateway Protocol</i>.</p>`},
{t:"A ordem de seleção",html:`<p>No IOS, vence a rota que for melhor no <b>primeiro</b> critério em que houver diferença:</p>
<ol><li>maior <i>weight</i>;</li><li>maior <b>LOCAL_PREF</b>;</li><li>rota originada pelo próprio roteador;</li><li><b>AS_PATH mais curto</b>;</li><li>menor ORIGIN (IGP &lt; EGP &lt; incompleta);</li><li>menor MED, só entre rotas do <b>mesmo AS vizinho</b>;</li><li><b>eBGP antes de iBGP</b>;</li><li>menor custo IGP até o NEXT_HOP;</li><li>rota eBGP mais antiga, menor router ID e outros desempates.</li></ol>
<p><b>Batata quente</b> (critério 8): entre rotas equivalentes, o AS entrega o tráfego ao vizinho pela saída mais próxima.</p>
<p><b>O MED de dois provedores não se compara</b> (RFC 4271, 9.1.2.2): se o provedor A manda MED 10 e o B manda 50, o critério 6 é pulado. O <span class="mono">bgp always-compare-med</span> muda isso, mas só faz sentido se todos usam a mesma escala.</p>`},
{t:"Exemplo e o desempate medido",html:`<p><b>Exemplo 8.2.1.</b> O AS 64500 recebe 203.0.113.0/24 por duas rotas eBGP:</p>
<div class="tw"><table><tr><th>Rota</th><th>AS_PATH</th><th>LOCAL_PREF</th><th>Custo IGP</th></tr><tr><td>via P1</td><td>64501 64503</td><td>100</td><td>10</td></tr><tr><td>via P2</td><td>64502 64504 64503</td><td>200</td><td>30</td></tr></table></div>
<ul><li>Vence <b>via P2</b>: o critério 2 vem antes do 4.</li>
<li>Com as duas em 100, vence via P1, pelo AS_PATH mais curto.</li>
<li>Com AS_PATH do mesmo tamanho, mesma ORIGIN e sem MED comparável, vence via P1 pelo custo IGP (10 &lt; 30).</li>
<li>Se a via P1 fosse iBGP, venceria via P2 pelo critério 7.</li></ul>
<p><b>Medido no Lab 8.1</b> (Packet Tracer): os dois caminhos tinham AS_PATH de 2 ASs. Na subida, venceu o P1. Depois de derrubar e religar a sessão com o P1, o P2 continuou o melhor: a rota dele passou a ser a <b>mais antiga</b> (critério 9).</p>`},
{t:"Configuração e verificação",html:`<pre class="cfg">BORDA(config)# router bgp 64500
BORDA(config-router)# bgp router-id 10.255.0.1
BORDA(config-router)# neighbor 192.0.2.1 remote-as 64501
BORDA(config-router)# neighbor 192.0.2.5 remote-as 64502
BORDA(config-router)# network 198.51.100.0 mask 255.255.255.0</pre>
<ul><li><span class="mono">remote-as</span> é o AS do vizinho. Se for igual ao próprio, a sessão é iBGP.</li>
<li><span class="mono">network … mask</span> não ativa interfaces, como no OSPF: anuncia o prefixo <b>só se existir exatamente essa rota</b> na tabela. Para um agregado de sub-redes, crie a rota para Null0 (Módulo 4).</li></ul>
<p><b>Verificação:</b> <span class="mono">show ip bgp summary</span> (vizinhos), <span class="mono">show ip bgp</span> (a tabela, com <span class="mono">&gt;</span> na melhor), <span class="mono">show ip bgp &lt;prefixo&gt;</span> (o motivo da escolha), <span class="mono">show ip bgp neighbors &lt;ip&gt; advertised-routes</span> e <span class="mono">show ip route bgp</span>.</p>
<p><b>No Packet Tracer 9.0.1</b>, use <span class="mono">show ip bgp</span> sozinho, com <span class="mono">summary</span> ou com <span class="mono">neighbors</span> (sem endereço). O motivo da escolha fica para o EVE-NG (Apêndice E, E.19).</p>`},
{t:"Dentro do AS: iBGP",html:`<p><b>Horizonte dividido do iBGP.</b> Um roteador não repassa a um vizinho iBGP o que aprendeu de outro vizinho iBGP. Por isso, todos precisam de sessão com todos: n(n − 1)/2 sessões, ou 45 para 10 roteadores.</p>
<p>A alternativa é o <b>refletor de rotas</b> (além do CCNA). Os clientes têm sessão só com ele, e ele repassa as rotas entre clientes e não clientes. Ele não muda o NEXT_HOP, a LOCAL_PREF nem o AS_PATH, e acrescenta o ORIGINATOR_ID e a CLUSTER_LIST para evitar laços (RFC 4456).</p>
<p><b>NEXT_HOP.</b> Ao passar ao iBGP uma rota aprendida por eBGP, o IOS mantém o endereço do provedor como próximo salto. Os roteadores internos precisam alcançá-lo. A solução comum é <span class="mono">neighbor … next-hop-self</span> na borda. No refletor, ele não muda as rotas refletidas.</p>
<p><b>eBGP entre loopbacks.</b> Por padrão, o IOS só abre eBGP com um endereço de rede conectada. Se o vizinho é direto, use <span class="mono">disable-connected-check</span>; com roteadores no meio, <span class="mono">ebgp-multihop</span>. Nos dois casos, são precisas rotas para as loopbacks e <span class="mono">update-source loopback0</span> nos dois lados.</p>`},
{t:"IPv6, proteção e erros comuns",html:`<p><b>IPv6</b> (Exemplo 8.2.2, conferido no EVE-NG): o BGP é o mesmo, mas as rotas viajam numa <b>família de endereços</b> própria (MP-BGP, RFC 4760 e 2545). O vizinho é ativado com <span class="mono">activate</span> dentro de <span class="mono">address-family ipv6 unicast</span>. Medido: <span class="mono">B 2001:DB8:5000::/48 [20/0] via FE80::A8BB:CCFF:FE00:9000</span>. O próximo salto é o link-local do vizinho, como no OSPFv3. Anuncie o /48, não o /64: prefixos mais longos costumam ser descartados (RFC 7454).</p>
<p><b>Proteção da sessão.</b> <span class="mono">neighbor … password</span> liga a assinatura MD5 do TCP (RFC 2385), e segmentos forjados são descartados. O sucessor é o TCP-AO (RFC 5925). Isso protege a <b>sessão</b>, não o conteúdo: um vizinho autenticado ainda pode anunciar rotas erradas (aula 8.3).</p>
<p><b>Erros comuns:</b></p>
<ul><li>"O BGP escolhe o caminho mais rápido": o AS_PATH não diz nada sobre banda nem latência.</li>
<li>"Sessão em Active é sessão ativa": é sessão tentando abrir.</li>
<li>"O MED decide entre dois provedores": só entre rotas do mesmo AS vizinho.</li></ul>`}];
