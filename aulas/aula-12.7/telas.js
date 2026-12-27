/* Slides da Aula 12.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"VPNs IPsec: site a site e acesso remoto",g:1,html:`<p class="nota">O túnel subiu. O ping funciona. Mas o arquivo grande trava no meio. Por quê?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar ESP, modo túnel, SA e IKE;")}${li(1,"configurar uma VPN entre duas redes;")}${li(2,"calcular o espaço que a proteção ocupa;")}${li(2,"descobrir em que ponta está o defeito.")}</ul><p>Antes: aulas 12.2 e 12.5; MTU (Módulo 6); NAT (Módulo 10). Exame: CCNA v2.0 4.5; CCST 5.4.</p><p style="font-size:.78em"><b>VPN:</b> Virtual Private Network, rede privada virtual. <b>IPsec:</b> IP Security, o conjunto que protege pacotes IP.</p>`},
{t:"Um envelope dentro do outro",html:`${fig("sites")}`},
{t:"Rede com rede, ou pessoa com rede",g:1,html:`<table>${th("","Site a site","Acesso remoto")}${tr(1,"Liga","Duas redes","Uma pessoa a uma rede")}${tr(2,"Quem faz o túnel","Os roteadores ou firewalls","Um programa no computador")}${tr(3,"Tecnologias","IPsec, com crypto map ou VTI","IPsec com IKEv2, ou VPN sobre TLS")}</table><p class="nota" data-s="4"><b>Túnel completo:</b> tudo passa pela empresa; mais controle, mais carga. <b>Dividido</b> (<i>split tunnel</i>): só o que é da empresa; mais leve, mas o computador fala direto com a Internet.</p><p data-s="5">No acesso remoto, exija mais de um fator de autenticação.</p><p style="font-size:.74em">Crypto map: a regra, presa à interface, que diz o que proteger. VTI: o túnel como interface (slide 10).</p>`},
{t:"AH ou ESP?",g:1,html:`<table>${th("","AH","ESP")}${tr(1,"Protocolo IP","51","<b>50</b>")}${tr(2,"Confere se alguém mexeu","Sim","Sim")}${tr(3,"Esconde o conteúdo","<b>Não</b>","<b>Sim</b>")}${tr(4,"Convive com NAT","Não","Sim, dentro do UDP 4500")}</table><p class="nota" data-s="5">Na prática, usa-se o ESP.</p><p style="font-size:.78em"><b>AH:</b> Authentication Header. <b>ESP:</b> Encapsulating Security Payload.</p>`},
{t:"Transporte e túnel",html:`${fig("modos")}<p style="font-size:.74em">ICV: Integrity Check Value, o valor que confere o pacote. GRE: túnel simples, sem cifra.</p>`},
{t:"Primeiro combinar, depois falar",html:`${fig("negocia")}<p style="font-size:.74em">IKEv2: Internet Key Exchange, versão 2. SA: Security Association, o acordo de proteção; vale num sentido. DH: Diffie-Hellman. Nonce: número usado uma única vez.</p>`},
{t:"SA, SPI e IKE",g:1,html:`<ul>${li(1,"<b>SA:</b> o acordo de proteção, num sentido só. Ida e volta: <b>duas</b>.")}${li(2,"<b>SPI:</b> o número no pacote que diz ao outro lado qual acordo usar.")}</ul><table>${th("","IKEv1","IKEv2")}${tr(3,"Mensagens até o túnel","9, no nosso laboratório","4, no caso comum")}${tr(4,"Situação","Descontinuado em 2023 (RFC 9395)","<b>Recomendado</b>")}</table><p class="nota" data-s="5">O Packet Tracer oferece o IKEv1: serve para aprender. <b>Fase 1:</b> canal seguro entre os roteadores; pronta, aparece como <code>QM_IDLE</code>. <b>Fase 2:</b> a proteção dos dados.</p><p style="font-size:.74em">SPI: Security Parameters Index.</p>`},
{t:"Configurar: a fase 1",g:1,html:`<pre>RA(config)# crypto isakmp policy 10
RA(config-isakmp)#  encryption aes 256
RA(config-isakmp)#  hash sha256
RA(config-isakmp)#  authentication pre-share
RA(config-isakmp)#  group 14
RA(config)# crypto isakmp key &lt;chave-de-laboratorio&gt; address 203.0.113.2</pre><ul>${li(1,"Cifra, hash, grupo e chave: <b>iguais</b> nos dois lados.")}${li(2,"Prenda a chave ao endereço do par. Nunca use <code>0.0.0.0</code> entre dois endereços fixos.")}${li(3,"Escreva hash e grupo: os valores padrão podem ser fracos.")}</ul><p style="font-size:.85em" data-s="4">No Packet Tracer 9.0.1, só para estudo: <code>hash sha</code>, <code>group 5</code> e <code>esp-sha-hmac</code>.</p><p style="font-size:.74em">Configuração em IKEv1. ISAKMP: o nome que o IOS usa para a fase 1.</p>`},
{t:"Configurar: a fase 2",g:1,html:`<pre style="font-size:.66em">RA(config)# crypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac
RA(cfg-crypto-trans)#  mode tunnel
RA(config)# ip access-list extended VPN-RA-RB
RA(config-ext-nacl)#  permit ip 10.1.0.0 0.0.255.255 10.2.0.0 0.0.255.255
RA(config)# crypto map VPN 10 ipsec-isakmp
RA(config-crypto-map)#  set peer 203.0.113.2
RA(config-crypto-map)#  set transform-set TS
RA(config-crypto-map)#  match address VPN-RA-RB
RA(config)# interface g0/1
RA(config-if)#  crypto map VPN</pre><ul>${li(1,"A ACL aqui não barra: diz <b>o que proteger</b>.")}${li(2,"No RB, ela é <b>invertida</b>: de 10.2 para 10.1.")}${li(3,"O túnel nasce quando há tráfego. Os primeiros pacotes podem se perder.")}</ul><p style="font-size:.74em">Transform-set: a cifra e a conferência escolhidas para os dados.</p>`},
{t:"O túnel como interface (VTI)",g:1,html:`<pre data-s="1">RA(config)# crypto ipsec profile PERFIL-VTI
RA(ipsec-profile)#  set transform-set TS
RA(config)# interface tunnel 0
RA(config-if)#  ip address 10.255.0.1 255.255.255.252
RA(config-if)#  tunnel source g0/1
RA(config-if)#  tunnel destination 203.0.113.2
RA(config-if)#  tunnel mode ipsec ipv4
RA(config-if)#  tunnel protection ipsec profile PERFIL-VTI
RA(config)# ip route 10.2.0.0 255.255.0.0 tunnel 0</pre><ul>${li(2,"Quem decide o que entra no túnel é a <b>rota</b>, e não uma ACL.")}${li(3,"Dá para rodar OSPF dentro dele.")}</ul><p style="font-size:.78em"><b>VTI:</b> Virtual Tunnel Interface. A fase 1 é a mesma do slide 8. OSPF: protocolo de roteamento (Módulo 7).</p>`},
{t:"O envelope ocupa espaço",g:1,html:`<table>${th("Pacote de 1500 bytes no túnel (AES-CBC, SHA-1)","Bytes")}${tr(1,"IP novo","20")}${tr(1,"ESP","8")}${tr(1,"IV, o valor inicial da cifra","16")}${tr(2,"Dados e trailer: 1502, arredondados para múltiplo de 16","1504")}${tr(2,"ICV","12")}${tr(3,"<b>Total</b>","<b>1560</b>")}</table><ul>${li(4,"Passa de 1500: o pacote cheio não cabe. O maior que cabe é de <b>1438</b>.")}${li(5,"Nas portas das LANs: <code>ip tcp adjust-mss 1360</code>.")}</ul><p style="font-size:.78em"><b>MSS:</b> Maximum Segment Size, o maior pedaço de dados do TCP. CBC: Cipher Block Chaining, um modo da cifra AES.</p>`},
{t:"O NAT no meio do caminho",g:1,html:`<ul>${li(1,"O NAT traduz portas. O ESP <b>não tem portas</b>.")}${li(2,"<b>NAT-T:</b> os dois lados percebem o NAT e colocam o ESP dentro do <b>UDP 4500</b>.")}${li(3,"Quem está atrás do NAT, como uma filial 4G, precisa <b>começar</b> a conversa.")}${li(4,"E manda um sinal de vez em quando, para a tradução não expirar.")}</ul><table>${th("Liberar no firewall","Para quê")}${tr(5,"UDP 500","Negociação (IKE)")}${tr(5,"UDP 4500","Negociação e dados, com NAT")}${tr(5,"Protocolo IP 50","Dados (ESP), sem NAT")}</table>`},
{t:"O NAT chega antes da VPN",html:`${fig("ordemnat")}`},
{t:"Conte o que sai e o que chega",html:`${fig("conta")}<p style="font-size:.74em"><code>show crypto ipsec sa</code>, nos dois roteadores. encaps: pacotes protegidos. decaps: pacotes abertos.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("O que você vê","O que pensar")}${tr(1,"A fase 1 não chega a <code>QM_IDLE</code>","Cifra, hash, grupo ou chave diferentes; UDP 500 barrado")}${tr(2,"Fase 1 pronta, fase 2 não sobe","ACLs não espelhadas; transform-set diferente")}${tr(3,"<code>encaps</code> em zero","Rota, ACL, ou NAT sem a exclusão")}${tr(4,"Sobe aqui, não chega lá","ESP ou UDP 4500 barrado no caminho")}${tr(5,"Ping passa, arquivo grande trava","Tamanho: ajuste o MSS")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Sete sites em malha completa: quantos túneis?<p class="resp nota">7 × 6 ÷ 2 = <b>21</b>.</p></li><li>A ACL do RA permite de 10.1 para 10.2. E a do RB?<p class="resp nota">De <b>10.2 para 10.1</b>: invertida.</p></li><li>O RB mostra decaps subindo e encaps em zero. Onde procurar?<p class="resp nota"><b>No lado do RB:</b> rota de volta, ACL, NAT ou o próprio H2.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>ESP em modo túnel:</b> o pacote inteiro vai protegido.")}${li(2,"<b>IKE</b> combina; a <b>SA</b> vale num sentido.")}${li(3,"<b>Dois lados:</b> regras iguais, ACLs invertidas, NAT com exclusão.")}${li(4,"<b>Prova:</b> encaps e decaps; e teste com arquivo grande.")}${li(5,"<b>Próxima aula:</b> 12.8, firewalls, IPS e DMZ.")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 4301, 4302, 4303, 7296, 9395, 3947 e 3948; Cisco, <i>Security for VPNs with IPsec</i> e <i>IPsec Virtual Tunnel Interfaces</i>. Testes no Packet Tracer 9.0.1 e no EVE-NG: Lab 12.4.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 12.7",arquivo:"Aula-12.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
