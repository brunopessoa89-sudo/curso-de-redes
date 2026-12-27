/* Slides da Aula 7.5. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"OSPFv3",g:1,html:`<p class="nota">O site abre por IPv4, mas não por IPv6. O OSPF está funcionando. Qual deles?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"dizer o que muda do OSPFv2 para o OSPFv3;")}${li(1,"configurar o OSPFv3 no IOS;")}${li(2,"ler vizinhos e rotas IPv6;")}${li(2,"explicar por que as duas eleições são separadas.")}</ul><p>Antes: aulas 7.3 e 7.4; link-local (Módulo 5). Exame: CCNA 3.3.</p>`},
{t:"Uma comparação: duas empresas de entrega",g:1,html:`<table>${th("No prédio","Na rede")}${tr(0,"Uma empresa leva cartas","OSPFv2 leva IPv4")}${tr(0,"Outra leva pacotes","OSPFv3 leva IPv6")}${tr(1,"As mesmas ruas, o mesmo método","Os mesmos enlaces, o mesmo Dijkstra")}${tr(2,"Equipes e chefes separados","Vizinhos, banco e DR separados")}</table><p class="nota" data-s="3"><b>O limite:</b> em algumas versões, o OSPFv3 também leva IPv4, em outra instância.</p>`},
{t:"O que muda e o que fica",html:`${fig("lado")}`},
{t:"A mesma rede, agora com IPv6",html:`${fig("mapa")}`},
{t:"Por enlace, e não por sub-rede",g:1,html:`<ul>${li(1,"Os pacotes saem do <b>link-local</b> (fe80::) da interface.")}${li(1,"Todo enlace com IPv6 tem link-local. Por isso ele basta para achar vizinhos.")}${li(2,"Dois vizinhos podem nem ter um prefixo global em comum.")}</ul><p class="nota" data-s="3">Os endereços globais servem para ser <b>anunciados</b>. Mesmo assim, use um plano organizado: um /64 por enlace.</p><p style="font-size:.8em">RFC 5340, seções 2.1 e 2.5.</p>`},
{t:"A ordem da configuração",html:`${fig("ordem")}`},
{t:"R1: o processo",g:1,html:`<pre data-s="0">R1(config)# <b>ipv6 unicast-routing</b>
R1(config)# <b>ipv6 router ospf 1</b>
R1(config-rtr)# <b>router-id 1.1.1.1</b>
R1(config-rtr)# <b>auto-cost reference-bandwidth 100000</b>
R1(config-rtr)# <b>passive-interface g0/1</b></pre><ul>${li(1,"O RID <b>parece</b> um IPv4, mas é só um número de 32 bits.")}${li(2,"Num roteador só IPv6, sem <code>router-id</code>, o processo não inicia.")}${li(3,"Use a mesma referência do OSPFv2, para os caminhos coincidirem.")}</ul>`},
{t:"R1: as interfaces",g:1,html:`<pre data-s="0">R1(config)# <b>interface g0/0</b>
R1(config-if)# <b>ipv6 address 2001:db8:acad:123::1/64</b>
R1(config-if)# <b>ipv6 address fe80::1 link-local</b>
R1(config-if)# <b>ipv6 ospf 1 area 0</b>
R1(config)# <b>interface g0/1</b>
R1(config-if)# <b>ipv6 address 2001:db8:acad:1::1/64</b>
R1(config-if)# <b>ipv6 address fe80::1 link-local</b>
R1(config-if)# <b>ipv6 ospf 1 area 0</b></pre><p class="nota" data-s="2">Não existe <code>network</code> no OSPFv3: esqueceu a linha na interface, a rede fica de fora.</p><p style="font-size:.8em" data-s="3">No IOS XE mais novo: <code>router ospfv3 1</code> e, na interface, <code>ospfv3 1 ipv6 area 0</code>.</p>`},
{t:"Lendo os vizinhos",g:1,html:`<pre data-s="0">Neighbor ID  Pri  State      Dead Time  Interface ID  Interface
2.2.2.2        1  FULL/BDR   00:00:31   3             Gi0/0
3.3.3.3        1  FULL/DR    00:00:36   3             Gi0/0</pre><ul>${li(1,"O vizinho é identificado pelo <b>RID</b>, como no OSPFv2.")}${li(2,"No lugar do endereço, vem o <b>Interface ID</b>: o número da interface do vizinho.")}${li(3,"Esse número depende da plataforma. No Lab 7.3, foi 1.")}</ul><p style="font-size:.8em">Saída ilustrativa de <code>show ipv6 ospf neighbor</code>.</p>`},
{t:"O próximo salto é link-local",html:`${fig("salto")}`},
{t:"Duas eleições no mesmo segmento",html:`${fig("eleicoes")}`},
{t:"A rota padrão no IPv6",g:1,html:`<pre data-s="1">ipv6 route ::/0 <i>próximo-salto</i>
ipv6 router ospf 1
 <b>default-information originate</b></pre><ul>${li(1,"A mesma ideia do IPv4: uma estática padrão e o anúncio.")}${li(2,"São dois anúncios separados. Um pode existir sem o outro.")}</ul><p class="nota" data-s="3">Nos Labs do módulo, o enlace com o provedor tem só IPv4. Por isso, ele não aparece no OSPFv3.</p>`},
{t:"Autenticação",g:1,html:`<table>${th("Forma","Como funciona","Norma")}${tr(1,"IPsec","Protege o pacote por fora","RFC 4552")}${tr(2,"<i>Authentication Trailer</i>","Bloco no fim do pacote, com HMAC-SHA","RFC 7166")}</table><p class="nota" data-s="3"><b>Atenção:</b> nada vem protegido de fábrica. O IPsec é recomendado nos nós IPv6 (RFC 8504), mas só protege se for configurado. A prática está na aula 12.4.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"O processo não inicia","Falta o RID, num roteador só IPv6")}${tr(2,"O OSPFv3 não ativa, ou o IPv6 não é encaminhado","Falta <code>ipv6 unicast-routing</code>")}${tr(3,"Uma rede não aparece nos outros","Falta <code>ipv6 ospf 1 area 0</code> na interface")}${tr(4,"O IPv4 funciona e o IPv6 não","São dois protocolos: confira os dois")}</table>`},
{t:"Checklist de pilha dupla",g:1,html:`<table>${th("Pergunta","IPv4","IPv6")}${tr(1,"Vizinhos","<code>show ip ospf neighbor</code>","<code>show ipv6 ospf neighbor</code>")}${tr(2,"Interfaces","<code>show ip ospf interface brief</code>","<code>show ipv6 ospf interface brief</code>")}${tr(2,"Rotas","<code>show ip route ospf</code>","<code>show ipv6 route ospf</code>")}</table><p class="nota" data-s="3">No Lab 7.3 (Packet Tracer 9.0.1), as duas rotas até a LAN-D custaram o mesmo: <b>2100</b>.</p>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Qual é o destino dos hellos do OSPFv3?<p class="resp nota"><b>ff02::5</b>, a partir do link-local da interface.</p></li><li>O R1 é DR no OSPFv2. Ele é DR no OSPFv3?<p class="resp nota"><b>Não necessariamente.</b> As eleições são separadas.</p></li><li>Por que a rota mostra a interface junto do próximo salto?<p class="resp nota">Porque o link-local só vale <b>dentro do enlace</b>, e o mesmo fe80:: pode existir em outro.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>OSPFv3</b> leva o IPv6 e roda ao lado do OSPFv2.")}${li(2,"<b>Ativação</b> só por interface; origem no link-local.")}${li(3,"<b>RID</b> de 32 bits, sempre necessário.")}${li(4,"<b>Eleições</b> e vizinhos separados dos do OSPFv2.")}${li(5,"<b>Próxima aula:</b> 7.6, e se o gateway falhar?")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 5340, 5838, 4552, 7166 e 8504; Cisco, <i>IP Routing: OSPFv3 Configuration Guide</i>; Lab 7.3 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 7.5",arquivo:"Aula-7.5-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
