/* Aula do professor — Aula 10.4. Uma seção por slide. Base: Aula 10.4 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10d;
   o servidor SMTP de teste desta pasta (127.0.0.1:2525, 17/12/2026) e consultas DNS de leitura (Resolve-DnsName, 17/12/2026).
   Fontes conferidas em 17/12/2026 (texto literal): RFC 5321 (2.3.1, 3.3, 4.1.1.3, 4.1.1.4, 4.2.2), RFC 6409 (3.1), RFC 8314 (3.3),
   RFC 7208 (2.4, 3.2, 4.5, 4.6.2, 4.6.4, 4.7, 5.1, 6.1), RFC 6376 (3.5, 3.6.2.1), RFC 9989 (DMARC; substituiu a 7489). */
window.AULA=[
{t:"Quem participa",html:`<p>O correio eletrônico tem três peças:</p>
<ul><li><b>agentes de usuário:</b> o programa de e-mail ou o webmail;</li>
<li><b>servidores de correio:</b> guardam a fila de saída e as caixas postais;</li>
<li><b>SMTP</b> (<i>Simple Mail Transfer Protocol</i>, protocolo simples de transferência de correio): leva a mensagem do cliente ao servidor e de servidor a servidor.</li></ul>
<p>Para <b>ler</b>, o cliente usa outro protocolo: <b>IMAP</b> (<i>Internet Message Access Protocol</i>, as mensagens ficam no servidor) ou o antigo <b>POP3</b> (<i>Post Office Protocol</i> versão 3, que baixa as mensagens para o cliente). No webmail, o navegador fala HTTPS com o servidor.</p>
<p><b>O caminho:</b> Ana envia pelo servidor de <span class="mono">example.net</span>. Esse servidor consulta o <b>MX</b> de <span class="mono">example.com</span> no DNS (aula 10.3), entrega pela porta 25, e Carla lê pelo IMAP.</p>
<p>O e-mail foi criado <b>sem autenticar o remetente</b>. Por isso ainda é o principal canal de <i>phishing</i>, e a defesa de hoje (SPF, DKIM e DMARC) mora no DNS.</p>`},
{t:"As portas",html:`<div class="tw"><table><tr><th>Uso</th><th>Porta</th><th>Segurança</th></tr>
<tr><td>servidor → servidor (SMTP)</td><td>25</td><td>STARTTLS oportunista</td></tr>
<tr><td>submissão pelo cliente (SMTP)</td><td>587</td><td>STARTTLS e autenticação (RFC 6409)</td></tr>
<tr><td>submissão com TLS implícito</td><td>465</td><td>TLS desde o início (RFC 8314)</td></tr>
<tr><td>leitura IMAP</td><td>143 / <b>993</b></td><td>993 com TLS implícito</td></tr>
<tr><td>leitura POP3</td><td>110 / <b>995</b></td><td>995 com TLS implícito</td></tr></table></div>
<p><b>STARTTLS</b> é um comando: a conexão começa em texto claro e passa para TLS (<i>Transport Layer Security</i>, a camada de segurança da aula 12.4). No <b>TLS implícito</b>, o <i>handshake</i> começa logo que a conexão TCP abre, sem texto claro antes.</p>
<p>A RFC 8314 recomenda que clientes e servidores implementem as duas formas: STARTTLS na 587 e TLS implícito na 465.</p>
<p><b>No firewall:</b> só os servidores de correio saem pela 25. Uma estação enviando pela 25 pode ser sinal de <i>malware</i>: investigue.</p>`},
{t:"Envelope × cabeçalhos",html:`<p>Para o SMTP, uma mensagem tem <b>envelope</b> e <b>conteúdo</b> (RFC 5321):</p>
<ul><li><b>envelope:</b> <span class="mono">MAIL FROM</span> (para onde vão os avisos de erro) e um ou mais <span class="mono">RCPT TO</span>. É o que os servidores usam para entregar;</li>
<li><b>conteúdo:</b> o que vai depois do <span class="mono">DATA</span>, com os <b>cabeçalhos</b> (<span class="mono">From:</span>, <span class="mono">To:</span>, <span class="mono">Subject:</span>) e o corpo. O <span class="mono">From:</span> é o que o usuário vê.</li></ul>
<p>O servidor responde 354 ao <span class="mono">DATA</span>, e o conteúdo termina com uma linha que só tem um ponto.</p>
<p><b>Os dois são independentes.</b> No teste desta aula, o servidor local aceitou com <span class="mono">250</span> uma mensagem com envelope <span class="mono">ana@example.net</span> e <span class="mono">From: Diretoria &lt;diretoria@example.com&gt;</span>. É assim que se falsifica o remetente exibido.</p>`},
{t:"SPF",html:`<p>O <b>SPF</b> (<i>Sender Policy Framework</i>, RFC 7208) é um TXT no domínio que diz <b>quais servidores podem enviar</b> em nome dele. O receptor compara o IP de quem entrega com a lista, usando o domínio do <b>envelope</b> (<span class="mono">MAIL FROM</span>). Com o envelope vazio (<span class="mono">&lt;&gt;</span>), usa <span class="mono">postmaster@</span> e o nome do HELO.</p>
<p class="mono">v=spf1 ip4:192.0.2.25 include:_spf.provedor.example -all</p>
<ul><li><span class="mono">ip4:</span> e <span class="mono">ip6:</span> listam endereços ou blocos;</li>
<li><span class="mono">include:</span> incorpora a lista de um provedor; <span class="mono">mx</span> e <span class="mono">a</span> autorizam os servidores do MX ou do A;</li>
<li>o qualificador diz o resultado de quem casa: <span class="mono">+</span> passa (é o padrão), <span class="mono">-</span> falha, <span class="mono">~</span> falha "suave", <span class="mono">?</span> neutro.</li></ul>
<p>Os mecanismos são lidos <b>da esquerda para a direita</b>, e o primeiro que casa decide. O <span class="mono">all</span> casa com tudo: o que vem depois dele nunca é testado. Se nada casar e não houver <span class="mono">redirect</span>, o resultado é <b>neutro</b>.</p>
<p>O <span class="mono">example.com</span> real publica <span class="mono">v=spf1 -all</span>: nenhum servidor pode enviar em nome dele.</p>`},
{t:"Os limites do SPF",html:`<ul><li><b>Um registro só.</b> Com dois registros <span class="mono">v=spf1</span> no mesmo nome, o resultado é <b>permerror</b> (erro permanente). Junte os mecanismos num registro.</li>
<li><b>No máximo 10 consultas DNS.</b> Contam <span class="mono">include</span>, <span class="mono">a</span>, <span class="mono">mx</span>, <span class="mono">ptr</span>, <span class="mono">exists</span> e o modificador <span class="mono">redirect</span>, inclusive dentro de cada <span class="mono">include</span>. Não contam <span class="mono">ip4</span>, <span class="mono">ip6</span> e <span class="mono">all</span>. Acima de 10: permerror.</li>
<li><b><span class="mono">redirect=</span></b> entrega a avaliação inteira a outro domínio. Se ele não tiver SPF, o resultado é permerror. Com <span class="mono">all</span> no registro, o <span class="mono">redirect</span> é ignorado.</li></ul>
<p><b>Exemplo real</b> (17/12/2026): o <span class="mono">gmail.com</span> publica <span class="mono">v=spf1 redirect=_spf.google.com</span>, e esse registro só tem <span class="mono">ip4:</span> e <span class="mono">ip6:</span> e termina em <span class="mono">~all</span>. Total: uma consulta.</p>
<p><b>O SPF não protege o <span class="mono">From:</span> exibido:</b> ele verifica o envelope. Quem liga a verificação ao <span class="mono">From:</span> é o DMARC.</p>`},
{t:"DKIM",html:`<p>No <b>DKIM</b> (<i>DomainKeys Identified Mail</i>, RFC 6376), o servidor de saída <b>assina</b> a mensagem: cabeçalhos escolhidos e o corpo. A assinatura vai num cabeçalho <span class="mono">DKIM-Signature</span>, com duas marcas importantes:</p>
<ul><li><span class="mono">d=</span> o domínio que assume a responsabilidade pela mensagem;</li>
<li><span class="mono">s=</span> o <b>seletor</b>, que permite ter várias chaves (uma por plataforma, ou a nova e a antiga numa troca).</li></ul>
<p>A chave pública fica no DNS em <span class="mono">&lt;seletor&gt;._domainkey.&lt;domínio&gt;</span>:</p>
<p class="mono quebra">sel1._domainkey.example.com. TXT "v=DKIM1; k=rsa; p=&lt;chave pública em base64&gt;"</p>
<p>O receptor busca a chave e confere se a mensagem foi alterada no caminho. Ao contrário do SPF, o DKIM não depende do IP de quem entrega: depende da assinatura que viaja com a mensagem.</p>`},
{t:"DMARC e alinhamento",html:`<p>O <b>DMARC</b> (<i>Domain-based Message Authentication, Reporting and Conformance</i>, RFC 9989, que substituiu a 7489) protege o <b><span class="mono">From:</span> que o usuário vê</b>. O registro fica em <span class="mono">_dmarc.&lt;domínio&gt;</span>.</p>
<p><b>A mensagem passa</b> se o SPF <b>ou</b> o DKIM passar <b>e</b> o domínio verificado estiver <b>alinhado</b> com o do <span class="mono">From:</span>:</p>
<ul><li><b>relaxado</b> (o padrão): basta o mesmo domínio organizacional, o registrado no registrador (<span class="mono">mail.example.com</span> alinha com <span class="mono">example.com</span>);</li>
<li><b>estrito</b>: os nomes precisam ser idênticos.</li></ul>
<div class="tw"><table><tr><th>Marca</th><th>Significado</th></tr>
<tr><td class="mono">p=</td><td>o que o dono do domínio pede para as falhas: <span class="mono">none</span> (só relatar), <span class="mono">quarantine</span> (suspeita), <span class="mono">reject</span> (recusar). Quem recebe decide</td></tr>
<tr><td class="mono">sp=</td><td>a política dos subdomínios; sem ela, vale o <span class="mono">p=</span></td></tr>
<tr><td class="mono">adkim= aspf=</td><td>alinhamento do DKIM e do SPF: <span class="mono">r</span> (padrão) ou <span class="mono">s</span></td></tr>
<tr><td class="mono">t=</td><td><span class="mono">y</span> marca a política como em teste; substitui o antigo <span class="mono">pct=</span>, retirado pela RFC 9989</td></tr>
<tr><td class="mono">rua=</td><td>para onde vão os relatórios agregados</td></tr></table></div>
<p>Sem registro no nome do <span class="mono">From:</span>, o receptor procura nos domínios acima, subindo a árvore do DNS (<i>DNS Tree Walk</i>). O <span class="mono">example.com</span> real usa <span class="mono">p=reject; sp=reject; adkim=s; aspf=s</span>.</p>`},
{t:"PTR e o Exemplo 10.4.2",html:`<p><b>PTR dos servidores de correio.</b> Muitos receptores exigem que o IP do servidor que entrega tenha um PTR e que o nome do PTR resolva de volta para o mesmo IP (<i>forward-confirmed reverse DNS</i>). Sem isso, a mensagem é recusada ou vai para o spam.</p>
<p><b>Exemplo 10.4.2.</b> O <span class="mono">example.com</span> publica SPF <span class="mono">v=spf1 ip4:192.0.2.25 -all</span> e DMARC <span class="mono">p=reject</span>. Chega uma mensagem com:</p>
<ul><li><span class="mono">From: diretoria@example.com</span>;</li>
<li>envelope <span class="mono">MAIL FROM:&lt;x@example.net&gt;</span>;</li>
<li>entregue pelo IP 203.0.113.77, sem DKIM.</li></ul>
<p>O SPF é avaliado no <span class="mono">example.net</span>; mesmo que passe, <b>não está alinhado</b> com <span class="mono">example.com</span>. Não há DKIM. O DMARC de <span class="mono">example.com</span> falha, e <span class="mono">p=reject</span> pede para <b>recusar</b>. Quem recebe decide.</p>`},
{t:"Implantação e suporte",html:`<p><b>Implantação em etapas:</b></p>
<ol><li>SPF com todos os remetentes legítimos;</li>
<li>DKIM em cada plataforma que envia pelo domínio;</li>
<li>DMARC <span class="mono">p=none</span> com <span class="mono">rua=</span>, para descobrir quem envia;</li>
<li>análise dos relatórios;</li>
<li><span class="mono">quarantine</span>, e por fim <span class="mono">reject</span>.</li></ol>
<p><b>Erros comuns:</b></p>
<ul><li>dois registros SPF no mesmo domínio;</li>
<li>publicar <span class="mono">p=reject</span> antes de mapear os remetentes: folha de pagamento, marketing e helpdesk passam a ser recusados (Lab 10.4, chamado C);</li>
<li>achar que o SPF protege o <span class="mono">From:</span>.</li></ul>
<p><b>No suporte:</b> os cabeçalhos <span class="mono">Received:</span> (um por servidor do caminho) e <span class="mono">Authentication-Results:</span> (o resultado de SPF, DKIM e DMARC) de uma mensagem recebida mostram por onde ela passou e por que foi aceita ou não.</p>`}
];
