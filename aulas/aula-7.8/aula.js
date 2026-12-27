/* Aula do professor — Aula 7.8. Uma seção por slide. Base: Aula 7.8 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7h.
   Estados da vizinhança, DR/BDR, custos, AD, passive-interface (aulas 7.2 a 7.4), HSRP e VRRP (7.6 e 7.7), MTU (Módulo 6), ACL (Módulo 4, detalhada no 12) e syslog (Módulo 10) já foram apresentados. */
window.AULA=[
{t:"Por que um roteiro",html:`<p>Quando o OSPF falha, uma rede inteira some das tabelas. Quando o FHRP falha, uma VLAN perde o gateway, ou ganha dois. Mexer "no que parece errado" costuma criar uma segunda falha em cima da primeira.</p>
<p>O roteiro desta aula sobe <b>de baixo para cima</b>: primeiro o enlace, depois a interface no OSPF, a vizinhança, os parâmetros, o banco de dados e, por fim, a tabela de rotas. Cada passo tem um comando <span class="mono">show</span> que confirma ou descarta uma hipótese.</p>
<p><b>Uma falha de cada vez.</b> No Lab 7.5, com três falhas plantadas ao mesmo tempo, o R3 tinha perdido o R4 (falha 1) e também o R1 (falha 3). Resolver uma, conferir os vizinhos de novo e só então passar à próxima foi o que separou as causas.</p>
<p class="muted">CCNA v2.0 2.4, 3.3 e 3.4.</p>`},
{t:"Enlace, interface e vizinhança",html:`<p><b>1. O enlace funciona?</b> <span class="mono">show ip interface brief</span> e um ping ao vizinho no enlace. No Lab 7.5, o ping do R3 ao R4 deu 4 de 5: o primeiro se perde enquanto o ARP resolve o MAC, o que é normal.</p>
<p><b>2. A interface está no OSPF e não é passiva?</b> <span class="mono">show ip ospf interface brief</span> e <span class="mono">show ip protocols</span>. Uma interface passiva não envia hellos: nenhum vizinho se forma por ela.</p>
<p><b>3. A vizinhança existe? Em que estado?</b> <span class="mono">show ip ospf neighbor</span>. O estado já aponta a família da causa (parte 4).</p>
<p><b>Medido no Lab 7.5 (Packet Tracer):</b> com <span class="mono">passive-interface g0/0</span> posto por engano no R1, os dois vizinhos caíram no mesmo segundo, com o motivo <span class="mono">Interface down or detached</span>. O <span class="mono">show ip protocols</span> mostrou <span class="mono">Passive Interface(s): GigabitEthernet0/0</span>, e o <span class="mono">show ip ospf neighbor</span> ficou vazio.</p>`},
{t:"O que precisa coincidir",html:`<p>Dois roteadores só viram vizinhos se os hellos concordarem. Precisam coincidir nas duas pontas:</p>
<ul><li><b>área</b>;</li><li><b>hello e dead</b>;</li><li><b>máscara da sub-rede</b>, exceto em enlaces ponto a ponto, nos quais a RFC 2328 (10.5) manda ignorá-la;</li><li><b>autenticação</b>;</li></ul>
<p>Além disso, os <b>RIDs</b> precisam ser diferentes. E, para passar da troca de DBDs, o <b>MTU</b> precisa ser igual (parte 4).</p>
<p>Confira com <span class="mono">show ip ospf interface &lt;if&gt;</span> nas <b>duas pontas</b>: um lado sozinho não mostra a diferença.</p>
<p><b>Medido no EVE-NG</b> (IOL 15.5), com hello 5 num lado e 10 no outro:</p>
<pre class="cfg">OSPF-1 HELLO Et0/2: Mismatched hello parameters from 10.0.13.2
Dead R 20 C 40, Hello R 5 C 10</pre>
<p>"R" é o valor <b>recebido</b> no hello do vizinho; "C" é o <b>configurado</b> neste roteador. A linha já diz qual parâmetro diverge e quanto vale de cada lado.</p>`},
{t:"Estado × causa",html:`<div class="tw"><table><tr><th>O que se vê</th><th>Causa provável</th></tr>
<tr><td>Vizinho ausente</td><td>Interface passiva; área, hello/dead, máscara ou autenticação diferentes; ACL bloqueando o protocolo IP 89; RID duplicado</td></tr>
<tr><td>Init</td><td>O hello chega num sentido só (filtro, problema unidirecional)</td></tr>
<tr><td>ExStart ou Exchange</td><td>MTU diferente</td></tr>
<tr><td>2-Way entre dois DROTHERs</td><td>Normal</td></tr></table></div>
<p><b>Por que o MTU trava ali.</b> Os DBDs carregam o MTU da interface. Quem recebe um DBD com MTU maior que o seu o rejeita (RFC 2328, 10.6). Assim, o lado de MTU <b>menor</b> fica em ExStart, e o de MTU maior avança até Exchange e para.</p>
<p><b>Medido:</b></p>
<ul><li>No EVE-NG, com <span class="mono">ip mtu 1400</span> no R2, o vizinho de MTU 1500 mostrou o R2 em <span class="mono">EXCHANGE/BDR</span>, e o <span class="mono">debug ip ospf adj</span> repetia <span class="mono">Nbr … has smaller interface MTU</span> a cada 5 s.</li>
<li>No Packet Tracer, o <span class="mono">ip mtu</span> não muda o MTU. Com <span class="mono">mtu 1400</span>, o próprio R2 ficou em <span class="mono">EXSTART/DR</span>.</li></ul>`},
{t:"Vizinho FULL, rota ausente",html:`<p>Vizinhança completa não garante a rota. Siga:</p>
<p><b>5. A rede está no banco de dados?</b> <span class="mono">show ip ospf database</span>. Se não está, quem deveria anunciá-la não a pôs no OSPF: falta o <span class="mono">network</span> ou o comando na interface.</p>
<p><b>6. A rota está na tabela?</b> <span class="mono">show ip route ospf</span> e <span class="mono">show ip route &lt;rede&gt;</span>. Se o banco tem a rede e a tabela não mostra um "O", outra fonte de <b>AD menor</b> pode estar vencendo, como uma rota estática esquecida (AD 1 contra 110).</p>
<p><b>Rota presente, caminho estranho:</b> são os custos. Pode ser uma referência de banda diferente entre os roteadores, um <span class="mono">bandwidth</span> ou um <span class="mono">ip ospf cost</span> manual (aula 7.4).</p>
<p><b>Medido no Lab 7.5:</b> com o R1 sem vizinhos, o R2 respondeu <span class="mono">% Subnet not in table</span> para a 10.1.1.0. A LAN-A continuava configurada no OSPF do R1, mas, sem vizinhos, o R1 não tinha a quem anunciá-la.</p>`},
{t:"Logs e depuração",html:`<p>O OSPF registra cada mudança de vizinhança, com o motivo no fim:</p>
<pre class="cfg">%OSPF-5-ADJCHG: Process 1, Nbr 3.3.3.3 on GigabitEthernet0/0 from FULL to DOWN, Neighbor Down: Dead timer expired</pre>
<ul><li><b>Dead timer expired:</b> os hellos pararam de chegar ou deixaram de ser aceitos. No Lab 7.5, isso aconteceu cerca de 30 s depois de mudar o hello no R4.</li>
<li><b>Interface down or detached:</b> a interface caiu ou saiu do OSPF. No Lab 7.5, o motivo foi uma interface passiva.</li></ul>
<p>O HSRP registra as trocas de estado (<span class="mono">%HSRP-5-STATECHANGE</span>). O syslog centralizado (Módulo 10) guarda a linha do tempo de todos os roteadores juntos.</p>
<p><b>Depuração.</b> <span class="mono">debug ip ospf adj</span> e <span class="mono">debug ip ospf hello</span> mostram por que a vizinhança não se forma. Use em laboratório, ou com muito cuidado em produção (Módulo 1), e desligue com <span class="mono">undebug all</span>.</p>
<p><b>No Packet Tracer 9.0.1</b>, o <span class="mono">debug ip ospf adj</span> não mostrou nada, e o <span class="mono">debug ip ospf hello</span> não existe (Apêndice E, E.17). Para ver as mensagens, use o EVE-NG.</p>`},
{t:"Roteiro para FHRP",html:`<ol><li><span class="mono">show standby brief</span> ou <span class="mono">show vrrp brief</span> nos <b>dois</b> roteadores.</li>
<li><b>Os dois ativos ou masters?</b> Os hellos não se encontram: grupo, versão, VLAN ou filtro. Medido no EVE-NG (Lab 7.4): com a porta de um roteador noutra VLAN, o HSRP ficou <span class="mono">Active</span> nos dois, e o VRRP, <span class="mono">Master</span> nos dois.</li>
<li><b>Ativo no roteador errado?</b> Prioridade, preempção, rastreamento (aulas 7.6 e 7.7). Lembre: só uma prioridade <b>maior</b> toma o papel, e o empate não basta.</li>
<li><b>Hosts sem gateway?</b> O DHCP entrega o IP virtual como gateway? O IP virtual está na sub-rede certa?</li></ol>
<p>O FHRP também depende do OSPF: no Lab 7.4, o GW1 voltou a master antes de o OSPF dele ficar FULL, e os PCs receberam "unreachable" nesse intervalo (aula 7.7).</p>`},
{t:"Exemplo: a LAN-D sumiu",html:`<p>O Exemplo 7.8.1 segue o roteiro. Os passos 2 a 5 foram reproduzidos no chamado A do Lab 7.5 (Packet Tracer).</p>
<ol><li>No R1, <span class="mono">show ip route 10.4.4.0</span>: sem rota. Ela não chega.</li>
<li>No R3, <span class="mono">show ip ospf neighbor</span>: o R4 não aparece.</li>
<li>Ping do R3 a 10.0.34.2: responde. O enlace e o IP estão bons.</li>
<li><span class="mono">show ip ospf interface</span> nas duas pontas: o R3 tem hello 10 e dead 40; o R4, hello 5. <b>Causa:</b> temporizadores diferentes.</li>
<li>No R4, <span class="mono">no ip ospf hello-interval</span>: o hello volta ao padrão. Medido: <span class="mono">LOADING to FULL</span> cerca de 15 s depois, e a LAN-D voltou ao R3 com <span class="mono">[110/1100]</span>.</li>
<li>Registro: a mudança foi feita sem plano. Revise o processo de mudanças.</li></ol>
<p><b>Diferença de plataforma:</b> no IOS, <span class="mono">ip ospf hello-interval 5</span> leva o dead a 20 (4 × hello). No Packet Tracer, o dead ficou em 40. A vizinhança cai do mesmo jeito, porque o hello também precisa coincidir.</p>`},
{t:"Erros comuns e boas práticas",html:`<ul><li><b>Igualar o MTU sem conferir o enlace:</b> o MTU deve refletir o caminho real. Ajuste o lado que está com o valor errado, e não o outro.</li>
<li><b>Reiniciar o processo OSPF em produção "para testar":</b> o <span class="mono">clear ip ospf process</span> derruba todas as vizinhanças do roteador. Faça isso numa janela de manutenção.</li>
<li><b>Não ver o efeito de uma mudança de MTU:</b> no EVE-NG, o MTU diferente travou a vizinhança quando ela se formou de novo, depois do <span class="mono">clear ip ospf process</span>. No Packet Tracer, o <span class="mono">mtu 1400</span> derrubou a vizinhança na hora, e a correção a trouxe de volta no mesmo segundo.</li>
<li><b>Confiar num lado só:</b> parâmetros, FHRP e MTU se comparam nas duas pontas.</li>
<li><b>Fechar o chamado sem verificar:</b> confira <span class="mono">show ip ospf neighbor</span> antes e depois, em todos os roteadores afetados.</li></ul>
<p><b>No NOC</b>, alarmes de <span class="mono">OSPF-5-ADJCHG</span> e de troca de estado do FHRP são de alta prioridade: indicam perda de caminho ou de gateway. Registre cada chamado com sintoma, testes, causa, correção e verificação.</p>`}];
