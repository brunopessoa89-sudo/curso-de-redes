/* Slides da Aula 7.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"VRRP, GLBP e rastreamento",g:1,html:`<p class="nota">Um gateway é Cisco; o outro, de outro fabricante. O HSRP não serve. E agora?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"comparar o VRRP com o HSRP;")}${li(1,"configurar e verificar o VRRP;")}${li(2,"dizer o que o GLBP faz de diferente;")}${li(2,"escolher o protocolo e o que rastrear.")}</ul><p>Antes: aula 7.6. Exame: CCNA 3.4 (o GLBP vai além).</p><p style="font-size:.8em">VRRP: <i>Virtual Router Redundancy Protocol</i>. GLBP: <i>Gateway Load Balancing Protocol</i>.</p>`},
{t:"Uma comparação: o plantão entre empresas",g:1,html:`<table>${th("No plantão","Na rede")}${tr(0,"Regra interna de uma empresa","<b>HSRP</b>, da Cisco")}${tr(1,"Regra pública, para todos","<b>VRRP</b>, padrão aberto")}${tr(2,"O titular reassume ao chegar","Preempção <b>ligada</b> no VRRP")}${tr(2,"O titular espera ser chamado","Preempção <b>desligada</b> no HSRP")}</table><p class="nota" data-s="3"><b>O limite:</b> isso é só o padrão. Os dois comportamentos podem ser mudados.</p>`},
{t:"HSRP e VRRP, lado a lado",html:`${fig("compara")}`},
{t:"O grupo VRRP",html:`${fig("grupo")}`},
{t:"O nome e o MAC",g:1,html:`<ul>${li(1,"MAC virtual no IPv4: 0000.5e00.01<b>XX</b>. XX é o grupo em hexadecimal.")}${li(1,"Grupo 20 = 14 em hexadecimal: 0000.5e00.01<b>14</b>.")}${li(2,"A norma atual, a RFC 9568 (2024), chama o Master de <b><i>Active</i></b>.")}${li(2,"O IOS e este curso mantêm <b>Master</b>. No Packet Tracer 9.2.0, aparece <i>Active</i>.")}</ul><p class="nota" data-s="3">A versão 3 do VRRP atende IPv4 e IPv6.</p>`},
{t:"Configurando",g:1,html:`<pre data-s="0">GW1(config)# <b>interface g0/2</b>
GW1(config-if)# <b>ip address 10.10.20.2 255.255.255.0</b>
GW1(config-if)# <b>vrrp 20 ip 10.10.20.1</b>
GW1(config-if)# <b>vrrp 20 priority 110</b>
GW1(config-if)# <b>vrrp 20 track 1 decrement 20</b>

GW2(config)# <b>interface g0/2</b>
GW2(config-if)# <b>ip address 10.10.20.3 255.255.255.0</b>
GW2(config-if)# <b>vrrp 20 ip 10.10.20.1</b></pre><ul>${li(1,"A estrutura é a do HSRP, com <code>vrrp</code> no lugar de <code>standby</code>. O <code>track 1</code> é o objeto criado na aula 7.6.")}${li(2,"Não precisa de <code>preempt</code>: já vem ligada.")}</ul>`},
{t:"A sintaxe do IOS XE recente",g:1,html:`<pre data-s="1">GW1(config)# <b>fhrp version vrrp v3</b>
GW1(config)# <b>interface g0/2</b>
GW1(config-if)# <b>vrrp 20 address-family ipv4</b>
GW1(config-if-vrrp)# <b>address 10.10.20.1 primary</b>
GW1(config-if-vrrp)# <b>priority 110</b></pre><p class="nota" data-s="2">Use a mesma versão do VRRP nos roteadores do grupo. A sintaxe disponível depende do equipamento e da versão do IOS.</p>`},
{t:"Lendo o show vrrp brief",g:1,html:`<pre data-s="0">Interface  Grp Pri Time  Own Pre State   Master addr   Group addr
Et0/0      10  110 3570       Y  Master  10.10.10.2    10.10.10.1</pre><table>${th("Campo","Leitura")}${tr(1,"Time 3570","A espera calculada, em milissegundos")}${tr(2,"Own","Vazio: este roteador não é o dono do IP virtual")}${tr(2,"Pre Y","Preempção ligada, sem nenhum comando")}${tr(3,"Master addr","Quem é o master agora")}</table><p style="font-size:.8em">Medido no EVE-NG (IOL 15.5), Lab 7.4, grupo 10.</p>`},
{t:"Quanto o backup espera",html:`${fig("tempos")}`},
{t:"O dono do endereço",g:1,html:`<p data-s="0">No VRRP, o IP virtual pode ser o IP <b>real</b> de um dos roteadores.</p><table>${th("","Consequência")}${tr(1,"Prioridade","<b>255</b>, automática")}${tr(1,"Papel","Master sempre que estiver no ar")}${tr(2,"Vantagem","Economiza um endereço")}${tr(3,"Desvantagem","O rastreamento não consegue tirar o papel dele")}</table><p class="nota" data-s="4">Na dúvida, use um IP virtual livre, como no HSRP.</p>`},
{t:"O que vale a pena rastrear",html:`${fig("rastreio")}`},
{t:"GLBP: dividir a carga (além do CCNA)",html:`${fig("glbp")}`},
{t:"Qual escolher",g:1,html:`<table>${th("Cenário","Escolha")}${tr(1,"Só Cisco, poucas VLANs","HSRP versão 2")}${tr(2,"Vários fabricantes","<b>VRRP</b>")}${tr(3,"Dividir a carga numa VLAN, só Cisco","GLBP")}</table><p class="nota" data-s="4">No Packet Tracer, o 2911 não tem VRRP. No 9.2.0, ele existe no PT8200 e no IR8340, sem rastreamento. No EVE-NG, use uma imagem IOL ou IOSv.</p>`},
{t:"Dois masters: o que acontece",html:`${fig("dois")}`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"Master nos dois","Grupo, VLAN ou filtro do protocolo 112")}${tr(2,"O papel volta sozinho durante o dia","Preempção, ligada por padrão")}${tr(3,"<code>%IP-4-DUPADDR</code> no log","HSRP num roteador e VRRP no outro")}${tr(4,"O master sem saída não cede o papel","Falta rastreamento, ou ele é o dono do IP")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Qual é o MAC virtual do grupo 10 no VRRP para IPv4?<p class="resp nota"><b>0000.5e00.010a.</b> 10 em hexadecimal é 0a.</p></li><li>Backup com prioridade 128 e anúncio de 1 s. Quanto ele espera sem aviso?<p class="resp nota"><b>3,5 s:</b> 3 + (256 − 128) ÷ 256.</p></li><li>Você quer que o titular <b>não</b> volte sozinho no VRRP. O que faz?<p class="resp nota">Desliga a preempção: <code>no vrrp 20 preempt</code>.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>VRRP:</b> aberto, para vários fabricantes.")}${li(2,"<b>Preempção</b> ligada; espera de cerca de 3,6 s.")}${li(3,"<b>Rastreie</b> a rota, e não só a interface.")}${li(4,"<b>GLBP:</b> um IP, vários MACs, carga dividida.")}${li(5,"<b>Próxima aula:</b> 7.8, diagnóstico de OSPF e de FHRP.")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 9568 e RFC 3768; Cisco, <i>First Hop Redundancy Protocols Configuration Guide</i>; Lab 7.4 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 7.7",arquivo:"Aula-7.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
