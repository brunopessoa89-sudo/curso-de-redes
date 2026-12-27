/* Aula do professor — Aula 3.5. Uma seção por slide. Base: Aula 3.5 da cópia de revisão (v2_revisao/modulo-03.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 233–264 e 267–269 impressas.
   Eleição, custos, desempate e estados do 802.1D (aula 3.4), VLAN e trunk (3.1 e 3.2), DHCP (Módulo 1) só são retomados. */
window.AULA=[
{t:"Dois problemas do STP original",html:`
<p>Na aula 3.4, o STP resolveu o laço. Mas, do jeito que foi criado, ele tem dois problemas sérios para uma rede atual.</p>
<ul><li><b>É lento.</b> Uma porta bloqueada pode levar até 50 segundos para encaminhar. Durante esse tempo, quem dependia daquele caminho fica sem rede.</li>
<li><b>Usa uma árvore só para todas as VLANs.</b> O uplink bloqueado fica parado, sem carregar nada, para todas elas.</li></ul>
<p>Há ainda um terceiro problema, que não é do protocolo, mas das pessoas: qualquer equipamento ligado numa tomada pode mandar BPDUs e mudar a árvore.</p>
<p>Ao fim desta aula, você vai saber descrever os papéis e estados de porta do RSTP, configurar o Rapid PVST+ com a raiz escolhida por VLAN, aplicar PortFast, BPDU guard, root guard e loop guard no lugar certo, e ler o <code>show spanning-tree</code> de um switch real. Tópico 2.5 do CCNA.</p>`},
{t:"RSTP: negociar em vez de esperar",html:`
<p>O <b>RSTP</b> (IEEE 802.1w, incorporado ao 802.1D-2004 e hoje parte do 802.1Q) converge em poucos segundos ou menos. O segredo é trocar a espera pelos temporizadores por uma <b>negociação</b> entre vizinhos (Silvério, p. 248–252).</p>
<p>Veja o que acontece quando um enlace entre dois switches sobe:</p>
<ol><li>o switch do lado designado envia um BPDU com o bit de <b>proposta</b> (<i>proposal</i>);</li>
<li>o vizinho bloqueia por um instante as portas que levam a <b>outros switches</b>. As portas de computador ficam como estão;</li>
<li>o vizinho responde com um <b>acordo</b> (<i>agreement</i>), e a porta passa a encaminhar na hora;</li>
<li>o vizinho repete a mesma troca com os switches abaixo dele.</li></ol>
<p>São poucas mensagens, trocadas em milissegundos, no lugar dos 30 segundos de escuta e aprendizado.</p>
<p>Duas outras mudanças ajudam. No RSTP, <b>todo switch</b> envia o próprio BPDU a cada Hello de 2 s, e não só a raiz. E se três BPDUs seguidos de um vizinho não chegam, cerca de 6 s, o switch conclui que perdeu aquele vizinho, sem esperar os 20 s do Max Age.</p>`},
{t:"Papéis, estados e tipos de enlace",html:`
<p>Os <b>papéis</b> do RSTP refinam os da aula 3.4. A porta bloqueada ganhou dois nomes, conforme o que ela protege:</p>
<ul><li><b>raiz</b> e <b>designada</b>: como antes;</li>
<li><b>alternativa</b> (<code>Altn</code>): um caminho reserva até a raiz. Se a porta raiz cair, ela assume <b>na hora</b>;</li>
<li><b>reserva</b> (<code>Back</code>, de <i>backup</i>): a reserva de uma porta designada <b>no mesmo segmento</b>. Aparece quando o switch recebe o próprio BPDU por outra porta: duas portas dele no mesmo hub, ou um cabo ligado entre elas. Você dificilmente verá uma em produção (Silvério, p. 247 e 259).</li></ul>
<p>Os <b>estados</b> caíram de cinco para três. O <b>descarte</b> (<i>discarding</i>) junta o bloqueio, a escuta e a desativação do 802.1D. Continuam o <b>aprendizado</b> e o <b>encaminhamento</b>.</p>
<p>O <b>tipo de enlace</b> decide se a negociação rápida vale:</p>
<ul><li><b>ponto a ponto</b> (<code>P2p</code>): porta full-duplex entre switches. É onde a proposta e o acordo funcionam;</li>
<li><b>borda</b> (<code>Edge</code>): porta de computador, configurada com <b>PortFast</b>. Vai direto a encaminhamento;</li>
<li><b>compartilhado</b> (<code>Shr</code>): porta half-duplex, com hub no caminho. Não há negociação rápida.</li></ul>
<p>Uma armadilha: uma porta de computador <b>sem</b> PortFast é tratada como enlace para outro switch. O RSTP manda propostas que o computador nunca responde, e a porta só encaminha quando o temporizador expira (Silvério, p. 262).</p>`},
{t:"Rapid PVST+: uma árvore por VLAN",html:`
<p>O <b>Rapid PVST+</b> (<i>Rapid Per-VLAN Spanning Tree Plus</i>, árvore rápida por VLAN) é a implementação da Cisco: <b>uma instância de RSTP para cada VLAN</b>. Cada VLAN tem a própria raiz, os próprios custos e a própria porta bloqueada.</p>
<p>A vantagem aparece na topologia típica de campus. Cada switch de acesso (ASW, de <i>access switch</i>) tem dois uplinks, um para cada switch de distribuição (DSW, de <i>distribution switch</i>). Com uma árvore só, um dos uplinks fica bloqueado para tudo. Com uma árvore por VLAN, dá para dividir:</p>
<ul><li>o DSW1 é a raiz das VLANs 10 e 30, e o DSW2, das VLANs 20 e 99;</li>
<li>no acesso, as VLANs 10 e 30 sobem pelo uplink do DSW1, e as VLANs 20 e 99, pelo do DSW2;</li>
<li>se um uplink cair, o outro assume todas as VLANs.</li></ul>
<p>Uma regra de coerência: o gateway de cada VLAN, com o FHRP do Módulo 7, deve ficar no mesmo switch que é a raiz dela. Senão, o tráfego sobe por um uplink e precisa atravessar entre os dois switches de distribuição para chegar ao gateway.</p>
<p>Nos switches com IOS a partir da versão 15.2(4)E, o Rapid PVST+ já é o padrão. Nas anteriores, o padrão era o PVST+, a versão por VLAN do STP clássico (Silvério, p. 233). Na dúvida, <code>show spanning-tree summary</code> mostra o modo em uso.</p>`},
{t:"Configurar o modo e a raiz",html:`
<p>Três comandos fazem quase todo o trabalho:</p>
<pre>DSW1(config)# spanning-tree mode rapid-pvst
DSW1(config)# spanning-tree vlan 10,30 root primary
DSW1(config)# spanning-tree vlan 20,99 root secondary</pre>
<ul><li><code>root primary</code> ajusta a prioridade para <b>24576</b>. Se já houver uma raiz com prioridade menor, o comando escolhe um número ainda menor, para garantir a vitória.</li>
<li><code>root secondary</code> ajusta para <b>28672</b>. Fica entre a raiz (24576) e o padrão (32768), e por isso assume se a raiz cair.</li>
<li>A forma explícita é <code>spanning-tree vlan 10 priority 24576</code>. A prioridade vai de 0 a 61440 e é sempre <b>múltiplo de 4096</b>.</li></ul>
<p>Um detalhe que confunde na hora de conferir: nem <code>primary</code> nem <code>secondary</code> ficam gravados com esse nome. O IOS calcula o número e grava <code>spanning-tree vlan 10 priority 24576</code>. A saída do <code>show</code> também não diz “secundária”: o switch secundário só aparece com 28682 na VLAN 10 (Silvério, p. 238–241).</p>
<p>Por que 28682, e não 28672? É o <i>extended system ID</i> (identificador estendido do sistema), da aula 3.4: o IOS soma o número da VLAN à prioridade. A saída mostra as duas partes: <code>Priority 28682 (priority 28672 sys-id-ext 10)</code>.</p>`},
{t:"PortFast e BPDU guard: as portas de usuário",html:`
<p>Na porta de um computador não há laço possível: do outro lado não há switch. Então não faz sentido esperar.</p>
<p>O <b>PortFast</b> (<code>spanning-tree portfast</code>) põe a porta direto em encaminhamento. O efeito prático: o computador recebe o endereço do DHCP logo ao ligar. Sem PortFast, o DHCP pode desistir antes de a porta encaminhar, e o chamado chega ao suporte como “o computador demora para pegar IP”.</p>
<p>O PortFast tem um segundo benefício, menos lembrado. Sem ele, cada computador ligado ou desligado faz o switch enviar um <b>TCN</b> (<i>Topology Change Notification</i>, aviso de mudança de topologia), e os switches limpam parte da tabela MAC. Com PortFast, a porta não gera TCN (Silvério, p. 267–269).</p>
<p>Ao configurar, o IOS avisa: o PortFast é só para portas com <b>um único host</b>, e só tem efeito fora do modo trunk.</p>
<p>Mas e se alguém ligar um switch nessa tomada? Para isso existe o <b>BPDU guard</b> (<code>spanning-tree bpduguard enable</code>). Se chegar <b>qualquer</b> BPDU na porta, ela é desligada e fica em estado <b>err-disabled</b>, desativada por erro. O log registra <code>%SPANTREE-2-BLOCK_BPDUGUARD</code>.</p>
<p>Os dois andam juntos, e existem formas globais: <code>spanning-tree portfast default</code> vale para todas as portas de acesso, e <code>spanning-tree portfast bpduguard default</code>, para todas as que estão com PortFast.</p>`},
{t:"Root guard e loop guard: as portas entre switches",html:`
<p>Entre switches, os BPDUs são esperados. O root guard vigia <b>que tipo</b> de BPDU chega; o loop guard, se eles <b>continuam chegando</b>.</p>
<p><b>Root guard</b> (<code>spanning-tree guard root</code>). Vai nas portas da distribuição <b>voltadas para o acesso</b>. Lá embaixo nunca deveria estar a raiz. Se chegar por ali um BPDU melhor que o da raiz atual, de uma raiz “intrusa”, a porta é bloqueada no estado <i>root-inconsistent</i> enquanto esses BPDUs chegarem. Quando param, a porta volta sozinha.</p>
<p><b>Loop guard</b> (<code>spanning-tree guard loop</code>). Vai nas portas <b>raiz e alternativas</b> entre switches. Ele cobre uma falha traiçoeira: a fibra que perde um dos sentidos (Módulo 2, Exercício 18). A porta alternativa deixa de receber BPDUs. Pelo STP, ela concluiria que é designada e passaria a encaminhar, mas o outro sentido continua funcionando, e o laço se forma. Com loop guard, a porta fica bloqueada no estado <i>loop-inconsistent</i>.</p>
<p>A Cisco tem ainda o <b>UDLD</b> (<i>UniDirectional Link Detection</i>, detecção de enlace unidirecional). Ele detecta o enlace de um sentido só diretamente, na camada 2, sem depender do STP.</p>
<p>Repare na diferença de comportamento. O BPDU guard <b>desliga</b> a porta, que precisa de intervenção. O root guard e o loop guard só <b>bloqueiam</b>, e a porta se recupera quando a condição some.</p>`},
{t:"err-disabled e a leitura do show",html:`
<p><b>Recuperar uma porta em err-disabled</b>:</p>
<ol><li>encontre e remova a causa, por exemplo o switch ligado na tomada;</li>
<li>dê <code>shutdown</code> e <code>no shutdown</code> na porta;</li>
<li>se quiser, configure <code>errdisable recovery cause bpduguard</code> com um intervalo, para a reativação automática. Se a causa continuar, a porta volta a cair.</li></ol>
<p>A ordem importa. Reativar a porta sem tirar o equipamento só faz ela cair de novo.</p>
<p><b>Leitura do <code>show spanning-tree</code></b> (Exemplo 3.5.1). Na raiz, a saída mostra <code>protocol rstp</code>, <code>This bridge is the root</code> e todas as portas como <code>Desg FWD</code>. Num switch de acesso, aparece uma porta <code>Root FWD</code> para a raiz, uma <code>Altn BLK</code> para o outro switch de distribuição e as portas de computador como <code>Desg FWD … P2p Edge</code>.</p>
<p>Três marcas no fim da linha merecem atenção:</p>
<ul><li><code>Edge</code>: a porta tem PortFast;</li>
<li><code>Shr</code>: o enlace é compartilhado;</li>
<li><code>Peer(STP)</code>: o vizinho roda o STP clássico. A rede funciona, mas sem a convergência rápida naquele enlace (Silvério, p. 253 e 264).</li></ul>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Erros comuns.</b></p>
<ul><li><b>PortFast numa porta entre switches.</b> A porta encaminha antes de o STP avaliar, e pode haver um laço momentâneo. PortFast é para computadores.</li>
<li><b>“BPDU filter é igual ao BPDU guard.”</b> Não é. O filtro, configurado na interface, não envia BPDUs e <b>ignora</b> os que chegam. Com ele, um laço não é detectado. É desaconselhado em portas de usuário.</li>
<li><b>Root guard na porta raiz.</b> Os BPDUs da raiz legítima chegam justamente por ali, e a porta seria bloqueada. O root guard vai nas portas designadas voltadas para baixo.</li></ul>
<p><b>No trabalho.</b></p>
<ul><li><b>Suporte:</b> “o computador demora para pegar IP ao ligar” pode ser uma porta sem PortFast.</li>
<li><b>Campus:</b> PortFast e BPDU guard em todas as portas de usuário fazem parte do padrão de configuração do acesso.</li>
<li><b>NOC:</b> uma porta em err-disabled por BPDU guard é registrada como incidente de segurança leve. Alguém ligou um equipamento não autorizado.</li></ul>`}];
