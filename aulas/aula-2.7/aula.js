/* Aula do professor — Aula 2.7. Uma seção por slide. Base: Aula 2.7 do curso v2.
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301 (p. 214–218 impressas): TLVs e códigos de capacidade do LLDP.
   Duplex (Aula 2.6), multicast e EtherType (Aulas 2.3 e 2.4) só são retomados. */
window.AULA=[
{t:"O diagrama está certo?",html:`
<p>Imagine que você acabou de assumir a rede de uma filial. O diagrama diz que o SW1 liga no SW2 pela porta Gi0/1. Está certo? Ir ao rack seguir o cabo leva tempo e nem sempre é possível. Dois protocolos respondem a essa pergunta em segundos, de dentro do próprio equipamento:</p>
<ul><li><b>CDP</b> (<i>Cisco Discovery Protocol</i>, protocolo de descoberta da Cisco);</li>
<li><b>LLDP</b> (<i>Link Layer Discovery Protocol</i>, protocolo de descoberta da camada de enlace).</li></ul>
<p>Documentação desatualizada é uma das maiores causas de demora no troubleshooting. Com esses protocolos, você confere a topologia real em minutos.</p>
<p>Ao final, você vai conseguir explicar o que eles anunciam e como, ativá-los, desativá-los e consultá-los no IOS, usá-los para validar a documentação e decidir onde desativá-los por segurança.</p>`},
{t:"O que fazem",html:`
<p>A ideia é simples. Cada equipamento envia periodicamente, por <b>cada porta</b>, uma mensagem de <b>camada 2</b> contando quem ele é: nome, porta por onde a mensagem saiu, modelo, capacidades (se é switch, roteador, telefone) e endereço de gerência.</p>
<p>O vizinho que recebe guarda essas informações por um tempo, o <b>holdtime</b> (tempo de retenção). Se novas mensagens pararem de chegar, a entrada vence e some.</p>
<p>Um detalhe decisivo: quem entende o protocolo <b>não repassa</b> a mensagem além do vizinho direto. (Um switch que não conhece o CDP pode repassá-lo, como faz com outros multicasts.) Por isso, cada equipamento conhece só quem está ligado a ele, e é justamente isso que permite comparar porta a porta com o diagrama.</p>`},
{t:"CDP × LLDP",html:`
<p>Os dois fazem o mesmo trabalho, com diferenças importantes:</p>
<ul><li><b>Padrão:</b> o CDP é proprietário da Cisco e só existe em equipamentos dela. O LLDP é o padrão aberto IEEE 802.1AB, entendido por equipamentos de vários fabricantes.</li>
<li><b>Destino da mensagem:</b> ambos usam um endereço multicast reservado (aula 2.4). O CDP usa <code>01:00:0c:cc:cc:cc</code>; o LLDP usa <code>01:80:c2:00:00:0e</code>, com o EtherType 0x88CC que você viu na aula 2.3.</li>
<li><b>Tempos padrão no IOS:</b> o CDP envia a cada 60 s e o vizinho guarda por 180 s. O LLDP envia a cada 30 s e o vizinho guarda por 120 s.</li>
<li><b>Estado padrão:</b> o CDP vem <b>ativo</b>. O LLDP, em muitos equipamentos, fica <b>inativo</b> até o comando <code>lldp run</code>.</li></ul>
<p>Como o LLDP organiza as informações? Em blocos chamados <b>TLV</b> (<i>type, length, value</i>: tipo, comprimento e valor). Cada TLV carrega um dado: o nome do sistema, a descrição da porta, a descrição do sistema, as capacidades, o endereço de gerência. É assim que o LLDP consegue transportar até a <code>description</code> configurada na porta do vizinho (Silvério, <i>Guia Definitivo CCNA 200-301</i>, p. 216–218).</p>
<p><b>Telefonia.</b> Telefones IP usam esses protocolos para descobrir a <b>VLAN de voz</b>. VLAN (<i>Virtual LAN</i>, rede local virtual) é uma divisão lógica do switch, assunto do Módulo 3. Eles também usam os protocolos para negociar a energia do PoE (aula 1.3). Na Cisco, isso vai no próprio CDP. No mundo multifabricante, vai no <b>LLDP-MED</b> (<i>Media Endpoint Discovery</i>, descoberta de terminais de mídia), definido pela norma ANSI/TIA-1057, que também informa a localização do aparelho.</p>`},
{t:"Comandos",html:`
<p><b>CDP:</b></p>
<ul><li><code>show cdp neighbors</code>: lista os vizinhos com nome, porta local, validade restante, capacidades, modelo e porta remota.</li>
<li><code>show cdp neighbors detail</code>: inclui o endereço IP de gerência e a versão do software do vizinho.</li>
<li><code>show cdp entry SW2</code>: o detalhe de um vizinho só.</li>
<li><code>show cdp interface</code>: em que portas o CDP está ativo.</li>
<li><code>cdp run</code> / <code>no cdp run</code>: liga ou desliga no equipamento todo (configuração global).</li>
<li><code>cdp enable</code> / <code>no cdp enable</code>: liga ou desliga numa porta (configuração de interface).</li></ul>
<p><b>LLDP:</b></p>
<ul><li><code>lldp run</code> / <code>no lldp run</code>: liga ou desliga no equipamento todo.</li>
<li><code>lldp transmit</code> e <code>lldp receive</code>: ligam o envio e a recepção numa porta; com <code>no</code> na frente, desligam. Repare que o LLDP separa os dois sentidos, e o CDP não.</li>
<li><code>show lldp neighbors</code> e <code>show lldp neighbors detail</code>: os vizinhos e o detalhe, com gerência e descrição do sistema.</li></ul>
<p>Atenção a uma diferença de leitura: os códigos de capacidade não são iguais. No CDP, um switch aparece como <b>S</b>; no LLDP, aparece como <b>B</b> (<i>Bridge</i>), e o <b>S</b> do LLDP significa <i>Station</i>, uma estação. Telefone é <b>P</b> no CDP e <b>T</b> no LLDP (legendas reproduzidas em Silvério, p. 215 e 217).</p>`},
{t:"Validar a documentação",html:`
<p>É o uso mais importante da aula, e é um tópico do CCNA (2.3). O procedimento tem quatro passos:</p>
<ol><li>Em cada equipamento, rode <code>show cdp neighbors</code> (ou <code>show lldp neighbors</code>).</li>
<li>Para cada linha, compare <b>porta local → vizinho → porta remota</b> com o diagrama e a planilha de cabos.</li>
<li>Registre as divergências: cabo em outra porta, equipamento com outro nome, enlace que existe mas não está documentado, enlace documentado que não existe.</li>
<li>Corrija a documentação, ou o cabo, conforme o que estiver certo.</li></ol>
<p>O último passo exige uma decisão, não só uma correção: o que vale, o projeto ou a instalação atual? Você vai praticar isso no Exemplo 2.7.2.</p>`},
{t:"Diagnóstico e segurança",html:`
<p><b>Diagnóstico.</b> O CDP ajuda em dois problemas físicos:</p>
<ul><li><b>Duplex incompatível:</b> o CDP compara o duplex que o vizinho anuncia com o local e registra <code>%CDP-4-DUPLEX_MISMATCH</code> no log. É a confirmação do diagnóstico pelos contadores da aula 2.6.</li>
<li><b>Enlace com um só sentido funcionando:</b> se SW1 vê SW2 mas SW2 não vê SW1, confira primeiro a configuração do protocolo nas duas portas. Se estiver certa, as mensagens podem estar passando num sentido só, o que é comum em fibra com uma fibra para cada sentido.</li></ul>
<p><b>Segurança.</b> As mensagens trazem modelo, versão do software e endereço de gerência: exatamente o que um atacante precisa para escolher uma vulnerabilidade conhecida. As boas práticas:</p>
<ul><li><b>desativar</b> nas portas voltadas para redes não confiáveis: Internet, clientes, visitantes;</li>
<li><b>avaliar</b> a desativação nas portas de usuário, mantendo onde é útil, como nas de telefones IP;</li>
<li><b>manter</b> nas portas entre equipamentos da infraestrutura.</li></ul>`},
{t:"Erros comuns de interpretação",html:`
<ul><li><b>“Não aparece no CDP, então não está ligado.”</b> O vizinho pode não ser Cisco (use o LLDP), pode estar com o protocolo desligado, ou a mensagem pode estar sendo filtrada.</li>
<li><b>“O CDP mostra todos os equipamentos da rede.”</b> Mostra só os <b>vizinhos diretos</b>. Para mapear a rede, vá de equipamento em equipamento.</li>
<li><b>“A coluna Local Intrfce é a porta do vizinho.”</b> É a porta <b>local</b>. A do vizinho está em <b>Port ID</b>. Esse é o erro que mais gera documentação errada.</li></ul>`},
{t:"Exemplos 2.7.1 e 2.7.2",html:`
<p><b>Lendo o show cdp neighbors do SW1.</b> A linha do SW2 tem Local Intrfce <code>Gig 0/1</code> e Port ID <code>Gig 0/2</code>: o SW1 sai pela Gi0/1 e chega na Gi0/2 do SW2. O Holdtme 152 diz que faltam 152 s para a entrada vencer, se não chegar nova mensagem. Há também um roteador, R1, na Gi0/2, e um telefone IP na Fa0/5.</p>
<p><b>Validando.</b> Compare com a documentação:</p>
<ul><li>“SW1 Gi0/1 ↔ SW2 Gi0/1”: o CDP mostra Gi0/2 do lado do SW2. <b>Divergente</b>: ou a porta remota está errada no documento, ou o cabo está na porta errada.</li>
<li>“SW1 Gi0/2 ↔ R1 G0/0”: <b>confere</b>.</li>
<li>O telefone na Fa0/5 não estava no documento: <b>faltando</b>.</li></ul>
<p><b>Decisão:</b> se o projeto previa a SW2 Gi0/1, corrija o cabo numa janela de manutenção; se a ligação atual é a desejada, corrija o documento. Em qualquer caso, registre.</p>`},
{t:"Exemplo 2.7.3 e campo",html:`
<p>Numa porta de borda, ligada a um cliente externo, a configuração fica assim:</p>
<pre>SW1(config)# lldp run
SW1(config)# interface fa0/10
SW1(config-if)# description CLIENTE-EXTERNO
SW1(config-if)# no cdp enable
SW1(config-if)# no lldp transmit
SW1(config-if)# no lldp receive</pre>
<p>O <code>lldp run</code> liga o LLDP no switch inteiro, para conversar com equipamentos de outros fabricantes. Já na Fa0/10, ligada a uma rede não confiável, os dois protocolos ficam desligados.</p>
<p>No trabalho:</p>
<ul><li><b>Implantação e campo:</b> depois de cabear um rack, o técnico roda <code>show cdp neighbors</code> e compara com o diagrama antes de liberar a ligação.</li>
<li><b>NOC:</b> ferramentas de inventário e de mapeamento leem as tabelas CDP e LLDP pelo SNMP (<i>Simple Network Management Protocol</i>, protocolo simples de gerência de rede, aula 10.7) e desenham a topologia automaticamente (Módulo 13).</li>
<li><b>Provedor:</b> nas portas que ligam clientes, o CDP e o LLDP ficam desligados por padrão de segurança.</li></ul>`}];
