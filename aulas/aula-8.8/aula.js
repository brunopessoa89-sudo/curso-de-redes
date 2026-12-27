/* Aula do professor — Aula 8.8. Uma seção por slide. Base: Aula 8.8 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8h,
   as fichas dos Labs 8.1 (Packet Tracer 9.0.1, 04/12/2026) e 8.2 (EVE-NG, IOL 15.5, 09/12/2026), a RFC 4271 (seção 8) e os documentos Cisco 218027 e 13752.
   BGP, estados e mensagens (aula 8.2), política e RPKI (aula 8.3), VXLAN (aula 8.6), virtualização (aula 8.7), ICMP e MTU (Módulo 6), VLANs, trunks e SVIs (Módulo 3)
   e port security (Módulo 12) já foram apresentados. */
window.AULA=[
{t:"Problemas que atravessam fronteiras",html:`<p>"O site do parceiro está inacessível só para nós", "a VM nova não pinga ninguém", "a sessão BGP com o provedor caiu". Esses problemas passam por fronteiras: outra organização (o provedor, o parceiro) ou outra camada de software (o hipervisor, o Docker).</p>
<p>O método é o mesmo dos módulos anteriores: <b>observar, delimitar, testar uma hipótese por vez</b>. O que muda são as ferramentas, e a pergunta principal passa a ser: <b>o problema é meu, do provedor ou do hipervisor?</b></p>
<p>Responder a essa pergunta com evidências encurta chamados e escalonamentos. Quem abre um chamado com provas recebe uma resposta mais rápida.</p>
<p class="muted">CCNA v2.0 1.2 e 2.4.</p>`},
{t:"Os estados da sessão BGP",html:`<p>A sessão BGP passa por uma máquina de estados (RFC 4271, seção 8). Para o diagnóstico, importam quatro:</p>
<ul><li><b>Idle:</b> o roteador não tenta nada. É o estado inicial e aquele para onde a sessão volta depois de um erro.</li>
<li><b>Connect:</b> o roteador está abrindo a conexão TCP com o vizinho, na porta 179.</li>
<li><b>Active:</b> o roteador espera o vizinho abrir a conexão e, a cada intervalo de nova tentativa (<i>ConnectRetry</i>), tenta de novo por conta própria. Apesar do nome, <b>Active não é bom sinal</b>: a sessão ainda não existe.</li>
<li><b>Established:</b> sessão de pé, trocando Updates e Keepalives.</li></ul>
<p>Entre Active e Established ainda há OpenSent e OpenConfirm, em que as mensagens Open são trocadas e conferidas. Uma sessão que não sobe costuma alternar entre Idle e Active. O estado diz <b>onde</b> parou; o <b>motivo</b> está no log (<span class="mono">show logging</span>) e em <span class="mono">show ip bgp neighbors</span>.</p>`},
{t:"Sessão que não sobe",html:`<p><b>Parou no TCP (Idle ou Active).</b> A conexão na porta 179 não se completa:</p>
<ul><li>sem rota até o vizinho, ou enlace caído;</li>
<li>endereço do vizinho errado de um dos lados (a Cisco observa que, nesse caso, não aparece mensagem específica no log);</li>
<li>uma ACL (<i>Access Control List</i>, Módulo 12) ou um firewall bloqueando a porta 179;</li>
<li>senha MD5 diferente nos dois lados ou configurada só de um. Como a assinatura MD5 é do TCP (aula 8.2), o erro aparece no TCP: <span class="mono">%TCP-6-BADAUTH: Invalid MD5 digest</span> (senhas diferentes) ou <span class="mono">No MD5 digest</span> (um lado sem senha).</li></ul>
<p><b>Parou no Open.</b> O TCP abre, mas o Open é recusado com uma Notification, e a sessão volta a Idle:</p>
<ul><li><b>2/2, <span class="mono">peer in wrong AS</span>:</b> o <span class="mono">remote-as</span> não confere com o AS do vizinho. Visto no Lab 8.1;</li>
<li><b>2/3, <span class="mono">BGP identifier wrong</span>:</b> router ID duplicado. Defina um <span class="mono">bgp router-id</span> único.</li></ul>`},
{t:"Sessão que sobe, mas não funciona",html:`<ul><li><b>Established com 0 prefixos:</b> o vizinho não anuncia nada, ou um filtro de entrada recusa tudo. O caso clássico é um route-map com <span class="mono">match</span> e sem uma cláusula final <span class="mono">permit</span>: o <i>deny</i> implícito descarta o resto. Reproduzido no Lab 8.2: a rota via P1 sumiu da tabela.</li>
<li><b>Established que cai a cada 3 minutos:</b> os Keepalives não chegam (filtro num só sentido, enlace com perda). Ao fim do tempo de espera (180 s no IOS), o roteador manda a Notification <b>4/0, <span class="mono">hold time expired</span></b> e fecha a sessão. Ela sobe de novo e o ciclo se repete.</li>
<li><b>Sessão entre loopbacks:</b> no eBGP, falta o <span class="mono">disable-connected-check</span>, se os roteadores forem vizinhos diretos, ou o <span class="mono">ebgp-multihop</span>, se houver outros no meio, porque o IOS só abre eBGP, por padrão, com um endereço de rede conectada. Nos dois lados, falta o <span class="mono">update-source loopback0</span>: sem ele, a conexão sai do endereço da interface, e o vizinho a recusa (<span class="mono">Connection refused by remote host</span>).</li></ul>
<p><b>Mudou a política e nada aconteceu?</b> Depois de aplicar ou retirar um route-map no vizinho, peça a reavaliação com <span class="mono">clear ip bgp * soft</span> (Lab 8.2).</p>`},
{t:"Ver a Internet de fora",html:`<p>Da sua rede, você só vê o seu lado. Para saber como o mundo vê o seu prefixo, use ferramentas externas:</p>
<ul><li><b>Looking glass:</b> páginas de provedores e IXPs que deixam rodar <span class="mono">show ip bgp</span> e traceroute nos roteadores deles. Responde "o provedor do parceiro tem rota para o meu bloco?".</li>
<li><b>Coletores públicos de rotas:</b> roteadores que mantêm sessões BGP com muitos ASs e só registram o que recebem. Exemplos: o RIS (<i>Routing Information Service</i>) do RIPE NCC (<i>Réseaux IP Européens Network Coordination Centre</i>, o registro regional da Europa, do Oriente Médio e de parte da Ásia Central), consultável pelo RIPEstat, e o RouteViews, da Universidade de Oregon. Respondem "meu prefixo está sendo visto? com qual AS de origem?".</li>
<li><b>Validadores de RPKI:</b> dizem se o anúncio é válido, inválido ou não encontrado diante das ROAs (aula 8.3). Um anúncio inválido é descartado por quem aplica a validação de origem.</li></ul>
<p>Uma origem diferente da sua nos coletores é sinal de sequestro de prefixo (aula 8.3).</p>`},
{t:"Assimetria e MTU",html:`<p>Dois problemas típicos entre domínios, que não aparecem num ping simples:</p>
<ul><li><b>Assimetria:</b> a ida sai por P1 e a volta chega por P2 (aula 8.3). Um firewall com estado (Módulo 12) que só vê um dos sentidos descarta a conexão. Em empresas com dois provedores e um firewall por provedor, é causa comum de falhas intermitentes.</li>
<li><b>MTU em sobreposições:</b> VXLAN (aula 8.6), túneis de SD-WAN e IPsec acrescentam cabeçalhos e reduzem o MTU útil (Módulo 6). O sintoma é o do buraco negro: a conexão abre, e as transferências grandes travam.</li></ul>
<p>Por isso, teste o <b>serviço</b> (abrir a página, transferir um arquivo grande), e não só o ping.</p>`},
{t:"VM sem rede, camada por camada",html:`<p>Percorra o caminho na ordem, de dentro para fora, e pare no primeiro item errado:</p>
<ol><li><b>Dentro da VM:</b> endereço, máscara e gateway (<span class="mono">ip addr</span>, <span class="mono">ip route</span>; Módulo 4).</li>
<li><b>Placa virtual:</b> conectada? no grupo de portas certo?</li>
<li><b>Grupo de portas:</b> com a VLAN certa?</li>
<li><b>Uplinks do host:</b> ativos? ligados a qual porta física?</li>
<li><b>Switch físico:</b> a VLAN existe (<span class="mono">show vlan brief</span>)? está permitida no trunk (<span class="mono">show interfaces trunk</span>)? a porta está ativa, sem err-disable por port security ou BPDU guard? o MAC da VM aparece na tabela, na VLAN certa (<span class="mono">show mac address-table address &lt;mac&gt;</span>)?</li>
<li><b>Gateway:</b> a SVI ou subinterface da VLAN existe e está ativa (Módulo 3)?</li></ol>
<p>A tabela MAC é um bom divisor: se o MAC da VM aparece na VLAN certa, os quadros estão saindo do host. Confira então o gateway e também o IP, a máscara e o gateway da VM. Se não aparece, está do switch para dentro do host.</p>`},
{t:"Contêiner sem rede",html:`<p>Para um contêiner, a sequência é parecida, com os comandos do Docker:</p>
<ol><li><span class="mono">docker ps</span>: o contêiner está rodando? qual porta está publicada?</li>
<li><span class="mono">docker network inspect bridge</span>: em qual rede ele está e com qual IP?</li>
<li><b>De dentro:</b> <span class="mono">docker exec &lt;nome&gt; ping &lt;destino&gt;</span> (se a imagem tiver o ping) testa a saída.</li>
<li><b>De fora:</b> acesse a porta publicada no endereço do host. Lembre que <span class="mono">-p 127.0.0.1:8080:80</span> só atende o próprio host, e que a porta do contêiner precisa ser a do serviço (aula 8.7).</li></ol>
<p>Se funciona de dentro do host e não da LAN, olhe a publicação (só em 127.0.0.1?) e os filtros no caminho; se não funciona nem de dentro, olhe o serviço no contêiner.</p>`},
{t:"Exemplo 8.8.1 e erros comuns",html:`<p><b>"A VM nova não pinga nada."</b> Na VM, 10.10.30.40/24 com gateway 10.10.30.1: certo para a VLAN 30. No hipervisor, vNIC conectada ao grupo de portas "VLAN30": certo. No switch físico, <span class="mono">show interfaces trunk</span> nas portas do host mostra as VLANs 10, 20 e 99: <b>a 30 não está permitida</b>. Com <span class="mono">switchport trunk allowed vlan add 30</span> nas duas portas do host, o ping ao gateway e a outra rede responde.</p>
<p><b>Lição:</b> a VLAN nova foi criada no hipervisor, mas não no trunk. Mudanças de VLAN em VMs exigem os dois lados. Um procedimento comum às equipes de virtualização e de rede (switch, trunks dos hosts, grupos de portas, gateway, documentação) evita o problema.</p>
<p><b>Erros comuns:</b></p>
<ul><li><b>"O traceroute para no provedor, então o provedor está com problema."</b> Pode ser só um roteador que não responde ao ICMP (Módulo 6). Teste o serviço e consulte um looking glass.</li>
<li><b>"A VM pinga o gateway, então o switch físico está certo."</b> O gateway pode estar no próprio host, numa VM roteadora. Verifique o caminho real.</li>
<li><b>"Active é melhor que Idle."</b> Nos dois, a sessão não existe.</li></ul>
<p>Num chamado com o provedor, anexe a saída de um looking glass e os traceroutes dos dois lados.</p>`}];
