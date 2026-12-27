/* Slides da Aula 10.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Gerência: SNMP e syslog",g:1,html:`<p class="nota">Uma equipe cuida de centenas de equipamentos sem entrar em cada um. Um protocolo mede; o outro conta o que aconteceu.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"dizer quem pergunta, quem avisa e em que porta;")}${li(1,"comparar SNMPv2c e SNMPv3;")}${li(2,"calcular a utilização de um enlace pelos contadores;")}${li(2,"ler e filtrar mensagens de syslog.")}</ul><p>Antes: aulas 9.1, 10.5 e 10.6. Exames: CCNA 5.4 e 5.6.</p>`},
{t:"Uma comparação: o síndico e o porteiro",g:1,html:`<table>${th("No prédio","Na rede")}${tr(0,"O síndico lê os medidores","<b>Consulta SNMP</b>")}${tr(1,"O alarme toca sem esperar a ronda","<b>Trap</b>")}${tr(2,"O porteiro anota tudo com hora","<b>Syslog</b>")}</table><p class="nota" data-s="3"><b>O limite:</b> o livro fica no prédio. Os logs devem ir para <b>outro</b> lugar: ao reiniciar, o equipamento perde os seus.</p>`},
{t:"Quem fala com quem, e em que porta",html:`${fig("sentidos")}`},
{t:"O catálogo: MIB e OID",html:`${fig("mib")}`},
{t:"As operações do SNMP",g:1,html:`<table>${th("Operação","Quem envia","Para quê")}${tr(1,"Get, GetNext, GetBulk","Gerente","Ler")}${tr(2,"Set","Gerente","Alterar (evite em produção)")}${tr(1,"Response","Agente","Responder")}${tr(3,"<b>Trap</b>","Agente","Avisar, <b>sem</b> confirmação")}${tr(4,"<b>Inform</b>","Agente","Avisar, <b>com</b> confirmação")}</table>`},
{t:"v2c e v3 numa captura",html:`${fig("captura")}`},
{t:"Configurar o SNMPv3",g:1,html:`<pre>R2(config)# ip access-list standard GERENCIA
R2(config-std-nacl)# permit host 10.3.3.20
R2(config-std-nacl)# exit
R2(config)# snmp-server group GRUPO-NOC v3 priv access GERENCIA
R2(config)# snmp-server user nms GRUPO-NOC v3 auth sha &lt;senha-1&gt; priv aes 128 &lt;senha-2&gt;
R2(config)# snmp-server host 10.3.3.20 version 3 priv nms
R2(config)# snmp-server enable traps snmp linkdown linkup</pre><p data-s="3">O usuário não aparece na <code>running-config</code>: confira com <code>show snmp user</code>.</p><p class="nota" data-s="4">No Packet Tracer, o 2911 só aceita <code>community</code>. Faça a v3 no EVE-NG.</p>`},
{t:"Quando o contador dá a volta",html:`${fig("volta")}`},
{t:"Use os contadores de 64 bits",g:1,html:`<table>${th("Contador de 32 bits","Dá a volta em")}${tr(1,"a 100 Mb/s","5,7 minutos")}${tr(1,"a 1 Gb/s","cerca de <b>34 segundos</b>")}</table><p data-s="2">Lendo a cada 5 minutos a 1 Gb/s, ele pode voltar até 8 vezes, e nenhuma conta mostra quantas.</p><p data-s="3"><code>ifHCInOctets</code> e <code>ifHCOutOctets</code> têm 64 bits. Exemplo 10.7.1: 2,25 × 10⁹ bytes × 8 ÷ 300 s = <b>60 Mb/s</b>.</p><p class="nota" data-s="4">Contador menor pode ser também <b>reinício</b>. Confira o <code>sysUpTime</code>.</p>`},
{t:"Syslog: a gravidade em números",html:`${fig("niveis")}`},
{t:"Lendo uma mensagem do IOS",g:1,html:`<pre>*Dec  3 14:22:07.118 BRT: %LINEPROTO-5-UPDOWN: Line protocol on Interface
GigabitEthernet0/1, changed state to down</pre><table>${th("Parte","Quer dizer")}${tr(1,"<code>*</code>","Hora não confiável. <code>.</code> = perdeu o sincronismo; nada = confiável. No Packet Tracer 9.0.1, o <code>*</code> não some")}${tr(2,"<code>LINEPROTO</code>","<i>Facility</i>: de onde veio")}${tr(3,"<code>5</code>","Severidade: Notice")}${tr(4,"<code>UPDOWN</code>","Mnemônico: o nome do evento")}</table><p style="font-size:.8em">Saída ilustrativa.</p>`},
{t:"O número entre < e >",html:`${fig("pri")}`},
{t:"Configurar o syslog",g:1,html:`<pre>R2(config)# service timestamps log datetime msec localtime show-timezone
R2(config)# logging host 10.3.3.20
R2(config)# logging trap informational
R2(config)# logging buffered 16384 informational</pre><table>${th("Comando","Para onde vai")}${tr(1,"<code>logging host</code>","Servidor: o nível do <code>logging trap</code> e os mais graves")}${tr(2,"<code>logging buffered</code>","Memória local: <code>show logging</code>")}</table><p class="nota" data-s="3">Packet Tracer 9.0.1: use <code>service timestamps log datetime msec</code> e <code>logging buffered 16384</code>, e omita o <code>logging trap</code>.</p>`},
{t:"Investigar com logs",g:1,html:`<pre>14:22:07.118 R2 %LINK-3-UPDOWN: … GigabitEthernet0/0, changed state to down
14:22:07.131 R1 %LINK-3-UPDOWN: … GigabitEthernet0/1, changed state to down
14:22:07.140 R1 %OSPF-5-ADJCHG: … Nbr 2.2.2.2 … from FULL to DOWN</pre><ul>${li(1,"Os dois lados caíram no mesmo instante: pense em cabo ou transceptor.")}${li(2,"O OSPF caiu <b>depois</b>: é consequência.")}</ul><p class="nota" data-s="3">Só dá para concluir isso com os relógios sincronizados.</p><p style="font-size:.8em">Exemplo 10.7.2, resumido. Saída ilustrativa.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Você ouve","Pense em")}${tr(1,"\"No pico, o gráfico mostra pouco tráfego\"","Contador de 32 bits dando a volta")}${tr(2,"\"Consulto, mas os avisos não chegam\"","UDP 162, no outro sentido")}${tr(3,"\"Só chegam erros no servidor\"","Nível do <code>logging trap</code>")}${tr(4,"\"Reiniciou, e o log está vazio\"","Só havia o buffer local")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Com <code>logging trap errors</code>, quais níveis são enviados?<p class="resp nota">De <b>0 a 3</b>.</p></li><li>Uma mensagem chega com <code>&lt;187&gt;</code>. Qual a facility e a severidade?<p class="resp nota">187 = 23 × 8 + 3: <b>local7, Error</b>.</p></li><li>Em 60 s, <code>ifHCOutOctets</code> cresceu 375.000.000 bytes. Qual a taxa?<p class="resp nota">375.000.000 × 8 ÷ 60 = <b>50 Mb/s</b>.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>SNMP</b> mede: 161 para consultar, 162 para avisar.")}${li(2,"<b>v3 authPriv</b> autentica e cifra; v2c vai em claro.")}${li(3,"<b>Contadores:</b> use os de 64 bits.")}${li(4,"<b>Syslog:</b> 0 é o mais grave; o nível leva os mais graves junto.")}${li(5,"<b>Próxima aula:</b> 10.8, troubleshooting de serviços.")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 3411, 3414 e 3416 (SNMP); RFC 2863 (contadores); RFC 5424, 5425 e 5426 (syslog); Cisco, <i>SNMP Configuration Guide</i> e <i>System Message Logging Configuration Guide</i>; Lab 10.3 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 10.7",arquivo:"Aula-10.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
