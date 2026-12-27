/* Aula do professor — Aula 8.5. Uma seção por slide. Base: Aula 8.5 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8e.
   SDN por extenso (Módulo 4), planos de dados e de controle e Dijkstra (Módulo 7), NAT, ACL e firewall (Módulos 4 e 12), túneis e SD-WAN (aula 8.4) já foram apresentados. */
window.AULA=[
{t:"Quem calcula a tabela",html:`<p>No roteador tradicional, cada equipamento calcula a sua própria tabela, conversando com os vizinhos por OSPF ou BGP (Módulo 7 e aulas 8.2 e 8.3).</p>
<p>Nas redes definidas por software (SDN), um <b>controlador</b> calcula as regras e as instala em muitos equipamentos. Os equipamentos só executam.</p>
<p>Essa ideia está por trás das redes de campus, de WAN e de datacenter gerenciadas por controladora, que o Módulo 13 aprofunda.</p>
<p class="muted">CCNA v2.0 5.3 (introdução).</p>`},
{t:"Combinação + ação",html:`<p>No <b>repasse generalizado</b>, a tabela deixa de ser "destino → saída" e passa a ser de <b>combinação + ação</b>.</p>
<ul><li><b>Combinação:</b> campos de várias camadas: porta de entrada, MAC, VLAN, IP, protocolo, portas de transporte.</li>
<li><b>Ação:</b> encaminhar, descartar, modificar campos ou enviar ao controlador.</li></ul>
<p>É o modelo do <b>OpenFlow</b>. Na especificação 1.3, cada entrada também tem:</p>
<ul><li>uma <b>prioridade</b>: se várias casarem, vale a de prioridade mais alta;</li>
<li><b>contadores</b> de pacotes e bytes;</li>
<li>tempos de expiração.</li></ul>
<p>O pacote que não casa com nada vai para a entrada <b>table-miss</b>, a de prioridade 0 que casa com tudo. A ação dela costuma ser "enviar ao controlador". Sem table-miss, o pacote é descartado.</p>`},
{t:"Um equipamento, vários papéis",html:`<p>Um roteador é o caso particular "combina o IP de destino, encaminha". Um firewall é "combina portas, descarta". Um NAT é "combina, reescreve endereços".</p>
<p><b>Exemplo 8.5.1:</b></p>
<div class="tw"><table><tr><th>Combinação</th><th>Ação</th><th>Papel</th></tr>
<tr><td>IP de destino 10.32.8.0/22</td><td>Encaminhar pela porta 3</td><td>Roteador</td></tr>
<tr><td>TCP de destino 22, vindo da porta externa</td><td>Descartar</td><td>Firewall</td></tr>
<tr><td>Destino = endereço virtual do serviço, origem em 10.0.0.0/25</td><td>Reescrever o destino para o servidor A e encaminhar</td><td>Balanceador</td></tr></table></div>
<p>O mesmo equipamento faz qualquer um dos papéis, conforme a regra instalada.</p>
<p>Repare que um pacote SSH para 10.32.8.5 casa com a primeira e com a segunda linha. É a prioridade que decide se ele passa ou não.</p>`},
{t:"A arquitetura SDN",html:`<ul><li><b>Equipamentos</b> simples, que executam as regras (plano de dados).</li>
<li><b>Controlador</b>, com a visão da rede inteira, que calcula as regras (plano de controle centralizado).</li>
<li><b>Interface para baixo</b> (<i>southbound</i>): do controlador aos equipamentos. Exemplos: OpenFlow, NETCONF (<i>Network Configuration Protocol</i>, Módulo 13) e protocolos proprietários.</li>
<li><b>Interface para cima</b> (<i>northbound</i>): das aplicações ao controlador, em geral por API REST (<i>Application Programming Interface</i>; <i>Representational State Transfer</i>, o estilo das APIs da Web).</li>
<li><b>Aplicações de controle:</b> roteamento, balanceamento, controle de acesso.</li></ul>
<p>A RFC 7426 organiza essas camadas e a terminologia.</p>`},
{t:"Mensagens do OpenFlow",html:`<div class="tw"><table><tr><th>Sentido</th><th>Mensagens</th></tr>
<tr><td>Controlador → equipamento</td><td>Configuração; modificação de estado (instalar ou remover regras); leitura de estado; envio de pacote</td></tr>
<tr><td>Equipamento → controlador</td><td><i>Packet-in</i> (pacote sem regra que case); fluxo removido; estado da porta</td></tr></table></div>
<p>O ciclo típico de um fluxo novo:</p>
<ol><li>O primeiro pacote não casa com nenhuma regra e cai na table-miss.</li>
<li>O equipamento o manda ao controlador num <i>packet-in</i>.</li>
<li>O controlador decide e instala a regra (modificação de estado).</li>
<li>Os pacotes seguintes casam com a regra e não passam mais pelo controlador.</li></ol>`},
{t:"Falha de enlace",html:`<p><b>Exemplo 8.5.2:</b></p>
<ol><li>O equipamento envia "estado da porta: desligada".</li>
<li>O controlador atualiza o mapa da topologia.</li>
<li>A aplicação de roteamento recalcula os caminhos (Dijkstra, Módulo 7).</li>
<li>O controlador instala as novas regras <b>só nos equipamentos afetados</b>.</li></ol>
<p>É o mesmo cálculo do OSPF. A diferença é que ele é feito num lugar só, sem inundação entre os roteadores.</p>
<p><b>E se o controlador cair?</b> Controladores são implantados em grupo (<i>cluster</i>). A rede não para no instante em que o contato cai. O que para é a <b>mudança</b>: regras novas não chegam até o contato voltar.</p>
<p>A especificação OpenFlow 1.3 prevê dois modos para a perda de contato: no <i>fail secure</i>, as regras instaladas valem até expirar, e o que iria ao controlador é descartado; no <i>fail standalone</i>, o equipamento ignora a tabela de fluxos e trata todos os pacotes como um switch ou roteador comum.</p>`},
{t:"Redes controladas na prática",html:`<p>Em redes corporativas, a ideia aparece em produtos com controladora central:</p>
<ul><li><b>campus:</b> Cisco Catalyst Center e SD-Access;</li>
<li><b>WAN:</b> SD-WAN (aula 8.4);</li>
<li><b>datacenter:</b> Cisco ACI (<i>Application Centric Infrastructure</i>).</li></ul>
<p>O administrador define a <b>intenção</b> (quem fala com quem, com qual prioridade), e a controladora a traduz em configuração dos equipamentos.</p>
<p><b>Underlay e overlay.</b> A rede física (<i>underlay</i>) só precisa garantir conectividade IP entre os equipamentos. Por cima, a controladora cria redes lógicas (<i>overlay</i>) com túneis, como o VXLAN (<i>Virtual Extensible LAN</i>, aula 8.6). Uma mudança de política mexe no overlay, sem tocar no underlay.</p>`},
{t:"Middleboxes",html:`<p>São equipamentos no caminho que fazem mais que repassar:</p>
<ul><li>NAT;</li><li>firewall;</li><li>IDS/IPS (<i>Intrusion Detection System</i> / <i>Intrusion Prevention System</i>, Módulo 12);</li><li>balanceador de carga;</li><li>proxy;</li><li>cache.</li></ul>
<p>São úteis, mas cada um muda o comportamento fim a fim:</p>
<ul><li>endereços reescritos;</li><li>conexões encerradas e reabertas;</li><li>pacotes descartados por política.</li></ul>
<p>Por isso entram no roteiro de diagnóstico. Um teste que funciona antes do firewall e falha depois dele aponta para o firewall.</p>`},
{t:"Erros comuns e operação",html:`<ul><li><b>"SDN elimina os protocolos de roteamento."</b> O underlay das soluções atuais continua usando OSPF, IS-IS ou BGP. A controladora cuida do overlay e da política.</li>
<li><b>"Com controladora, não é preciso entender a rede."</b> O diagnóstico continua exigindo as camadas, os endereços e os caminhos. A controladora só muda onde se olha.</li>
<li><b>"Centralizado é ponto único de falha."</b> Há cluster. E, sem contato, a rede não para na hora: em <i>fail secure</i>, as regras instaladas valem até expirar; em <i>fail standalone</i>, o equipamento age como um switch ou roteador comum. Nos dois, as mudanças param.</li></ul>
<p><b>Na operação:</b></p>
<ul><li>a segmentação por grupo (funcionários, visitantes, IoT) vira política na controladora, em vez de ACLs equipamento por equipamento;</li>
<li>a perda de contato com a controladora vira um alarme próprio, porque bloqueia mudanças mesmo com a rede funcionando.</li></ul>`}];
