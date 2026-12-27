/* Aula do professor — Aula 10.3. Uma seção por slide. Base: Aula 10.3 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10c;
   a ficha do Lab 10.1, Parte B (Windows 11, 09/12/2026, e dig +trace na VM Ubuntu), a ficha do Lab 10.3 (Packet Tracer 9.0.1, passo 6)
   e consultas de leitura feitas em 17/12/2026 com Resolve-DnsName e nslookup (example.com, nome de documentação).
   Fontes conferidas em 17/12/2026 (texto literal): RFC 2308 (2.1, 2.2, 3, 5), RFC 2181 (10.1, 10.3), RFC 7505 (3), RFC 3596 (2.5), RFC 7858 (3.1, 6). */
window.AULA=[
{t:"Nomes em vez de números",html:`<p>O <b>DNS</b> (<i>Domain Name System</i>, sistema de nomes de domínio) traduz nomes como <span class="mono">www.example.com</span> em endereços, e o contrário. Quase toda comunicação começa por uma consulta DNS. Por isso, "a Internet caiu" muitas vezes quer dizer "o DNS não responde".</p>
<p>O DNS é uma <b>hierarquia</b> distribuída:</p>
<ol><li><b>Raiz</b> (<span class="mono">.</span>): indica os servidores de cada domínio de topo;</li>
<li><b>Domínios de topo</b>, os TLDs (<i>Top-Level Domains</i>): <span class="mono">.com</span>, <span class="mono">.br</span>, <span class="mono">.org</span>… Indicam os servidores de cada domínio abaixo deles;</li>
<li><b>Servidores autoritativos:</b> respondem pelos registros de um domínio. O conjunto de registros que eles administram é a <b>zona</b>.</li></ol>
<p>Fora da hierarquia fica o <b>servidor recursivo</b>, ou resolvedor, que o cliente usa: o do provedor, o da empresa, o do roteador de casa ou um público.</p>`},
{t:"Recursiva e iterativa",html:`<p>Dois tipos de pergunta trabalham juntos:</p>
<ul><li><b>Recursiva:</b> o cliente pede ao resolvedor "a resposta final". Na captura, é a <i>flag</i> RD (<i>Recursion Desired</i>, recursão pedida); o resolvedor responde com RA (<i>Recursion Available</i>, recursão disponível).</li>
<li><b>Iterativa:</b> o resolvedor pergunta a cada nível da hierarquia. Cada um responde com a indicação do próximo.</li></ul>
<p><b>Exemplo 10.3.1, com as caches vazias:</b> o host pergunta ao resolvedor; o resolvedor pergunta à raiz ("vá ao <span class="mono">.com</span>"), ao TLD ("vá aos NS de <span class="mono">example.com</span>") e ao autoritativo, que entrega o registro A. São <b>8 mensagens</b>, 4 perguntas e 4 respostas. Com a resposta na cache do resolvedor, bastam <b>2</b>.</p>
<p>O <span class="mono">dig +trace</span> mostra essa cadeia. Na VM Ubuntu do curso, a consulta a <span class="mono">example.com</span> passou pelos servidores da raiz, depois pelos de <span class="mono">com.</span> e por fim pelos dois autoritativos do domínio.</p>`},
{t:"Cache e TTL",html:`<p>Cada registro tem um <b>TTL</b> (<i>Time To Live</i>, tempo de vida), em segundos. Resolvedores e clientes guardam a resposta por até esse tempo e, enquanto ela vale, respondem sem perguntar de novo.</p>
<p>No Lab 10.1, a mesma consulta repetida 8 s depois voltou com o TTL 8 s menor (197 → 189) e em 2 ms, contra 48 ms da primeira: a resposta veio da cache do resolvedor. Em 17/12, outra repetição: TTL 24 → 19 em cerca de 6 s.</p>
<p><b>O TTL não "propaga" nada:</b> ele diz <b>por quanto tempo a cópia antiga continua valendo</b>. Não existe propagação de DNS, e sim caches que expiram.</p>
<p><b>Respostas negativas também ficam na cache</b> (RFC 2308). Há dois casos:</p>
<ul><li><b>NXDOMAIN</b>, o nome não existe (código de erro "Name Error");</li>
<li><b>NODATA</b>, o nome existe, mas não tem registros do tipo pedido (código NOERROR, sem respostas).</li></ul>
<p>O tempo que a resposta negativa fica na cache é o <b>menor</b> entre o TTL do SOA e o campo MINIMUM do SOA. Criar um nome logo depois de alguém ter consultado pode, então, levar esse tempo para aparecer.</p>`},
{t:"Os registros",html:`<ul><li><b>A</b> e <b>AAAA:</b> nome → endereço IPv4 e IPv6. O <span class="mono">nslookup</span> de um nome pede os dois; <span class="mono">www.example.com</span> trouxe 2 de cada.</li>
<li><b>CNAME:</b> apelido → nome canônico.</li>
<li><b>MX:</b> servidores de correio do domínio, com preferência (o menor número é o preferido). O <b>MX nulo</b> (RFC 7505), com preferência 0 e servidor <span class="mono">.</span>, declara que o domínio não recebe e-mail. É o caso de <span class="mono">example.com</span>.</li>
<li><b>NS:</b> servidores autoritativos da zona.</li>
<li><b>PTR:</b> endereço → nome (resolução reversa).</li>
<li><b>SOA</b> (<i>Start of Authority</i>, início de autoridade): um por zona, com o servidor primário, o contato, o número de série e os temporizadores.</li>
<li><b>TXT:</b> texto livre, usado por SPF, DKIM e DMARC (aula 10.4) e por verificações de domínio. O <span class="mono">example.com</span> publica <span class="mono">v=spf1 -all</span>: nenhum servidor envia e-mail em nome dele.</li></ul>
<p><b>O SOA real de example.com</b> (17/12/2026): série 2422151317, atualização 10.000 s, nova tentativa 2.400 s, expiração 604.800 s e MINIMUM 1.800 s.</p>`},
{t:"Regras que derrubam zonas",html:`<ul><li><b>CNAME sozinho:</b> pela RFC 2181, um nome tem um CNAME <b>ou</b> outros registros, nunca os dois (a exceção são os registros de assinatura do DNSSEC). Por isso o domínio "nu" (<span class="mono">example.com</span>), que precisa de SOA e NS, não pode ser CNAME.</li>
<li><b>MX e NS não apontam para apelido:</b> o nome usado num NS ou num MX não deve ser um CNAME (RFC 2181).</li>
<li><b>Registro "cola":</b> se o servidor de nomes fica dentro do próprio domínio (<span class="mono">ns1.example.com</span> para <span class="mono">example.com</span>), o TLD guarda também o endereço de <span class="mono">ns1</span>. Sem ele, não haveria como chegar ao servidor que responde pelo domínio.</li>
<li><b>O ponto final:</b> num arquivo de zona, um nome sem ponto final é completado com o nome da zona. <span class="mono">mail.example.com</span> sem ponto vira <span class="mono">mail.example.com.example.com.</span></li>
<li><b>O número de série</b> do SOA precisa aumentar a cada mudança, ou os servidores secundários não copiam a zona nova.</li></ul>`},
{t:"Resolução reversa",html:`<p>Para achar o nome de um endereço, o DNS escreve o endereço <b>ao contrário</b>, sob um domínio especial:</p>
<ul><li><b>IPv4:</b> os quatro octetos invertidos, mais <span class="mono">.in-addr.arpa</span>. O 192.0.2.25 vira <span class="mono">25.2.0.192.in-addr.arpa</span>.</li>
<li><b>IPv6:</b> cada <b>dígito hexadecimal</b> (meio byte, um <i>nibble</i>) do endereço completo, do último para o primeiro, separados por pontos, mais <span class="mono">.ip6.arpa</span> (RFC 3596). São 32 dígitos, e os zeros que a forma curta esconde entram todos.</li></ul>
<p>Ao contrário, porque o DNS lê da direita para a esquerda, do geral para o específico, enquanto o endereço vai do geral (a rede) para o específico (o host). Invertido, o bloco de rede fica à direita e pode ser delegado.</p>
<p>A zona reversa é de quem administra o bloco: o provedor ou, com bloco próprio, a organização. Usos: logs legíveis, traceroute com nomes e verificação de servidores de correio (aula 10.4). No Lab 10.1, <span class="mono">nslookup 8.8.8.8</span> consultou <span class="mono">8.8.8.8.in-addr.arpa</span> e recebeu o PTR <span class="mono">dns.google</span>.</p>`},
{t:"Transporte e segurança",html:`<ul><li><b>UDP 53</b> para as consultas comuns;</li>
<li><b>TCP 53</b> para respostas grandes e transferências de zona;</li>
<li><b>DNS sobre TLS</b> (DoT, RFC 7858): TCP <b>853</b>;</li>
<li><b>DNS sobre HTTPS</b> (DoH, RFC 8484): a porta 443, a mesma da web.</li></ul>
<p>As versões cifradas escondem as consultas de quem está no caminho. Em troca, o administrador da rede deixa de ver esse tráfego, o que pesa em empresas que filtram por DNS.</p>
<p><b>Resolvedores abertos</b> à Internet são usados em ataques de amplificação: uma pergunta pequena com o endereço de origem falsificado gera uma resposta grande contra a vítima. Restrinja quem pode consultar o seu resolvedor (Módulo 12).</p>`},
{t:"As ferramentas",html:`<ul><li><b>Windows:</b> <span class="mono">nslookup nome</span>, <span class="mono">nslookup -type=MX dominio</span> e <span class="mono">nslookup nome servidor</span>. No PowerShell, <span class="mono">Resolve-DnsName nome -Type SOA</span> mostra os campos e o TTL. A cache local se vê com <span class="mono">ipconfig /displaydns</span>.</li>
<li><b>Linux:</b> <span class="mono">dig nome</span>, <span class="mono">dig MX dominio</span>, <span class="mono">dig @servidor nome</span>, <span class="mono">dig -x endereço</span> e <span class="mono">dig +trace nome</span>.</li></ul>
<p>O <span class="mono">nslookup</span> pergunta direto ao servidor e não usa a cache do Windows. O <span class="mono">ipconfig /flushdns</span> afeta o navegador e o <span class="mono">ping</span>, não ele.</p>
<p><b>No Cisco IOS:</b> <span class="mono">ip domain lookup</span> liga a resolução, <span class="mono">ip name-server</span> diz a quem perguntar, <span class="mono">ip domain name</span> dá o sufixo dos nomes curtos e <span class="mono">ip host</span> cria uma entrada fixa. O <span class="mono">show hosts</span> mostra a cache.</p>
<p>No Packet Tracer 9.0.1, o sufixo não é acrescentado: <span class="mono">ping srv-web</span> falhou e <span class="mono">ping srv-web.lab.example</span> funcionou (Lab 10.3, Apêndice E.25).</p>`},
{t:"Migração e erros comuns",html:`<p><b>Exemplo 10.3.3.</b> Um registro com TTL de 86.400 s (24 h) vai mudar na sexta, às 20 h:</p>
<ol><li>até quinta às 20 h, pelo menos um TTL antes, reduza o TTL para 300 s;</li>
<li>na sexta, às 20 h, mude o endereço: em cerca de 5 minutos, os caches que respeitam o TTL buscam o valor novo;</li>
<li>depois de estabilizar, volte o TTL ao normal;</li>
<li>se puder, mantenha o servidor antigo ativo por mais algum tempo: há caches que não respeitam o TTL.</li></ol>
<p><b>Erros comuns:</b></p>
<ul><li><b>"O DNS ainda não propagou."</b> Há caches guardando a resposta antiga até o fim do TTL.</li>
<li><b>"O ping por IP funciona e por nome não, então a rede está ok."</b> A rede até o destino está ok; falta conferir o caminho até o servidor DNS e o próprio servidor.</li>
<li><b>Esquecer o ponto final</b> no arquivo de zona.</li></ul>
<p><b>Na empresa:</b> DNS interno com duas instâncias, entregues pelo DHCP (Módulo 4); PTR para servidores e equipamentos de rede; redução prévia do TTL em todo plano de mudança.</p>`}
];
