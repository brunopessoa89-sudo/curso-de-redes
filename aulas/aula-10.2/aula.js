/* Aula do professor — Aula 10.2. Uma seção por slide. Base: Aula 10.2 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10b,
   e um teste local de cookies, ETag e faixas num Windows 11 (Python 3.14.7, curl 8.23.0, 127.0.0.1, 17/12/2026).
   Fontes conferidas em 17/12/2026 (texto literal): RFC 9111 (5.2.2.1, 5.2.2.4, 5.2.2.5, 5.2.2.7), RFC 9110 (8.8.3, 13.1.2, 14.2, 14.3, 15.3.7, 15.5.17),
   RFC 6265 (4.1.2.2, 4.1.2.6), RFC 7871 (resumo) e RFC 8216 (resumo e seção 4). */
window.AULA=[
{t:"Cookies: estado num protocolo sem estado",html:`<p>O HTTP não lembra de uma requisição para a outra (aula 10.1). Os <b>cookies</b> criam essa memória com quatro peças:</p>
<ol><li>o cabeçalho <span class="mono">Set-Cookie</span> na resposta do servidor;</li>
<li>o armazenamento no navegador;</li>
<li>o cabeçalho <span class="mono">Cookie</span>, que o navegador devolve nas requisições seguintes ao mesmo site;</li>
<li>o registro no servidor, que associa o valor a uma sessão, a um carrinho ou a um perfil.</li></ol>
<p>Dois atributos comuns, pela RFC 6265: <span class="mono">Max-Age</span> dá o tempo de vida do cookie em segundos, e <span class="mono">HttpOnly</span> limita o cookie às requisições HTTP, longe dos scripts da página.</p>
<p>Cookies também servem para <b>rastrear</b> o usuário entre visitas e sites. Isso envolve privacidade e a LGPD (Lei Geral de Proteção de Dados Pessoais, Lei 13.709/2018).</p>`},
{t:"Cache web",html:`<p>Um <b>cache</b> guarda cópias de objetos para não buscá-los de novo na origem. Ele pode estar no navegador, num proxy da empresa ou numa CDN.</p>
<p>Quem decide o que pode ser guardado é o servidor de origem, com o cabeçalho <span class="mono">Cache-Control</span> (RFC 9111):</p>
<ul><li><span class="mono">max-age=3600</span>: a cópia vale por 3.600 s; depois disso, fica "velha" e precisa ser revalidada;</li>
<li><span class="mono">no-cache</span>: pode guardar, mas não pode usar a cópia sem antes confirmar com a origem;</li>
<li><span class="mono">no-store</span>: nenhum cache pode guardar nada da requisição nem da resposta. É o caso de páginas com dados pessoais;</li>
<li><span class="mono">private</span>: só o cache do próprio usuário pode guardar; um cache compartilhado (proxy, CDN) não.</li></ul>
<p>Um cache mal configurado pode entregar conteúdo velho, ou entregar a um usuário a página personalizada de outro. Por isso essas regras existem.</p>`},
{t:"GET condicional",html:`<p>Quando a cópia guardada fica velha, o cache não precisa baixá-la de novo: ele <b>pergunta</b> se ela mudou. Há duas formas:</p>
<ul><li><b>Por data:</b> o servidor mandou <span class="mono">Last-Modified</span>; o cache pergunta com <span class="mono">If-Modified-Since</span> (aula 10.1).</li>
<li><b>Por etiqueta:</b> o servidor mandou uma <span class="mono">ETag</span> (<i>entity tag</i>, etiqueta da versão do objeto, por exemplo <span class="mono">"v1"</span>); o cache pergunta com <span class="mono">If-None-Match: "v1"</span>.</li></ul>
<p>Se a versão não mudou, o servidor responde <b>304 Not Modified</b>, só com cabeçalhos. Pela RFC 9110, é assim para GET e HEAD; para os outros métodos, a condição falsa dá <b>412</b> (<i>Precondition Failed</i>).</p>
<p><b>Um 304 não é um download:</b> é a confirmação de que a cópia local vale. No teste local desta aula, o pedido com <span class="mono">If-None-Match: "v1"</span> recebeu <span class="mono">304</span> sem corpo.</p>`},
{t:"O cache e o enlace de acesso",html:`<p><b>Exemplo 10.2.1.</b> Um enlace de acesso de 100 Mb/s. Os usuários pedem 90 objetos por segundo, de 1 Mbit cada. Na Internet, cada objeto leva cerca de 300 ms; um acerto no cache da rede local leva cerca de 10 ms.</p>
<ul><li><b>Sem cache:</b> 90 Mb/s no enlace, intensidade de tráfego 90 ÷ 100 = <b>0,9</b>. Perto de 1, a fila cresce e o atraso fica imprevisível (Módulo 1).</li>
<li><b>Com cache e 40% de acertos:</b> só 60% saem pelo enlace: 54 Mb/s, intensidade <b>0,54</b>. O tempo médio fica em 0,4 × 10 + 0,6 × 300 = <b>184 ms</b>, sem contar a fila, que ficou pequena.</li></ul>
<p>O cache resolveu a saturação <b>sem aumentar o enlace</b>. É o mesmo raciocínio das empresas que distribuem atualizações de sistema por um cache local, ou por compartilhamento entre as próprias máquinas.</p>`},
{t:"Streaming adaptativo",html:`<p>O vídeo pela Internet usa HTTP comum. Os padrões são o <b>DASH</b> (<i>Dynamic Adaptive Streaming over HTTP</i>, MPEG-DASH, ISO/IEC 23009-1) e o <b>HLS</b> (<i>HTTP Live Streaming</i>, RFC 8216):</p>
<ul><li>o vídeo é dividido em <b>pedaços</b> de poucos segundos, e cada pedaço existe em várias taxas;</li>
<li>um <b>manifesto</b> lista as versões: <span class="mono">.mpd</span> no DASH e <span class="mono">.m3u8</span> no HLS;</li>
<li>o <b>cliente</b> mede a vazão e o nível do buffer e escolhe a versão de cada pedaço.</li></ul>
<p><b>Exemplo 10.2.2.</b> Versões de 1, 3 e 6 Mb/s, com vazão medida de 4,5 Mb/s: o cliente escolhe <b>3 Mb/s</b>, a maior que cabe com folga. Se a vazão cai para 2 Mb/s com 20 s de vídeo no buffer, chegam 2/3 de segundo de vídeo por segundo e 1 s é consumido. O buffer cai 1/3 de segundo por segundo e se esgotaria em <b>60 s</b>. Antes disso, o cliente passa para 1 Mb/s, e a imagem não trava.</p>
<p>Qualidade que oscila, portanto, quase sempre é vazão instável no caminho, com o player fazendo exatamente o que deve.</p>`},
{t:"CDN",html:`<p>Uma <b>CDN</b> (<i>Content Delivery Network</i>, rede de entrega de conteúdo) mantém cópias do conteúdo em muitos pontos, perto dos usuários. Há duas estratégias:</p>
<ul><li>entrar <b>dentro das redes de acesso</b> dos provedores, com muitos servidores pequenos;</li>
<li>ficar em <b>poucos pontos grandes</b>, junto aos IXPs (<i>Internet Exchange Points</i>, pontos de troca de tráfego; Módulo 8).</li></ul>
<p><b>Como o usuário chega ao servidor certo:</b></p>
<ul><li><b>Pelo DNS:</b> o servidor autoritativo da CDN responde com um endereço diferente conforme quem pergunta;</li>
<li><b>Por anycast:</b> o mesmo endereço é anunciado em vários pontos, e o roteamento leva ao mais próximo (Módulo 8).</li></ul>
<p>Para provedores regionais, hospedar caches das grandes plataformas e participar de IXPs reduz o custo de trânsito.</p>`},
{t:"O limite da escolha pelo DNS",html:`<p>Quando a CDN escolhe pelo DNS, quem pergunta ao autoritativo dela <b>não é o usuário</b>, e sim o servidor DNS recursivo que o usuário usa (aula 10.3). A CDN vê o endereço do resolvedor.</p>
<p>Quem usa um resolvedor público, atendido de um ponto distante, pode ser mandado a um servidor de conteúdo longe de casa.</p>
<p>A extensão <b>ECS</b> (<i>EDNS Client Subnet</i>, RFC 7871) é uma opção do EDNS (<i>Extension Mechanisms for DNS</i>, extensões do DNS) que permite ao resolvedor informar parte do endereço do cliente. A escolha melhora, mas o custo é de <b>privacidade</b>: uma informação do usuário vai junto na consulta.</p>
<p><b>No diagnóstico:</b> o mesmo nome consultado em dois resolvedores diferentes pode dar endereços diferentes. Com CDN, isso é normal.</p>`},
{t:"P2P: quem envia é quem recebe",html:`<p>Para distribuir um arquivo de F bits a N pares, o tempo mínimo é limitado assim:</p>
<ul><li><b>Cliente-servidor:</b> D ≥ máx(N·F ÷ u<sub>s</sub>, F ÷ d<sub>mín</sub>). O servidor precisa enviar N cópias.</li>
<li><b>P2P:</b> D ≥ máx(F ÷ u<sub>s</sub>, F ÷ d<sub>mín</sub>, N·F ÷ (u<sub>s</sub> + Σu<sub>i</sub>)). Os pares também enviam.</li></ul>
<p>Aqui u<sub>s</sub> é o upload do servidor, d<sub>mín</sub> o menor download entre os pares e u<sub>i</sub> o upload de cada par. No P2P, a <b>capacidade de envio cresce com o número de pares</b>.</p>
<p><b>Exemplo 10.2.3:</b> F = 1 Gbit, 100 pares, u<sub>s</sub> = 100 Mb/s, d<sub>mín</sub> = 20 Mb/s e u<sub>i</sub> = 5 Mb/s. Cliente-servidor: <b>1.000 s</b>. P2P: <b>cerca de 167 s</b>.</p>
<p>No BitTorrent, os termos são: o <i>torrent</i> (o conjunto de pares de um arquivo), o rastreador (quem lista os pares), os pedaços, a regra do "mais raro primeiro" e o "olho por olho" (envia mais a quem mais lhe envia).</p>`},
{t:"Na profissão e erros comuns",html:`<ul><li><b>Empresas:</b> atualizações de sistema e de antivírus por cache local ou por entrega entre pares (o Windows tem otimização de entrega) aliviam o enlace de acesso.</li>
<li><b>Provedores:</b> caches das plataformas dentro da rede e presença em IXPs reduzem o trânsito pago.</li>
<li><b>Diagnóstico:</b> endereços diferentes para o mesmo nome em resolvedores diferentes indicam CDN, não erro.</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li><b>"304 é um download."</b> É só a confirmação de que a cópia vale.</li>
<li><b>"Vídeo oscilando é defeito do player."</b> Em geral é vazão instável.</li>
<li><b>"Mais cache sempre ajuda."</b> Conteúdo personalizado ou <span class="mono">no-store</span> não pode ser guardado, e um cache mal configurado entrega conteúdo velho ou de outro usuário.</li>
<li><b>"Todo servidor atende faixas de bytes."</b> O servidor simples do Python ignorou o <span class="mono">Range</span> e mandou o arquivo inteiro, com 200 (teste desta aula).</li></ul>`}
];
