/* Aula do professor — Aula 4.7. Uma seção por slide. Base: Aula 4.7 da cópia de revisão (v2_revisao/modulo-04.md).
   O diagnóstico completo de endereçamento é a aula 4.8; o DHCP snooping é o Módulo 12; o DHCPv6 e o SLAAC, o Módulo 5. */
window.AULA=[
{t:"Endereços entregues automaticamente",html:`
<p>Até aqui, todo endereço do curso foi digitado à mão. Numa empresa com centenas de computadores, telefones e notebooks que entram e saem, isso não escala: cada erro de digitação vira um conflito ou um computador sem rede.</p>
<p>O <b>DHCP</b> (<i>Dynamic Host Configuration Protocol</i>, protocolo de configuração dinâmica de hosts) entrega automaticamente o endereço, a máscara, o gateway e o DNS (<i>Domain Name System</i>, o serviço que traduz nomes em endereços). Funciona mesmo quando o servidor está em outra rede.</p>
<p>Ao fim da aula, você vai descrever as quatro mensagens e a renovação, configurar um servidor DHCP no IOS com exclusões, configurar o relay e explicar por que ele é necessário, pôr uma interface de roteador como cliente e diagnosticar onde a troca de mensagens para.</p>
<p>"Sem rede" num cliente quase sempre passa pelo DHCP. Tópicos CCST 1.5 e CCNA v2.0 1.7.</p>`},
{t:"DORA: as quatro mensagens",html:`
<p>O DHCP usa UDP (<i>User Datagram Protocol</i>, o transporte sem conexão): porta <b>67</b> no servidor e <b>68</b> no cliente. A troca tem quatro mensagens, lembradas pela sigla <b>DORA</b>:</p>
<ol><li><b>Discover</b> — cliente para todos: "preciso de um endereço". Origem 0.0.0.0 (o cliente ainda não tem endereço), destino 255.255.255.255 (broadcast).</li>
<li><b>Offer</b> — servidor para o cliente: "posso dar 10.10.10.50, com estes parâmetros".</li>
<li><b>Request</b> — cliente para todos, de novo em broadcast: "aceito a oferta do servidor X". O broadcast avisa os outros servidores que a oferta deles foi recusada.</li>
<li><b>ACK</b> — servidor para o cliente: "confirmado, por tal tempo".</li></ol>
<p>No Request, duas opções dizem qual oferta foi aceita: a <b>50</b> (<i>Requested IP Address</i>, o endereço oferecido) e a <b>54</b> (<i>Server Identifier</i>, o servidor escolhido). O campo ciaddr, do endereço atual do cliente, vai zerado.</p>
<p>Antes de oferecer, o servidor IOS faz um ping no endereço; se alguém responder, o endereço vai para a lista de conflitos. O cliente também confere com ARP (Módulo 2).</p>`},
{t:"O que o servidor entrega e por quanto tempo",html:`
<p>Além do endereço e da máscara, o servidor entrega <b>opções</b>, numeradas na RFC 2132: <b>gateway</b> (3), <b>servidores DNS</b> (6), nome de domínio (15), <b>tempo de concessão</b> (51) e outras. Há também opções de fabricante: a <b>150</b>, da Cisco, indica aos telefones IP o servidor TFTP (<i>Trivial File Transfer Protocol</i>) de onde baixam a configuração (Silvério, p. 393).</p>
<p>O endereço é <b>emprestado</b>, não dado. A <b>concessão</b> (<i>lease</i>) tem prazo:</p>
<ul><li>na metade do prazo (<b>T1</b>, 50%), o cliente pede renovação <b>ao servidor que concedeu</b>, em unicast;</li>
<li>sem resposta, aos 87,5% (<b>T2</b>), pede <b>a qualquer servidor</b>, em broadcast;</li>
<li>se a concessão vencer, o cliente perde o endereço.</li></ul>
<p>Com concessão de 1 dia, o cliente renova a cada 12 horas. Um servidor fora do ar por uma hora não derruba quem já tem endereço: esses clientes continuam com ele até o fim do prazo. Quem chega nesse intervalo fica sem endereço.</p>`},
{t:"Servidor DHCP no IOS",html:`
<p>Um roteador Cisco pode ser o servidor:</p>
<p class="mono">ip dhcp excluded-address 10.10.10.1 10.10.10.20<br>ip dhcp pool USUARIOS<br>&nbsp;network 10.10.10.0 255.255.255.0<br>&nbsp;default-router 10.10.10.1<br>&nbsp;dns-server 10.10.99.10<br>&nbsp;domain-name lab.example<br>&nbsp;lease 2</p>
<ul><li><code>ip dhcp excluded-address</code>: a faixa que o servidor <b>não</b> distribui — gateway, servidores, impressoras com endereço fixo. Fica <b>fora</b> do conjunto, no modo global.</li>
<li><code>ip dhcp pool</code>: cria o conjunto de endereços (<i>pool</i>).</li>
<li><code>network</code>: a rede do conjunto.</li>
<li><code>default-router</code> e <code>dns-server</code>: o gateway e o DNS entregues.</li>
<li><code>lease 2</code>: concessão de 2 dias. Sem ele, vale o padrão do IOS, 1 dia.</li></ul>
<p>Esquecer a exclusão é um erro clássico: o servidor pode entregar o endereço do gateway a um cliente, se o gateway não responder ao ping de teste, e a rede inteira sofre com o conflito.</p>`},
{t:"Por que o relay é necessário",html:`
<p>O Discover é um <b>broadcast</b>, e roteadores <b>não repassam broadcasts</b>. Se o servidor está em outra rede — o caso comum, um servidor central para todas as VLANs —, o pedido para no primeiro roteador.</p>
<p>A solução é o <b>agente relay</b>. Na interface voltada para os <b>clientes</b> (interface, SVI ou subinterface):</p>
<p class="mono">interface g0/0<br>&nbsp;ip helper-address 10.10.99.10</p>
<p>O roteador recebe o broadcast DHCP e faz três coisas:</p>
<ol><li>preenche o campo <b>giaddr</b> (<i>gateway IP address</i>) com o endereço da interface onde o pedido chegou;</li>
<li>envia o pedido em <b>unicast</b> ao servidor;</li>
<li>quando a resposta volta, entrega ao cliente na rede local.</li></ol>
<p>O servidor usa o giaddr para escolher o <b>conjunto certo</b>: se o giaddr é 10.10.10.1, o endereço sai do conjunto 10.10.10.0/24. E responde <b>para o giaddr</b> — por isso o servidor precisa de rota de volta até a rede dos clientes.</p>
<p>O <code>ip helper-address</code> repassa também outros broadcasts UDP (TFTP, DNS, NetBIOS, entre outros), o que pode ser restringido em redes com muitos broadcasts.</p>`},
{t:"Seguindo o DORA pelo relay",html:`
<p><b>Exemplo 4.7.1.</b> Cliente na VLAN 10 (10.10.10.0/24, gateway 10.10.10.1 no R2); servidor DHCP em 10.10.99.10.</p>
<ol><li>Discover: 0.0.0.0 → 255.255.255.255, na VLAN 10.</li>
<li>Discover repassado: 10.10.10.1 → 10.10.99.10, em unicast, com giaddr 10.10.10.1.</li>
<li>Offer: 10.10.99.10 → 10.10.10.1.</li>
<li>Offer entregue: R2 → cliente, na VLAN 10.</li>
<li>Request e ACK: o mesmo caminho.</li></ol>
<p>Silvério (p. 396) mostra o relay trabalhando com <code>debug ip dhcp server packet</code>: "setting giaddr to …", "BOOTREQUEST … forwarded to …" e "broadcasting BOOTREPLY to client …". <b>BOOTREQUEST</b> e <b>BOOTREPLY</b> são os dois tipos de mensagem do <b>BOOTP</b> (<i>Bootstrap Protocol</i>), o antecessor do DHCP: todo pedido do cliente é um BOOTREQUEST, toda resposta do servidor é um BOOTREPLY. Em produção, use <code>debug</code> por pouco tempo e desligue com <code>undebug all</code>.</p>
<p>No Lab 4.3, o modo Simulação do Packet Tracer mostrou exatamente essa sequência: o Discover repassado saiu de 10.3.3.1 para 10.0.23.1, e a Offer foi entregue ao PC em broadcast.</p>`},
{t:"O roteador como cliente DHCP",html:`
<p>Uma interface de roteador também pode pedir endereço — por exemplo, a WAN de uma filial com Internet comum, em que o provedor distribui endereços dinâmicos:</p>
<p class="mono">interface g0/1<br>&nbsp;ip address dhcp<br>&nbsp;no shutdown</p>
<p>Além do endereço, o roteador instala uma <b>rota padrão</b> para o gateway recebido: <code>S* 0.0.0.0/0 [254/0] via …</code> (Silvério, pp. 397–398). A AD 254, quase a maior possível, faz qualquer outra rota padrão configurada ter preferência (aula 4.5).</p>
<p>No <code>show ip interface brief</code>, a coluna Method mostra <b>DHCP</b> no lugar de manual.</p>`},
{t:"Verificar e ler as concessões",html:`
<ul><li><code>show ip dhcp binding</code>: endereços concedidos, com o identificador do cliente e o vencimento.</li>
<li><code>show ip dhcp pool</code>: o uso de cada conjunto.</li>
<li><code>show ip dhcp conflict</code>: endereços que o servidor encontrou já em uso.</li>
<li><code>show ip interface g0/0</code>: a linha "Helper address is …" no relay.</li>
<li>No cliente: <code>ipconfig /all</code> (Windows): endereço, servidor DHCP e concessão; <code>ip addr</code> (Linux): endereço e tempo de validade restante.</li></ul>
<p><b>Exemplo 4.7.2.</b> No <code>show ip dhcp binding</code>, o identificador <span class="mono">0100.005e.0053.0a</span> começa com <b>01</b> (tipo Ethernet) seguido do MAC. <b>Automatic</b> é concessão dinâmica; reservas fixas aparecem como <b>Manual</b>. Quando o cliente é um roteador Cisco, o identificador começa com <b>00</b> e o resto é texto em ASCII: <span class="mono">0063.6973.636f.2d…</span> é "cisco-" seguido do MAC e da interface (Silvério, p. 392).</p>
<p>Um cliente Windows sem resposta se dá um endereço <b>169.254.x.x</b> (APIPA, <i>Automatic Private IP Addressing</i>): é o sinal de que o DHCP não respondeu. No Packet Tracer, o PC fica em 0.0.0.0 e mostra "DHCP request failed.".</p>`},
{t:"Erros comuns e o trabalho real",html:`
<ul><li><b><code>ip helper-address</code> na interface do servidor.</b> Vai na interface onde estão os <b>clientes</b>. Numa interface sem clientes, os broadcasts deles não são repassados, e eles ficam sem endereço.</li>
<li><b>Endereço do conjunto errado.</b> O giaddr é sempre o endereço da interface onde o pedido <b>chegou</b>: se o PC recebe endereço de outra rede, a porta dele está na VLAN errada, ou a interface do relay tem endereço de outra rede.</li>
<li><b>Esquecer as exclusões:</b> conflito com o gateway; confira <code>show ip dhcp conflict</code>.</li>
<li><b>Conjunto sem rota de volta:</b> o servidor recebe o pedido, mas a resposta ao giaddr não chega. No Lab 4.3, sem a rota do R2 para a LAN-B, a Offer saiu pela rota padrão para o ISP, que a devolveu ao R2: o mesmo laço do Lab 4.2.</li></ul>
<p><b>Segurança.</b> Um servidor DHCP não autorizado — um roteador doméstico ligado na rede, por exemplo — pode responder antes do oficial e entregar gateway e DNS errados. A defesa é o <b>DHCP snooping</b> (Módulo 12), que também insere a opção 82 com a porta do cliente.</p>
<p>No campus, um par de servidores centrais atende todas as VLANs por relay nas SVIs, e o relay faz parte do padrão de cada VLAN nova. No help desk, "sem rede" + 169.254.x.x leva à sequência porta, VLAN, relay e servidor (aula 4.8). No NOC (<i>Network Operations Center</i>), monitorar a ocupação dos conjuntos evita que a VLAN de visitantes se esgote num evento.</p>`}
];
