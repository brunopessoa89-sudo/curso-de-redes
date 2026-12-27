/* Aula do professor — Aula 7.5. Uma seção por slide. Base: Aula 7.5 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7e.
   IPv6, link-local, multicast e SLAAC (Módulo 5), RID, DR/BDR e estados (aula 7.3) e a configuração do OSPFv2 (aula 7.4) já foram apresentados. */
window.AULA=[
{t:"O mesmo OSPF, para o IPv6",html:`
<p>A rede do Módulo 5 está em pilha dupla: cada interface tem IPv4 e IPv6. O OSPFv2 das aulas anteriores só transporta rotas IPv4. Para o IPv6 existe o <b>OSPFv3</b> (RFC 5340).</p>
<p>A boa notícia: quase tudo o que você aprendeu continua valendo. O algoritmo (Dijkstra, aula 7.2), as áreas, os estados de vizinhança, a eleição de DR e BDR e o custo são os mesmos. Mudam a forma de ativar, os endereços que os pacotes usam e a autenticação.</p>
<p>Exame: CCNA v2.0 3.3, OSPFv3 em área única.</p>`},
{t:"O que muda",html:`
<table><tr><th></th><th>OSPFv2</th><th>OSPFv3</th></tr>
<tr><td>Rotas</td><td>IPv4</td><td>IPv6 (e IPv4, com famílias de endereço, onde houver suporte)</td></tr>
<tr><td>Ativação</td><td><span class="mono">network</span> ou por interface</td><td><b>Só por interface</b></td></tr>
<tr><td>Origem dos pacotes</td><td>IPv4 da interface</td><td><b>Link-local</b></td></tr>
<tr><td>Multicast</td><td class="mono">224.0.0.5 e .6</td><td class="mono">ff02::5 e ff02::6</td></tr>
<tr><td>Router ID</td><td>32 bits</td><td>32 bits, o mesmo formato</td></tr></table>
<p>O endereço <span class="mono">ff02::5</span> faz o papel do 224.0.0.5: todos os roteadores OSPF do enlace. O <span class="mono">ff02::6</span> é o do DR e do BDR.</p>`},
{t:"Configuração",html:`
<p class="mono" style="font-size:13px">ipv6 unicast-routing<br>ipv6 router ospf 1<br>&nbsp;router-id 1.1.1.1<br>&nbsp;auto-cost reference-bandwidth 100000<br>&nbsp;passive-interface g0/1<br>interface g0/0<br>&nbsp;ipv6 address 2001:db8:acad:123::1/64<br>&nbsp;ipv6 ospf 1 area 0<br>interface g0/1<br>&nbsp;ipv6 address 2001:db8:acad:1::1/64<br>&nbsp;ipv6 ospf 1 area 0</p>
<p>Não existe <span class="mono">network</span>: cada interface entra com <span class="mono">ipv6 ospf 1 area 0</span>. É a forma "por interface" da aula 7.4, agora obrigatória.</p>
<p>Sem <span class="mono">ipv6 unicast-routing</span>, o roteador não encaminha IPv6 (Módulo 5). No Lab 7.3 (Packet Tracer 9.0.1), todos esses comandos foram aceitos, e <span class="mono">auto-cost</span> deu o mesmo aviso do OSPFv2.</p>`},
{t:"Link-local e vizinhos",html:`
<p>Os hellos saem do endereço <b>link-local</b> da interface. A vizinhança se forma por ele; os endereços globais só precisam existir para serem anunciados.</p>
<p>Por isso, fixar link-locals legíveis ajuda muito: <span class="mono">ipv6 address fe80::1 link-local</span> em todas as interfaces do R1, <span class="mono">fe80::2</span> no R2, e assim por diante (Módulo 5).</p>
<p>No <span class="mono">show ipv6 ospf neighbor</span>, o vizinho aparece pelo <b>RID</b>, como no OSPFv2. No lugar do endereço do vizinho, há a coluna <b>Interface ID</b>: o número que o vizinho dá à própria interface. No Lab 7.3, ela mostrou 1.</p>`},
{t:"O router ID",html:`
<p>O RID continua sendo um número de 32 bits escrito como IPv4, mesmo num protocolo IPv6.</p>
<p>Se o roteador tem algum IPv4, o IOS escolhe o RID sozinho, pela regra da aula 7.3. Num roteador <b>só IPv6</b>, não há de onde tirar: o processo não inicia até você configurar <span class="mono">router-id</span>.</p>
<p>Na prática, faça como no OSPFv2: fixe o RID sempre. No Lab 7.3, os roteadores usaram os mesmos RIDs do OSPFv2 (1.1.1.1 a 4.4.4.4). O caso "só IPv6" não foi testado no lab, porque todos tinham IPv4.</p>`},
{t:"Duas eleições independentes",html:`
<p>OSPFv2 e OSPFv3 são processos separados. Cada um tem a sua vizinhança, a sua base e a sua eleição de DR e BDR no segmento.</p>
<p>O Lab 7.3 mostrou isso. O R1 tinha <span class="mono">ip ospf priority 255</span>, do Lab 7.1. Esse comando é do OSPFv2:</p>
<table><tr><th>No segmento de trânsito</th><th>OSPFv2</th><th>OSPFv3</th></tr><tr><td>R1</td><td><b>DR</b></td><td>DROTHER</td></tr><tr><td>R2</td><td>DROTHER</td><td>BDR</td></tr><tr><td>R3</td><td>BDR</td><td><b>DR</b></td></tr></table>
<p>No OSPFv3, a prioridade é configurada à parte, na interface, com <span class="mono">ipv6 ospf priority</span>.</p>`},
{t:"Lendo a rota IPv6",html:`
<p>Na rota OSPFv3, o próximo salto é o <b>link-local</b> do vizinho, e vem sempre com a interface. Link-locals se repetem em todos os enlaces; sem a interface, o endereço não diria por onde sair.</p>
<p>No R1 do Lab 7.3 (Packet Tracer):</p>
<p class="mono" style="font-size:12.5px">O 2001:DB8:ACAD:4::/64 [110/2100]<br>&nbsp;&nbsp;&nbsp;via FE80::3, GigabitEthernet0/0</p>
<p>O custo 2100 é o mesmo da rota IPv4 para a LAN-D (aula 7.4): 1000 + 100 + 1000. Os dois protocolos veem a mesma topologia com os mesmos custos, e escolhem o mesmo caminho, pelo R3.</p>`},
{t:"Rota padrão, sintaxe e autenticação",html:`
<p><b>Rota padrão:</b> <span class="mono">default-information originate</span> dentro de <span class="mono">ipv6 router ospf 1</span>, com uma <span class="mono">ipv6 route ::/0 …</span> no roteador de borda. Mesma regra da aula 7.4: sem a rota local, nada é anunciado.</p>
<p><b>IOS XE:</b> versões novas usam <span class="mono">router ospfv3 1</span> e, na interface, <span class="mono">ospfv3 1 ipv6 area 0</span>. A lógica é a mesma; o curso usa <span class="mono">ipv6 router ospf</span>, aceito no Packet Tracer e no IOSv.</p>
<p><b>Autenticação:</b> o OSPFv3 não tem campos de autenticação no cabeçalho. A primeira solução foi o IPsec (RFC 4552), difícil de manter. A RFC 7166 criou o <i>Authentication Trailer</i>, um bloco de autenticação no fim do pacote, com HMAC-SHA. No EVE-NG (IOS 15.5), os dois caminhos existiam; com o <i>trailer</i> configurado só de um lado, o vizinho caiu e registrou <span class="mono">Bad Checksum</span>. Comandos na aula 12.4.</p>`},
{t:"Erros comuns e verificação",html:`
<ul><li><b>"O IPv6 traz IPsec obrigatório, então o OSPFv3 já está protegido."</b> O IPsec é recomendado, não obrigatório (RFC 8504). Sem autenticação configurada, qualquer roteador no enlace forma vizinhança.</li>
<li><b>Processo que não sobe</b> num roteador só IPv6: falta o <span class="mono">router-id</span>.</li>
<li><b>Nenhuma rota IPv6:</b> falta o <span class="mono">ipv6 unicast-routing</span>, ou a interface não tem <span class="mono">ipv6 ospf 1 area 0</span>.</li>
<li><b>Interface sem IPv6</b> não entra no OSPFv3. No Lab 7.3, as loopbacks e o enlace com o provedor ficaram só com IPv4, e por isso só aparecem na tabela IPv4.</li></ul>
<p><b>Verificação:</b> <span class="mono">show ipv6 ospf neighbor</span>, <span class="mono">show ipv6 ospf interface brief</span>, <span class="mono">show ipv6 route ospf</span>. Compare com as do OSPFv2: os custos devem bater.</p>
<p><b>Packet Tracer:</b> no PC, <span class="mono">ping -6</span> não existe (<span class="mono">Invalid Command.</span>); use <span class="mono">ping</span> com o endereço IPv6. No Lab 7.3, o PC-D alcançou o PC-A com 4 de 4 e TTL 125.</p>`}
];
