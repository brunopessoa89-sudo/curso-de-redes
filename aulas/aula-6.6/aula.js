/* Aula do professor — Aula 6.6. Uma seção por slide. Base: Aula 6.6 da cópia de revisão (v2_revisao/modulo-06.md), com o lote L6f.
   O ICMP e o UDP foram apresentados no Módulo 1; o TTL, no Módulo 4; o NDP, no Módulo 5; o 3/4 e a PMTUD, na aula 6.5; as ACLs, no Módulo 12. */
window.AULA=[
{t:"Quando algo dá errado",html:`
<p>Um roteador recebe um pacote e não consegue entregá-lo: não há rota, o TTL acabou, o pacote é grande demais. Como a origem fica sabendo? Pelo <b>ICMP</b> (<i>Internet Control Message Protocol</i>, Módulo 1), o canal de avisos da camada de rede.</p>
<p>O <span class="mono">ping</span> e o <span class="mono">traceroute</span> são construídos sobre ele. Bloqueá-lo sem critério quebra a rede de formas difíceis de diagnosticar, como o buraco negro de MTU da aula 6.5.</p>
<p>Exames: CCST 1.5 e 5.3; CCNA v2.0 2.4.</p>`},
{t:"O ICMP por dentro",html:`
<ul><li>Vai <b>dentro do IP</b>, com o campo protocolo = <b>1</b>.</li>
<li>Cada mensagem tem um <b>tipo</b> (o assunto) e um <b>código</b> (o detalhe). "3/4" quer dizer tipo 3, código 4.</li>
<li>As mensagens de <b>erro</b> carregam o cabeçalho IP e os primeiros bytes do pacote que causou o problema. É assim que a origem descobre de qual conexão se trata.</li></ul>
<p>O Tanenbaum conta cerca de uma dúzia de tipos em uso; a lista completa e atual é mantida pela IANA (Módulo 4).</p>`},
{t:"Mensagens do IPv4",html:`
<table><tr><th>Tipo/código</th><th>Mensagem</th><th>Quem envia</th></tr>
<tr><td>8/0 e 0/0</td><td>Pedido e resposta de eco</td><td>O ping e quem responde</td></tr>
<tr><td>3/0</td><td>Rede inalcançável</td><td>Roteador sem rota</td></tr>
<tr><td>3/1</td><td>Host inalcançável</td><td>Roteador da rede final, sem resposta ARP; alguns também o usam quando falta a rota (Lab 6.4)</td></tr>
<tr><td>3/3</td><td>Porta inalcançável</td><td>Destino sem aplicação naquela porta UDP</td></tr>
<tr><td>3/4</td><td>Fragmentação necessária e DF ligado</td><td>Roteador antes de um MTU menor</td></tr>
<tr><td>3/13</td><td>Proibido administrativamente</td><td>Roteador ou firewall com filtro</td></tr>
<tr><td>5</td><td>Redirecionamento</td><td>Roteador indicando outro gateway da mesma rede</td></tr>
<tr><td>11/0</td><td>TTL esgotado em trânsito</td><td>Roteador que zerou o TTL</td></tr>
<tr><td>11/1</td><td>Tempo de remontagem esgotado</td><td>Destino a quem faltou fragmento</td></tr>
<tr><td>12</td><td>Problema de parâmetro</td><td>Quem achou um cabeçalho inválido</td></tr></table>
<p>O <i>source quench</i> (tipo 4), que pedia à origem para desacelerar, caiu em desuso: avisos extras no meio do congestionamento pioram a situação, e o controle passou para o TCP (Módulo 9).</p>`},
{t:"ICMPv6",html:`
<p>No IPv6, o ICMPv6 (RFC 4443) vem no <b>próximo cabeçalho 58</b>. Os papéis são os mesmos, com outros números, e ele ganha funções que no IPv4 eram de outros protocolos:</p>
<table><tr><th>Tipo</th><th>Mensagem</th></tr>
<tr><td>1</td><td>Destino inalcançável (código 4: porta inalcançável)</td></tr>
<tr><td>2</td><td><b>Pacote muito grande</b>: a PMTUD do IPv6 (aula 6.5)</td></tr>
<tr><td>3</td><td>Tempo excedido: o limite de saltos chegou a zero</td></tr>
<tr><td>4</td><td>Problema de parâmetro</td></tr>
<tr><td>128 e 129</td><td>Pedido e resposta de eco</td></tr>
<tr><td>133 a 137</td><td>NDP (Módulo 5): RS, RA, NS, NA e Redirect</td></tr></table>
<p>Consequência prática: bloquear o ICMPv6 inteiro desliga a descoberta de vizinhos e de roteadores. O IPv6 para de funcionar no enlace.</p>`},
{t:"Como o traceroute funciona",html:`
<ol><li>A origem envia sondas com TTL 1, depois 2, 3, e assim por diante; três por salto, por padrão.</li>
<li>Cada roteador que zera o TTL descarta a sonda e devolve um <b>11/0</b>, revelando o próprio endereço.</li>
<li>O destino responde de outro jeito, e é assim que a origem sabe que chegou:
<ul><li><b>Linux e IOS:</b> sondas UDP para portas altas (a partir de 33434 no Linux); o destino responde <b>3/3</b>;</li>
<li><b>Windows</b> (<span class="mono">tracert</span>): sondas de eco ICMP; o destino responde <b>0/0</b>.</li></ul></li></ol>
<p>A ferramenta foi criada por Van Jacobson em 1987 e não precisa de nenhum privilégio na rede: usa uma mensagem de erro que não foi feita para isso. O endereço mostrado em cada salto é o da interface que gerou o 11/0; por isso o mesmo roteador pode aparecer com endereços diferentes conforme o sentido.</p>`},
{t:"Caracteres do IOS",html:`
<table><tr><th>Ping</th><th>Significado</th><th>Traceroute</th><th>Significado</th></tr>
<tr><td class="mono">!</td><td>Resposta</td><td class="mono">*</td><td>Sonda sem resposta</td></tr>
<tr><td class="mono">.</td><td>Tempo esgotado</td><td class="mono">!H</td><td>Host inalcançável</td></tr>
<tr><td class="mono">U</td><td>Destino inalcançável</td><td class="mono">!N</td><td>Rede inalcançável</td></tr>
<tr><td class="mono">M</td><td>Não pôde fragmentar (3/4)</td><td class="mono">!A</td><td>Proibido administrativamente</td></tr>
<tr><td class="mono">&amp;</td><td>TTL esgotado</td><td class="mono">P</td><td>Protocolo inalcançável</td></tr></table>
<p>Leituras típicas (Exemplo 6.6.1): <span class="mono">.!!!!</span> é o primeiro pacote perdido enquanto o ARP resolve; <span class="mono">U.U.U</span> é um aviso de inalcançável com o limite de taxa entre eles; <span class="mono">.....</span> é silêncio total, seja de ida, de volta, de filtro ou de destino desligado.</p>`},
{t:"Controles no IOS",html:`
<ul><li><span class="mono">no ip unreachables</span> (interface): o roteador deixa de enviar destino inalcançável por ela. O traceroute até ali termina em <span class="mono">* * *</span>, porque o 3/3 final some. O 11/0 não depende desse comando.</li>
<li><span class="mono">ip icmp rate-limit unreachable &lt;ms&gt;</span>: limita os avisos de inalcançável. O IOS já limita por padrão (um a cada 500 ms em muitas versões), o que explica o <span class="mono">U.U.U</span> e o <span class="mono">*</span> isolado no meio de um salto.</li>
<li><span class="mono">no ip redirects</span>: desliga o redirecionamento, comum em interfaces com FHRP (<i>First Hop Redundancy Protocol</i>, redundância de gateway; Módulo 7).</li></ul>
<p>No Packet Tracer 9.0.1, <span class="mono">ip unreachables</span> não existe na interface: <span class="mono">show ip interface</span> diz "ICMP unreachables are always sent". O efeito pode ser imitado filtrando o 3/3 no caminho com uma lista de acesso, mas aí o aviso é gerado e descartado, e não deixa de existir.</p>`},
{t:"Política de filtragem",html:`
<p>A regra é <b>filtrar por tipo e limitar a taxa</b>, não bloquear tudo:</p>
<table><tr><th>Mensagem</th><th>Recomendação geral</th></tr>
<tr><td>3/4 e ICMPv6 tipo 2</td><td><b>Permitir sempre</b>: sem elas, a PMTUD quebra</td></tr>
<tr><td>11</td><td>Permitir na entrada: o traceroute depende dela</td></tr>
<tr><td>3 (inalcançável)</td><td>Permitir na entrada: encurta o tempo de falha</td></tr>
<tr><td>Eco no IPv4 (8/0)</td><td>Política local; de fora, com limite de taxa</td></tr><tr><td>Eco no IPv6 (128 e 129)</td><td>Não descartar o que atravessa o firewall (RFC 4890)</td></tr>
<tr><td>5 (redirecionamento)</td><td>Bloquear vindo de fora</td></tr>
<tr><td>NDP (133 a 136)</td><td>Permitir no enlace local</td></tr><tr><td>Redirecionamento do IPv6 (137)</td><td>Decidir na política</td></tr></table>
<p>A RFC 4890 detalha a política do ICMPv6. As listas que aplicam essas regras, as ACLs (<i>Access Control Lists</i>), são do Módulo 12.</p>
<p><b>Erros comuns:</b> "bloquear o ICMP aumenta a segurança" (reduz pouco a exposição e quebra a PMTUD e o diagnóstico); "<span class="mono">* * *</span> no fim é destino fora do ar" (pode ser só filtro: teste o serviço); "o tracert e o traceroute dão sempre o mesmo resultado" (as sondas são diferentes).</p>`},
{t:"O que a execução mostrou",html:`
<p><b>Windows</b> (parte A do Lab 6.4, captura com tshark): <span class="mono">tracert -d</span> até um servidor externo deu 11 saltos e 33 sondas de eco, com TTL 1, 1, 1, 2, 2, 2… Os saltos 1 a 10 devolveram 11/0, e o destino devolveu 0/0. No meio, cinco saltos com endereços privados 10.x: o provedor numera os enlaces internos assim.</p>
<p><b>EVE-NG</b> (parte B, IOL 15.5(2)T): <span class="mono">traceroute 10.3.3.1</span> → <span class="mono">1 10.0.13.2 1 msec * 0 msec</span>; com <span class="mono">no ip unreachables</span> no R3, <span class="mono">* * *</span> em todos os saltos; <span class="mono">ping 192.0.2.1</span> → <span class="mono">U.U.U</span>; e o traceroute mostrou o ISP primeiro como salto comum e depois <span class="mono">3 203.0.113.1 !H * !H</span>.</p>
<p><b>Na profissão:</b> a política de ICMP faz parte do padrão do firewall de borda, e o monitoramento por ping precisa de destinos que respondam ao eco sem limitação agressiva, ou os gráficos mostram perda falsa.</p>`}];
