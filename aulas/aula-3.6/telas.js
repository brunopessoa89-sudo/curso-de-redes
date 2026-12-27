/* Slides da Aula 3.6. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Dois cabos, um parado",g:1,html:`<p class="nota">Na aula 3.4, ligamos dois cabos entre dois switches, e o STP bloqueou um. O EtherChannel põe os dois para trabalhar.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar por que o STP não bloqueia o canal;")}${li(1,"configurar um EtherChannel com LACP;")}${li(2,"entender como o tráfego se divide;")}${li(2,"ler o <code>show etherchannel summary</code>.")}</ul><p>Antes: aulas 3.2 e 3.4. Exame: CCNA v2.0 2.1 e 2.2.</p>`},
{t:"Os mesmos cabos, sem e com o canal",html:`${fig("antes")}`},
{t:"Uma comparação: os caixas do supermercado",g:1,html:`<table>${th("No mercado","No EtherChannel")}${tr(0,"Mais caixas, mais clientes ao mesmo tempo","Mais cabos, mais conversas ao mesmo tempo")}${tr(1,"Cada cliente passa por um caixa","Cada conversa usa um cabo")}</table><p class="nota" data-s="2"><b>O limite:</b> no mercado, você escolhe a fila mais curta. No switch, a porta sai de uma conta, e uma pode encher com a outra vazia.</p>`},
{t:"Quem combina com quem",g:1,html:`<table>${th("Lado A","Lado B","Forma canal?")}${tr(1,"<code>active</code>","<code>active</code> ou <code>passive</code>","<b>Sim</b> (LACP)")}${tr(2,"<code>passive</code>","<code>passive</code>","Não: ninguém começa")}${tr(3,"<code>on</code>","<code>on</code>","Sim, mas sem negociar")}${tr(3,"<code>on</code>","qualquer outro","Não: risco de laço")}</table><p class="nota" data-s="4">Use <b>LACP</b>, o padrão aberto (IEEE 802.1AX). O PAgP é antigo e só da Cisco.</p>`},
{t:"O que precisa ser igual",g:1,html:`<table>${th("Item","Em todas as portas do grupo")}${tr(0,"Velocidade e duplex","Os mesmos")}${tr(1,"Modo","Todas em acesso ou todas em trunk")}${tr(2,"VLANs","A mesma de acesso, ou as mesmas permitidas e a mesma nativa")}</table><p class="nota" data-s="3">Até <b>8 portas ativas</b> por canal. O LACP aceita mais 8 em espera.</p>`},
{t:"Configurar o canal",g:1,html:`<pre>SW1(config)# interface range gi0/1 - 2
SW1(config-if-range)# <b>channel-group 1 mode active</b>
SW1(config-if-range)# exit
SW1(config)# <b>interface port-channel 1</b>
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 999
SW1(config-if)# switchport trunk allowed vlan 10,99</pre><ul>${li(1,"Primeiro, o grupo.")}${li(2,"Depois, o trunk <b>no port-channel</b>. O switch copia para as portas.")}</ul><p class="nota" data-s="3">Repita no outro switch.</p>`},
{t:"O canal de camada 3",g:1,html:`<pre>DSW1(config)# interface range gi1/0/23 - 24
DSW1(config-if-range)# <b>no switchport</b>
DSW1(config-if-range)# channel-group 2 mode active
DSW1(config-if-range)# exit
DSW1(config)# interface port-channel 2
DSW1(config-if)# <b>no switchport</b>
DSW1(config-if)# <b>ip address 10.0.0.5 255.255.255.252</b></pre><ul>${li(1,"<code>no switchport</code> nas portas e no canal.")}${li(2,"O endereço IP vai no port-channel, não nas portas.")}</ul>`},
{t:"O que o SW1 mostrou",g:1,html:`<pre>SW1# show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+--------------------
1      <b>Po1(SU)</b>           LACP   Gig0/1<b>(P)</b> Gig0/2<b>(P)</b>

SW1# show interfaces trunk
Port        Mode         Encapsulation  Status
<b>Po1</b>         on           802.1q         trunking</pre><ul>${li(1,"<code>SU</code>: canal de camada 2, em uso. <code>P</code>: a porta está no canal.")}${li(2,"O trunk aparece como Po1, não como Gi0/1 e Gi0/2.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0 (Lab 3.4), resumida.</p>`},
{t:"As letras que importam",g:1,html:`<table>${th("Letra","Significado","Pense em")}${tr(1,"<code>P</code>","No canal","Tudo certo")}${tr(2,"<code>D</code>","Fora do ar","Cabo ou <code>shutdown</code>")}${tr(3,"<code>s</code>","Suspensa","Configuração diferente")}${tr(4,"<code>I</code> ou <code>w</code>","Sozinha, ou esperando","O outro lado não negociou")}</table>`},
{t:"Como o tráfego se divide",html:`${fig("fluxos")}`},
{t:"Um cabo cai",html:`${fig("falha")}<p class="nota" data-s="4">Monitore <b>cada membro</b>, não só o canal: a perda de um cabo não derruba nada, mas reduz a capacidade.</p>`},
{t:"Por que evitar o modo on",g:1,html:`<table>${th("","LACP","<code>on</code>")}${tr(1,"Confere o outro lado?","Sim","Não")}${tr(2,"Um lado sem canal","O canal não sobe","Laço ou perda de tráfego")}</table><p class="nota" data-s="3">Nos Catalyst, o <b>EtherChannel guard</b> costuma desligar as portas nesse caso (<code>Channel-misconfig</code>). É uma rede de segurança, não um motivo para usar <code>on</code>.</p>`},
{t:"Roteiro: criar um canal",g:1,html:`<ol>${li(1,"Compare as portas. Limpe o que sobrou com <code>default interface range</code>.")}${li(2,"Desligue as portas dos dois lados.")}${li(3,"Crie o grupo nos dois switches e configure o trunk no port-channel.")}${li(4,"Religue e confira <code>SU</code> e <code>P</code>.")}${li(5,"Desligue uma porta com um ping aberto.")}</ol>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Na tela ou no chamado","Causa provável")}${tr(1,"<code>Po1(SD)</code>, portas <code>(I)</code>","Os dois lados em <code>passive</code>")}${tr(2,"Uma porta <code>(s)</code>","VLANs ou nativa diferentes das outras")}${tr(3,"Um cabo cheio e outro vazio","Poucas conversas, ou método pouco variado")}</table><p class="nota" data-s="4">O <code>Po1(SD)</code> com <code>(I)</code> é a saída real do Packet Tracer 9.2.0 com os dois lados em <code>passive</code>.</p>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"Com dois cabos, minha cópia vai a 2 Gb/s.\"","Uma cópia é uma conversa: fica em 1 Gb/s")}${tr(2,"\"Configurei o trunk em cada porta.\"","O trunk vai no port-channel; nas portas, surgem diferenças")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Um lado está em <code>passive</code>. Como deve estar o outro?<p class="resp nota"><b>Em <code>active</code>.</b></p></li><li>Canal de 4 portas de 1 Gb/s. Qual é o máximo de uma única conversa?<p class="resp nota"><b>1 Gb/s.</b></p></li><li><code>Gi0/1(P) Gi0/2(s)</code>. Onde procurar?<p class="resp nota"><b>Na configuração da Gi0/2</b>, comparada com a da Gi0/1 e com a do outro lado.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"O <b>EtherChannel</b> é um enlace só para o STP: nenhum cabo fica parado.")}${li(2,"Negocie com <b>LACP</b> e configure o <b>port-channel</b>.")}${li(3,"Mais cabos somam capacidade, mas cada conversa usa um.")}${li(4,"<b>Próxima aula:</b> telefones, pontos de acesso e o diagnóstico de tudo isso.")}</ul><p style="font-size:.78em"><b>Fontes:</b> IEEE 802.1AX; Cisco Catalyst, Configuring EtherChannels e Configuring Optional Spanning-Tree Features; Silvério, p. 218–224.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 3.6",arquivo:"Aula-3.6-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
