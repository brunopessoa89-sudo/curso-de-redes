/* Aula do professor — Aula 10.7. Uma seção por slide. Base: Aula 10.7 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10g;
   a ficha do Lab 10.3 (Packet Tracer 9.0.1 e EVE-NG com IOL e Linux, dezembro de 2026); syslog_teste.py e snmp_teste.py desta pasta (127.0.0.1, 18/12/2026).
   Fontes conferidas em 18/12/2026 (texto literal): RFC 5424 (6.2.1, 6.2.3), RFC 5426 (3.3, 4.1, 4.4, 5.4), RFC 5425 (4.1), RFC 2863 (3.1.5, 3.1.6),
   RFC 3416 (3, 4.2.6, 4.2.7), RFC 3417 (3.2), RFC 3414 (1.5.2, 2.2.3). Cisco (resultado de busca em cisco.com): símbolos * e . do show clock; facility padrão local7. */
window.AULA=[
{t:"Cuidar de centenas de equipamentos",html:`<p>Um <b>NOC</b> (<i>Network Operations Center</i>, centro de operações de rede) acompanha centenas de equipamentos sem entrar em cada um. Para isso, usa dois protocolos que se completam:</p>
<ul><li><b>SNMP</b> (<i>Simple Network Management Protocol</i>): o sistema <b>pergunta</b> valores, como contadores e estado das interfaces;</li>
<li><b>syslog</b>: o equipamento <b>conta</b> o que aconteceu, com uma mensagem por evento.</li></ul>
<p>O SNMP responde "quanto?" e "como está agora?". O syslog responde "o que aconteceu e quando?".</p>`},
{t:"SNMP: as peças",html:`<ul><li><b>Gerente</b>, ou NMS (<i>Network Management System</i>): o sistema de monitoramento.</li>
<li><b>Agente:</b> o processo SNMP dentro de cada equipamento.</li>
<li><b>MIB</b> (<i>Management Information Base</i>): a base de dados do equipamento, organizada em árvore.</li>
<li><b>OID</b> (<i>Object Identifier</i>): o endereço de um objeto na árvore. Por exemplo, <span class="mono">1.3.6.1.2.1.1.5.0</span> é o <span class="mono">sysName</span>, o nome do equipamento.</li></ul>
<p><b>Os dois sentidos usam portas diferentes</b> (RFC 3417):</p>
<ul><li>o gerente consulta o agente na <b>UDP 161</b>;</li>
<li>o agente avisa o gerente na <b>UDP 162</b>.</li></ul>`},
{t:"Operações: perguntar e avisar",html:`<div class="tw"><table><tr><th>Operação</th><th>Quem envia</th><th>Para quê</th></tr>
<tr><td>Get, GetNext, GetBulk</td><td>gerente</td><td>ler objetos</td></tr>
<tr><td>Set</td><td>gerente</td><td>alterar objetos (evite em produção)</td></tr>
<tr><td>Response</td><td>agente</td><td>responder</td></tr>
<tr><td>Trap</td><td>agente</td><td>avisar um evento, <b>sem</b> confirmação</td></tr>
<tr><td>Inform</td><td>agente</td><td>avisar um evento, <b>com</b> confirmação</td></tr></table></div>
<p>No inform, o gerente devolve um Response. Se ele não chega, o emissor sabe que precisa tentar de novo. Mesmo assim, a RFC 3416 lembra: confirmação não é garantia de entrega.</p>
<p>Por isso, não dependa só de traps. Uma trap perdida não deixa rastro; a consulta periódica encontra o problema na próxima rodada.</p>`},
{t:"v2c e v3",html:`<p>Na <b>v1</b> e na <b>v2c</b>, a "comunidade" funciona como senha e viaja em <b>texto claro</b>. Na <b>v3</b>, há usuários e três níveis:</p>
<ul><li><span class="mono">noAuthNoPriv</span>: só o nome do usuário;</li>
<li><span class="mono">authNoPriv</span>: autentica, mas o conteúdo vai legível;</li>
<li><span class="mono">authPriv</span>: autentica e cifra. É o nível a usar.</li></ul>
<p><b>O que se viu na captura do Lab 10.3</b> (EVE-NG com Linux): na v2c, a comunidade, o OID e o nome do roteador aparecem. Na v3, só aparece o nome do usuário, <span class="mono">nms</span>; o resto vai cifrado.</p>
<p>A v3 também recusa mensagens velhas: fora de uma janela de <b>150 segundos</b>, a mensagem é descartada (RFC 3414). Isso dificulta reenviar uma mensagem capturada.</p>`},
{t:"SNMP no IOS",html:`<pre class="saida mono">R2(config)# ip access-list standard GERENCIA
R2(config-std-nacl)# permit host 10.3.3.20
R2(config)# snmp-server group GRUPO-NOC v3 priv access GERENCIA
R2(config)# snmp-server user nms GRUPO-NOC v3 auth sha &lt;senha&gt; priv aes 128 &lt;senha&gt;
R2(config)# snmp-server host 10.3.3.20 version 3 priv nms
R2(config)# snmp-server enable traps snmp linkdown linkup</pre>
<ul><li>A ACL limita quem pode consultar: só o servidor de gerência.</li>
<li>Os usuários v3 <b>não aparecem</b> na <span class="mono">running-config</span>. Confira com <span class="mono">show snmp user</span> e <span class="mono">show snmp group</span>.</li>
<li><span class="mono">snmp-server enable traps</span> sem argumentos liga todas: no teste, viraram cerca de 100 linhas. Liste só as que interessam.</li></ul>
<p><b>Packet Tracer 9.0.1:</b> <span class="mono">snmp-server</span> só aceita <span class="mono">community</span>. A v3 fica para o EVE-NG (E.24).</p>`},
{t:"Contadores e utilização",html:`<p>O agente não informa "60% de uso". Ele informa quantos bytes passaram desde o início. O gerente lê duas vezes e faz a conta:</p>
<p class="mono">utilização = (diferença × 8) ÷ intervalo ÷ banda</p>
<p><b>O contador volta a zero.</b> O de 32 bits (<span class="mono">ifInOctets</span>) comporta 2³² bytes: a 100 Mb/s, volta em 5,7 minutos; a 1 Gb/s, em 34 segundos (RFC 2863). Se voltou <b>uma</b> vez, some 2³² à diferença.</p>
<p><b>O problema é não saber quantas vezes voltou.</b> Lendo a cada 5 minutos uma interface de 1 Gb/s, ele pode ter voltado até 8 vezes, e a conta fica ambígua. Use os de 64 bits (<span class="mono">ifHCInOctets</span>): a RFC 2863 os exige acima de 20 Mb/s.</p>
<p><b>Contador menor nem sempre é volta.</b> Se o equipamento reiniciou, a contagem recomeça. Por isso, o gerente também confere o <span class="mono">sysUpTime</span> e descarta a diferença.</p>`},
{t:"Syslog: lendo a mensagem",html:`<pre class="saida mono">*Dec  3 14:22:07.118 BRT: %LINEPROTO-5-UPDOWN: Line protocol on …</pre>
<ul><li><span class="mono">LINEPROTO</span>: a <i>facility</i> da mensagem, a parte do sistema que falou;</li>
<li><span class="mono">5</span>: a severidade;</li>
<li><span class="mono">UPDOWN</span>: o mnemônico, o tipo do evento.</li></ul>
<p><b>O símbolo antes da hora</b> fala do relógio:</p>
<ul><li><span class="mono">*</span>: a hora não é confiável (nunca foi acertada por uma fonte);</li>
<li><span class="mono">.</span>: já foi, mas o NTP não está sincronizado agora;</li>
<li>nada: a hora é confiável.</li></ul>
<p>No Packet Tracer 9.0.1, o <span class="mono">*</span> continua mesmo com o NTP sincronizado (E.23).</p>
<p><b>Severidades:</b> 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debugging. <b>Número menor = mais grave.</b></p>`},
{t:"Enviar ao servidor",html:`<pre class="saida mono">R2(config)# service timestamps log datetime msec localtime show-timezone
R2(config)# logging host 10.3.3.20
R2(config)# logging trap informational
R2(config)# logging buffered 16384 informational</pre>
<p><b>O nível inclui os mais graves:</b> <span class="mono">logging trap warnings</span> envia de 0 a 4. No teste local, de 8 mensagens geradas, com nível 4 saíram 5.</p>
<p><b>O PRI.</b> No pacote, a mensagem começa com um número entre <span class="mono">&lt; &gt;</span>: <b>facility × 8 + severidade</b> (RFC 5424). Aqui a <i>facility</i> é outra coisa: um código de 0 a 23 que o servidor usa para separar os arquivos. O padrão do IOS é <span class="mono">local7</span> (código 23), e <span class="mono">&lt;189&gt;</span> = 23 × 8 + 5.</p>
<p><b>O transporte comum é UDP 514, e a mensagem pode se perder sem aviso</b> (RFC 5426). Com TLS, usa TCP 6514. Guarde também no equipamento, com <span class="mono">logging buffered</span>.</p>`},
{t:"Na prática",html:`<p><b>Padrão de gerência:</b></p>
<ul><li>SNMPv3 <span class="mono">authPriv</span>, restrito por ACL;</li>
<li>syslog para dois servidores, nível <span class="mono">informational</span>;</li>
<li>data e hora com milissegundos e fuso, com NTP (aula 10.6).</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li><b>comunidade <span class="mono">public</span> ou <span class="mono">private</span>:</b> qualquer atacante tenta primeiro. Com permissão de escrita (RW), ele altera a configuração;</li>
<li><b><span class="mono">logging trap debugging</span> em produção:</b> volume enorme, que pode pesar na CPU;</li>
<li><b>confundir 161 com 162</b> na regra do firewall: as consultas funcionam e as traps somem, ou o contrário.</li></ul>
<p><b>Na investigação:</b> os logs centralizados sobrevivem quando o equipamento reinicia; o buffer local se perde.</p>`}
];
