/* Aula do professor — Aula 3.1. Uma seção por slide. Base: Aula 3.1 do curso v2 (cópia de revisão).
   Complementos com citação: Fey e Gauer, Configuração de Roteadores e Switches Cisco Nível Intermediário, 3. ed.,
   p. 184 (modo "vlan database", desaconselhado pelo próprio IOS) e p. 186–187 (remoção com "no vlan"; portas precisam ser reatribuídas).
   Domínio de broadcast (aula 2.5), quadro e etiqueta (aula 2.3) e VLAN de voz/PoE (aulas 1.3 e 2.7) só são retomados. */
window.AULA=[
{t:"Uma rede plana e os seus problemas",html:`
<p>Bem-vindo ao Módulo 3. No Módulo 2 você estudou um switch sozinho, numa rede <b>plana</b>: todas as portas no mesmo domínio de broadcast (aula 2.5). Agora imagine um andar inteiro assim: financeiro, recursos humanos, visitantes e telefones no mesmo switch.</p>
<p>Dois problemas aparecem logo:</p>
<ul><li>um broadcast do computador do financeiro chega ao notebook do visitante, porque o switch inunda o broadcast por todas as portas;</li>
<li>mudar alguém de grupo exige mudar o cabo de switch, porque o grupo é definido pelo equipamento em que a pessoa está ligada.</li></ul>
<p>A VLAN resolve as duas coisas sem comprar mais switches. Ao fim da aula você vai saber explicar o que é uma VLAN, criar VLANs, pôr portas de acesso nelas, configurar a VLAN de voz para telefones IP e conferir tudo com <code>show vlan brief</code> e <code>show interfaces switchport</code>.</p>
<p>Esta aula se relaciona com o tópico 4.5 do CCST e com o 2.2 do CCNA (atributos das portas de borda).</p>`},
{t:"O que é uma VLAN",html:`
<p>VLAN é <b>uma rede local lógica</b> dentro de um ou mais switches. Lógica quer dizer: definida pela configuração, não pelos cabos.</p>
<p>A regra que você precisa guardar é esta: <b>cada VLAN é um domínio de broadcast separado</b>. Um quadro que entra numa porta da VLAN 10 só pode sair por portas da VLAN 10. Na camada 2, ele nunca é entregue em outra VLAN.</p>
<p>Na prática, é como se o switch fosse cortado em vários switches menores, um por VLAN. Daí vêm os quatro ganhos:</p>
<ul><li><b>isolamento:</b> o broadcast fica dentro da VLAN, e os grupos ficam separados;</li>
<li><b>uso eficiente do equipamento:</b> um switch atende vários grupos;</li>
<li><b>mudanças sem recabear:</b> mudar alguém de grupo é mudar a configuração da porta;</li>
<li><b>políticas:</b> para ir de uma VLAN a outra, o tráfego precisa passar pela camada 3, por um roteador ou switch de camada 3 (aula 3.3). É ali que se pode filtrar (Módulo 12).</li></ul>
<p>Uma consequência importante: dois computadores em VLANs diferentes, ligados no mesmo switch, <b>não conversam</b> sem um roteador. Para eles, é como se estivessem em prédios diferentes.</p>`},
{t:"Os números de VLAN",html:`
<p>Cada VLAN tem um número, o VID (o identificador da VLAN), de 12 bits. Doze bits dão 4096 valores, de 0 a 4095, mas nem todos podem ser usados:</p>
<ul><li><b>0 e 4095:</b> reservados pela norma IEEE 802.1Q;</li>
<li><b>1:</b> a VLAN padrão. Todas as portas começam nela, e ela não pode ser apagada;</li>
<li><b>2 a 1001:</b> a faixa normal, a que você mais vai usar;</li>
<li><b>1002 a 1005:</b> reservadas pela Cisco para tecnologias antigas de rede local, o Token Ring e o FDDI (<i>Fiber Distributed Data Interface</i>, uma rede em anel de fibra). Também não podem ser apagadas;</li>
<li><b>1006 a 4094:</b> a faixa estendida.</li></ul>
<p>Por que tanta gente evita a VLAN 1? Porque é nela que tudo começa: portas novas, tráfego de controle de alguns protocolos. Deixar usuários nela mistura coisas que deveriam estar separadas. No Exemplo 3.1.1 você vai ver a decisão de não usar a VLAN 1 para nada.</p>`},
{t:"Funções das VLANs e a porta de acesso",html:`
<p>As VLANs costumam ser classificadas pela função:</p>
<ul><li><b>dados:</b> o tráfego dos usuários;</li>
<li><b>voz:</b> o tráfego dos telefones IP, separado para poder ser priorizado (a priorização é assunto do Módulo 6);</li>
<li><b>gerência:</b> onde ficam os endereços de gerência dos switches, numa SVI (<i>Switched Virtual Interface</i>, a interface virtual de uma VLAN dentro do switch, aula 3.3);</li>
<li><b>nativa:</b> a que trafega sem etiqueta num trunk, assunto da aula 3.2.</li></ul>
<p>Agora o tipo de porta desta aula. A <b>porta de acesso</b> pertence a <b>uma</b> VLAN de dados e envia e recebe quadros <b>sem etiqueta</b>. O computador ligado nela não sabe que existe VLAN: manda um quadro Ethernet comum, como na aula 2.3, e o switch decide a VLAN pela porta em que o quadro entrou.</p>
<p>Guarde o contraste, porque ele volta na próxima aula: a porta de acesso carrega uma VLAN, sem etiqueta; o trunk carrega várias, com etiqueta.</p>`},
{t:"Configurando VLANs e portas",html:`
<p>A configuração tem duas partes: criar as VLANs e associar as portas.</p>
<pre>SW1(config)# vlan 10
SW1(config-vlan)# name USUARIOS
SW1(config-vlan)# vlan 20
SW1(config-vlan)# name VOZ
SW1(config-vlan)# exit
SW1(config)# interface range fa0/1 - 12
SW1(config-if-range)# switchport mode access
SW1(config-if-range)# switchport access vlan 10
SW1(config-if-range)# switchport voice vlan 20</pre>
<ul><li><code>vlan 10</code> cria a VLAN e entra no modo de configuração dela; <code>name USUARIOS</code> dá o nome.</li>
<li><code>interface range fa0/1 - 12</code> configura as 12 portas de uma vez.</li>
<li><code>switchport mode access</code> fixa a porta como acesso. Sem esse comando, a porta pode negociar e virar trunk (aula 3.2).</li>
<li><code>switchport access vlan 10</code> define a VLAN de dados da porta.</li>
<li><code>switchport voice vlan 20</code> define a VLAN de voz, que você vê no próximo slide.</li></ul>
<p><b>Uma sintaxe antiga que ainda aparece.</b> Em livros e equipamentos antigos, as VLANs eram criadas no modo <code>vlan database</code>. O próprio IOS avisa que esse modo está sendo abandonado e recomenda o modo de configuração global, como acima (a mensagem está reproduzida em Fey e Gauer, p. 184).</p>`},
{t:"A VLAN de voz",html:`
<p>Em muitas mesas há uma só tomada de rede. O cabo vai até o telefone IP, e o computador é ligado numa segunda porta, atrás do telefone. Os dois dividem a mesma porta do switch. Como separar os dois tráfegos?</p>
<p>Com a VLAN de voz:</p>
<ul><li>o <b>telefone</b> marca os quadros dele com a etiqueta da VLAN 20;</li>
<li>o <b>computador</b> continua mandando quadros sem etiqueta, que o switch põe na VLAN de dados, a 10.</li></ul>
<p>Como o telefone fica sabendo que deve usar a VLAN 20? O switch avisa, pelo CDP ou pelo LLDP-MED, que você viu na aula 2.7. E a energia do telefone vem pelo próprio cabo, pelo PoE da aula 1.3.</p>
<p>É por isso que, no Exemplo 3.1.1, as portas 1 a 20 têm duas VLANs configuradas: dados e voz. A porta continua sendo de acesso; a VLAN de voz é uma exceção prevista para esse caso.</p>`},
{t:"Verificando",html:`
<p>Dois comandos respondem às perguntas do dia a dia:</p>
<ul><li><code>show vlan brief</code>: lista as VLANs, com número, nome e estado, e as <b>portas de acesso</b> de cada uma. Atenção: as portas em trunk <b>não</b> aparecem aqui. Quem procura uma porta de uplink nessa lista e não acha não deve concluir que ela está sem VLAN.</li>
<li><code>show interfaces fa0/1 switchport</code>: mostra, para uma porta, o modo configurado e o modo em operação, a VLAN de acesso e a de voz.</li></ul>
<p>Um hábito de suporte: quando alguém diz “mudei de mesa e fiquei sem rede”, o primeiro comando é o <code>show interfaces switchport</code> na porta nova. Quase sempre a VLAN de acesso dela não é a do usuário.</p>`},
{t:"O que fica guardado e o que acontece ao apagar",html:`
<p><b>Onde as VLANs ficam.</b> Nos switches Catalyst, as VLANs da faixa normal ficam num arquivo chamado <code>vlan.dat</code>, na memória flash, e <b>não</b> na startup-config que você estudou na aula 1.7. Consequência prática: apagar a startup-config não apaga as VLANs. Para limpar um switch de verdade, é preciso apagar também o <code>vlan.dat</code>.</p>
<p><b>Ao apagar uma VLAN.</b> O comando é <code>no vlan 30</code>. As portas de acesso que estavam nela <b>continuam associadas ao número 30</b> e ficam <b>inativas</b>: não passam tráfego, e o computador não recebe nenhum aviso. Elas precisam ser reatribuídas a outra VLAN, à mão (Fey e Gauer, p. 187, fazem a mesma observação).</p>
<p><b>A porta numa VLAN que não existe.</b> Em muitos modelos, <code>switchport access vlan 30</code> cria a VLAN 30 automaticamente, com o nome padrão <code>VLAN0030</code>, que não diz para que ela serve. Se a VLAN não existir, a porta fica inativa. Por isso a regra é criar sempre a VLAN antes.</p>
<p><b>VTP (além do CCNA).</b> O VTP (<i>VLAN Trunking Protocol</i>), da Cisco, propaga a lista de VLANs entre switches. Mal configurado, já apagou as VLANs de redes inteiras quando um switch com número de revisão maior foi ligado. Muitas redes usam o modo <code>transparent</code> ou <code>off</code> e criam as VLANs em cada switch.</p>`},
{t:"Exemplo 3.1.1 e o trabalho real",html:`
<p>Planejar as VLANs de um andar é uma tabela com número, nome, rede, gateway e portas:</p>
<ul><li>VLAN 10, USUARIOS, 10.10.10.0/24, portas Fa0/1–20;</li>
<li>VLAN 20, VOZ, 10.10.20.0/24, nas mesmas portas, como VLAN de voz;</li>
<li>VLAN 30, IMPRESSORAS, 10.10.30.0/24, portas Fa0/21–22;</li>
<li>VLAN 99, GERENCIA, 10.10.99.0/24, a SVI do switch;</li>
<li>VLAN 999, SEM-USO, sem rede: portas Fa0/23–24, desligadas.</li></ul>
<p>Repare nas decisões. Telefones e computadores dividem a tomada, por isso as portas 1–20 têm dados e voz. As portas sem uso vão para uma VLAN sem gateway e ficam desligadas: quem ligar um cabo ali não alcança nada. A VLAN 1 não é usada para nada.</p>
<p><b>Erros comuns.</b> “VLAN é segurança”: ela separa domínios de broadcast, mas o tráfego entre VLANs só é filtrado se houver regras na camada 3. “O <code>show vlan brief</code> mostra todas as portas”: não mostra as de trunk.</p>
<p><b>No trabalho.</b> No suporte, a VLAN errada é a causa mais comum de “mudei de mesa e parou”. Na rede corporativa, a tabela de VLANs é um dos primeiros documentos pedidos numa auditoria. No datacenter, VLANs separam produção, homologação, armazenamento e gerência.</p>`}];
