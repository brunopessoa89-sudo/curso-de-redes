/* Slides da Aula 3.5. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Cinquenta segundos é muito",g:1,html:`<p class="nota">O STP clássico pode deixar usuários quase um minuto sem rede. E usa um uplink só para todas as VLANs. Dá para melhorar as duas coisas.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar por que o RSTP é rápido;")}${li(1,"configurar o Rapid PVST+ e a raiz por VLAN;")}${li(2,"usar PortFast, BPDU guard, root guard e loop guard;")}${li(2,"ler o que o switch mostra.")}</ul><p>Antes: aula 3.4. Exame: CCNA v2.0 2.5.</p>`},
{t:"Negociar em vez de esperar",html:`${fig("proposta")}`},
{t:"Uma comparação: o semáforo e o aceno",g:1,html:`<table>${th("STP clássico","RSTP")}${tr(1,"Semáforo de tempo fixo","Dois motoristas se olham")}${tr(1,"Espera mesmo sem carros","Um acena, o outro responde")}</table><p class="nota" data-s="2"><b>O limite:</b> o aceno só funciona se os dois lados entendem. Com vizinho antigo, ou com um PC sem PortFast, volta a espera.</p>`},
{t:"Papéis e estados",g:1,html:`<table>${th("Papel","Na tela","O que é")}${tr(1,"Raiz","<code>Root</code>","Melhor caminho até a raiz")}${tr(1,"Designada","<code>Desg</code>","Atende o enlace")}${tr(2,"Alternativa","<code>Altn</code>","Reserva até a raiz")}${tr(3,"Reserva","<code>Back</code>","Rara: duas portas do switch no mesmo segmento")}</table><p class="nota" data-s="4">São três estados: <b>descarte</b> (<code>BLK</code>), <b>aprendizado</b> (<code>LRN</code>) e <b>encaminhamento</b> (<code>FWD</code>).</p>`},
{t:"Uma árvore para cada VLAN",html:`${fig("porvlan")}`},
{t:"Configurar o modo e a raiz",g:1,html:`<pre>DSW1(config)# <b>spanning-tree mode rapid-pvst</b>
DSW1(config)# spanning-tree vlan 10,30 <b>root primary</b>
DSW1(config)# spanning-tree vlan 20,99 <b>root secondary</b></pre><table>${th("Comando","Prioridade","Na VLAN 10 aparece")}${tr(1,"<code>root primary</code>","24576","24586")}${tr(2,"<code>root secondary</code>","28672","28682")}${tr(3,"(padrão)","32768","32778")}</table><p class="nota" data-s="4">O switch soma o número da VLAN. A saída não diz "secundária": mostra só o número.</p>`},
{t:"Um cabo cai",html:`${fig("queda")}`},
{t:"O que o SW2 mostrou",g:1,html:`<pre>SW2# show spanning-tree vlan 10
  Spanning tree enabled protocol <b>rstp</b>
  Root ID    Priority    <b>24586</b>
             Cost        <b>8</b>
             Port        26(GigabitEthernet0/2)
  Bridge ID  Priority    28682  (priority 28672 sys-id-ext 10)
Interface   Role Sts Cost  Prio.Nbr Type
Gi0/2       <b>Root FWD</b> 4     128.26   P2p</pre><ul>${li(1,"<code>rstp</code>: o modo rápido está em uso.")}${li(2,"Custo 8 = 4 até o SW3 + 4 até o SW1.")}</ul><p style="font-size:.8em">Saída real do Packet Tracer 9.2.0 (Lab 3.3), resumida.</p>`},
{t:"Cada proteção no seu lugar",html:`${fig("protecoes")}`},
{t:"Portas de computador",g:1,html:`<pre>SW1(config-if)# <b>spanning-tree portfast</b>
SW1(config-if)# <b>spanning-tree bpduguard enable</b></pre><table>${th("Situação","Resultado")}${tr(1,"Sem PortFast","A porta espera cerca de 30 s; o DHCP pode desistir")}${tr(2,"Com PortFast","Encaminha assim que o PC liga")}${tr(3,"Com BPDU guard, chega um BPDU","A porta é desligada: <code>err-disabled</code>")}</table>`},
{t:"Entre switches",g:1,html:`<table>${th("","Root guard","Loop guard")}${tr(1,"Protege de","Um switch de baixo virar raiz","BPDUs que param de chegar")}${tr(2,"Onde vai","Na distribuição, para baixo","Nas portas raiz e alternativas")}${tr(3,"Na tela","<code>ROOT_Inc</code>","<code>LOOP_Inc</code>")}${tr(4,"Volta sozinha?","Sim","Sim")}</table><p class="nota" data-s="4">O BPDU guard é diferente: desliga a porta, e alguém precisa reativá-la.</p>`},
{t:"O BPDU guard em ação",g:1,html:`<pre>%SPANTREE-2-BLOCK_BPDUGUARD: Received BPDU on port
FastEthernet0/1 with BPDU Guard enabled. Disabling port.</pre><ol>${li(1,"Um switch extra foi ligado na tomada: a porta caiu.")}${li(2,"Reativar com ele ainda ligado: a porta caiu de novo.")}${li(3,"Tirar o equipamento e reativar: a porta voltou.")}</ol><p class="nota" data-s="4">Primeiro a causa. Depois, <code>shutdown</code> e <code>no shutdown</code>.</p><p style="font-size:.8em">Mensagem e comportamento reais do Packet Tracer 9.0.1 (Lab 3.3).</p>`},
{t:"Roteiro: preparar o STP",g:1,html:`<ol>${li(1,"Escolha a raiz e a secundária de cada VLAN.")}${li(2,"Ligue o <code>rapid-pvst</code> em todos os switches.")}${li(3,"PortFast e BPDU guard nos PCs; root guard para baixo; loop guard nos uplinks.")}${li(4,"Confira a raiz e a porta bloqueada.")}${li(5,"Desligue um uplink com um ping aberto e conte as perdas.")}</ol>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Sintoma","Causa provável")}${tr(1,"O PC demora para pegar IP","Porta sem PortFast")}${tr(2,"Porta de usuário em <code>err-disabled</code>","Ligaram um switch ali")}${tr(3,"A raiz mudou sozinha","Entrou um switch com Bridge ID menor")}${tr(4,"Um uplink nunca leva tráfego","Todas as VLANs têm a mesma raiz")}</table>`},
{t:"Dois erros comuns",g:1,html:`<table>${th("Frase","Por que está errada")}${tr(1,"\"PortFast em tudo deixa a rede rápida.\"","Entre switches, pode criar um laço momentâneo")}${tr(2,"\"BPDU filter é igual ao BPDU guard.\"","O filtro ignora os BPDUs: o laço passa sem ser visto")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Na VLAN 20, que número aparece depois de <code>root primary</code>, se não houver raiz menor?<p class="resp nota"><b>24596</b> (24576 + 20).</p></li><li>Que proteção vai na porta da distribuição que desce para o acesso?<p class="resp nota"><b>Root guard.</b></p></li><li>A porta está em <code>err-disabled</code> por BPDU guard. Qual é o primeiro passo?<p class="resp nota"><b>Retirar o equipamento</b> que envia BPDUs.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>RSTP:</b> proposta e acordo, sem esperar os temporizadores.")}${li(2,"<b>Rapid PVST+:</b> uma árvore por VLAN, e os dois uplinks trabalham.")}${li(3,"<b>PC:</b> PortFast e BPDU guard. <b>Entre switches:</b> root guard e loop guard.")}${li(4,"<b>Próxima aula:</b> juntar vários cabos em um só, com EtherChannel.")}</ul><p style="font-size:.78em"><b>Fontes:</b> IEEE 802.1D-2004 e 802.1Q; Cisco Catalyst, Configuring Optional Spanning-Tree Features; Silvério, p. 233–269.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 3.5",arquivo:"Aula-3.5-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
