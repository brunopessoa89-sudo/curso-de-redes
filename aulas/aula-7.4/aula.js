/* Aula do professor — Aula 7.4. Uma seção por slide. Base: Aula 7.4 da cópia de revisão (v2_revisao/modulo-07.md), com o lote L7d.
   Vizinhança, RID, DR/BDR e LSAs (aula 7.3), custo e referência (aula 7.2) e AD (Módulo 4) já foram apresentados. */
window.AULA=[
{t:"Configuração curta",html:`
<p>Com o funcionamento entendido (aula 7.3), a configuração cabe em poucas linhas:</p>
<ol><li>ligar o processo e fixar o router ID;</li><li>dizer quais interfaces participam;</li><li>proteger as interfaces de usuários;</li><li>anunciar a saída para a Internet;</li><li>verificar.</li></ol>
<p>A topologia é a do módulo: R1, R2 e R3 num segmento de trânsito 10.0.123.0/24, o R2 ligado ao provedor, o R3 ligado ao R4 por um /30 e LANs no R1 e no R4. Exame: CCNA v2.0 3.1 e 3.3.</p>`},
{t:"A máscara curinga",html:`
<p>O comando <span class="mono">network &lt;endereço&gt; &lt;máscara curinga&gt; area &lt;n&gt;</span> ativa o OSPF nas interfaces cujo endereço casa com o padrão.</p>
<p>A <b>máscara curinga</b> é o inverso da máscara de sub-rede: bit 0 = "tem que ser igual", bit 1 = "tanto faz".</p>
<table><tr><th>Para</th><th>Curinga</th></tr><tr><td>/24</td><td class="mono">0.0.0.255</td></tr><tr><td>/30</td><td class="mono">0.0.0.3</td></tr><tr><td>Um endereço exato</td><td class="mono">0.0.0.0</td></tr></table>
<p><b>Armadilha:</b> <span class="mono">network 10.1.1.0 255.255.255.0 area 0</span> usa a máscara no lugar da curinga. Lido como curinga, diz "os três primeiros octetos tanto faz, o último tem que ser 0", e a interface 10.1.1.1 fica de fora. Há relatos de versões do IOS que convertem sozinhas; não conte com isso e confira o que ficou gravado. As curingas voltam no Módulo 12, nas ACLs.</p>`},
{t:"network ou por interface",html:`
<p><b>Com <span class="mono">network</span></b> (R1): um comando por bloco, no processo.</p>
<p class="mono" style="font-size:13px">router ospf 1<br>&nbsp;network 10.0.123.0 0.0.0.255 area 0<br>&nbsp;network 10.1.1.0 0.0.0.255 area 0<br>&nbsp;network 10.255.0.1 0.0.0.0 area 0</p>
<p><b>Por interface</b> (R4): <span class="mono">ip ospf 1 area 0</span> dentro de cada interface. É equivalente e mais explícito: olhando a interface, você sabe se ela está no OSPF.</p>
<p>O número do processo (<span class="mono">router ospf 1</span>) é local e não precisa ser igual nos vizinhos. A área precisa (aula 7.3).</p>`},
{t:"RID e referência",html:`
<p class="mono" style="font-size:13px">router-id 1.1.1.1<br>auto-cost reference-bandwidth 100000</p>
<p>Fixe o RID logo de início: se o processo já estiver rodando, ele só muda com <span class="mono">clear ip ospf process</span>.</p>
<p>Ao mudar a referência, o próprio IOS lembra a regra da aula 7.2. No Lab 7.1 (Packet Tracer), a resposta foi:</p>
<p class="mono" style="font-size:12.5px">% OSPF: Reference bandwidth is changed. Please ensure reference bandwidth is consistent across all routers.</p>`},
{t:"Interfaces passivas",html:`
<p><span class="mono">passive-interface g0/1</span>: a rede da interface continua <b>anunciada</b>, mas o roteador <b>não envia hellos</b> por ela. Nenhum host da LAN forma vizinhança nem recebe informação do OSPF.</p>
<p>Em roteadores com muitas interfaces de usuário, é mais seguro inverter: tudo passivo, e só o trânsito liberado.</p>
<p class="mono" style="font-size:13px">passive-interface default<br>no passive-interface g0/0</p>
<p><b>O erro inverso:</b> no Lab 7.5, a passiva foi posta na G0/0 (trânsito) em vez da G0/1 (LAN). Os dois vizinhos do R1 caíram no mesmo segundo, a tabela OSPF dele ficou vazia, e <span class="mono">show ip protocols</span> mostrou <span class="mono">Passive Interface(s): GigabitEthernet0/0</span>.</p>`},
{t:"Ponto a ponto e rota padrão",html:`
<p>No enlace R3–R4, <span class="mono">ip ospf network point-to-point</span> nas <b>duas</b> pontas: sem eleição, adjacência mais rápida.</p>
<p>No R2, ligado ao provedor:</p>
<p class="mono" style="font-size:13px">ip route 0.0.0.0 0.0.0.0 203.0.113.1<br>router ospf 1<br>&nbsp;default-information originate</p>
<p>A estática é condição: sem ela, nada é anunciado. No Lab 7.1, retirar a estática do R2 fez o <span class="mono">O*E2</span> sumir do R1, e recolocá-la trouxe de volta.</p>`},
{t:"Verificar",html:`
<table><tr><th>Comando</th><th>Mostra</th></tr>
<tr><td class="mono">show ip ospf neighbor</td><td>Vizinhos, estado, papel, dead, interface</td></tr>
<tr><td class="mono">show ip ospf interface brief</td><td>Interfaces, área, custo, estado, vizinhos F/C</td></tr>
<tr><td class="mono">show ip ospf interface g0/0</td><td>Tipo de rede, temporizadores, DR e BDR</td></tr>
<tr><td class="mono">show ip protocols</td><td>RID, redes, passivas, referência</td></tr>
<tr><td class="mono">show ip ospf database</td><td>Os LSAs</td></tr>
<tr><td class="mono">show ip route ospf</td><td>As rotas aprendidas</td></tr></table>
<p>Uma ordem útil: vizinhos primeiro (sem vizinho não há rota), depois interfaces, depois rotas.</p>`},
{t:"Lendo as rotas",html:`
<p class="mono" style="font-size:12.5px">O*E2 0.0.0.0/0 [110/1] via 10.0.123.2, …, GigabitEthernet0/0<br>O 10.4.4.0 [110/2100] via 10.0.123.3</p>
<p>Essas são as linhas medidas no R1 do Lab 7.1. <b>[110/2100]</b>: AD 110 e custo 2100 = 1000 (segmento a 100 Mb/s) + 100 (R3–R4) + 1000 (LAN-D). A aula prevê 300 com os três enlaces a 1 Gb/s.</p>
<p><b>O*E2 [110/1]:</b> rota padrão externa com o custo 1 informado pelo R2, sem somar o caminho interno.</p>
<p><b>Loopbacks:</b> a saída ilustrativa da aula soma 1 pela loopback. No Packet Tracer, com referência de 100.000 Mb/s, a loopback custou 12, e as rotas até elas saíram com +12. Confira o custo da loopback com <span class="mono">show ip ospf interface brief</span> na sua plataforma.</p>`},
{t:"Erros comuns e modelo",html:`
<ul><li>Máscara de sub-rede no lugar da curinga: aceita, mas errada.</li>
<li>Interface de trânsito passiva: a rede é anunciada, mas nenhuma vizinhança se forma.</li>
<li>RID sem fixar: pode mudar depois de uma reinicialização.</li></ul>
<p><b>Modelo de configuração:</b> RID fixo, referência igual em toda a rede, <span class="mono">passive-interface default</span>, ponto a ponto entre dois roteadores e loopback anunciada para gerência. A tabela "roteador → RID → interfaces → custo" entra na documentação.</p>
<p><b>Particularidades do Packet Tracer 9.0.1</b> (Labs 7.1 e 7.5): no <span class="mono">show ip ospf interface brief</span>, a Lo0 aparece em <span class="mono">WAIT</span> e o segmento com <span class="mono">Nbrs F/C 0/0</span> mesmo com dois vizinhos Full; e o <span class="mono">| include</span> não funciona em <span class="mono">show ip ospf interface</span> nem em <span class="mono">show ip protocols</span>.</p>`}];
