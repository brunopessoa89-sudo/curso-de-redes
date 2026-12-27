/* Slides da Aula 3.1. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Um switch, várias redes",g:1,html:`<p class="nota">O broadcast do financeiro chega aos visitantes. E mudar alguém de grupo exige mudar cabos. Dá para resolver as duas coisas sem comprar outro switch.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar o que é uma VLAN;")}${li(1,"criar VLANs e associar portas de acesso;")}${li(2,"configurar a VLAN de voz;")}${li(2,"conferir tudo com dois comandos.")}</ul><p>Antes: aulas 2.4 e 2.5. Exame: CCST 4.5 e CCNA v2.0 2.2.</p>`},
{t:"Uma comparação: as salas do prédio",g:1,html:`<table>${th("No prédio","Na rede")}${tr(0,"Um salão único: todos ouvem","Rede plana: todos recebem o broadcast")}${tr(1,"Divisórias criam salas","VLANs separam os grupos")}${tr(1,"A voz alta fica na sala","O broadcast fica na VLAN")}${tr(2,"O prédio é o mesmo","O switch é o mesmo")}</table><p class="nota" data-s="3"><b>O limite:</b> para mudar de sala, ninguém se levanta. Muda-se a configuração da porta.</p>`},
{t:"O broadcast fica na VLAN",html:`${fig("salas")}`},
{t:"Um físico, dois lógicos",html:`${fig("logico")}<p class="nota" data-s="3">Entre VLANs, só pela camada 3: um roteador ou um switch de camada 3 (aula 3.3).</p>`},
{t:"O que a VLAN resolve",g:1,html:`<table>${th("Problema","Com VLANs")}${tr(1,"Broadcast chega a todos","Fica dentro do grupo")}${tr(2,"Um switch para cada grupo","O mesmo switch atende vários")}${tr(3,"Mudar de grupo é mudar cabo","É mudar a configuração da porta")}${tr(4,"Tudo passa livre entre os grupos","Passa pela camada 3, onde dá para filtrar")}</table>`},
{t:"Que número usar?",g:1,html:`<table>${th("Faixa","Uso")}${tr(1,"1","Padrão: todas as portas começam nela; não pode ser apagada")}${tr(2,"2 a 1001","Faixa normal")}${tr(3,"1002 a 1005","Reservadas para tecnologias antigas")}${tr(3,"1006 a 4094","Faixa estendida")}${tr(4,"0 e 4095","Reservadas pela norma")}</table>`},
{t:"Criar a VLAN e associar a porta",g:1,html:`<pre>SW1(config)# <b>vlan 10</b>
SW1(config-vlan)# <b>name USUARIOS</b>
SW1(config-vlan)# exit
SW1(config)# interface range fa0/1 - 12
SW1(config-if-range)# <b>switchport mode access</b>
SW1(config-if-range)# <b>switchport access vlan 10</b></pre><ul>${li(1,"Primeiro a VLAN, com um <b>nome</b>.")}${li(2,"<code>mode access</code>: a porta não vira trunk.")}${li(3,"<code>access vlan 10</code>: a VLAN de dados.")}</ul>`},
{t:"Telefone e computador na mesma porta",html:`${fig("voz")}<p class="nota" data-s="3">O comando é <code>switchport voice vlan 20</code>. O telefone aprende a VLAN pelo CDP ou pelo LLDP-MED (aula 2.7).</p>`},
{t:"Lendo o show vlan brief",g:1,html:`<pre>SW1# show vlan brief
VLAN Name             Status    Ports
1    default          active    Fa0/2, Fa0/3, Fa0/4 …
10   USUARIOS         active    <b>Fa0/1</b>
30   IMPRESSORAS      active    <b>Fa0/21</b>
99   GERENCIA         active
999  NATIVA-SEM-USO   active</pre><ul>${li(1,"Cada porta de acesso aparece na sua VLAN.")}${li(2,"99 e 999 sem portas: normal neste desenho.")}${li(3,"Gi0/1 e Gi0/2 não aparecem: estão em <b>trunk</b>.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0, resumida.</p>`},
{t:"Uma porta em detalhe",g:1,html:`<pre>SW2# show interfaces fa0/1 switchport
Name: Fa0/1
Operational Mode: static access
Access Mode VLAN: <b>30 (IMPRESSORAS)</b>
Voice VLAN: none</pre><ul>${li(1,"O PC2 deveria estar na VLAN 10.")}${li(2,"A porta está na 30: esta é a causa.")}${li(3,"Correção: <code>switchport access vlan 10</code>.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0, resumida.</p>`},
{t:"Um plano para o andar",g:1,html:`<table>${th("VLAN","Nome","Rede","Portas")}${tr(1,"10","USUARIOS","10.10.10.0/24","Fa0/1–20")}${tr(1,"20","VOZ","10.10.20.0/24","Fa0/1–20 (voz)")}${tr(2,"30","IMPRESSORAS","10.10.30.0/24","Fa0/21–22")}${tr(2,"99","GERENCIA","10.10.99.0/24","SVI do switch")}${tr(3,"999","SEM-USO","nenhuma","Fa0/23–24, desligadas")}</table><p class="nota" data-s="4">A VLAN 1 não é usada para nada.</p>`},
{t:"O que acontece se apagar a VLAN",html:`${fig("apagada")}<p class="nota" data-s="4">As VLANs da faixa normal ficam no arquivo <code>vlan.dat</code>. Apagar a startup-config não apaga as VLANs.</p>`},
{t:"Roteiro: pôr a porta na VLAN certa",g:1,html:`<ol>${li(1,"Veja no plano o número, o nome e a rede.")}${li(2,"<code>show vlan brief</code>: a VLAN existe? Se não, crie.")}${li(3,"<code>switchport mode access</code> e <code>switchport access vlan</code>.")}${li(4,"Confira com <code>show interfaces … switchport</code>.")}${li(5,"No PC: o IP é dessa rede? Faça ping no gateway.")}</ol>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"Mudou de mesa e ficou sem rede","A porta nova está em outra VLAN")}${tr(2,"Várias portas pararam juntas","A VLAN delas foi apagada")}${tr(3,"Telefone sem rede, PC com rede","Falta a VLAN de voz")}${tr(4,"A porta não aparece no <code>show vlan brief</code>","Está em trunk, ou a VLAN dela foi apagada")}</table>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"VLAN é segurança.\"","Ela separa. Quem filtra são as regras na camada 3")}${tr(2,"\"Pus a porta na 30, então está tudo pronto.\"","A VLAN pode ter sido criada só com o nome padrão, <code>VLAN0030</code>. Crie antes, com nome")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Dois PCs no mesmo switch, um na VLAN 10 e outro na 30. Eles se falam direto?<p class="resp nota"><b>Não.</b> São domínios de broadcast separados. É preciso rotear.</p></li><li>Qual comando mostra a VLAN de acesso e a de voz de uma porta?<p class="resp nota"><b><code>show interfaces fa0/1 switchport</code></b></p></li><li>Alguém rodou <code>no vlan 30</code>. O que acontece com a Fa0/21, que era da 30?<p class="resp nota"><b>Fica inativa</b>, ainda associada à 30.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>VLAN</b> = um domínio de broadcast lógico.")}${li(2,"<b>Porta de acesso:</b> uma VLAN de dados, sem etiqueta.")}${li(3,"<b>Voz:</b> outra VLAN na mesma porta, com etiqueta.")}${li(4,"<b>Próxima aula:</b> levar várias VLANs por um cabo só, com o trunk.")}</ul><p style="font-size:.78em"><b>Fontes:</b> IEEE 802.1Q; Cisco Catalyst VLAN Configuration Guide; Cisco IOS LAN Switching Command Reference.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 3.1",arquivo:"Aula-3.1-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
