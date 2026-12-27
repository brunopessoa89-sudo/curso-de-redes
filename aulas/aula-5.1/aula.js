/* Aula do professor — Aula 5.1. Uma seção por slide. Base: Aula 5.1 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5a.
   A escrita dos endereços é a aula 5.2; o NDP, a 5.5; SLAAC e DHCPv6, a 5.6; a configuração no IOS, a 5.7. */
window.AULA=[
{t:"O IPv4 acabou",html:`
<p>O IPv4 tem 2³² = 4.294.967.296 endereços, cerca de 4,3 bilhões. Parecia muito em 1981. Hoje os registros regionais já esgotaram as reservas (Módulo 4).</p>
<p>O remendo foi o <b>NAT</b> (<i>Network Address Translation</i>, tradução de endereços de rede): muitos computadores com endereço privado saem para a Internet com um único endereço público. Os provedores foram além, com o <b>CGNAT</b> (<i>Carrier-Grade NAT</i>, o NAT do provedor, Módulo 4), que põe milhares de clientes atrás de poucos endereços.</p>
<p>Funciona, mas quebra a comunicação <b>fim a fim</b>: de fora, ninguém consegue iniciar uma conexão com o seu computador, o que atrapalha jogos, câmeras, chamadas de voz e servidores em casa.</p>
<p>O <b>IPv6</b> (<i>Internet Protocol version 6</i>) resolve na origem: 2¹²⁸ endereços, cerca de 3,4 × 10³⁸. Uma única rede IPv6 comum (/64) tem 2⁶⁴ endereços, o tamanho do IPv4 inteiro multiplicado por ele mesmo.</p>
<p><b>Por que 6, e não 5?</b> O número da versão já tinha sido usado pelo ST (<i>Internet Stream Protocol</i>), um protocolo experimental que não vingou (registro da IANA, RFC 1819).</p>`},
{t:"Não é só um IPv4 com mais bits",html:`
<p>Se fosse só o tamanho do endereço, bastaria esticar o campo. O IPv6 aproveitou a troca para mudar a forma de trabalhar da camada de rede:</p>
<table><tr><th></th><th>IPv4</th><th>IPv6</th></tr>
<tr><td>Endereço</td><td>32 bits</td><td><b>128 bits</b></td></tr>
<tr><td>Cabeçalho</td><td>20 a 60 B, variável</td><td><b>40 B, fixo</b></td></tr>
<tr><td>Fragmentação</td><td>origem e roteadores</td><td><b>só na origem</b></td></tr>
<tr><td>Checksum do cabeçalho</td><td>sim</td><td><b>não</b></td></tr>
<tr><td>Broadcast</td><td>sim</td><td><b>não existe</b>: multicast</td></tr>
<tr><td>Descobrir o MAC do vizinho</td><td>ARP</td><td><b>NDP</b>, sobre ICMPv6</td></tr>
<tr><td>Configuração automática</td><td>DHCP</td><td><b>SLAAC</b> e/ou DHCPv6</td></tr>
<tr><td>MTU mínimo do enlace</td><td>68 B</td><td><b>1280 B</b></td></tr></table>
<ul>
<li><b>Multicast</b>: um envio para um <b>grupo</b> de interessados, e não para todos, como o broadcast.</li>
<li><b>ICMPv6</b>: a versão do ICMP (<i>Internet Control Message Protocol</i>) para o IPv6. Além do ping e dos avisos de erro, ele carrega a descoberta de vizinhos.</li>
<li><b>NDP</b> (<i>Neighbor Discovery Protocol</i>, descoberta de vizinhos): faz o papel do ARP e mais (aula 5.5).</li>
<li><b>SLAAC</b> (<i>Stateless Address Autoconfiguration</i>, autoconfiguração sem estado): o host monta o próprio endereço com o prefixo anunciado pelo roteador. O <b>DHCPv6</b> é o DHCP do IPv6 (aula 5.6).</li>
<li><b>MTU</b> (<i>Maximum Transmission Unit</i>): o maior pacote que um enlace carrega sem dividir.</li>
</ul>`},
{t:"O cabeçalho de 40 bytes",html:`
<p>O cabeçalho IPv6 (RFC 8200) tem <b>oito campos</b> e sempre 40 bytes:</p>
<table><tr><th>Campo</th><th>Bits</th><th>Para que serve</th></tr>
<tr><td>Versão</td><td>4</td><td>sempre 6</td></tr>
<tr><td>Classe de tráfego</td><td>8</td><td>prioridade: DSCP (<i>Differentiated Services Code Point</i>, a marcação de QoS) e ECN (<i>Explicit Congestion Notification</i>, aviso de congestionamento), como no IPv4</td></tr>
<tr><td>Rótulo de fluxo</td><td>20</td><td>novo: marca os pacotes de um mesmo fluxo, para tratá-los igual e distribuir carga sem abrir o TCP (RFC 6437)</td></tr>
<tr><td>Comprimento da carga</td><td>16</td><td>bytes <b>depois</b> dos 40 do cabeçalho fixo</td></tr>
<tr><td>Próximo cabeçalho</td><td>8</td><td>o que vem a seguir: 6 = TCP, 17 = UDP, 58 = ICMPv6, ou um cabeçalho de extensão</td></tr>
<tr><td>Limite de saltos</td><td>8</td><td>o TTL do IPv6: cada roteador tira 1; em 0, descarta</td></tr>
<tr><td>Origem</td><td>128</td><td>quem enviou</td></tr>
<tr><td>Destino</td><td>128</td><td>para quem vai</td></tr></table>
<p>Conta rápida: 4 + 8 + 20 + 16 + 8 + 8 = 64 bits (8 bytes) de controle, mais 16 + 16 bytes de endereços = 40 bytes. Os endereços ocupam 80% do cabeçalho.</p>`},
{t:"O que saiu, e por quê",html:`
<p>Comparado com o IPv4 (aula 4.1), o IPv6 <b>tirou</b> estes campos do cabeçalho fixo:</p>
<ul>
<li><b>Tamanho do cabeçalho (IHL):</b> desnecessário, porque o tamanho é fixo.</li>
<li><b>Identificação, flags e deslocamento de fragmento:</b> roteadores não fragmentam mais; quando a origem precisa fragmentar, usa um cabeçalho de extensão.</li>
<li><b>Checksum do cabeçalho:</b> o enlace (o FCS do Ethernet, Módulo 2) e o transporte já verificam erros.</li>
<li><b>Opções:</b> saíram para os cabeçalhos de extensão.</li>
</ul>
<p>Quatro foram <b>renomeados</b>: o comprimento total virou comprimento da carga (não conta os 40 bytes do cabeçalho), o TTL virou limite de saltos (nome mais honesto: sempre contou saltos, não segundos), o "protocolo" virou próximo cabeçalho, e o tipo de serviço virou classe de tráfego.</p>
<p><b>Por que isso acelera o repasse:</b> cada roteador lê sempre os mesmos campos nas mesmas posições, não recalcula checksum a cada salto (no IPv4, o TTL muda e o checksum precisa ser refeito) e nunca para para fragmentar.</p>
<p><b>Exemplo 5.1.1</b>, numa captura: <span class="mono">Payload Length: 64</span> (só a carga), <span class="mono">Next Header: ICMPv6 (58)</span> (um ping) e <span class="mono">Hop Limit: 63</span> (saiu com 64 de um Linux e passou por um roteador, a mesma leitura do TTL na aula 4.8).</p>`},
{t:"Sem checksum no IP, o transporte assume",html:`
<p>Tirar o checksum do IP só é seguro porque alguém continua conferindo. No IPv6:</p>
<ul>
<li>O <b>UDP</b> (<i>User Datagram Protocol</i>, Módulo 6) passa a ter checksum <b>obrigatório</b>. No IPv4, ele podia ir zerado ("não calculado"); no IPv6, o receptor descarta um datagrama UDP com checksum zero (RFC 8200, seção 8.1).</li>
<li>A exceção são protocolos que usam o UDP como túnel, sob regras próprias (RFC 6936).</li>
<li>O cálculo do TCP e do UDP inclui um <b>pseudocabeçalho</b> com os endereços de origem e destino, que passam a ter 128 bits. Assim, um pacote entregue no endereço errado é descartado mesmo sem checksum no IP.</li>
</ul>
<p>Moral: a verificação não sumiu, mudou de camada.</p>`},
{t:"Cabeçalhos de extensão e fragmentação",html:`
<p>As opções do IPv4 viraram <b>cabeçalhos de extensão</b>, encadeados pelo campo próximo cabeçalho. Cada um diz qual vem depois, até chegar ao transporte:</p>
<p class="mono" style="font-size:13px">IPv6 (próx. 44) → Fragmento (próx. 6) → TCP</p>
<table><tr><th>Valor</th><th>Cabeçalho</th></tr><tr><td>0</td><td>salto a salto (destinado a todos os roteadores do caminho; muitos só o leem se configurados)</td></tr><tr><td>43</td><td>roteamento</td></tr><tr><td>44</td><td>fragmentação</td></tr><tr><td>50 / 51</td><td>IPsec: cifragem / autenticação</td></tr></table>
<p><b>Fragmentação só na origem.</b> Um roteador que recebe um pacote maior que o MTU de saída <b>descarta</b> e devolve um ICMPv6 "pacote muito grande" (<i>Packet Too Big</i>), com o MTU que cabe. A origem então diminui os pacotes. Esse mecanismo é a descoberta do MTU do caminho.</p>
<p><b>Consequência prática:</b> bloquear o ICMPv6 inteiro no firewall quebra o IPv6. Some o aviso de MTU (conexões que abrem e depois travam), e somem a descoberta de vizinhos e a autoconfiguração. A RFC 4890 lista o que deve passar.</p>`},
{t:"A transição: três estratégias",html:`
<p>Não existe "dia da troca". Mudar a camada de rede exige mudar hosts, roteadores, firewalls e aplicações em milhões de redes independentes. Por isso o IPv6, dos anos 1990, ainda convive com o IPv4.</p>
<table><tr><th>Estratégia</th><th>Como funciona</th><th>Onde aparece</th></tr>
<tr><td><b>Pilha dupla</b></td><td>IPv4 e IPv6 nos mesmos equipamentos, ao mesmo tempo</td><td>a mais comum em empresas e provedores</td></tr>
<tr><td><b>Túnel</b></td><td>o pacote IPv6 inteiro vai dentro de um IPv4 (protocolo 41)</td><td>ligar "ilhas" IPv6 por trechos só IPv4</td></tr>
<tr><td><b>Tradução</b></td><td>um tradutor converte IPv6 ↔ IPv4</td><td>celulares e redes só IPv6</td></tr></table>
<p>Os nomes da tradução, <b>além do CCNA</b>: NAT64 (o tradutor), DNS64 (o DNS que inventa um endereço IPv6 para um site só IPv4) e 464XLAT (que ainda permite aplicações só IPv4 no aparelho).</p>
<p>Na pilha dupla, o host tem dois endereços e escolhe; muitos sistemas preferem o IPv6 quando ele existe. Por isso um IPv6 mal configurado aparece como "a Internet está lenta": o computador tenta o IPv6 primeiro e espera.</p>`},
{t:"Um túnel 6in4 por dentro",html:`
<p><b>Exemplo 5.1.2.</b> Duas redes IPv6 ligadas por um trecho onde R2 e R3 só falam IPv4. O PC-A pinga o servidor:</p>
<ul>
<li><b>PC-A → R1:</b> só IPv6, limite de saltos 64.</li>
<li><b>R1 → R2 → R3 → R4:</b> o R1 põe um cabeçalho <b>IPv4 por fora</b> (origem 192.0.2.1, destino 198.51.100.4, protocolo 41) e o IPv6 inteiro dentro, com limite 63. R2 e R3 leem só o IPv4; o TTL de fora cai em cada um, e o limite de dentro não muda.</li>
<li><b>R4 → servidor:</b> o R4 vê o protocolo 41, tira o IPv4 e roteia o IPv6, agora com limite 62.</li>
</ul>
<p><b>Três consequências.</b> Para o IPv6, o túnel é <b>um salto</b>: o traceroute IPv6 não mostra R2 nem R3. O IPv4 de fora ocupa 20 B: num caminho de 1500 B, sobram <b>1480 B</b> para o IPv6. E um firewall que bloqueie o protocolo 41 derruba o túnel, mesmo com o ping IPv4 entre R1 e R4 funcionando.</p>
<p>No IOS, <code>interface tunnel 0</code> com <code>tunnel source</code> e <code>tunnel destination</code> IPv4, <code>tunnel mode ipv6ip</code> e um endereço IPv6 na interface do túnel. Ela só fica <i>up/up</i> se houver rota IPv4 até o outro lado. A configuração completa e a parte opcional do Lab 5.2 voltam na aula 5.7; no Packet Tracer, o túnel funcionou, com uma diferença: o <code>tunnel source</code> só aceita o nome da interface.</p>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Quatro ideias erradas:</b></p>
<ul>
<li><b>"IPv6 é só IPv4 com mais bits."</b> Mudaram a resolução de endereços, a configuração dos hosts e o papel do ICMP.</li>
<li><b>"Sem NAT, a rede fica exposta."</b> O NAT nunca foi segurança. Quem protege é o firewall com estado (Módulo 12), que funciona igual no IPv6.</li>
<li><b>"O IPv6 é mais seguro porque o IPsec é obrigatório."</b> Os padrões antigos exigiam que o nó <b>suportasse</b> o IPsec (<i>IP Security</i>, autenticação e cifragem no IP), nunca que o usasse; hoje o suporte é só recomendado (RFC 8504). O IPsec funciona igual no IPv4.</li>
<li><b>"Com IPv6, não preciso mais de IPv4."</b> A maioria das redes ainda roda as duas pilhas.</li>
</ul>
<p><b>No trabalho real:</b></p>
<ul>
<li><b>Provedores</b> entregam IPv6 junto com o IPv4, muitas vezes com CGNAT no IPv4: o IPv6 é o único caminho com endereço público próprio.</li>
<li><b>Operadoras de celular</b> usam IPv6 nos aparelhos, com tradução para o que ainda é IPv4.</li>
<li><b>Nuvem:</b> as redes virtuais oferecem IPv6, e alguns provedores já cobram pelo IPv4 público.</li>
</ul>`}
];
