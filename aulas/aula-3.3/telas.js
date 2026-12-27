/* Slides da Aula 3.3. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Imprimir em outra VLAN",g:1,html:`<p class="nota">O computador está na VLAN 10. A impressora, na VLAN 30. O switch as separou. Quem faz a ligação?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar por que é preciso rotear;")}${li(1,"configurar um roteador com subinterfaces;")}${li(2,"configurar SVIs num switch de camada 3;")}${li(2,"achar a falha pela resposta do ping.")}</ul><p>Antes: aulas 3.1 e 3.2. Exame: CCST 4.4 e CCNA v2.0 2.1.</p>`},
{t:"Uma comparação: a portaria",g:1,html:`<table>${th("No condomínio","Na rede")}${tr(0,"Bloco A e bloco B","VLAN 10 e VLAN 30")}${tr(1,"Ninguém passa direto","O quadro não sai da VLAN")}${tr(1,"A portaria abre a outra porta","O gateway roteia para a outra rede")}</table><p class="nota" data-s="2"><b>O limite:</b> na rede, a portaria pode ser o próprio switch, se ele for de camada 3.</p>`},
{t:"Dois lugares para o gateway",html:`${fig("solucoes")}`},
{t:"Solução 1: subinterfaces",g:1,html:`<pre>R1(config)# interface g0/0
R1(config-if)# <b>no shutdown</b>
R1(config-if)# interface <b>g0/0.10</b>
R1(config-subif)# <b>encapsulation dot1Q 10</b>
R1(config-subif)# ip address 10.10.10.1 255.255.255.0</pre><ul>${li(1,"A física precisa estar ligada.")}${li(2,"O <b>encapsulation</b> diz qual é a VLAN. O <code>.10</code> é só um nome.")}${li(3,"O IP é o gateway da VLAN 10. Repita para cada VLAN.")}</ul>`},
{t:"O caminho do pacote",html:`${fig("caminho")}`},
{t:"A prova do roteamento",g:1,html:`<pre>C:\\> tracert 10.10.30.22
  1   0 ms      0 ms      0 ms      <b>10.10.10.1</b>
  2   0 ms      0 ms      0 ms      10.10.30.22</pre><ul>${li(1,"Primeiro salto: o gateway da VLAN 10.")}${li(2,"No ping, <code>TTL=127</code>: saiu com 128 e um roteador tirou 1.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0 (Lab 3.1).</p>`},
{t:"O trunk do roteador aguenta?",g:1,html:`<table>${th("Sentido do trunk","Leva","Total")}${tr(1,"Switch → roteador","600 da VLAN 10 + 600 da VLAN 20","1.200 Mb/s")}${tr(2,"Roteador → switch","Os mesmos, já roteados","1.200 Mb/s")}</table><p class="nota" data-s="3">Num trunk de 1.000 Mb/s, não cabe: há fila e perda. A saída é um switch de camada 3 ou um EtherChannel (aula 3.6).</p>`},
{t:"Solução 2: SVIs",g:1,html:`<pre>DSW1(config)# <b>ip routing</b>
DSW1(config)# <b>interface vlan 10</b>
DSW1(config-if)# ip address 10.10.10.1 255.255.255.0
DSW1(config-if)# no shutdown
DSW1(config-if)# interface vlan 20
DSW1(config-if)# ip address 10.10.20.1 255.255.255.0
DSW1(config-if)# no shutdown</pre><ul>${li(1,"<code>ip routing</code> liga o roteamento.")}${li(2,"Uma interface virtual para cada VLAN, com o IP do gateway.")}</ul>`},
{t:"As SVIs no ar",g:1,html:`<pre>DSW1# show ip interface brief
GigabitEthernet1/0/1   unassigned   up                     up
GigabitEthernet1/0/24  10.0.0.1     up                     up
Vlan1                  unassigned   administratively down  down
Vlan10                 10.10.10.1   <b>up                     up</b>
Vlan30                 10.10.30.1   <b>up                     up</b></pre><ul>${li(1,"A Gi1/0/1 é trunk: sem IP, e está certo.")}${li(2,"A Gi1/0/24 é porta roteada: <code>no switchport</code> e um IP.")}</ul><p class="nota" data-s="3">SVI <code>up</code> <b>não prova</b> que há roteamento. Confira o <code>show ip route</code>.</p><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0, resumida.</p>`},
{t:"Quando a SVI fica fora do ar",g:1,html:`<table>${th("O que falta","Estado")}${tr(1,"Nada","<code>up / up</code>")}${tr(2,"Porta ativa na VLAN","<code>up / down</code> ou <code>down / down</code>")}${tr(3,"A VLAN não existe","<code>down / down</code>")}${tr(4,"A SVI está em <code>shutdown</code>","<code>administratively down / down</code>")}</table><p class="nota" data-s="5">Os simuladores nem sempre derrubam a SVI sem portas ativas (nota E.36).</p>`},
{t:"Ida sem volta",html:`${fig("volta")}`},
{t:"O que o ping responde",g:1,html:`<table>${th("O que houve no Lab 3.2","O PC1 recebeu")}${tr(1,"SVI 30 em <code>shutdown</code>","<code>Reply from 10.10.10.1: Destination host unreachable</code>")}${tr(2,"<code>no ip routing</code>","<code>Request timed out</code>")}${tr(2,"R1 sem rota de volta","<code>Request timed out</code>")}</table><p class="nota" data-s="3"><b>Unreachable</b> vem de alguém e diz onde parou. <b>Timed out</b> é silêncio: falhou a ida ou a volta.</p><p style="font-size:.8em">Respostas reais do Packet Tracer 9.2.0.</p>`},
{t:"Qual das duas usar?",g:1,html:`<table>${th("","Roteador","Switch de camada 3")}${tr(1,"Custo","Aproveita o que já existe","Exige o equipamento")}${tr(2,"Limite","Um trunk e a CPU","Hardware, na taxa das portas")}${tr(3,"Onde","Filial pequena, laboratório","Campus, distribuição")}</table>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"Não alcança o próprio gateway","VLAN da porta, trunk ou SVI fora do ar")}${tr(2,"Alcança o gateway, mas não a outra VLAN","Falta <code>ip routing</code> ou gateway errado no outro PC")}${tr(3,"Só uma subinterface falha","<code>encapsulation</code> errado ou VLAN fora do trunk")}${tr(4,"Sai, mas nada volta","Falta a rota de volta no roteador de borda")}</table>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"A subinterface .30 é da VLAN 30.\"","Só se tiver <code>encapsulation dot1Q 30</code>")}${tr(2,"\"As SVIs estão up, então está roteando.\"","Sem <code>ip routing</code>, elas continuam <code>up</code> e nada passa")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Cada PC alcança o seu gateway, mas não a outra VLAN. O switch é de camada 3. O que falta?<p class="resp nota"><b><code>ip routing</code></b>, provavelmente.</p></li><li>A <code>g0/0.30</code> tem <code>encapsulation dot1Q 3</code>. Que VLAN ela atende?<p class="resp nota"><b>A VLAN 3.</b></p></li><li>Um ping chega com TTL 127, e o destino usa 128. Quantos roteadores no caminho da resposta?<p class="resp nota"><b>Um.</b></p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"Entre VLANs, é preciso <b>rotear</b>.")}${li(2,"<b>Roteador:</b> um trunk e uma subinterface por VLAN.")}${li(3,"<b>Switch de camada 3:</b> <code>ip routing</code> e uma SVI por VLAN.")}${li(4,"<b>Próxima aula:</b> o perigo de ligar dois cabos entre switches.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco IOS, Configuring Routing Between VLANs; Cisco Catalyst, Configuring Interface Characteristics; RFC 1812.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 3.3",arquivo:"Aula-3.3-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
