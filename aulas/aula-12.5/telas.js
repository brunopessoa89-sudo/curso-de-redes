/* Slides da Aula 12.5. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Listas de controle de acesso IPv4",g:1,html:`<p class="nota">Você barrou um único PC. Um minuto depois, a rede inteira parou. O que aconteceu?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"calcular máscaras curinga;")}${li(1,"escrever ACLs padrão e estendidas;")}${li(2,"escolher a interface e o sentido certos;")}${li(2,"usar os contadores para achar o erro.")}</ul><p>Antes: binário e máscara (Módulo 4); portas (Módulo 9). Exame: CCNA v2.0 4.6; CCST 6.1.</p><p style="font-size:.78em"><b>ACL:</b> Access Control List, lista de controle de acesso. Cada linha é uma <b>ACE</b> (Access Control Entry).</p>`},
{t:"Uma comparação: o porteiro com a lista",g:1,html:`<table>${th("No prédio","Na ACL")}${tr(1,"Lê a lista de cima para baixo","As linhas têm ordem")}${tr(2,"Achou o seu nome? Decide e para","A primeira que casa decide")}${tr(3,"Não achou? Não entra","<code>deny</code> implícito no fim")}</table><p class="nota" data-s="4"><b>O limite:</b> um porteiro lembra que você acabou de sair. A ACL não lembra de nada: cada pacote é um desconhecido.</p>`},
{t:"A primeira que casa decide",html:`${fig("ordem")}`},
{t:"Máscara curinga: 0 confere, 1 ignora",html:`${fig("bits")}`},
{t:"Calcular a curinga",g:1,html:`<p data-s="0">Faça <b>255 menos cada número</b> da máscara.</p><table>${th("Quero casar com","Curinga","Atalho")}${tr(1,"Só 10.1.1.10","0.0.0.0","<code>host 10.1.1.10</code>")}${tr(2,"10.1.1.0/24","0.0.0.255","")}${tr(3,"10.0.12.0/30","0.0.0.3","")}${tr(4,"10.20.32.0/20","0.0.15.255","")}${tr(5,"Qualquer um","255.255.255.255","<code>any</code>")}</table><p class="nota" data-s="6">Para a /20: 255.255.240.0 → 255 − 240 = 15. Vai de 10.20.32.0 a 10.20.47.255.</p>`},
{t:"Padrão ou estendida?",g:1,html:`<table>${th("","Padrão","Estendida")}${tr(1,"O que olha","Só a <b>origem</b>","Origem, destino, protocolo e portas")}${tr(2,"Números","1–99 e 1300–1999","100–199 e 2000–2699")}${tr(3,"Onde fica","Perto do <b>destino</b>","Perto da <b>origem</b>")}</table><pre data-s="4">R3(config)# access-list 10 deny host 10.1.1.20
R3(config)# access-list 10 permit any

R1(config)# ip access-list extended LAN-A-ENTRADA
R1(config-ext-nacl)#  permit tcp 10.1.1.0 0.0.0.255 host 10.3.3.10 eq 443</pre><p data-s="5">Prefira as nomeadas: o nome explica, e dá para editar linha por linha.</p>`},
{t:"Onde colocar",html:`${fig("onde")}`},
{t:"Entrada ou saída?",html:`${fig("sentido")}`},
{t:"Ler uma linha estendida",g:1,html:`<pre>permit tcp 10.1.1.0 0.0.0.255 host 10.3.3.10 eq 443</pre><table>${th("Pedaço","O que diz")}${tr(1,"<code>permit tcp</code>","Ação e protocolo")}${tr(2,"<code>10.1.1.0 0.0.0.255</code>","Origem: a LAN-A")}${tr(3,"<code>host 10.3.3.10</code>","Destino: só o SRV-WEB")}${tr(4,"<code>eq 443</code>","Porta de <b>destino</b>: HTTPS")}</table><p class="nota" data-s="5">A posição importa: porta depois da origem é de origem; depois do destino, é de destino. O cliente usa uma porta de origem sorteada.</p>`},
{t:"Da política aos comandos",g:1,html:`<pre>ip access-list extended LAN-A-ENTRADA
 permit udp any eq bootpc any eq bootps
 permit tcp 10.1.1.0 0.0.0.255 host 10.3.3.10 eq www
 permit tcp 10.1.1.0 0.0.0.255 host 10.3.3.10 eq 443
 permit tcp host 10.1.1.10 host 10.3.3.20 eq 22
 permit tcp host 10.1.1.10 host 10.3.3.20 eq 443
 permit icmp 10.1.1.0 0.0.0.255 10.3.3.0 0.0.0.255 echo
 deny   ip 10.1.1.0 0.0.0.255 10.3.3.0 0.0.0.255 log
 permit ip 10.1.1.0 0.0.0.255 any
interface g0/0
 ip access-group LAN-A-ENTRADA in</pre><p style="font-size:.85em">DHCP; web para todos; gerência só do PC-ADM; ping; o resto da LAN-B, não; os demais destinos, sim. O Packet Tracer 9.0.1 recusa o <code>log</code>; o 9.2.0 aceita.</p><p style="font-size:.74em">bootpc e bootps: portas 68 e 67, do DHCP. www: porta 80.</p>`},
{t:"O que derruba a rede sem querer",g:1,html:`<table>${th("Esquecido","O que acontece")}${tr(1,"<b>DHCP</b>","O pedido sai de 0.0.0.0: \"só a minha rede\" o barra")}${tr(2,"<b>ICMP</b>","Sem <code>packet-too-big</code>, páginas travam no meio")}${tr(3,"<b>O próprio roteador</b>","A lista de entrada também vale para o OSPF que chega a ele")}${tr(4,"<b>Você</b>","A sua sessão SSH também é tráfego")}</table><p class="nota" data-s="5">Antes de aplicar à distância: <code>reload in 10</code>, sem salvar. Deu certo? <code>reload cancel</code> e salve.</p><p style="font-size:.85em" data-s="6">Já a lista de <b>saída</b> não filtra o que o próprio roteador gera.</p><p style="font-size:.74em">packet-too-big: aviso de que o pacote não cabe no caminho.</p>`},
{t:"O porteiro não tem memória",html:`${fig("volta")}<p style="font-size:.74em">SYN, ACK e RST: sinais do TCP para abrir, confirmar e derrubar.</p>`},
{t:"Editar sem quebrar",g:1,html:`<pre data-s="1">R1(config)# ip access-list extended LAN-A-ENTRADA
R1(config-ext-nacl)#  35 permit tcp 10.1.1.0 0.0.0.255 host 10.3.3.10 eq 8443
R1(config-ext-nacl)#  no 35</pre><ul>${li(2,"As linhas vão de 10 em 10: há espaço no meio.")}${li(3,"<code>no access-list 10</code> apaga a lista <b>inteira</b>. Para uma linha só: <code>ip access-list standard 10</code>.")}${li(4,"Uma linha depois de outra mais ampla nunca é lida: está <b>morta</b>.")}${li(5,"Aplicar outra lista no mesmo lugar <b>substitui</b> a anterior, sem aviso.")}</ul>`},
{t:"Os contadores contam a história",g:1,html:`<pre style="font-size:.66em">R1# clear ip access-list counters
R1# show access-lists
R1# show ip interface g0/0</pre><p data-s="0">Zere, faça <b>um</b> teste e olhe.</p><table>${th("O contador","O que significa")}${tr(1,"Subiu na linha esperada","A regra funciona")}${tr(2,"Subiu em outra linha","A ordem, ou uma linha, está errada: confira endereço, curinga e porta")}${tr(3,"Não subiu em nenhuma","O pacote não passou por ali, ou caiu no <code>deny</code> implícito")}</table><p class="nota" data-s="4">Escreva o último <code>deny ip any any</code>: o efeito é o mesmo, mas agora ele conta.</p><p style="font-size:.74em">No Packet Tracer 9.0.1: clear access-list counters.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("O que você vê","O que pensar")}${tr(1,"Nada mais passa","Só há <code>deny</code>: falta um <code>permit</code>")}${tr(2,"O <code>deny</code> não faz efeito","Um <code>permit</code> amplo vem antes, ou o sentido está trocado")}${tr(3,"PCs novos sem endereço","DHCP barrado")}${tr(4,"A web abre, o DNS não","<code>established</code> só vale para TCP")}${tr(5,"O vizinho OSPF caiu","A lista de entrada barrou o OSPF")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Qual é a curinga de uma /27?<p class="resp nota">255 − 224 = 31: <b>0.0.0.31</b>.</p></li><li>A lista tem uma linha só: <code>deny tcp any any eq 23</code>. A web passa?<p class="resp nota"><b>Não.</b> O <code>deny</code> implícito barra todo o resto.</p></li><li>Para filtrar o que a LAN-A envia, na G0/0 do R1: <code>in</code> ou <code>out</code>?<p class="resp nota"><b>in</b>: esse tráfego entra no roteador.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Ordem:</b> a primeira que casa decide; no fim, tudo é barrado.")}${li(2,"<b>Curinga:</b> 0 confere, 1 ignora.")}${li(3,"<b>Lugar:</b> estendida perto da origem; padrão perto do destino.")}${li(4,"<b>Prova:</b> contadores, um teste de cada vez.")}${li(5,"<b>Próxima aula:</b> 12.6, segurança de camada 2 e 802.1X.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco, <i>Security Configuration Guide: Access Control Lists</i> e documentos 23602 e 8014; RFC 2131 e 4890. Testes no Packet Tracer 9.0.1: Lab 12.2. IPv6: conferido no EVE-NG.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 12.5",arquivo:"Aula-12.5-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
