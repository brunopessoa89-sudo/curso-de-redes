/* Aula do professor — Aula 5.6. Uma seção por slide. Base: Aula 5.6 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5f.
   O RA e as mensagens NDP são a aula 5.5; o identificador, a 5.4; o DHCP do IPv4 e o relay (ip helper-address), a aula 4.7. */
window.AULA=[
{t:"Três jeitos de se configurar sozinho",html:`
<p>No IPv4 (aula 4.7), um host sem configuração manual dependia do DHCP para tudo: endereço, máscara, gateway, DNS.</p>
<p>No IPv6, há <b>três</b> métodos automáticos, e quem diz qual usar é o <b>roteador</b>, no RA (aula 5.5):</p>
<ul>
<li><b>SLAAC</b> (autoconfiguração de endereço sem estado; em inglês, <i>Stateless Address Autoconfiguration</i>, RFC 4862): o host monta o próprio endereço;</li>
<li><b>SLAAC + DHCPv6 sem estado</b>: endereço pelo SLAAC, DNS pelo DHCPv6;</li>
<li><b>DHCPv6 com estado</b>: o servidor entrega o endereço e guarda quem recebeu qual.</li>
</ul>
<p>"Estado" aqui quer dizer <b>registro</b>: com estado, o servidor mantém uma tabela de quem tem qual endereço; sem estado, não.</p>
<p>Escolher errado deixa hosts sem DNS, sem endereço, ou com endereço que ninguém registra.</p>
<p class="muted">CCNA v2.0 1.4.</p>`},
{t:"As flags A, M e O",html:`
<p>O RA carrega três sinais que comandam o host:</p>
<ul>
<li><b>A</b> (<i>autonomous</i>, uma por prefixo): "pode criar um endereço com este prefixo".</li>
<li><b>M</b> (<i>managed</i>): "peça o endereço ao DHCPv6".</li>
<li><b>O</b> (<i>other</i>): "peça as outras informações (DNS, domínio) ao DHCPv6".</li>
</ul>
<table><tr><th>Método</th><th>A</th><th>M</th><th>O</th><th>Endereço</th><th>DNS</th><th>Registro?</th></tr>
<tr><td>SLAAC</td><td>1</td><td>0</td><td>0</td><td>RA + host</td><td>RA (RDNSS)</td><td>não</td></tr>
<tr><td>SLAAC + DHCPv6 sem estado</td><td>1</td><td>0</td><td><b>1</b></td><td>RA + host</td><td>DHCPv6</td><td>não</td></tr>
<tr><td>DHCPv6 com estado</td><td>0</td><td><b>1</b></td><td>—</td><td>DHCPv6</td><td>DHCPv6</td><td>sim</td></tr></table>
<p><b>RDNSS</b> (servidor DNS recursivo; RFC 8106) é uma opção do RA que leva o DNS sem precisar de DHCPv6, quando roteador e host a suportam.</p>
<p><b>Nos três, o gateway padrão vem do RA.</b> No Lab 5.1, o RA da casa tinha M = 0 e O = 1: SLAAC + DHCPv6 sem estado.</p>`},
{t:"O DHCPv6 por dentro",html:`
<p>O DHCPv6 (RFC 9915, de 2026, que substituiu a RFC 8415) lembra o DHCP do IPv4, com diferenças importantes:</p>
<ul>
<li><b>Portas UDP:</b> 546 no cliente, 547 no servidor (no IPv4 eram 68 e 67).</li>
<li><b>Sem broadcast:</b> o cliente envia ao grupo <span class="mono">ff02::1:2</span>, "todos os servidores e relays DHCPv6" (aula 5.2).</li>
<li><b>Quatro mensagens</b> na troca com estado: <b>Solicit</b>, <b>Advertise</b>, <b>Request</b> e <b>Reply</b> — o equivalente ao DORA (Discover, Offer, Request, Ack).</li>
<li><b>DUID</b> (identificador único do DHCP; em inglês, <i>DHCP Unique Identifier</i>): o servidor reconhece o cliente por ele, não pelo MAC. Os quatro primeiros dígitos dão o tipo: <span class="mono">0001…</span> (MAC + hora) ou <span class="mono">0003…</span> (só o MAC).</li>
<li><b>Sem gateway e sem tamanho de prefixo:</b> o endereço vem como /128. O /64 e o gateway vêm do RA.</li>
</ul>
<p>Na troca sem estado, bastam duas mensagens: o cliente pede as informações (Information-request) e o servidor responde (Reply).</p>`},
{t:"SLAAC e sem estado no IOS",html:`
<p><b>SLAAC</b> é o padrão: basta o roteamento IPv6 ligado e um /64 na interface. O roteador já manda RAs com A = 1.</p>
<pre class="mono" style="font-size:12px;white-space:pre-wrap">R1(config)# ipv6 unicast-routing
R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:acad:10::1/64</pre>
<p><b>SLAAC + DHCPv6 sem estado:</b> um conjunto (pool) só com as "outras informações" e a flag O:</p>
<pre class="mono" style="font-size:12px;white-space:pre-wrap">R1(config)# ipv6 dhcp pool SEM-ESTADO
R1(config-dhcpv6)# dns-server 2001:db8:acad:99::10
R1(config-dhcpv6)# domain-name lab.example
R1(config)# interface g0/0
R1(config-if)# ipv6 dhcp server SEM-ESTADO
R1(config-if)# ipv6 nd other-config-flag</pre>
<p>No Lab 5.3 (Packet Tracer), depois disso o PC-A manteve o mesmo endereço EUI-64, e o DNS passou de <span class="mono">::</span> para <span class="mono">2001:DB8:ACAD:1::10</span>, com o sufixo <span class="mono">lab.example</span>. O conjunto sem estado não guarda cliente nenhum.</p>`},
{t:"Com estado no IOS",html:`
<pre class="mono" style="font-size:12px;white-space:pre-wrap">R1(config)# ipv6 dhcp pool COM-ESTADO
R1(config-dhcpv6)# address prefix 2001:db8:acad:20::/64
R1(config-dhcpv6)# dns-server 2001:db8:acad:99::10
R1(config)# interface g0/1
R1(config-if)# ipv6 address 2001:db8:acad:20::1/64
R1(config-if)# ipv6 dhcp server COM-ESTADO
R1(config-if)# ipv6 nd managed-config-flag
R1(config-if)# ipv6 nd prefix 2001:db8:acad:20::/64 no-autoconfig</pre>
<ul>
<li><span class="mono">address prefix</span>: a faixa de onde o servidor tira os endereços.</li>
<li><span class="mono">managed-config-flag</span>: liga a M.</li>
<li><span class="mono">prefix … no-autoconfig</span>: desliga a A desse prefixo, para os hosts não criarem também um endereço por SLAAC.</li>
</ul>
<p><b>Verificação:</b> <span class="mono">show ipv6 dhcp pool</span>, <span class="mono">show ipv6 dhcp binding</span> (só com estado: quem recebeu o quê), <span class="mono">show ipv6 dhcp interface</span> e <span class="mono">show ipv6 interface g0/1</span>, que termina com <i>"Hosts use DHCP to obtain routable addresses."</i> quando a M está ligada.</p>`},
{t:"Relay: o servidor em outra rede",html:`
<p>Como no IPv4 (o <span class="mono">ip helper-address</span> da aula 4.7), o servidor DHCPv6 pode ficar centralizado. O roteador da rede dos clientes repassa as mensagens:</p>
<pre class="mono" style="font-size:12px;white-space:pre-wrap">R2(config)# interface g0/0
R2(config-if)# ipv6 dhcp relay destination 2001:db8:acad:99::10</pre>
<p>O relay vai na interface <b>onde estão os clientes</b>, e aponta para o endereço unicast do servidor.</p>
<p><b>O que o laboratório mostrou</b> (Lab 5.3 no EVE-NG, IOL 15.5): com o servidor num roteador, o conjunto teve de ser associado à interface por onde chegam as mensagens repassadas (<span class="mono">ipv6 dhcp server</span> nela). Sem isso, o cliente ficou em <span class="mono">SOLICIT</span>, sem resposta.</p>
<p><b>Limite de plataforma:</b> no Packet Tracer 9.0.1 não existem o relay DHCPv6 nem o <span class="mono">no-autoconfig</span>. Lá, faça a parte com estado com o servidor no próprio roteador da LAN.</p>`},
{t:"O que as saídas reais mostraram",html:`
<table><tr><th>Onde</th><th>O que apareceu</th></tr>
<tr><td>PC-B, Packet Tracer (com estado)</td><td>Endereço <span class="mono">…:27BF:C8B:E057:D2C4</span>, sem ff:fe; no <span class="mono">show ipv6 dhcp binding</span>, o DUID <span class="mono">00010001…0030F2365135</span> (tipo 1, termina no MAC) e prazos de 86400 s (preferencial) e 172800 s (validade): 1 e 2 dias</td></tr>
<tr><td>Cliente IOL, EVE-NG (via relay)</td><td><span class="mono">Address: 2001:DB8:ACAD:2:5942:…/128</span> — o /128 do DHCPv6 — e DUID <span class="mono">00030001AABBCC009000</span> (tipo 3)</td></tr>
<tr><td>Cliente IOL, M = 1 mas A ainda ligada</td><td><b>Dois</b> globais: o do DHCPv6 e um SLAAC. Com <span class="mono">no-autoconfig</span>, ficou só o do DHCPv6, e a rota padrão <span class="mono">Known via "ND"</span> apontando para FE80::1</td></tr></table>
<p>Essa última linha é a prova de duas regras: ligar a M não desliga a A; e o gateway vem do NDP, não do DHCPv6.</p>`},
{t:"Compatibilidade, erros e o roteador cliente",html:`
<p><b>Compatibilidade:</b> nem todo sistema suporta todos os métodos. O exemplo conhecido é o <b>Android</b>, que não pega endereço por DHCPv6 com estado e depende do SLAAC. Numa rede só com estado (A = 0, M = 1), esses aparelhos ficam sem global. Para redes com dispositivos variados, SLAAC (com RDNSS ou DHCPv6 sem estado) é o mais compatível.</p>
<p><b>Quando usar com estado:</b> quando é preciso registrar quem recebeu qual endereço — auditoria, servidores, equipamentos gerenciados.</p>
<p><b>Erros comuns:</b></p>
<ul><li>Esperar o gateway do DHCPv6. Ele vem do RA.</li><li>Ligar a M e esquecer de desligar a A: dois globais.</li><li>Prefixo diferente de /64 com SLAAC: ninguém se autoconfigura.</li></ul>
<p><b>O roteador como cliente:</b> numa interface WAN, <span class="mono">ipv6 address autoconfig</span> (SLAAC) ou <span class="mono">ipv6 address dhcp</span> (DHCPv6).</p>`},
{t:"Delegação de prefixo e a escolha final",html:`
<p><b>DHCPv6-PD</b> (delegação de prefixo; além do CCNA): o provedor entrega ao roteador do cliente um prefixo inteiro (um /56, por exemplo) pela opção <b>IA_PD</b> (associação de identidade para delegação de prefixo). O roteador divide o /56 entre as suas LANs, e os hosts delas usam SLAAC. É assim que o roteador de casa recebe o IPv6. O Exemplo 5.6.2 foi conferido no EVE-NG (IOL 15.5); não no Packet Tracer.</p>
<p><b>Exemplo 5.6.1 — escolher o método:</b></p>
<table><tr><th>Rede</th><th>Método</th></tr><tr><td>Usuários com celulares, notebooks, IoT</td><td>SLAAC + DHCPv6 sem estado (ou RDNSS)</td></tr><tr><td>Servidores</td><td>Manual</td></tr><tr><td>Equipamentos que exigem registro</td><td>DHCPv6 com estado</td></tr><tr><td>Visitantes</td><td>SLAAC com RDNSS</td></tr></table>
<p><b>No campus:</b> o relay DHCPv6 entra no modelo das SVIs, ao lado do <span class="mono">ip helper-address</span>.</p>`}
];
