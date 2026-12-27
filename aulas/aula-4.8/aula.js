/* Aula do professor — Aula 4.8. Uma seção por slide. Base: Aula 4.8 da cópia de revisão (v2_revisao/modulo-04.md), com o lote L4h.
   Os comandos básicos do cliente (ipconfig, ip addr, renovação) estão na Aula 1.8; o DNS, no Módulo 10; o proxy ARP, no Módulo 2. */
window.AULA=[
{t:"Poucos erros, muitos chamados",html:`
<p>Quando alguém diz "a rede caiu", quase sempre a rede está no ar: um computador é que está mal configurado, ou um roteador não sabe o caminho de volta. Na camada 3 de uma rede local, a maioria dos chamados vem de <b>cinco erros</b>:</p>
<ul>
<li>máscara errada;</li>
<li>gateway errado ou ausente;</li>
<li>endereço duplicado;</li>
<li>DHCP (<i>Dynamic Host Configuration Protocol</i>, aula 4.7) sem resposta;</li>
<li>rota de volta ausente.</li>
</ul>
<p>Esta aula fecha o Módulo 4 juntando tudo o que veio antes — endereço e máscara (4.2), sub-redes (4.3), rotas (4.5 e 4.6) e DHCP (4.7) — num método: testar <b>de dentro para fora</b>, um passo de cada vez, até achar o ponto onde o pacote para.</p>
<p>É o que cobram o tópico 3.4 do CCST e os tópicos 1.3 (endereços e sub-redes) e 1.6 (configuração IP dos clientes) do CCNA v2.0.</p>`},
{t:"O que o host consulta antes de enviar",html:`
<p>Antes de mandar um pacote, o computador decide sozinho, sem perguntar a ninguém:</p>
<ol>
<li><b>O destino está na minha rede?</b> Ele aplica a <b>própria máscara</b> ao próprio endereço e ao do destino (o "E" bit a bit da aula 4.2). Se as redes coincidem, o destino é local.</li>
<li><b>Local:</b> pergunta o MAC do destino com ARP (<i>Address Resolution Protocol</i>, Módulo 2) e entrega direto.</li>
<li><b>Remoto:</b> pergunta com ARP o MAC do <b>gateway</b> e entrega o pacote a ele.</li>
</ol>
<p>Por isso, máscara e gateway errados quebram a rede <b>no próprio computador</b>, antes de qualquer roteador. As duas tabelas que ele consulta podem ser vistas:</p>
<table><tr><th>Informação</th><th>Windows</th><th>Linux</th><th>macOS</th></tr>
<tr><td>Tabela de roteamento do host</td><td><code>route print</code></td><td><code>ip route</code></td><td><code>netstat -rn</code></td></tr>
<tr><td>Tabela ARP (IP → MAC já aprendidos)</td><td><code>arp -a</code></td><td><code>ip neigh</code></td><td><code>arp -a</code></td></tr></table>
<p>Na tabela de roteamento do host, a linha 0.0.0.0/0 (ou <i>default</i>) é o gateway. Os comandos para ver IP e renovar o DHCP estão na Aula 1.8; para o diagnóstico, acrescente: o <b>servidor DHCP</b> que entregou o endereço aparece no <code>ipconfig /all</code> do Windows; no macOS, <code>ipconfig getpacket en0</code> mostra a concessão inteira, e <code>sudo ipconfig set en0 DHCP</code> renova pela linha de comando.</p>`},
{t:"A sequência de dentro para fora",html:`
<p>Cada passo prova uma coisa. Se ele falha, o problema está ali, e não adianta testar mais longe.</p>
<table><tr><th>#</th><th>Teste</th><th>Se funcionar, provou que…</th></tr>
<tr><td>1</td><td>Ler IP, máscara e gateway</td><td>a configuração é coerente: o gateway está na sub-rede do host</td></tr>
<tr><td>2</td><td><code>ping 127.0.0.1</code></td><td>a pilha TCP/IP do próprio computador funciona. 127.0.0.1 é o <b>loopback</b>: o pacote nem chega à placa de rede</td></tr>
<tr><td>3</td><td><code>ping &lt;seu IP&gt;</code></td><td>o endereço está mesmo na interface</td></tr>
<tr><td>4</td><td><code>ping &lt;gateway&gt;</code> e <code>arp -a</code></td><td>o cabo, a porta, a VLAN e o gateway respondem; o MAC dele foi resolvido</td></tr>
<tr><td>5</td><td>ping a um destino remoto <b>por IP</b></td><td>o roteamento funciona na ida <b>e</b> na volta</td></tr>
<tr><td>6</td><td>o mesmo destino <b>por nome</b></td><td>o DNS funciona (Módulo 10)</td></tr>
<tr><td>7</td><td>se o passo 5 falhou: traceroute e <code>show ip route</code></td><td>onde o pacote para; nos roteadores, confira a rota do destino <b>e da origem</b></td></tr></table>
<p>Atenção ao passo 5: o ping só volta se <b>os dois sentidos</b> funcionarem. Uma falha ali não diz qual deles quebrou.</p>`},
{t:"Gateway errado ou ausente",html:`
<p>Sintoma clássico: <b>"acesso a rede local, mas nada fora dela"</b>. O host entrega o tráfego remoto ao gateway; se o gateway não existe ou não é alcançável, nada sai.</p>
<p><b>Chamado A do Lab 4.4</b>, conferido no Packet Tracer (na primeira execução, com 10.1.1.30): um PC da LAN-A ficou com IP fixo <b>10.1.1.15</b>, máscara <b>255.255.255.128</b> (/25) e gateway <b>10.1.1.129</b>.</p>
<ul>
<li>A /25 do PC vai de 10.1.1.0 a 10.1.1.127. O gateway .129 fica <b>fora</b> dela — e nenhum equipamento tem esse endereço.</li>
<li>O PC pinga o vizinho e o R1 (10.1.1.1), porque os dois estão dentro da /25 dele, e o R1, com /24, também vê o PC como local e responde direto.</li>
<li>Nada fora da LAN responde: o tráfego remoto vai para um gateway que não existe.</li>
</ul>
<p>Duas lições. Primeiro, <b>pingar o gateway configurado</b>, e não o gateway que você acha que está configurado. Segundo, repare que o lab usa 10.1.1.15, um endereço <b>excluído</b> do conjunto DHCP (.1 a .20). Um IP fixo dentro do conjunto pode, mais tarde, ser entregue a outro computador e gerar um conflito: endereço fixo vai sempre numa faixa excluída.</p>`},
{t:"Máscara errada: maior ou menor",html:`
<p>A máscara decide o que o host acha que é "local". Errada, ele toma decisões erradas sem dar nenhum aviso.</p>
<p><b>Máscara maior que a real</b> (/25 numa rede /24): metade da rede verdadeira parece "fora".</p>
<ul>
<li>O host manda ao gateway o tráfego para essa metade. O roteador recebe e devolve o pacote <b>pela mesma interface</b> por onde chegou.</li>
<li>Como o desvio era desnecessário, o roteador avisa o host com um <b>ICMP Redirect</b> (ICMP é o <i>Internet Control Message Protocol</i>, o protocolo de mensagens de controle do IP; o Redirect diz "para esse destino, mande direto"). Funciona, de um jeito estranho e mais lento.</li>
<li>Se o gateway configurado ficar na outra metade, nem isso: o host só fala com a metade dele.</li>
</ul>
<p><b>Máscara menor que a real</b> (/16 numa rede /24): endereços de <b>outras</b> redes parecem "dentro".</p>
<ul>
<li>O host faz ARP direto por eles, em vez de mandar ao gateway. Ninguém responde, e o tráfego falha.</li>
<li>Ou funciona "por sorte": o roteador responde ao ARP em nome do destino (<b>proxy ARP</b>, Módulo 2, ativo por padrão no IOS). O erro fica escondido até alguém desligar o proxy ARP.</li>
</ul>
<p>Confirmação nos dois casos: compare a máscara do host com a da interface do gateway (<code>show ip interface brief</code> não mostra máscara; use <code>show ip interface</code> ou <code>show running-config</code>).</p>`},
{t:"Sem DHCP e endereço duplicado",html:`
<p><b>169.254.x.x.</b> O Windows, sem resposta do DHCP, inventa um endereço da faixa 169.254.0.0/16: é o <b>APIPA</b> (<i>Automatic Private IP Addressing</i>, endereçamento privado automático). Ele só fala com outros 169.254 da mesma rede. No Packet Tracer, o PC fica em 0.0.0.0 e mostra "DHCP request failed." (Apêndice E.12).</p>
<p>Ordem de verificação, da aula 4.7: porta e VLAN do cliente → relay na interface dos clientes → conjunto no servidor → rota do servidor até o giaddr. No <b>chamado B do Lab 4.4</b>, a resposta estava no relay: <code>show ip interface g0/2 | include Helper</code> no R3 mostrou <span class="mono">Helper address is not set</span>.</p>
<p><b>Endereço duplicado.</b> Dois equipamentos com o mesmo IP disputam o endereço: a conexão cai e volta, e o sistema avisa conflito.</p>
<ul>
<li><code>arp -a</code> em momentos diferentes mostra <b>MACs diferentes</b> para o mesmo IP.</li>
<li>Com a tabela MAC do switch (aula 2.5), chega-se à porta de cada um.</li>
<li>Se o endereço repetido for <b>do roteador</b>, como o do gateway, ele registra <span class="mono">%IP-4-DUPADDR</span> com o MAC do outro equipamento.</li>
<li>No servidor DHCP, <code>show ip dhcp conflict</code> lista os endereços que o teste de ping encontrou ocupados.</li>
</ul>`},
{t:"A volta: o lado que o traceroute não mostra",html:`
<p>O traceroute mostra a <b>ida</b>. Se a resposta não volta, ele só mostra <span class="mono">* * *</span> e parece que o pacote "parou" ali.</p>
<p><b>Exemplo 4.8.1</b>: um usuário da matriz acessa a Internet, mas não o servidor da filial (10.2.2.50).</p>
<ul>
<li>O traceroute chega ao R2 e depois só mostra <span class="mono">* * *</span>.</li>
<li>No R2, a rota para o servidor existe, e <code>ping 10.2.2.50 source g0/2</code> responde: o servidor está ativo. O R2 está na mesma rede dele, e essa resposta não precisa de gateway.</li>
<li>O problema estava <b>no servidor</b>: gateway 10.2.2.254, um endereço que não existe. As respostas para a matriz não tinham para onde ir.</li>
</ul>
<p><b>O TTL da resposta conta os saltos da volta.</b> Cada roteador tira 1. Quem responde começa com um valor fixo do sistema: 64 no Linux, 128 no Windows, 255 no Cisco IOS.</p>
<ul>
<li>No Lab 4.4, um PC da LAN-A pingando um da LAN-B recebeu <b>TTL 126</b>: 128 − 2, a volta passou por dois roteadores.</li>
<li>No Lab 4.2, o ISP respondeu com <b>TTL 252</b>: 255 − 3, a volta veio pelo caminho de reserva.</li>
<li>Um TTL menor que o esperado mostra que a volta passou por mais roteadores que o previsto; compare com o traceroute de ida, sem contar a linha do destino. É pista, não prova: o valor inicial pode ser alterado.</li>
</ul>`},
{t:"Quando funciona pelo caminho errado",html:`
<p>O erro mais traiçoeiro não gera chamado de "sem rede". <b>Chamado C do Lab 4.4</b>: "o monitoramento mostra o tráfego da filial A para a Internet passando pela filial B".</p>
<ul>
<li>No R1, a rota padrão principal foi digitada com o próximo salto <b>10.0.21.2</b>, em vez de 10.0.12.2. Nenhuma rede conectada contém 10.0.21.2, então a rota fica na configuração, mas <b>não entra na tabela</b> (aula 4.6).</li>
<li>A rota flutuante via R3, com AD 5, assume: <span class="mono">S* 0.0.0.0/0 [5/0] via 10.0.13.2</span>.</li>
<li>A ida passa por R1 → R3 → R2. A volta vem direto do R2 para o R1: o tráfego ficou <b>assimétrico</b>.</li>
</ul>
<p>A chave do diagnóstico é comparar duas listas: <code>show running-config | include ip route</code> (o que foi configurado) e <code>show ip route static</code> (o que está valendo). Uma rota que está na primeira e falta na segunda é suspeita.</p>
<p><b>Cuidado ao ler o traceroute.</b> No IOS, o R2 aparece com o endereço da interface por onde a sonda <b>entrou</b> (10.0.23.1). No Packet Tracer, com o da interface por onde <b>sai a resposta</b> (10.0.12.2), o que pode esconder o desvio (Apêndice E.37). Confirme o caminho com <code>show ip route</code> em cada salto.</p>`},
{t:"Registrar, corrigir e confirmar",html:`
<p>Cada chamado fecha com um registro no formato do Módulo 1: <b>sintoma, testes, causa, correção e verificação</b>. Assim, o próximo técnico não repete o diagnóstico e a equipe vê os erros que se repetem.</p>
<p><b>Dois erros de interpretação comuns:</b></p>
<ul>
<li><b>Testar só o ping ao destino final.</b> Sem os passos intermediários, não se sabe onde parou.</li>
<li><b>Concluir que o servidor está fora do ar</b> porque o ping falhou. O firewall dele pode bloquear ICMP (Módulo 1); teste o serviço (a porta) antes.</li>
</ul>
<p><b>Depois de corrigir</b>, o cliente pode continuar com a configuração antiga: renove o DHCP (<code>ipconfig /renew</code>) ou reconfigure o IP fixo. No Lab 4.3, as tentativas que falharam ainda tinham reservado endereços no conjunto.</p>
<p><b>No trabalho real:</b></p>
<ul>
<li><b>Help desk (CCST):</b> o roteiro de primeiro atendimento segue a sequência desta aula, com a captura do <code>ipconfig /all</code> anexada ao chamado.</li>
<li><b>NOC</b> (<i>Network Operations Center</i>, centro de operações da rede): os logs de IP duplicado e de conflito de DHCP chegam centralizados por syslog (Módulo 10) e são cruzados com a tabela MAC para achar o equipamento.</li>
</ul>`}
];
