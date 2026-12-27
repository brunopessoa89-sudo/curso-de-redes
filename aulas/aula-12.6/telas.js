/* Slides da Aula 12.6. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Segurança de camada 2 e 802.1X",g:1,html:`<p class="nota">Alguém ligou um roteador doméstico na sala de reuniões. Metade do andar perdeu a rede. E o firewall não viu nada.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"limitar quem usa cada porta, com port security;")}${li(1,"barrar servidor DHCP e ARP falsos;")}${li(2,"conter tempestades e saltos de VLAN;")}${li(2,"explicar e configurar o 802.1X.")}</ul><p>Antes: switch e ARP (Módulo 2); VLAN (Módulo 3); DHCP (Módulo 4). Exame: CCNA v2.0 4.7 e 1.5; CCST 6.3.</p><p style="font-size:.78em"><b>ARP:</b> descobre o endereço físico (MAC) de um IP. <b>DHCP:</b> entrega endereços IP.</p>`},
{t:"Uma comparação: a recepção crédula",g:1,html:`<table>${th("Quem chega diz","O switch, sem proteção","A trava")}${tr(1,"\"Eu entrego os endereços\"","Repassa a oferta","DHCP snooping")}${tr(2,"\"Eu sou o gateway\"","Repassa a resposta","DAI, a inspeção de ARP")}${tr(3,"\"Somos mil pessoas nesta porta\"","Aprende todos os MACs","Port security")}${tr(4,"\"Pode me deixar entrar\"","Deixa","802.1X")}</table><p class="nota" data-s="5"><b>O limite:</b> na recepção, alguém estranha. No switch, a oferta falsa é um quadro perfeitamente válido.</p>`},
{t:"Port security: quantos por porta",g:1,html:`<pre data-s="1">SW1(config)# interface f0/1
SW1(config-if)#  switchport mode access
SW1(config-if)#  switchport port-security
SW1(config-if)#  switchport port-security maximum 1
SW1(config-if)#  switchport port-security mac-address sticky
SW1(config-if)#  switchport port-security violation shutdown</pre><ul>${li(2,"Só em porta fixa (<code>access</code> ou <code>trunk</code>), nunca em <code>dynamic</code>.")}${li(3,"<b>sticky:</b> anota o MAC na configuração em execução. Salve, ou ele se perde.")}${li(4,"Telefone e computador na mesma porta: pelo menos 2.")}</ul>`},
{t:"Três reações ao excesso",g:1,html:`<table>${th("Modo","Descarta","Avisa e conta","Derruba a porta")}${tr(1,"<code>protect</code>","Sim","Não","Não")}${tr(2,"<code>restrict</code>","Sim","Sim","Não")}${tr(3,"<code>shutdown</code> (padrão)","Sim","Sim","<b>Sim</b>")}</table><pre data-s="4">Port Status                : Secure-shutdown
Last Source Address:Vlan   : 0000.5e00.5322:10
Security Violation Count   : 1</pre><p style="font-size:.78em">Saída ilustrativa de <code>show port-security interface f0/1</code>.</p><p class="nota" data-s="5">Antes de religar com <code>shutdown</code> e <code>no shutdown</code>, descubra o que foi ligado ali.</p>`},
{t:"Só uma porta oferece endereço",html:`${fig("intruso")}`},
{t:"DHCP snooping no switch",g:1,html:`<pre style="font-size:.66em">SW1(config)# interface g0/1
SW1(config-if)#  ip dhcp snooping trust
SW1(config)# ip dhcp snooping
SW1(config)# ip dhcp snooping vlan 10
SW1(config)# interface range f0/1 - 24
SW1(config-if-range)#  ip dhcp snooping limit rate 15</pre><ul>${li(1,"Confiável é só a porta que leva ao servidor. Esqueceu? Ninguém recebe endereço.")}${li(2,"O limite, em pacotes por segundo, contém quem tenta esgotar os endereços.")}${li(3,"<b>Opção 82:</b> um carimbo do switch no pedido. Um roteador IOS na mesma VLAN pode recusá-lo.")}</ul><pre data-s="4" style="font-size:.66em">SW1(config)# no ip dhcp snooping information option</pre><p style="font-size:.74em">Uplink: a porta que leva ao resto da rede.</p>`},
{t:"Quem disse que você é o gateway?",html:`${fig("dai")}`},
{t:"DAI: a ordem importa",g:1,html:`<ol>${li(1,"Ligue o snooping.")}${li(2,"Espere os computadores renovarem o endereço.")}${li(3,"Escreva a ACL de ARP para quem tem IP fixo.")}${li(4,"Marque o uplink e só então ligue a DAI.")}</ol><pre data-s="4">SW1(config)# interface g0/1
SW1(config-if)#  ip arp inspection trust
SW1(config)# ip arp inspection vlan 10</pre><p class="nota" data-s="5">Passou de 15 ARPs por segundo numa porta comum? Ela cai. No Packet Tracer 9.0.1, a DAI é aceita, mas não descarta nada: teste no EVE-NG.</p>`},
{t:"Storm control: a comporta",g:1,html:`<pre data-s="1">SW1(config-if)# storm-control broadcast level 1.00
SW1(config-if)# storm-control action trap</pre><ul>${li(2,"Mede a cada segundo. Atingiu o limite: a porta <b>bloqueia</b> o broadcast.")}${li(3,"Só libera quando o volume cai.")}</ul><table>${th("1% de uma porta de 1 Gb/s","")}${tr(4,"Volume","<b>10 Mb/s</b> de broadcast")}${tr(4,"Em quadros mínimos","cerca de 14.880 por segundo")}${tr(5,"Um usuário comum","dezenas por segundo")}</table><p style="font-size:.85em">O Packet Tracer 9.0.1 aceita o limite, mas não o <code>storm-control action</code>.</p>`},
{t:"Duas etiquetas, um salto",html:`${fig("tags")}`},
{t:"Trunks, portas livres e IPv6",g:1,html:`<table>${th("Onde","O que fazer")}${tr(1,"Porta de usuário","<code>switchport mode access</code>, nunca <code>dynamic</code>")}${tr(2,"Trunk","<code>switchport nonegotiate</code>, só as VLANs necessárias, nativa sem uso")}${tr(3,"Porta sem uso","<code>shutdown</code>, numa VLAN isolada")}${tr(4,"Usuário e IPv6","<b>RA guard</b>: ele não pode anunciar um roteador")}${tr(5,"Porta de usuário ou externa","<code>no cdp enable</code> e <code>no lldp transmit</code>")}</table><p style="font-size:.78em"><b>RA:</b> Router Advertisement, o anúncio de roteador do IPv6. <b>CDP</b> e <b>LLDP</b> revelam modelo e versão aos vizinhos; telefones IP podem precisar deles.</p>`},
{t:"802.1X: mostre o crachá",html:`${fig("portax")}<p style="font-size:.74em">EAPOL: EAP over LAN, a conversa de autenticação no cabo. MAB: MAC Authentication Bypass. EAP: Extensible Authentication Protocol, a conversa de autenticação.</p>`},
{t:"802.1X na porta",g:1,html:`<pre style="font-size:.62em">SW1(config)# aaa new-model
SW1(config)# radius server RAD1
SW1(config-radius-server)#  address ipv4 10.10.10.30 auth-port 1812 acct-port 1813
SW1(config-radius-server)#  key &lt;chave-de-laboratorio&gt;
SW1(config)# aaa authentication dot1x default group radius
SW1(config)# dot1x system-auth-control
SW1(config)# interface f0/3
SW1(config-if)#  switchport mode access
SW1(config-if)#  authentication port-control auto
SW1(config-if)#  dot1x pae authenticator</pre><ul>${li(1,"Antes do sim, a porta só aceita EAPOL, CDP e STP.")}${li(2,"<code>multi-auth</code>: cada aparelho se autentica. <code>multi-host</code>: o primeiro abre, e os outros entram de carona.")}${li(3,"Confira: <code>show authentication sessions interface f0/3</code>.")}</ul><p style="font-size:.74em">STP: evita laços entre switches. CDP: descobre vizinhos Cisco.</p>`},
{t:"Do cabo para o ar",g:1,html:`<table>${th("","Wi-Fi Pessoal","Wi-Fi Empresarial")}${tr(1,"Quem entra","Quem sabe a senha única","Cada pessoa, com a sua credencial (802.1X)")}${tr(2,"Alguém saiu da empresa","Trocar a senha em todos os aparelhos","Desativar uma conta")}${tr(3,"Aperto de mão capturado","WPA2: dá para testar fora da rede. WPA3 impede","Não há senha única")}</table><p class="nota" data-s="4"><b>Celular (além do CCNA):</b> o chip e a operadora compartilham uma chave, e a rede também prova quem é. No 5G, a identidade do assinante viaja oculta.</p><p style="font-size:.74em">WPA2 e WPA3: Wi-Fi Protected Access, as proteções do Wi-Fi (Módulo 11).</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("O que você vê","O que pensar")}${tr(1,"Ligou o snooping, ninguém recebe endereço","Uplink sem <code>trust</code>, ou opção 82")}${tr(2,"Alguns recebem outra rede","Servidor DHCP intruso")}${tr(3,"Ligou a DAI, os PCs pararam","Tabela vazia: faltou renovar")}${tr(4,"Só o servidor de IP fixo parou","Falta a ACL de ARP")}${tr(5,"A porta cai com telefone e PC","Máximo 1 para dois aparelhos")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>A porta deve descartar o intruso, contar e avisar, mas continuar no ar. Qual modo?<p class="resp nota"><b>restrict</b>.</p></li><li>Qual porta do switch é confiável no DHCP snooping?<p class="resp nota">A que leva ao <b>servidor DHCP</b> ou ao relay: o uplink.</p></li><li>Trunk com nativa 998, sem uso. O atacante está na VLAN 1. O double tagging funciona?<p class="resp nota"><b>Não.</b> Ele precisa estar na VLAN nativa do trunk.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Port security</b> limita os MACs; o padrão derruba a porta.")}${li(2,"<b>Snooping</b> barra o DHCP falso e monta a tabela; a <b>DAI</b> a usa.")}${li(3,"<b>Nativa sem uso</b> e porta fixa evitam o salto de VLAN.")}${li(4,"<b>802.1X</b>: requerente, autenticador e servidor.")}${li(5,"<b>Próxima aula:</b> 12.7, IPsec e VPNs.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco, <i>Catalyst Security Configuration Guide</i>; RFC 3046, 6105, 7113, 3748 e 3580; IEEE 802.1X-2020; 3GPP TS 33.401 e 33.501. Testes: Lab 12.3.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 12.6",arquivo:"Aula-12.6-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
