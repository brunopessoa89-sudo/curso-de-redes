/* Slides da Aula 5.6. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Três jeitos de receber o endereço",g:1,html:`<p class="nota">Escolher errado deixa o computador sem DNS, sem endereço ou com um endereço que ninguém registrou.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"ler as flags A, M e O do anúncio do roteador;")}${li(2,"configurar os três métodos no IOS;")}${li(2,"escolher o método certo para cada rede.")}</ul><p>Antes: aulas 4.7 (DHCP), 5.3 e 5.5. Exame: CCNA v2.0 1.4.</p>`},
{t:"Uma comparação: o ônibus e o avião",g:1,html:`<table>${th("No transporte","No IPv6")}${tr(1,"<b>Ônibus:</b> senta num lugar livre; ninguém anota","SLAAC")}${tr(2,"<b>Avião:</b> assento marcado e registrado","DHCPv6 com estado")}</table><p class="nota" data-s="3"><b>O limite:</b> no SLAAC, são 2⁶⁴ lugares, e o computador ainda pergunta se há alguém antes de sentar.</p>`},
{t:"De onde vem cada informação",html:`${fig("metodos")}`},
{t:"As três flags",g:1,html:`<table>${th("Flag","Quando está ligada")}${tr(1,"<b>A</b> (<i>autonomous</i>)","Monte o seu endereço com este prefixo")}${tr(2,"<b>O</b> (<i>other</i>)","Busque o DNS e outros dados no DHCPv6")}${tr(3,"<b>M</b> (<i>managed</i>)","Peça o endereço ao DHCPv6")}</table><p class="nota" data-s="0">A flag A vale para cada prefixo anunciado. As flags M e O valem para o anúncio inteiro.</p>`},
{t:"SLAAC: o computador monta o endereço",html:`${fig("slaac")}`},
{t:"Configurar: SLAAC",g:1,html:`<pre><span data-s="1">R1(config)# <b>ipv6 unicast-routing</b></span>
<span data-s="2">R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:acad:1::1/64
R1(config-if)# no shutdown</span></pre><p class="nota" data-s="2">Não há mais nada a fazer: a flag A já vem ligada. Se a interface não for /64, os computadores não montam o endereço.</p>`},
{t:"Configurar: DHCPv6 sem estado",g:1,html:`<pre><span data-s="0">R1(config)# ipv6 dhcp pool LAN-A-SEM-ESTADO</span>
<span data-s="1">R1(config-dhcpv6)# dns-server 2001:db8:acad:1::10
R1(config-dhcpv6)# domain-name lab.example</span>
<span data-s="2">R1(config)# interface g0/0
R1(config-if)# ipv6 dhcp server LAN-A-SEM-ESTADO</span>
<span data-s="3">R1(config-if)# <b>ipv6 nd other-config-flag</b></span></pre><p style="font-size:.8em">Aceito no Packet Tracer 9.0.1 (Lab 5.3, roteador 2911).</p>`},
{t:"Com estado: quatro mensagens",html:`${fig("mensagens")}`},
{t:"Configurar: DHCPv6 com estado",g:1,html:`<pre><span data-s="0">R2(config)# ipv6 dhcp pool LAN-B-COM-ESTADO
R2(config-dhcpv6)# <b>address prefix</b> 2001:db8:acad:2::/64
R2(config-dhcpv6)# dns-server 2001:db8:acad:1::10
R2(config)# interface g0/1
R2(config-if)# ipv6 dhcp server LAN-B-COM-ESTADO</span>
<span data-s="1">R2(config-if)# <b>ipv6 nd managed-config-flag</b></span>
<span data-s="2">R2(config-if)# ipv6 nd prefix 2001:db8:acad:2::/64 <b>no-autoconfig</b></span></pre><p style="font-size:.8em">Lab 5.3. O Packet Tracer 9.0.1 não tem o último comando; ele foi testado no EVE-NG (IOL 15.5).</p>`},
{t:"M ligada, A esquecida",g:1,html:`<table>${th("Flags","Endereços globais no cliente")}${tr(1,"M = 1 e A = 1","<b>Dois</b>: o do DHCPv6 e o do SLAAC")}${tr(3,"M = 1 e A = 0","<b>Um</b>: o do DHCPv6")}</table><p class="nota" data-s="2">O segundo endereço não está no registro do servidor. Se a rede precisa de registro, ele é um furo no controle.</p><p style="font-size:.8em" data-s="3">Cliente IOL 15.5 no EVE-NG (Lab 5.3).</p>`},
{t:"Servidor em outra rede: o relay",html:`${fig("relay")}`},
{t:"O DUID: a identidade do cliente",g:1,html:`<table>${th("Começo","Tipo","Contém","Visto no laboratório")}${tr(1,"<code>0001…</code>","DUID-LLT","MAC e hora","<code>00010001DD7C01EE<b>0030F2365135</b></code>")}${tr(2,"<code>0003…</code>","DUID-LL","só o MAC","<code>00030001<b>AABBCC009000</b></code>")}</table><p class="nota" data-s="0">O DHCP do IPv4 costuma usar o MAC. Por isso, uma reserva feita no IPv4 não se copia direto para o IPv6.</p>`},
{t:"Em saídas reais",g:1,html:`<table>${th("","PC-A: sem estado","PC-B: com estado")}${tr(1,"<b>Endereço</b>","<code>…:1:202:16FF:FE6A:4B89</code>, montado por ele","<code>…:2:27BF:C8B:E057:D2C4</code>, do servidor")}${tr(1,"<b>DNS</b>","<code>2001:DB8:ACAD:1::10</code>","<code>2001:DB8:ACAD:1::10</code>")}${tr(3,"<b>Gateway</b>","<code>FE80::1</code>, do RA","<code>FE80::1</code>, do RA")}</table><p style="font-size:.8em">Lab 5.3, Packet Tracer 9.0.1. No PC: <code>ipv6config /renew</code> e <code>ipconfig /all</code>.</p>`},
{t:"Qual método escolher",g:1,html:`<table>${th("Rede","Método","Por quê")}${tr(1,"Celulares, notebooks, câmeras","SLAAC, com DNS pelo RA ou pelo DHCPv6 sem estado","Funciona com quase tudo")}${tr(3,"Equipamentos que exigem registro","DHCPv6 com estado","O servidor anota cada endereço")}${tr(3,"Servidores","Manual","Endereço fixo")}</table><p class="nota" data-s="2">O <b>Android</b> não obtém endereço por DHCPv6 com estado. Numa rede só com esse método, ele fica sem endereço global.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"Endereço certo, nomes não abrem","O DNS não foi entregue: flag O ou pool")}${tr(2,"Dois globais, um deles do DHCPv6","A flag A ficou ligada")}${tr(3,"Sem gateway","Não chega RA, ou ele vem com vida 0")}${tr(0,"Cliente parado em <code>SOLICIT</code>","Pool não associado à interface, ou relay errado")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>RA com A = 1, M = 0 e O = 1. Qual é o método?<p class="resp nota"><b>SLAAC + DHCPv6 sem estado.</b></p></li><li>De onde vem o gateway no DHCPv6 com estado?<p class="resp nota"><b>Do RA.</b></p></li><li>Que comando liga a flag M?<p class="resp nota"><code>ipv6 nd managed-config-flag</code></p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>SLAAC:</b> prefixo do RA + identificador do computador.")}${li(2,"<b>Sem estado (O):</b> o DHCPv6 só entrega DNS e domínio.")}${li(3,"<b>Com estado (M):</b> o servidor entrega e registra o endereço.")}${li(4,"<b>Próxima aula:</b> IPv6 no IOS e rotas estáticas.")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 4862, 9915, 8106 e 7934; Cisco, <i>IPv6 Configuration Guide</i>; Brito, Lab 36; Lab 5.3 deste curso (Packet Tracer 9.0.1 e EVE-NG).</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 5.6",arquivo:"Aula-5.6-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
