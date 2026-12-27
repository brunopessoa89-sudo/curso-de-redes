/* Aula do professor — Aula 7.7. Uma seção por slide. Base: Aula 7.7 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7g.
   Gateway virtual, HSRP, prioridade, preempção, Resign e rastreamento (aula 7.6), VLAN e trunk (Módulo 3), tabela MAC (Módulo 2) e IP SLA (Módulo 4) já foram apresentados. */
window.AULA=[
{t:"Um FHRP aberto",html:`
<p>O HSRP é da Cisco. Numa rede com roteadores, switches L3 ou firewalls de outros fabricantes, o protocolo comum é o <b>VRRP</b> (<i>Virtual Router Redundancy Protocol</i>), um padrão aberto da IETF (<i>Internet Engineering Task Force</i>, a organização que publica as RFC).</p>
<p>A ideia é a mesma da aula 7.6: um IP e um MAC virtuais, um roteador que responde por eles e outro de reserva. Mudam os nomes, alguns números e, principalmente, a <b>preempção</b>, que no VRRP já vem ligada. Exame: CCNA v2.0 3.4.</p>`},
{t:"VRRP lado a lado com o HSRP",html:`
<table><tr><th></th><th>HSRP</th><th>VRRP</th></tr>
<tr><td>Papéis</td><td>Active / Standby</td><td><b>Master</b> / <b>Backup</b></td></tr>
<tr><td>IP virtual</td><td>endereço livre</td><td>livre <b>ou</b> o IP real de um roteador</td></tr>
<tr><td>MAC virtual</td><td class="mono">0000.0c9f.fXXX (v2)</td><td class="mono">0000.5e00.01XX</td></tr>
<tr><td>Prioridade padrão</td><td>100</td><td>100</td></tr>
<tr><td><b>Preempção</b></td><td><b>desligada</b></td><td><b>ligada</b></td></tr>
<tr><td>Tempos</td><td>hello 3 s, espera 10 s</td><td>anúncio a cada 1 s; troca em ~3 s</td></tr>
<tr><td>Transporte</td><td>UDP 1985</td><td>protocolo IP 112, 224.0.0.18</td></tr></table>
<p>A versão 3 do VRRP (RFC 9568, que substituiu a 5798) atende IPv4 e IPv6. No VRRP, o grupo é o XX do MAC, em hexadecimal: grupo 10 = <span class="mono">0000.5e00.010a</span>, exatamente o MAC visto no PC do Lab 7.4.</p>`},
{t:"Configuração",html:`
<p><b>Sintaxe clássica do IOS</b> (VLAN 20):</p>
<p class="mono" style="font-size:13px">interface g0/2<br>&nbsp;ip address 10.10.20.2 255.255.255.0<br>&nbsp;vrrp 20 ip 10.10.20.1<br>&nbsp;vrrp 20 priority 110<br>&nbsp;vrrp 20 track 1 decrement 20</p>
<p>Não há <span class="mono">preempt</span>: ele já vem ligado. No GW2, basta <span class="mono">vrrp 20 ip 10.10.20.1</span> com o IP real 10.10.20.3.</p>
<p><b>IOS XE recente (VRRPv3):</b> <span class="mono">fhrp version vrrp v3</span> no modo global e, na interface, <span class="mono">vrrp 20 address-family ipv4</span> com <span class="mono">address 10.10.20.1 primary</span> e <span class="mono">priority 110</span>.</p>
<p><b>Packet Tracer 9.0.1:</b> o 2911 não tem VRRP (<span class="mono">% Unrecognized command</span>). O Lab 7.4 fez esta parte no EVE-NG.</p>`},
{t:"Lendo o show vrrp brief",html:`
<p class="mono" style="font-size:12px">Interface Grp Pri Time Own Pre State  Master addr Group addr<br>Et0/0     10  110 3570     Y   Master 10.10.10.2  10.10.10.1</p>
<p>Essa linha saiu no EVE-NG (IOS 15.5) com os mesmos campos e valores do exemplo da aula, inclusive o 3570.</p>
<ul><li><b>Pre Y:</b> preempção ligada, sem nenhum comando.</li><li><b>Own:</b> vazio, porque o IP virtual não é o IP real deste roteador.</li><li><b>Time 3570:</b> em milissegundos; bate exatamente com a conta do tempo de espera do VRRP para a prioridade 110 (próxima seção).</li></ul>`},
{t:"Por que cerca de 3 s",html:`
<p>O backup espera o <b>Master_Down_Interval</b> = 3 × intervalo de anúncio + <b>Skew_Time</b>. O Skew_Time é (256 − prioridade) / 256 s: quanto maior a prioridade, menor a espera, e o backup "mais forte" se adianta aos outros.</p>
<p>Com anúncio de 1 s e prioridade 110: 3 + 146/256 = 3,570 s. É o 3570 da tela.</p>
<p><b>Medido no EVE-NG:</b></p>
<ul><li>Master desligado sem aviso: o backup assumiu em cerca de <b>3,2 s</b>, perdendo 2 pings em 30 (medida entre dois relógios não sincronizados; a conta dá 3,6 s para o backup com prioridade 100).</li>
<li><span class="mono">shutdown</span> na interface do master: troca em <b>0,6 s</b>, 1 ping perdido. Ao sair, o master anuncia prioridade <b>0</b>, e o backup espera só o Skew_Time (0,609 s com prioridade 100). A captura mostrou o anúncio de prioridade 0 e o do backup 0,621 s depois.</li></ul>
<p>É o equivalente do Resign do HSRP (aula 7.6). O <span class="mono">vrrp</span> clássico do IOS envia a versão 2 (RFC 3768), com a mesma regra.</p>`},
{t:"O dono do endereço",html:`
<p>No VRRP, o IP virtual pode ser o <b>IP real</b> de um dos roteadores. Esse roteador é o <b>dono</b> (<i>owner</i>, coluna Own), fica com prioridade 255 e é sempre o master enquanto estiver no ar.</p>
<p>Vantagem: economiza um endereço. Custo: o rastreamento não consegue tirar o papel dele, porque nada fica acima de 255.</p>
<p>No HSRP, isso não existe: o IP virtual tem de ser um endereço livre.</p>`},
{t:"Rastrear mais que a interface",html:`
<p>Rastrear o uplink (aula 7.6) só detecta o enlace caído. Se o provedor falha depois do enlace, a interface continua <i>up</i> e nada muda.</p>
<p>O <span class="mono">track</span> vigia outras coisas:</p>
<ul><li>uma rota na tabela: <span class="mono">track 2 ip route 0.0.0.0 0.0.0.0 reachability</span>; se a rota padrão some, o objeto cai;</li>
<li>um teste ativo, o IP SLA (Módulo 4, além do CCNA). No IOS 15.5 do EVE-NG, a forma aceita foi <span class="mono">track 1 ip sla 1 reachability</span>.</li></ul>
<p>O mesmo objeto serve ao HSRP (<span class="mono">standby … track</span>) e ao VRRP (<span class="mono">vrrp … track</span>).</p>`},
{t:"GLBP e a escolha",html:`
<p><b>GLBP</b> (<i>Gateway Load Balancing Protocol</i>, da Cisco, além do CCNA): um IP virtual com <b>vários MACs virtuais</b>. O AVG (<i>active virtual gateway</i>) responde aos ARPs entregando MACs diferentes a hosts diferentes, e cada AVF (<i>active virtual forwarder</i>) encaminha o tráfego do seu MAC. Divide a carga numa só VLAN.</p>
<table><tr><th>Cenário</th><th>Escolha</th></tr><tr><td>Só Cisco, uma ou poucas VLANs</td><td>HSRP versão 2</td></tr><tr><td>Vários fabricantes</td><td><b>VRRP</b></td></tr><tr><td>Firewalls de outro fabricante em par</td><td>VRRP ou o protocolo do fabricante</td></tr><tr><td>Divisão de carga numa VLAN, só Cisco</td><td>GLBP</td></tr></table>
<p>Com várias VLANs, HSRP e VRRP também dividem a carga: cada roteador é ativo em metade delas (aula 7.6).</p>`},
{t:"Erros comuns",html:`
<ul><li><b>Migrar do HSRP e esquecer a preempção:</b> no VRRP ela já vem ligada. O roteador de maior prioridade retoma o papel assim que volta, às vezes no meio do expediente. Se não quiser, <span class="mono">no vrrp 20 preempt</span>.</li>
<li><b>Os dois masters:</b> grupos com números diferentes, anúncios que não chegam (VLAN errada, trunk sem a VLAN) ou uma ACL bloqueando o protocolo 112. No EVE-NG, com a porta de um roteador noutra VLAN, os dois ficaram Master (e, no HSRP, os dois Active). O efeito depende da causa: com o mesmo grupo e anúncios bloqueados na mesma VLAN, o MAC virtual fica trocando de porta nos switches, com perdas intermitentes; com grupos diferentes, há um IP duplicado, com dois MACs; com a VLAN errada, cada um é master sozinho, sem reserva.</li>
<li><b>Migração com os dois protocolos ao mesmo tempo:</b> no Lab 7.4, enquanto o GW2 ainda tinha HSRP e o GW1 já tinha VRRP para o mesmo IP, o IOS registrou <span class="mono">%IP-4-DUPADDR: Duplicate address 10.10.10.1</span>.</li>
<li><b>"FHRP protege contra falha do switch."</b> Protege contra falha do <b>gateway</b>. A camada 2 depende do STP e do EtherChannel (Módulo 3).</li></ul>
<p><b>Padrão da empresa:</b> documente, por VLAN, o protocolo, o grupo (convenção comum: grupo = VLAN), as prioridades, a preempção e o objeto rastreado.</p>`}
];
