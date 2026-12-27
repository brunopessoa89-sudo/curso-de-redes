/* Slides da Aula 5.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Rotas estáticas em IPv6",g:1,html:`<p class="nota">A lógica é a do IPv4. Mudam a escrita, um comando global fácil de esquecer e a regra do link-local.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"ligar o IPv6 num roteador Cisco;")}${li(2,"configurar rotas de rede, de host, padrão e flutuante;")}${li(2,"ler o <code>show ipv6 route</code>.")}</ul><p>Antes: rotas estáticas IPv4 (Módulo 4) e aula 5.2. Exame: CCNA v2.0 3.1 e 3.2.</p>`},
{t:"Uma comparação: o porteiro",g:1,html:`<table>${th("Na rua","No roteador")}${tr(0,"\"Deixe com o porteiro\"","\"Mande para <code>fe80::2</code>\"")}${tr(1,"Há dois prédios: qual porteiro?","Há dois enlaces: qual <code>fe80::2</code>?")}${tr(3,"\"Com o porteiro do prédio 1\"","\"Pela G0/1, para <code>fe80::2</code>\"")}</table><p class="nota" data-s="3"><b>O limite:</b> o porteiro guarda a caixa. O roteador repassa o pacote na mesma hora.</p>`},
{t:"O comando que não pode faltar",g:1,html:`<pre data-s="0">R1(config)# <b>ipv6 unicast-routing</b></pre><table>${th("","Sem o comando","Com o comando")}${tr(1,"Repassa pacotes IPv6?","Não","Sim")}${tr(2,"Envia RA aos computadores?","Não","Sim")}${tr(1,"Responde ao ping na interface?","Sim","Sim")}</table><p class="nota" data-s="1">Por isso engana: o ping ao roteador funciona, mas nada passa por ele.</p>`},
{t:"Os endereços da interface",g:1,html:`<pre>R1(config)# interface g0/0
<span data-s="1">R1(config-if)# ipv6 address 2001:db8:acad:1::1/64</span>
<span data-s="2">R1(config-if)# ipv6 address <b>fe80::1 link-local</b></span>
R1(config-if)# no shutdown</pre><ul>${li(3,"Um global configurado já cria o link-local, a partir do MAC.")}${li(3,"<code>ipv6 enable</code> cria só o link-local.")}</ul>`},
{t:"Conferindo as interfaces",g:1,html:`<pre>R1# show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    <b>FE80::1</b>
    2001:DB8:ACAD:1::1
GigabitEthernet0/1     [up/up]
    <b>FE80::1</b>
    2001:DB8:ACAD:12::1</pre><p class="nota" data-s="1">O mesmo <code>FE80::1</code> nas duas interfaces está certo: o link-local só vale no próprio enlace.</p><p style="font-size:.8em">Formato do Cisco IOS, com os endereços do Lab 5.2.</p>`},
{t:"A rede do laboratório",html:`${fig("rede")}`},
{t:"O comando ipv6 route",g:1,html:`<pre>ipv6 route &lt;prefixo&gt; [interface] &lt;próximo salto&gt;</pre><table>${th("Onde e por quê","Comando")}${tr(1,"No R2, para a LAN-A, pelo <b>global</b> do R1","<code>ipv6 route 2001:db8:acad:1::/64 2001:db8:acad:12::1</code>")}${tr(2,"No R1, para a LAN-B, pelo <b>link-local</b> do R2","<code>ipv6 route 2001:db8:acad:2::/64 g0/1 fe80::2</code>")}${tr(3,"No R1, rota <b>padrão</b>","<code>ipv6 route ::/0 g0/1 fe80::2</code>")}</table>`},
{t:"Link-local pede a interface",html:`${fig("linklocal")}`},
{t:"Quatro tipos de rota estática",g:1,html:`<table>${th("Tipo","Exemplo")}${tr(1,"De rede","<code>ipv6 route 2001:db8:acad:20::/64 2001:db8:acad:12::2</code>")}${tr(2,"De host","<code>ipv6 route 2001:db8:acad:20::50<b>/128</b> 2001:db8:acad:12::2</code>")}${tr(3,"Padrão","<code>ipv6 route <b>::/0</b> 2001:db8:acad:12::2</code>")}${tr(4,"Flutuante","<code>ipv6 route ::/0 2001:db8:acad:13::2 <b>5</b></code>")}</table><p class="nota" data-s="4">A flutuante tem distância 5. Enquanto a principal, de distância 1, existir, a flutuante não aparece na tabela.</p>`},
{t:"Lendo uma linha da tabela",html:`${fig("linha")}`},
{t:"A tabela real do R1",g:1,html:`<pre style="font-size:.72em">R1# show ipv6 route
<span data-s="3"><b>S</b>   ::/0 [1/0]
     via FE80::2, GigabitEthernet0/1</span>
<span data-s="1"><b>C</b>   2001:DB8:ACAD:1::/64 [0/0]
     via GigabitEthernet0/0, directly connected</span>
<span data-s="2"><b>L</b>   2001:DB8:ACAD:1::1/128 [0/0]
     via GigabitEthernet0/0, receive</span>
<span data-s="3"><b>S</b>   2001:DB8:ACAD:2::/64 [1/0]
     via FE80::2, GigabitEthernet0/1</span>
<span data-s="4"><b>L</b>   FF00::/8 [0/0]
     via Null0, receive</span></pre><p style="font-size:.8em">Lab 5.2, Packet Tracer 9.0.1, 2911 com IOS 15.1(4)M4. Cinco das sete rotas; faltam as duas do enlace R1–R2.</p>`},
{t:"Qual rota vence",html:`${fig("escolha")}`},
{t:"Ida e volta",g:1,html:`<table>${th("Roteador","Precisa saber chegar a","Rota")}${tr(1,"R1","LAN-B","<code>2001:db8:acad:2::/64</code> → R2")}${tr(2,"R2","LAN-A","<code>2001:db8:acad:1::/64</code> → R1")}</table><p class="nota" data-s="3">Com a ida certa e sem a volta, o pedido chega ao PC-B, mas a resposta não volta ao PC-A.</p>`},
{t:"No laboratório: o que muda sem o comando",g:1,html:`<table>${th("No R2","PC-B em IPv6","IPv4 (PC-A → Internet)")}${tr(1,"<code>no ipv6 unicast-routing</code>","Só link-local, sem gateway","Funcionou")}${tr(3,"<code>ipv6 unicast-routing</code>","Global e gateway de volta, sozinho","não medido")}</table><p class="nota" data-s="3">Quem trouxe o endereço de volta foi o RA seguinte do roteador.</p><p style="font-size:.8em">Lab 5.2, Packet Tracer 9.0.1. No simulador, a tabela do R2 continuou mostrando as rotas estáticas: teste também com ping.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"<code>% Interface has to be specified for a link-local nexthop</code>","Faltou a interface na rota")}${tr(2,"Os computadores não recebem prefixo","Falta o <code>ipv6 unicast-routing</code>")}${tr(3,"A rota não aparece na tabela","Próximo salto inalcançável ou interface caída")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Como se escreve a rota padrão do IPv6?<p class="resp nota"><code>::/0</code></p></li><li>O que falta em <code>ipv6 route 2001:db8:acad:2::/64 fe80::2</code>?<p class="resp nota"><b>A interface de saída</b>, antes do <code>fe80::2</code>.</p></li><li>Combinam uma rota /64 e uma /128. Qual vence?<p class="resp nota"><b>A /128</b>, a mais específica.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b><code>ipv6 unicast-routing</code>:</b> repassa pacotes e envia RAs.")}${li(2,"<b>Próximo salto <code>fe80::…</code>:</b> sempre com a interface.")}${li(3,"<b>Rotas:</b> uma para a ida, outra para a volta.")}${li(4,"<b>Próxima aula:</b> diagnóstico e convivência com o IPv4.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco, <i>IPv6 Configuration Guide</i> e <i>IPv6 Command Reference</i>; RFC 4291 e 4861; Silvério, p. 320–322; Lab 5.2 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 5.7",arquivo:"Aula-5.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
