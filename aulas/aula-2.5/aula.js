/* Aula do professor — Aula 2.5. Uma seção por slide. Conteúdo baseado só na Aula 2.5 do curso v2.
   Colisão e full-duplex (Aula 2.2) e o FCS (Aula 2.1) só são citados. */
window.AULA=[
{t:"Um switch decide sozinho",html:`
<p>Na aula anterior, o MAC de destino foi descoberto pelo ARP e escrito no quadro. Agora o quadro chega ao switch, e uma pergunta aparece: <b>por qual porta ele deve sair?</b></p>
<p>O switch responde sozinho, sem nenhuma configuração. Nesta aula você vai ver como ele faz isso e onde essa simplicidade vira risco.</p>
<p>Há também um motivo bem prático: localizar um equipamento (“em que porta está o MAC tal?”) é uma das tarefas mais frequentes em suporte e NOC, e ela é feita justamente pela tabela MAC.</p>
<p>Ao final, você vai conseguir explicar o aprendizado e a tabela MAC, prever o que o switch faz com cada quadro, diferenciar os domínios de colisão e de broadcast, comparar os métodos de comutação e consultar a tabela no IOS.</p>`},
{t:"Como o switch processa um quadro",html:`
<p>A <b>tabela MAC</b>, também chamada tabela CAM (<i>Content-Addressable Memory</i>, memória endereçável pelo conteúdo), associa cada MAC a uma porta (e a uma VLAN, assunto do Módulo 3). Para cada quadro que chega, o switch faz três coisas.</p>
<p><b>1. Aprende.</b> Registra o <b>MAC de origem</b> na porta por onde o quadro entrou. Faz sentido: se um quadro de A chegou pela porta 1, A está atrás da porta 1. Se a entrada já existia, o tempo é renovado.</p>
<p><b>2. Procura o MAC de destino</b> na tabela:</p>
<ul><li><b>encontrado em outra porta:</b> envia só por ela, ou seja, <b>encaminha</b>;</li>
<li><b>encontrado na mesma porta de entrada:</b> descarta, ou seja, <b>filtra</b>. O destino está do mesmo lado de onde o quadro veio;</li>
<li><b>não encontrado</b>, ou destino <b>broadcast</b>: envia por todas as portas menos a de entrada, ou seja, <b>inunda</b>.</li></ul>
<p><b>3. Envelhece as entradas.</b> Uma entrada que não é renovada some depois do tempo de validade, <b>300 s</b> por padrão no IOS. Assim a tabela acompanha equipamentos que foram desligados ou mudaram de lugar.</p>`},
{t:"Domínios",html:`
<p>Dois conceitos que caem em toda prova e ajudam a desenhar redes.</p>
<p><b>Domínio de colisão:</b> a região onde dois quadros podem colidir. No switch, <b>cada porta é um domínio</b>. Um hub não divide nada: todos os equipamentos ligados a ele disputam o mesmo meio, como no barramento da aula 2.2.</p>
<p><b>Domínio de broadcast:</b> até onde chega um broadcast. Quem divide é o <b>roteador</b> (e a VLAN, no Módulo 3). O switch <b>não</b> divide: como você acabou de ver, ele inunda os broadcasts por todas as portas.</p>
<p>Na hora de contar, pergunte para cada equipamento: ele separa colisões? Ele para broadcasts?</p>`},
{t:"Switch × roteador",html:`
<p>Vale comparar os dois lado a lado:</p>
<ul><li><b>Decide por:</b> o switch olha o MAC de destino; o roteador, o IP de destino.</li>
<li><b>Configuração mínima:</b> o switch funciona sem configurar; o roteador precisa de endereços e rotas.</li>
<li><b>Broadcast:</b> o switch repassa a todos; o roteador não repassa e, por isso, isola domínios.</li>
<li><b>Caminhos redundantes:</b> entre switches, eles formam laços e exigem o STP (Módulo 3); o roteador simplesmente usa o melhor caminho da tabela de rotas.</li></ul>
<p>Repare na última linha: a mesma inundação que faz o switch funcionar sem configuração é o que torna os laços perigosos.</p>`},
{t:"Métodos de comutação",html:`
<p>Os switches diferem no momento em que começam a enviar o quadro:</p>
<ul><li><b>Armazenar e repassar</b> (<i>store-and-forward</i>): espera o quadro inteiro e confere o FCS. Não propaga quadros corrompidos, mas soma um atraso igual ao tempo de receber o quadro.</li>
<li><b>Corte direto</b> (<i>cut-through</i>): começa assim que lê o MAC de destino. Tem o menor atraso, mas propaga quadros com erro, que o próximo equipamento descarta.</li>
<li><b>Livre de fragmentos</b> (<i>fragment-free</i>): espera os primeiros 64 bytes, o suficiente para não propagar fragmentos de colisão. É uma variante intermediária, hoje rara.</li></ul>
<p>O método depende do modelo, e quem diz é o datasheet. Os switches de acesso de campus costumam usar armazenar e repassar; switches de datacenter de baixa latência oferecem corte direto.</p>`},
{t:"Entradas estáticas e riscos",html:`
<p><b>Entradas estáticas.</b> Um MAC pode ser fixado numa porta. A entrada não envelhece e não se move. É útil para equipamentos críticos, mas exige manutenção manual: se o equipamento trocar de placa ou de porta, alguém precisa atualizar.</p>
<p><b>Risco: inundação da tabela MAC.</b> A tabela tem tamanho limitado. Um atacante que gera milhares de MACs falsos a enche, e o switch, sem espaço para aprender os equipamentos legítimos, passa a <b>inundar</b> o tráfego deles. Resultado: o tráfego chega a todas as portas, inclusive à do atacante, e fica exposto.</p>
<p>A defesa, o <i>port security</i>, está no Módulo 12.</p>`},
{t:"Erros comuns de interpretação",html:`
<ul><li><b>“O switch aprende pelo destino.”</b> Aprende pela <b>origem</b>. O destino é só consultado.</li>
<li><b>“Muitos MACs numa porta é ataque.”</b> Numa porta de uplink para outro switch é normal: todos os equipamentos atrás dele aparecem ali. Numa porta de usuário, merece investigação: pode ser um switch não autorizado, uma máquina com várias máquinas virtuais ou um ataque.</li>
<li><b>“Inundar é erro.”</b> A inundação de destinos desconhecidos é o funcionamento normal. Ela para assim que o destino responde e é aprendido.</li></ul>`},
{t:"Exemplos 2.5.1 e 2.5.2",html:`
<p><b>Aprendizado automático.</b> Tabela vazia; A na porta 1, B na 2 e C na 3.</p>
<ol><li><b>A → B:</b> o switch aprende A na porta 1. B é desconhecido: inunda as portas 2 e 3.</li>
<li><b>B → A:</b> aprende B na porta 2. A já é conhecido: envia só pela porta 1.</li>
<li><b>C → broadcast:</b> aprende C na porta 3 e inunda as portas 1 e 2.</li>
<li><b>A → C:</b> renova A e envia só pela porta 3.</li></ol>
<p>Em quatro quadros a tabela ficou completa, sem ninguém configurar nada.</p>
<p><b>Atraso de armazenar e repassar.</b> Um quadro de 1518 B atravessa 3 switches a 1 Gb/s. Cada switch espera o quadro inteiro: 1518 × 8 ÷ 10⁹ = <b>12,144 µs</b>. Nos 3, <b>36,4 µs</b>, sem contar filas. A 10 Gb/s, <b>3,64 µs</b> no total.</p>
<p>Em redes de campus, essa parcela (dezenas de microssegundos) é pequena para a maioria das aplicações, que trabalham com milissegundos. Em datacenters com aplicações sensíveis a microssegundos, ela pesa na escolha do equipamento.</p>`},
{t:"Exemplo 2.5.3 e campo",html:`
<p>No IOS, <code>show mac address-table dynamic</code> mostra só as entradas aprendidas, com a VLAN, o MAC, o tipo e a porta. Variações úteis:</p>
<ul><li><code>… address &lt;mac&gt;</code>: onde está um MAC;</li><li><code>… interface fa0/1</code>: que MACs estão numa porta;</li><li><code>… aging-time</code>: o tempo de validade;</li><li><code>clear mac address-table dynamic</code>: apaga as entradas aprendidas;</li><li><code>mac address-table static … vlan 1 interface fa0/5</code>: cria uma entrada estática, no modo de configuração global.</li></ul>
<p>Em versões antigas do IOS, o comando é escrito com hífen: <code>show mac-address-table</code>.</p>
<p><b>No suporte:</b> para achar onde um equipamento está ligado, pegue o MAC dele (pela tabela ARP do gateway, da aula anterior, ou pela etiqueta) e procure na tabela MAC. Se a porta for um uplink, siga para o próximo switch, com o CDP ou o LLDP (aula 2.7), e repita.</p>
<p><b>No NOC:</b> um MAC que “pula” entre duas portas, com mensagens de <i>MAC flapping</i> no log, costuma indicar um laço de camada 2 (Módulo 3).</p>`}];
