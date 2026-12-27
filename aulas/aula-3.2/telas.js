/* Slides da Aula 3.2. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Um cabo, várias VLANs",g:1,html:`<p class="nota">A VLAN 10 existe no SW1 e no SW2. Entre eles há um cabo só. Como o quadro chega sem se misturar com os das outras VLANs?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"descrever a etiqueta 802.1Q;")}${li(1,"configurar um trunk com nativa e VLANs permitidas;")}${li(2,"explicar por que desligar o DTP;")}${li(2,"achar onde uma VLAN se perde.")}</ul><p>Antes: aulas 2.4 e 3.1. Exame: CCNA v2.0 2.1.</p>`},
{t:"Uma comparação: a esteira de malas",g:1,html:`<table>${th("No aeroporto","Na rede")}${tr(0,"Esteira com malas de muitos voos","Trunk com quadros de várias VLANs")}${tr(1,"Etiqueta com o voo","Etiqueta com o número da VLAN")}${tr(1,"A separação lê a etiqueta","O outro switch lê a etiqueta")}</table><p class="nota" data-s="2"><b>O limite:</b> a mala chega ao dono com a etiqueta. No quadro, o switch a <b>retira</b> antes de entregar.</p>`},
{t:"A etiqueta por dentro",html:`${fig("etiqueta")}`},
{t:"A etiqueta só existe no trunk",html:`${fig("caminho")}<p class="nota" data-s="4">Quem põe e tira a etiqueta é o switch. O computador não participa.</p>`},
{t:"Lendo uma etiqueta real",g:1,html:`<table>${th("Sentido","TPID","TCI","VLAN")}${tr(1,"SW1 → R1","0x8100","0x000a","<b>10</b>")}${tr(2,"R1 → SW1","0x8100","0x001e","<b>30</b>")}</table><p data-s="3">0x001e = 000 0 <b>0000 0001 1110</b> → 16 + 8 + 4 + 2 = <b>30</b></p><p class="nota" data-s="3">Primeiros 3 bits: prioridade. Depois, 1 bit de DEI. Os 12 últimos: a VLAN.</p><p style="font-size:.8em">Valores reais do modo Simulação do Packet Tracer 9.0.1 (Lab 3.1).</p>`},
{t:"A VLAN nativa",html:`${fig("nativa")}`},
{t:"Configurar o trunk",g:1,html:`<pre>SW1(config)# interface gi0/1
SW1(config-if)# <b>switchport mode trunk</b>
SW1(config-if)# <b>switchport nonegotiate</b>
SW1(config-if)# <b>switchport trunk native vlan 999</b>
SW1(config-if)# <b>switchport trunk allowed vlan 10,20,30,99</b></pre><ul>${li(1,"Fixa o trunk e desliga a negociação.")}${li(2,"Nativa sem uso: nenhum tráfego real passa sem etiqueta.")}${li(3,"Só passam as VLANs da lista.")}${li(4,"Repita no outro switch, com os mesmos valores.")}</ul>`},
{t:"Por que desligar o DTP",g:1,html:`<table>${th("Lado A","Lado B","Resultado")}${tr(1,"dynamic auto","dynamic auto","acesso")}${tr(1,"dynamic auto","dynamic desirable","trunk")}${tr(2,"access","trunk","<b>incompatível</b>")}</table><p class="nota" data-s="3">Uma porta em modo dinâmico aceita negociar com qualquer um. Quem se passa por switch pode ganhar um trunk e ver todas as VLANs.</p>`},
{t:"Quatro blocos, de cima para baixo",html:`${fig("blocos")}<p class="nota" data-s="5">Se a VLAN não está no bloco 4, ela <b>não passa</b>.</p>`},
{t:"Um trunk real funcionando",g:1,html:`<pre>SW1# show interfaces trunk
Port     Mode   Encapsulation  Status     Native vlan
Gig0/1   on     802.1q         trunking   <b>999</b>
Gig0/2   on     802.1q         trunking   <b>999</b>
Port     Vlans allowed on trunk
Gig0/1   10,30,99
Gig0/2   10,30,99
Port     Vlans in spanning tree forwarding state and not pruned
Gig0/1   <b>10,30,99</b>
Gig0/2   <b>10,30,99</b></pre><p class="nota" data-s="1">A lista do último bloco é igual à das permitidas: tudo passa.</p><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0; o bloco 3, igual ao 2, foi omitido.</p>`},
{t:"Sumiu do bloco 4, e voltou",g:1,html:`<pre>Port     Vlans allowed and active in management domain
Gig0/2   10,30,99
Port     Vlans in spanning tree forwarding state and not pruned
Gig0/2   <b>30,99</b></pre><ul>${li(1,"A VLAN 10 existe e é permitida, mas não encaminha.")}${li(2,"Na consulta seguinte, sem comando novo: <b>10,30,99</b>.")}</ul><p class="nota" data-s="3">Mudou o trunk agora? Espere cerca de um minuto e olhe de novo.</p><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0, resumida.</p>`},
{t:"A armadilha do allowed vlan",g:1,html:`<table>${th("Você digita","A lista fica")}${tr(1,"(antes)","10,20,30,99")}${tr(2,"<code>switchport trunk allowed vlan 40</code>","<b>40</b>: o andar inteiro cai")}${tr(3,"<code>switchport trunk allowed vlan <b>add</b> 40</code>","10,20,30,40,99")}</table><p class="nota" data-s="4">Sem o <code>add</code>, a lista é trocada. Guarde a saída de antes e a de depois.</p>`},
{t:"Roteiro: criar e conferir um trunk",g:1,html:`<ol>${li(1,"Liste as VLANs que passam e escolha a nativa.")}${li(2,"Crie as VLANs nos <b>dois</b> switches.")}${li(3,"Configure as duas portas com os mesmos valores.")}${li(4,"<code>show interfaces trunk</code> dos dois lados.")}${li(5,"Teste um ping entre hosts da mesma VLAN, um em cada switch.")}</ol>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"VLAN funciona num switch e não no outro","Não permitida no trunk ou não criada")}${tr(2,"Várias VLANs pararam após uma mudança","<code>allowed vlan</code> sem o <code>add</code>")}${tr(3,"Está no bloco 3, mas não no 4","STP bloqueando ou convergindo; poda do VTP")}${tr(4,"<code>NATIVE_VLAN_MISMATCH</code> no log","Nativa diferente nas pontas")}</table>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"O trunk subiu, então tudo passa.\"","Só passam as permitidas, criadas dos dois lados e em encaminhamento")}${tr(2,"\"A nativa é a VLAN de gerência.\"","São coisas diferentes. A nativa deve ficar sem uso")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>TCI = 0x0014. Qual é a VLAN?<p class="resp nota"><b>20.</b> 0x14 = 16 + 4.</p></li><li>A VLAN 30 está no bloco 2, mas não no 3. O que falta?<p class="resp nota"><b>Criar a VLAN 30</b> neste switch.</p></li><li>Como acrescentar a VLAN 40 sem derrubar as outras?<p class="resp nota"><b><code>switchport trunk allowed vlan add 40</code></b></p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Trunk:</b> várias VLANs num cabo, com etiqueta de 4 bytes.")}${li(2,"<b>Nativa:</b> sem etiqueta e igual nas duas pontas.")}${li(3,"<b>Bloco 4:</b> o que de fato passa.")}${li(4,"<b>Próxima aula:</b> fazer uma VLAN falar com a outra.")}</ul><p style="font-size:.78em"><b>Fontes:</b> IEEE 802.1Q; Cisco Catalyst, Configuring VLAN Trunks; Cisco IOS LAN Switching Command Reference; Silvério, p. 191–203.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 3.2",arquivo:"Aula-3.2-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
