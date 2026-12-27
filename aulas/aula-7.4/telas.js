/* Slides da Aula 7.4. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Configurando o OSPFv2",g:1,html:`<p class="nota">Quatro roteadores e nenhuma rota estática entre eles. São poucas linhas em cada um. Mas cada linha tem um motivo.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"ativar o OSPF com <code>network</code> e por interface;")}${li(1,"calcular a máscara curinga;")}${li(2,"usar RID fixo, interface passiva e ponto a ponto;")}${li(2,"anunciar a rota padrão e verificar tudo.")}</ul><p>Antes: aulas 7.2 e 7.3; rota estática padrão. Exame: CCNA 3.1 e 3.3.</p>`},
{t:"Uma comparação: a lista de convidados",g:1,html:`<table>${th("Na festa","No OSPF")}${tr(0,"Regra na porta: \"quem combina entra\"","<code>network</code> com a curinga")}${tr(1,"Quem entra é a pessoa","Quem entra é a <b>interface</b>")}${tr(2,"Convite com nome","<code>ip ospf 1 area 0</code> na interface")}</table><p class="nota" data-s="3"><b>O limite:</b> a regra não é o anúncio. O OSPF anuncia a rede configurada na interface que entrou.</p>`},
{t:"A rede que vamos configurar",html:`${fig("mapa")}`},
{t:"A máscara curinga",html:`${fig("curinga")}`},
{t:"Calculando a curinga",g:1,html:`<p class="mono" data-s="0">255.255.255.255 − máscara = curinga</p><table>${th("Prefixo","Máscara","Curinga")}${tr(1,"/24","255.255.255.0","<b>0.0.0.255</b>")}${tr(2,"/30","255.255.255.252","<b>0.0.0.3</b>")}${tr(3,"/32","255.255.255.255","<b>0.0.0.0</b>")}</table><p class="nota" data-s="4">Não digite a máscara de sub-rede no lugar da curinga. Na dúvida, veja no <code>show running-config</code> o que ficou gravado.</p>`},
{t:"R1: com o comando network",g:1,html:`<pre data-s="0">R1(config)# <b>router ospf 1</b>
R1(config-router)# <b>router-id 1.1.1.1</b>
R1(config-router)# <b>auto-cost reference-bandwidth 100000</b>
R1(config-router)# <b>network 10.0.123.0 0.0.0.255 area 0</b>
R1(config-router)# <b>network 10.1.1.0 0.0.0.255 area 0</b>
R1(config-router)# <b>network 10.255.0.1 0.0.0.0 area 0</b>
R1(config-router)# <b>passive-interface g0/1</b></pre><ul>${li(1,"O <b>1</b> é local: os vizinhos podem usar outro número.")}${li(2,"RID e referência primeiro; depois, as interfaces.")}${li(3,"Trânsito, LAN e loopback entram. A LAN fica passiva.")}</ul>`},
{t:"R4: por interface",g:1,html:`<pre data-s="0">R4(config)# <b>router ospf 1</b>
R4(config-router)# <b>router-id 4.4.4.4</b>
R4(config-router)# <b>auto-cost reference-bandwidth 100000</b>
R4(config-router)# <b>passive-interface g0/1</b>
R4(config)# <b>interface g0/0</b>
R4(config-if)# <b>ip ospf 1 area 0</b>
R4(config-if)# <b>ip ospf network point-to-point</b>
R4(config)# <b>interface g0/1</b>
R4(config-if)# <b>ip ospf 1 area 0</b></pre><p class="nota" data-s="2">O <code>point-to-point</code> vai também na G0/1 do R3. Repita <code>ip ospf 1 area 0</code> na loopback 0.</p>`},
{t:"Interface passiva",html:`${fig("passiva")}`},
{t:"Passiva por padrão",g:1,html:`<p data-s="0">Muitas interfaces de usuário? Feche todas e abra só as de trânsito:</p><pre data-s="1">router ospf 1
 <b>passive-interface default</b>
 <b>no passive-interface g0/0</b></pre><table>${th("Interface","Deve ser passiva?")}${tr(2,"LAN de usuários","<b>Sim</b>")}${tr(2,"Loopback","Tanto faz: não há vizinho nela")}${tr(3,"Trânsito entre roteadores","<b>Não</b>: sem hellos, sem vizinhos")}</table>`},
{t:"Anunciando a saída para a Internet",html:`${fig("padrao")}`},
{t:"R2: a rota padrão",g:1,html:`<pre data-s="0">R2(config)# <b>ip route 0.0.0.0 0.0.0.0 203.0.113.1</b>
R2(config)# <b>router ospf 1</b>
R2(config-router)# <b>default-information originate</b></pre><ul>${li(1,"Só anuncia se o R2 tiver uma rota padrão na tabela.")}${li(2,"Com <code>always</code>, anuncia mesmo sem ter.")}${li(3,"Cuidado com o <code>always</code>: ele atrai tráfego para um roteador que pode não ter saída.")}</ul>`},
{t:"Verificando, em ordem",g:1,html:`<table>${th("Pergunta","Comando")}${tr(1,"Tenho vizinhos?","<code>show ip ospf neighbor</code>")}${tr(2,"Quais interfaces entraram?","<code>show ip ospf interface brief</code>")}${tr(2,"RID, passivas e referência?","<code>show ip protocols</code>")}${tr(3,"Aprendi as rotas?","<code>show ip route ospf</code>")}${tr(3,"O que há no banco?","<code>show ip ospf database</code>")}</table><p class="nota" data-s="4">Por fim, um ping de LAN a LAN. Ele prova a ida <b>e</b> a volta.</p>`},
{t:"Lendo o show ip ospf neighbor",g:1,html:`<pre data-s="0">Neighbor ID  Pri  State      Dead Time  Address     Interface
2.2.2.2        1  FULL/BDR   00:00:34   10.0.123.2  Gi0/0
3.3.3.3        1  FULL/DR    00:00:38   10.0.123.3  Gi0/0</pre><table>${th("Coluna","O que diz")}${tr(1,"Neighbor ID","O <b>RID</b> do vizinho, e não o IP da interface")}${tr(2,"State","Estado / papel <b>do vizinho</b>")}${tr(3,"Dead Time","Quanto falta para ele ser dado como perdido")}</table><p style="font-size:.8em">Saída ilustrativa, no R1.</p>`},
{t:"De onde vem o 2100",html:`${fig("leitura")}`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"A LAN não aparece nos outros","A interface não entrou no OSPF")}${tr(2,"Nenhum vizinho no trânsito","Interface passiva, ou <code>network</code> que não casa")}${tr(3,"A rota padrão não chega","Falta a estática no roteador de borda")}${tr(4,"O RID não mudou","O processo ainda usa o antigo")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Qual é a curinga de uma /26?<p class="resp nota"><b>0.0.0.63.</b> A máscara é 255.255.255.192, e 255 − 192 = 63.</p></li><li>R1 usa <code>router ospf 1</code>, e R2, <code>router ospf 7</code>. Eles viram vizinhos?<p class="resp nota"><b>Sim</b>, se o resto coincidir. O número do processo é local.</p></li><li>A LAN está passiva. Os outros roteadores ainda aprendem essa rede?<p class="resp nota"><b>Sim.</b> Passiva só deixa de enviar hellos.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>network</b> escolhe interfaces; a curinga é o inverso da máscara.")}${li(2,"<b>RID</b> fixo e <b>referência</b> igual em todos.")}${li(3,"<b>Passiva</b> nas LANs, nunca no trânsito.")}${li(4,"<b>Rota padrão:</b> estática mais <code>default-information originate</code>.")}${li(5,"<b>Próxima aula:</b> 7.5, OSPFv3 para IPv6.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco, <i>IP Routing: OSPF Configuration Guide</i> e <i>OSPF Command Reference</i>; Labs 7.1 e 7.5 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 7.4",arquivo:"Aula-7.4-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
