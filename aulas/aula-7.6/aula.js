/* Aula do professor — Aula 7.6. Uma seção por slide. Base: Aula 7.6 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7f.
   Gateway padrão e ARP (Módulo 1), tabela MAC (Módulo 2), STP, portfast e SVIs (Módulo 3), multicast e UDP e o OSPF (aulas 7.3 e 7.4) já foram apresentados. */
window.AULA=[
{t:"O problema do gateway único",html:`
<p>Cada computador tem <b>um</b> gateway padrão, configurado à mão ou entregue pelo DHCP. Se o roteador desse endereço cai, a VLAN inteira perde o caminho para fora dela.</p>
<p>Ter um segundo roteador ligado à mesma VLAN não resolve sozinho: os hosts continuam mandando tudo para o endereço do primeiro.</p>
<p>Os FHRP (<i>First Hop Redundancy Protocol</i>, protocolo de redundância do primeiro salto) resolvem isso com um gateway <b>virtual</b>. Exame: CCNA v2.0 3.4. O HSRP é o desta aula; o VRRP e o GLBP ficam para a aula 7.7.</p>`},
{t:"O gateway virtual",html:`
<ul><li>Dois ou mais roteadores da mesma VLAN formam um <b>grupo</b>.</li>
<li>O grupo tem um <b>IP virtual</b> e um <b>MAC virtual</b>. O IP virtual é o gateway dos hosts.</li>
<li>Um roteador, o <b>ativo</b>, responde por eles e encaminha o tráfego. O outro, o <b>standby</b>, fica de reserva, ouvindo.</li>
<li>Se o ativo falha, o standby passa a responder pelo mesmo IP e pelo mesmo MAC.</li></ul>
<p>Os hosts não precisam mudar nada: o gateway e o MAC na tabela ARP deles continuam iguais. Só se perdem os pacotes enviados durante a troca. O novo ativo manda um <b>ARP gratuito</b> (uma resposta ARP que ninguém pediu) com o MAC virtual, e os switches movem esse MAC para a porta dele na tabela MAC (Módulo 2).</p>`},
{t:"HSRP versão 1 e versão 2",html:`
<p>HSRP (<i>Hot Standby Router Protocol</i>): protocolo da Cisco, descrito na RFC 2281 (versão 1, documento informativo).</p>
<table><tr><th></th><th>Versão 1</th><th>Versão 2</th></tr><tr><td>Grupos</td><td>0 a 255</td><td>0 a 4095</td></tr><tr><td>MAC virtual</td><td class="mono">0000.0c07.acXX</td><td class="mono">0000.0c9f.fXXX</td></tr><tr><td>Multicast</td><td class="mono">224.0.0.2</td><td class="mono">224.0.0.102</td></tr><tr><td>IPv6</td><td>Não</td><td>Sim</td></tr></table>
<p>O XX (ou XXX) é o número do grupo em hexadecimal: grupo 10 = 0x0a, logo <span class="mono">0000.0c9f.f00a</span> na versão 2. Foi exatamente esse o MAC do gateway no <span class="mono">arp -a</span> do PC, no Packet Tracer e no EVE-NG (Lab 7.4).</p>
<p>Os hellos vão em UDP, porta 1985. As duas versões não conversam entre si: configure a mesma nos dois roteadores.</p>`},
{t:"Quem é o ativo",html:`
<ol><li>Maior <b>prioridade</b>: de 0 a 255, padrão 100.</li><li>Empate: maior endereço IP da interface.</li></ol>
<p><b>Preempção</b> é a regra que deixa um roteador tomar o papel de ativo de quem já está nele. No HSRP, ela vem <b>desligada</b>: um roteador de prioridade maior que volta de uma falha fica como standby. Para que retome, configure <span class="mono">standby 10 preempt</span>.</p>
<p>A preempção exige prioridade <b>maior</b>. Empate não tira ninguém do papel: no Lab 7.4 (Packet Tracer), com os dois em 100, o GW1 continuou ativo, mesmo com o IP menor.</p>`},
{t:"Temporizadores e estados",html:`
<p>Hello a cada <b>3 s</b>. Sem hellos do ativo por <b>10 s</b> (o tempo de espera), o standby o declara morto e assume.</p>
<p>Estados: Initial, Learn, Listen, Speak, <b>Standby</b> e <b>Active</b>. Com dois roteadores funcionando, um está em Active e o outro em Standby; com três ou mais, os demais ficam em Listen.</p>
<p>Os 10 s valem quando o ativo morre sem avisar (desligado, cabo arrancado). Num <span class="mono">shutdown</span> da interface, ele avisa: envia uma mensagem <b>Resign</b> ("renuncio"), e o standby assume na hora. No EVE-NG, a captura mostrou o Resign e, 1 ms depois, o outro roteador já como ativo; no Packet Tracer, perderam-se só 2 pings em 80.</p>`},
{t:"Configuração e verificação",html:`
<p class="mono" style="font-size:13px">interface g0/0<br>&nbsp;ip address 10.10.10.2 255.255.255.0<br>&nbsp;standby version 2<br>&nbsp;standby 10 ip 10.10.10.1<br>&nbsp;standby 10 priority 110<br>&nbsp;standby 10 preempt</p>
<p>No GW2, o mesmo com o IP 10.10.10.3 e sem <span class="mono">priority</span> (fica 100). O DHCP da VLAN entrega 10.10.10.1 como gateway. O IP virtual tem de ser um endereço livre da sub-rede, diferente do IP real dos roteadores.</p>
<p class="mono" style="font-size:12px">Interface Grp Pri P State  Active Standby    Virtual IP<br>Gi0/0     10  110 P Active local  10.10.10.3 10.10.10.1</p>
<p>O <b>P</b> indica preempção configurada. "local" na coluna Active: este roteador é o ativo.</p>`},
{t:"Rastreamento",html:`
<p>O HSRP só vigia a LAN. Se o <b>uplink</b> do ativo cai, ele continua ativo, recebe o tráfego dos hosts e não tem para onde mandá-lo.</p>
<p class="mono" style="font-size:13px">track 1 interface g0/1 line-protocol<br>interface g0/0<br>&nbsp;standby 10 track 1 decrement 20</p>
<p>Com a G0/1 fora, o GW1 vai de 110 para 90, abaixo dos 100 do GW2; com preempção no GW2, ele assume. No EVE-NG (IOS 15.5), foi assim, com 2 pings perdidos.</p>
<p><b>Packet Tracer:</b> não há <span class="mono">track</span> nem <span class="mono">decrement</span>. A forma aceita, <span class="mono">standby 10 track GigabitEthernet0/1</span>, tira 10. Com 110, o GW1 cai para 100 e empata: continua ativo, e 35 de 80 pings se perderam. Com 105, cai para 95 e o GW2 assume.</p>`},
{t:"Preempção atrasada e STP",html:`
<p>Quando o uplink do GW1 volta, ele retoma o papel na hora, mas o OSPF dele ainda não reaprendeu as rotas. No EVE-NG, os hosts ficaram cerca de 17 s (com o HSRP) recebendo <span class="mono">Destination host unreachable</span>.</p>
<p>O recurso do IOS para isso é a espera (a sintaxe foi conferida; o efeito não foi medido neste curso): <span class="mono">standby 10 preempt delay minimum &lt;segundos&gt;</span> (0 a 3600; padrão 0). Use um valor maior que a convergência medida no seu laboratório.</p>
<p><b>STP:</b> sem portfast na porta do switch, a porta do GW1 que volta passa cerca de 30 s sem encaminhar (Módulo 3). No Packet Tracer, ele ficou esse tempo em Speak sem ouvir o GW2 e, mesmo <b>sem preempção</b>, voltou como ativo. Com portfast, voltou como standby, como manda a regra.</p>
<p>Alinhe o ativo do HSRP de cada VLAN com a raiz do STP dela: o tráfego segue o caminho mais curto até o gateway.</p>`},
{t:"Erros comuns e boas práticas",html:`
<ul><li><b>"O standby devolve o papel quando o outro volta com prioridade maior."</b> Só com preempção no de prioridade maior.</li>
<li><b>Decremento insuficiente:</b> 110 − 5 = 105, ainda acima de 100, e nada muda. Faça a conta: a prioridade rastreada tem de ficar abaixo da do outro.</li>
<li><b>IP virtual igual ao IP real</b> de um roteador: no HSRP, use um endereço livre.</li>
<li><b>Versões diferentes</b> nos dois roteadores: não se entendem.</li></ul>
<p><b>Divisão de carga:</b> com várias VLANs, deixe o GW1 ativo nas pares e o GW2 nas ímpares, com a raiz do STP acompanhando. Os dois trabalham, e cada um é reserva do outro.</p>
<p><b>Manutenção:</b> antes de reiniciar o ativo, baixe a prioridade dele para passar o papel de forma controlada, e confira com <span class="mono">show standby brief</span>.</p>`}
];
