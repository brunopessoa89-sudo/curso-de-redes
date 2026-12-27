/* Aula do professor — Aula 10.5. Uma seção por slide. Base: Aula 10.5 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10e,
   e a ficha do Lab 10.2 (Packet Tracer 9.0.1, 04/12/2026).
   Fontes conferidas em 17/12/2026 (texto literal): RFC 1918 (3), RFC 3022 (2, 2.2, 4.1), RFC 6598 (resumo, 1, 4, 7), RFC 4787 (4.1, 4.3). */
window.AULA=[
{t:"Por que traduzir",html:`<p>A RFC 1918 reserva três blocos para redes privadas: <span class="mono">10.0.0.0/8</span>, <span class="mono">172.16.0.0/12</span> e <span class="mono">192.168.0.0/16</span>. Eles não são roteados na Internet: o provedor não sabe voltar para eles.</p>
<p>O <b>NAT</b> (<i>Network Address Translation</i>, tradução de endereços) troca o endereço privado por um público na saída e desfaz a troca na volta.</p>
<p>O <b>PAT</b> (<i>Port Address Translation</i>, tradução de portas; a RFC 3022 chama de NAPT) traduz também a <b>porta</b>. Assim, milhares de hosts compartilham um único endereço público, diferenciados pelas portas (Módulo 9).</p>
<p>No Lab 10.2, ao remover a rota do provedor para 10.0.0.0/8, o PC-A deixou de alcançar 198.51.100.1: 4/4 <span class="mono">Request timed out</span>. A ida chega; a volta não tem caminho.</p>`},
{t:"Os quatro endereços",html:`<p>A Cisco descreve cada tradução com quatro endereços:</p>
<div class="tw"><table><tr><th>Termo</th><th>Significado</th><th>Exemplo</th></tr>
<tr><td><b>Inside local</b></td><td>o host interno, como ele se vê</td><td>10.1.1.10</td></tr>
<tr><td><b>Inside global</b></td><td>o que representa o host interno lá fora</td><td>203.0.113.2</td></tr>
<tr><td><b>Outside global</b></td><td>o endereço real do host externo</td><td>198.51.100.1</td></tr>
<tr><td><b>Outside local</b></td><td>o host externo visto de dentro</td><td>198.51.100.1</td></tr></table></div>
<p><b>Inside/outside</b> diz de que lado o host está. <b>Local/global</b> diz de que lado o endereço é visto. Sem NAT de destino, o outside local é igual ao outside global.</p>
<p>No Lab 10.2, a sessão do PC-EXT apareceu assim: <span class="mono">tcp 203.0.113.2:8080 10.3.3.10:80 192.0.2.10:1025 192.0.2.10:1025</span>. O cliente de fora aparece igual nos dois campos "outside", porque o endereço dele não é traduzido.</p>`},
{t:"Os tipos",html:`<div class="tw"><table><tr><th>Tipo</th><th>Mapeamento</th><th>Uso</th></tr>
<tr><td><b>Estático</b></td><td>1 privado ↔ 1 público, fixo</td><td>servidor alcançado de fora</td></tr>
<tr><td><b>Dinâmico</b></td><td>privados → <i>pool</i> de públicos, enquanto houver livres</td><td>raro hoje</td></tr>
<tr><td><b>PAT</b> (<i>overload</i>)</td><td>muitos privados → 1 público, pela porta</td><td>saída para a Internet</td></tr>
<tr><td><b>Redirecionamento de porta</b></td><td>1 porta pública → IP e porta internos</td><td>publicar um serviço sem IP público próprio</td></tr></table></div>
<p><b>SNAT e DNAT</b> são os mesmos tipos com outros nomes, pelo endereço que é trocado:</p>
<ul><li><b>SNAT</b> (<i>Source NAT</i>) troca a <b>origem</b> de quem sai: o PAT e o dinâmico. No Linux, o "mascaramento" usa o endereço da interface de saída, como o <span class="mono">overload</span> com <span class="mono">interface</span>.</li>
<li><b>DNAT</b> (<i>Destination NAT</i>) troca o <b>destino</b> de quem entra: o estático e o redirecionamento. Na Cisco, o comando continua <span class="mono">ip nat inside source static</span>, porque a regra é descrita pelo lado de dentro.</li></ul>`},
{t:"A ACL que escolhe",html:`<p>O NAT dinâmico e o PAT usam uma <b>ACL</b> (<i>Access Control List</i>, lista de acesso) padrão só para <b>escolher</b> as origens a traduzir. Cada linha <span class="mono">permit</span> tem endereço e <b>máscara curinga</b>: o bit 0 manda conferir, o bit 1 manda ignorar (a lógica do <span class="mono">network</span> do OSPF, Módulo 7).</p>
<p>O que a ACL não permite <b>não é traduzido</b>: sai com a origem privada, e a resposta não volta.</p>
<p><b>No Lab 10.2</b>, a ACL <span class="mono">NAT-INTERNO</span> tinha só <span class="mono">permit 10.1.1.0 0.0.0.255</span>:</p>
<ul><li>o PC-A saiu (4/4), com <span class="mono">icmp 203.0.113.2:5 10.1.1.10:5 …</span> na tabela;</li>
<li>a LAN-B falhou (4/4 <span class="mono">Request timed out</span>) e não apareceu na tabela;</li>
<li>com <span class="mono">permit 10.3.3.0 0.0.0.255</span> e <span class="mono">clear ip nat translation *</span>, as duas LANs funcionaram.</li></ul>
<p>Usar a ACL como filtro de tráfego é assunto do Módulo 12.</p>`},
{t:"Configurar e verificar",html:`<pre class="saida mono">interface g0/0
 ip nat inside
interface g0/2
 ip nat inside
interface g0/1
 ip nat outside
ip access-list standard NAT-INTERNO
 permit 10.0.0.0 0.255.255.255
ip nat inside source list NAT-INTERNO interface g0/1 overload
ip nat inside source static tcp 10.3.3.10 80 interface g0/1 8080</pre>
<ul><li><span class="mono">ip nat inside source static 10.3.3.10 203.0.113.10</span>: estático 1:1;</li>
<li><span class="mono">ip nat pool PUB …</span> + <span class="mono">ip nat inside source list … pool PUB</span>: dinâmico (com <span class="mono">overload</span>, PAT sobre o <i>pool</i>).</li></ul>
<p><b>Verificação:</b> <span class="mono">show ip nat translations</span> (a tabela), <span class="mono">show ip nat statistics</span> (interfaces, acertos e falhas), <span class="mono">clear ip nat translation *</span> e <span class="mono">debug ip nat</span> (só em laboratório).</p>
<p><b>No Packet Tracer 9.0.1</b>, o redirecionamento com <span class="mono">interface g0/1</span> foi recusado (<span class="mono">% Invalid input detected</span>). A forma com o endereço funcionou: <span class="mono">ip nat inside source static tcp 10.3.3.10 80 203.0.113.2 8080</span> (Apêndice E, E.22).</p>`},
{t:"Um pacote na ida e na volta",html:`<p><b>Exemplo 10.5.3.</b> O PC-A (10.1.1.10) abre uma página em 198.51.100.1:80; o R2 faz PAT com 203.0.113.2.</p>
<div class="tw"><table><tr><th>Trecho</th><th>Origem</th><th>Destino</th><th>O R2</th></tr>
<tr><td>1. LAN-A → R2</td><td>10.1.1.10:51544</td><td>198.51.100.1:80</td><td>nada ainda</td></tr>
<tr><td>2. R2 → Internet</td><td><b>203.0.113.2:51544</b></td><td>198.51.100.1:80</td><td>roteou, trocou a origem e criou a linha</td></tr>
<tr><td>3. Internet → R2</td><td>198.51.100.1:80</td><td>203.0.113.2:51544</td><td>nada ainda</td></tr>
<tr><td>4. R2 → LAN-A</td><td>198.51.100.1:80</td><td><b>10.1.1.10:51544</b></td><td>achou a linha, trocou o destino e roteou</td></tr></table></div>
<p><b>Ordem:</b> na saída, o roteador <b>roteia e depois traduz</b>; na volta, <b>traduz e depois roteia</b>. Por isso as rotas continuam necessárias.</p>
<p>Ao trocar endereço e porta, o NAT atualiza a soma de verificação do IP e a do TCP/UDP (RFC 3022, 4.1). No ICMP, o <b>identificador da consulta</b> faz o papel da porta (RFC 3022, 2.2): no Lab 10.2, o <span class="mono">ping</span> do PC-A apareceu como <span class="mono">203.0.113.2:5</span>.</p>`},
{t:"Limitações",html:`<ul><li><b>Conexões de entrada</b> não têm linha na tabela e não passam, salvo estático ou redirecionamento. É efeito colateral, <b>não</b> política de segurança: o NAT não substitui o firewall. No Lab 10.2, o acesso a <span class="mono">203.0.113.2</span> na porta 80 (sem mapeamento) recebeu <i>reset</i> na hora: "Server Reset Connection".</li>
<li><b>Protocolos com endereço no conteúdo</b> (FTP ativo; SIP, <i>Session Initiation Protocol</i>, que inicia chamadas de voz e vídeo) precisam de tratamento especial, o ALG (<i>Application Level Gateway</i>).</li>
<li><b>P2P e VoIP</b> (<i>Voice over IP</i>, voz pela rede IP) precisam de técnicas de travessia: STUN (<i>Session Traversal Utilities for NAT</i>, RFC 8489), que mostra ao aparelho o endereço e a porta que o NAT deu a ele, e TURN (<i>Traversal Using Relays around NAT</i>, RFC 8656), que passa os dados por um servidor intermediário.</li>
<li><b>IPsec</b> com NAT exige o NAT-T (UDP 4500, Módulo 12).</li>
<li><b>Tempo das entradas UDP:</b> sem fim de conexão, a linha expira por tempo. A RFC 4787 exige pelo menos 2 minutos e recomenda 5 ou mais (portas de destino de 0 a 1023 podem ter tempo menor).</li></ul>
<p><b>A crítica de arquitetura</b> (Kurose e Ross): as portas foram feitas para identificar processos, não hosts. O roteador com PAT vira uma <i>middlebox</i> e quebra o modelo fim a fim. Por isso, o NAT é visto como remédio para a falta de endereços, não como parte do projeto do IP.</p>`},
{t:"Capacidade e CGNAT",html:`<p>Com portas de 16 bits, há da ordem de <b>65 mil</b> mapeamentos simultâneos por endereço público e por protocolo (em muitas implementações, também por destino).</p>
<p><b>CGNAT</b> (<i>Carrier-Grade NAT</i>, NAT do provedor): o provedor traduz para muitos clientes. Entre ele e os clientes usa a faixa compartilhada <span class="mono">100.64.0.0/10</span> (RFC 6598). Ela é diferente dos blocos da RFC 1918, porque é feita para a rede do provedor, e não pode atravessar a fronteira entre provedores.</p>
<p>O cliente fica com <b>dois</b> NATs (o seu e o do provedor) e não recebe conexões de entrada. Para identificar um usuário num incidente, o provedor precisa registrar o IP público, a <b>porta</b> e o horário. O IPv6 (Módulo 5) elimina a necessidade do NAT.</p>
<p><b>Exemplo 10.5.2:</b> blocos de 1000 portas por cliente, nas portas 1024 a 65535 (64.512): <b>64 clientes</b> por endereço público, com sobra de 512 portas. Quem esgota as suas 1000 portas tem as conexões novas recusadas.</p>`},
{t:"Na prática",html:`<ul><li><b>Empresas:</b> PAT na borda; servidores publicados por estático ou redirecionamento, sempre com regras de firewall explícitas.</li>
<li><b>Provedores:</b> CGNAT com registro de portas e horários (o Marco Civil da Internet exige a guarda dos registros de conexão), e IPv6.</li>
<li><b>Roteador doméstico:</b> cliente DHCP na WAN, servidor DHCP na LAN e PAT entre as duas. WAN em 100.64.0.0/10 = CGNAT no provedor, e publicar um serviço não funciona sem IP público.</li>
<li><b>Duas saídas</b> (além do CCNA): a tradução precisa acompanhar o link de saída, com uma regra por interface ligada a um <i>route-map</i>.</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li>inverter <span class="mono">inside</span> e <span class="mono">outside</span>;</li>
<li>uma ACL que não casa com a rede interna (máscara curinga errada);</li>
<li>achar que o provedor precisa de rota para as redes privadas: com NAT, basta ele alcançar o endereço público.</li></ul>
<p><b>Diagnóstico:</b> "a Internet não funciona para uma rede interna" → ACL do NAT, interfaces inside/outside e <span class="mono">show ip nat statistics</span>.</p>`}
];
