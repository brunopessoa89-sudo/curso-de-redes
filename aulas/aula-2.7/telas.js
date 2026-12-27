/* Slides da Aula 2.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Quem está na outra ponta do cabo?",g:1,html:`<p class="nota">O diagrama diz que o SW1 liga no SW2 pela Gi0/1. Está certo? Dá para conferir sem ir ao rack.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar o que CDP e LLDP anunciam;")}${li(1,"ler a tabela de vizinhos;")}${li(2,"conferir uma documentação;")}${li(2,"decidir onde desligar.")}</ul><p>Antes: aulas 2.4, 2.5 e 2.6. Exame: CCNA v2.0 2.3.</p>`},
{t:"Só o vizinho direto",html:`${fig("anuncio")}`},
{t:"Uma comparação: o crachá",g:1,html:`<table>${th("Na reunião","Na rede")}${tr(1,"\"Sou a Ana, do financeiro\"","Nome, modelo e porta de saída")}${tr(1,"Repete de tempos em tempos","A cada 60 s (CDP) ou 30 s (LLDP)")}${tr(2,"Quem está ao lado anota","Tabela de vizinhos, com validade")}</table><p class="nota" data-s="3"><b>O limite:</b> ninguém confere a identidade. O nome anunciado pode ser falso.</p>`},
{t:"CDP e LLDP",g:1,html:`<table>${th("","CDP","LLDP")}${tr(1,"Padrão","Da Cisco","Aberto: IEEE 802.1AB")}${tr(2,"No IOS","Já vem ligado","Em geral, precisa de <code>lldp run</code>")}${tr(3,"Intervalo / validade","60 s / 180 s","30 s / 120 s")}${tr(3,"Telefones","VLAN de voz e energia","Extensão LLDP-MED")}</table>`},
{t:"Lendo uma linha",html:`${fig("colunas")}`},
{t:"Uma tabela real, com um nome a mais",g:1,html:`<pre>SW1# show cdp neighbors
Device ID  Local Intrfce  Holdtme  Capability  Platform  Port ID
<b>Switch</b>     Gig 0/1        114          S      2960      Gig 0/2
SW2        Gig 0/1        176          S      2960      Gig 0/2
R1         Gig 0/2        176          R      C2900     Gig 0/0</pre><ul>${li(1,"Duas linhas para a mesma porta: há dois switches?")}${li(2,"Não. O SW2 mudou de nome, e o antigo ainda não venceu.")}</ul><p class="nota" data-s="3">Espere a validade acabar e olhe de novo.</p><p style="font-size:.8em">Saída real do Packet Tracer deste curso; espaços ajustados.</p>`},
{t:"Mais detalhes do vizinho",g:1,html:`<pre>R1# show cdp neighbors detail
Device ID: SW1
Entry address(es):
  IP address : 10.1.1.2
Platform: cisco 2960, Capabilities: Switch
Interface: GigabitEthernet0/0, Port ID (outgoing port): GigabitEthernet0/2
Holdtime: 176
Duplex: full</pre><ul>${li(1,"<b>IP address:</b> por onde entrar no vizinho.")}${li(2,"<b>Interface</b> é a sua porta; <b>Port ID</b>, a dele.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer deste curso, resumida.</p>`},
{t:"Os mesmos vizinhos pelo LLDP",g:1,html:`<pre>SW1# show lldp neighbors
Device ID      Local Intf   Hold-time  Capability   Port ID
R1             Gig0/2       120        R            Gig0/0
SW2            Gig0/1       120        B            Gig0/2</pre><ul>${li(1,"<b>B</b>, de <i>bridge</i>: é como o LLDP indica um switch.")}${li(2,"No LLDP, <b>S</b> é outra coisa: <i>station</i>, um computador.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer deste curso, resumida.</p>`},
{t:"A tabela pode estar atrasada",html:`${fig("validade")}`},
{t:"Ligar e desligar",g:1,html:`<table>${th("Onde","CDP","LLDP")}${tr(1,"Equipamento todo","<code>cdp run</code>","<code>lldp run</code>")}${tr(2,"Numa porta","<code>cdp enable</code>","<code>lldp transmit</code> e <code>lldp receive</code>")}${tr(3,"Desligar","<code>no</code> antes do comando","<code>no</code> antes do comando")}</table><p class="nota" data-s="4"><code>no cdp run</code> desliga em <b>todas</b> as portas. Para uma só, use <code>no cdp enable</code> na interface.</p>`},
{t:"Conferindo a documentação",g:1,html:`<table>${th("O documento diz","O CDP mostra","Situação")}${tr(1,"SW1 Gi0/2 ↔ R1 Gi0/0","SW1 Gi0/2 ↔ R1 Gi0/0","Confere")}${tr(2,"SW1 Gi0/1 ↔ SW2 Gi0/1","SW1 Gi0/1 ↔ SW2 <b>Gi0/2</b>","<b>Divergente</b>")}${tr(3,"(nada)","SW1 Fa0/5 ↔ telefone IP","<b>Faltando</b>")}</table><p class="nota" data-s="4">Divergiu? Descubra qual dos dois está certo: o documento ou o cabo.</p>`},
{t:"Onde manter e onde desligar",html:`${fig("borda")}`},
{t:"Roteiro: mapear a rede",g:1,html:`<ol>${li(1,"Rode <code>show cdp neighbors</code> e <code>show lldp neighbors</code>.")}${li(2,"Anote: minha porta → vizinho → porta dele.")}${li(3,"Compare com o diagrama e marque as diferenças.")}${li(4,"Pegue o IP do vizinho com <code>detail</code>, entre nele e repita.")}</ol>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"Vizinho não aparece no CDP","Outro fabricante, CDP desligado ou enlace caído")}${tr(2,"LLDP não mostra ninguém","Falta <code>lldp run</code> em uma das pontas")}${tr(3,"SW1 vê SW2, mas SW2 não vê SW1","LLDP sem envio ou recepção numa porta, ou um sentido da fibra com defeito")}${tr(4,"<code>%CDP-4-DUPLEX_MISMATCH</code> no log","Duplex incompatível (aula 2.6)")}</table>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"Local Intrfce é a porta do vizinho.\"","É a <b>sua</b> porta. A dele está em Port ID")}${tr(2,"\"Não apareceu, então não está ligado.\"","Pode ser outro fabricante ou o protocolo desligado")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>No SW1: <code>SW3 … Gig 0/4 … Gig 0/9</code>. Em que porta do SW3 o cabo chega?<p class="resp nota"><b>Gi0/9.</b> A Gi0/4 é a porta do SW1.</p></li><li>Um switch de outro fabricante não aparece no CDP. O que fazer?<p class="resp nota"><b>Usar o LLDP</b> nos dois.</p></li><li>Como desligar o CDP só na porta de um cliente?<p class="resp nota"><b><code>no cdp enable</code></b>, dentro da interface.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>CDP</b> é da Cisco; <b>LLDP</b> é o padrão aberto.")}${li(2,"Mostram <b>só o vizinho direto</b>.")}${li(3,"<b>Local Intrfce</b> é a sua porta; <b>Port ID</b>, a dele.")}${li(4,"<b>Próximo módulo:</b> dividir o switch em VLANs.")}</ul><p style="font-size:.78em"><b>Fontes:</b> IEEE 802.1AB; ANSI/TIA-1057; Cisco IOS CDP Command Reference.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 2.7",arquivo:"Aula-2.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
