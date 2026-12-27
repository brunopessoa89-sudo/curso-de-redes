/* Aula do professor — Aula 4.1. Uma seção por slide. Base: Aula 4.1 da cópia de revisão (v2_revisao/modulo-04.md).
   Complementos com citação: Kurose e Ross, seção 4.3.1 (pp. 435–439), já na aula; Silvério, Guia Definitivo CCNA 200-301, p. 470 impressa.
   Os três planos com o de gerência e a tabela de repasse em hardware ficam para a aula 6.1; aqui só a remissão. */
window.AULA=[
{t:"O que o roteador faz com um pacote",html:`
<p>Até o Módulo 3, o tráfego ficou dentro de redes locais: switches leem endereços MAC e entregam quadros no mesmo enlace. Agora o pacote precisa atravessar redes diferentes, e quem faz isso é o <b>roteador</b>.</p>
<p>O roteador faz uma coisa simples, milhões de vezes por segundo: lê o <b>endereço IP de destino</b> do pacote, consulta uma tabela e escolhe por onde mandar. IP é o <i>Internet Protocol</i>, protocolo da Internet; o IPv4 é a versão 4, com endereços de 32 bits.</p>
<p>Ao fim desta aula, você vai saber separar as duas funções da camada de rede, o <b>repasse</b> e o <b>roteamento</b>, explicar o que significa "melhor esforço" e ler os campos do cabeçalho IPv4, sabendo quais mudam a cada salto. Tópicos CCST 1.1 e CCNA v2.0 3.1.</p>`},
{t:"Repasse e roteamento",html:`
<p>Parecem a mesma coisa, mas são duas funções diferentes:</p>
<ul><li><b>Repasse</b> (<i>forwarding</i>): mover <b>um</b> pacote da interface de entrada para a de saída, consultando a tabela. É local, acontece em cada roteador, para cada pacote, em nanossegundos a microssegundos, muitas vezes em hardware. É o <b>plano de dados</b>.</li>
<li><b>Roteamento</b> (<i>routing</i>): calcular os caminhos e preencher a tabela. Envolve a rede toda, roda em software e leva segundos. É o <b>plano de controle</b>.</li></ul>
<p>Uma comparação ajuda: numa viagem de carro, o roteamento é planejar a rota no mapa antes de sair; o repasse é, em cada cruzamento, olhar a placa e virar para o lado certo.</p>
<p>Essa separação muda o diagnóstico. "A tabela está errada" é problema do plano de controle: falta uma rota, um vizinho caiu. "O equipamento não está repassando" é problema do plano de dados: interface, fila, filtro. São investigações diferentes.</p>`},
{t:"Quem preenche a tabela e o que o IP promete",html:`
<p>A tabela de roteamento pode ser preenchida de três formas:</p>
<ul><li><b>à mão</b>, com rotas estáticas (aula 4.6);</li>
<li>por <b>protocolos de roteamento dinâmico</b>, que conversam entre os roteadores: o OSPF (<i>Open Shortest Path First</i>, Módulo 7), dentro de uma organização, e o BGP (<i>Border Gateway Protocol</i>, Módulo 8), entre organizações;</li>
<li>por um <b>controlador</b> central, na SDN (<i>Software-Defined Networking</i>, redes definidas por software, Módulo 8).</li></ul>
<p>E o que o IP garante depois que o pacote sai? Nada. O serviço é de <b>melhor esforço</b>: o IP tenta entregar, mas não garante entrega, nem ordem, nem atraso, nem banda (Módulo 1). As garantias vêm de cima, do TCP (<i>Transmission Control Protocol</i>, Módulo 9), que retransmite e reordena, ou de mecanismos adicionais como a QoS (<i>Quality of Service</i>, qualidade de serviço, Módulo 6), que dá prioridade a certos tráfegos.</p>`},
{t:"O cabeçalho IPv4: a primeira metade",html:`
<p>Cada pacote IPv4 começa com um cabeçalho de <b>20 bytes</b> (sem opções), definido na RFC 791. RFC é <i>Request for Comments</i>, a série de documentos que define os padrões da Internet. Lido em linhas de 32 bits, ele começa assim:</p>
<ul><li><b>Versão</b> (4 bits): vale 4.</li>
<li><b>Comprimento do cabeçalho</b> (4 bits): em palavras de 32 bits. O valor 5 significa 5 × 4 = 20 bytes.</li>
<li><b>DSCP e ECN</b> (6 + 2 bits): o DSCP (<i>Differentiated Services Code Point</i>, código de serviços diferenciados) marca a classe de QoS; o ECN (<i>Explicit Congestion Notification</i>, notificação explícita de congestionamento) permite avisar congestionamento sem descartar. Ambos no Módulo 6.</li>
<li><b>Comprimento total</b> (16 bits): cabeçalho mais dados, em bytes, até 65.535.</li>
<li><b>Identificação, flags e deslocamento</b> (16 + 3 + 13 bits): servem à fragmentação, quando um pacote precisa ser partido para caber num enlace menor (Módulo 6). A flag DF (<i>Don't Fragment</i>, não fragmente) proíbe essa partição.</li></ul>`},
{t:"TTL, protocolo, checksum e endereços",html:`
<p>A segunda metade tem os campos que o roteador mais usa:</p>
<ul><li><b>TTL</b> (<i>Time to Live</i>, tempo de vida, 8 bits): limite de saltos. Cada roteador diminui 1; quando chega a zero, o pacote é descartado, e a origem recebe um aviso do ICMP (<i>Internet Control Message Protocol</i>, o protocolo de mensagens de controle do IP). Sem ele, um pacote preso num laço circularia para sempre.</li>
<li><b>Protocolo</b> (8 bits): diz o que vai dentro. 1 = ICMP, 6 = TCP, 17 = UDP (<i>User Datagram Protocol</i>, Módulo 9), 89 = OSPF.</li>
<li><b>Checksum do cabeçalho</b> (16 bits): uma soma de verificação que cobre <b>só o cabeçalho</b>.</li>
<li><b>Origem e destino</b> (32 bits cada): os endereços IP.</li>
<li><b>Opções</b> (tamanho variável): raramente usadas. Elas deixam o cabeçalho de tamanho variável; o roteador só sabe onde começam os dados depois de ler o comprimento do cabeçalho, e pacotes com opções costumam sair do caminho rápido de hardware. Por isso o IPv6 trocou as opções por cabeçalhos de extensão (Módulo 5).</li></ul>`},
{t:"O que muda a cada salto",html:`
<p>Para cada pacote, o roteador faz quatro coisas, nesta ordem (Silvério, p. 470):</p>
<ol><li>procura o <b>destino</b> na tabela de roteamento, para saber a interface de saída e o próximo salto;</li>
<li>descobre, pelo ARP (<i>Address Resolution Protocol</i>, protocolo de resolução de endereços, Módulo 2), o MAC do próximo salto, ou usa o que já está na tabela ARP;</li>
<li>diminui o TTL em 1 e, como o cabeçalho mudou, <b>recalcula o checksum</b>;</li>
<li>monta um quadro novo, com os MACs do novo enlace, e calcula o FCS (<i>Frame Check Sequence</i>, o campo de verificação do quadro).</li></ol>
<p>Repare no que <b>não</b> muda: os endereços IP de origem e de destino seguem iguais do começo ao fim. Quem troca a cada salto é o cabeçalho de enlace. As exceções: DSCP e ECN podem ser remarcados por política, e com NAT (<i>Network Address Translation</i>, tradução de endereços, Módulo 10) os endereços e as portas mudam.</p>
<p>O passo 1 usa o que o plano de controle preencheu; os quatro passos são o plano de dados. A divisão completa, com o plano de gerência e a tabela de repasse em hardware, vem na aula 6.1.</p>`},
{t:"Os campos que ligam as camadas",html:`
<p>Cada cabeçalho diz a quem entregar o que carrega. No quadro Ethernet, o campo Tipo (EtherType) 0x0800 diz "aqui dentro há IPv4" (0x86DD seria IPv6). No IPv4, o Protocolo 6 diz "aqui dentro há TCP". No TCP, a porta de destino 443 diz "entregue ao servidor HTTPS". O número do protocolo faz, entre a rede e o transporte, o papel que a porta faz entre o transporte e a aplicação (Kurose e Ross, seção 4.3.1).</p>
<p><b>Por que verificar erros em duas camadas?</b></p>
<ul><li>O checksum do IPv4 cobre só o cabeçalho. Ele protege o que o roteador usa para decidir (endereços, TTL, protocolo) e por isso é conferido e recalculado a cada salto.</li>
<li>O checksum do TCP e do UDP cobre o segmento inteiro, dados incluídos, e só é conferido no destino.</li>
<li>As camadas são independentes: o IP leva outras cargas além de TCP e UDP, como ICMP e OSPF, e o transporte não pode contar com o que a camada de baixo faz.</li></ul>
<p>No IPv6, o checksum do cabeçalho IP saiu, e o do UDP passou a ser obrigatório (Módulo 5).</p>`},
{t:"O TTL como ferramenta",html:`
<p>O valor inicial do TTL depende do sistema: por padrão, <b>64</b> no Linux e no macOS e <b>128</b> no Windows. Então o TTL que chega dá uma pista de quantos saltos o pacote atravessou: uma resposta de um servidor Linux que chega com TTL 57 passou por 64 − 57 = 7 roteadores.</p>
<p>O traceroute usa o TTL de propósito: envia pacotes com TTL 1, 2, 3… Cada roteador que descarta um deles responde com um aviso ICMP e, com isso, revela o próprio endereço (Módulo 6).</p>
<p><b>Exemplo 4.1.1.</b> Numa captura (valores ilustrativos), um ping de 10.1.1.10 para 10.2.2.20 mostra:</p>
<pre>Total Length: 84
Flags: 0x40, Don't fragment
Time to Live: 63
Protocol: ICMP (1)</pre>
<p>Leitura: 84 bytes são 20 de cabeçalho IP mais 64 de ICMP, o tamanho padrão do <code>ping</code> no Linux. TTL 63 significa que saiu com 64 e passou por <b>um</b> roteador. Protocolo 1 é ICMP.</p>`},
{t:"Quanto pesam os cabeçalhos, erros comuns e o trabalho real",html:`
<p><b>Exemplo 4.1.2.</b> Sem contar o Ethernet, IP e TCP somam 40 bytes. Num pacote cheio de 1.500 bytes, isso é 2,7%. Num ACK (<i>acknowledgment</i>, a confirmação de recebimento do TCP) sem dados, é 100%. Na voz G.711, com um pacote a cada 20 ms, são IP 20 + UDP 8 + RTP 12 (o RTP é o <i>Real-time Transport Protocol</i>, que transporta voz e vídeo) = 40 bytes de cabeçalho para 160 de voz: 20%. São 50 pacotes de 200 bytes por segundo, 80 kbit/s no nível IP para uma voz de 64 kbit/s.</p>
<p><b>Erros comuns.</b></p>
<ul><li><b>"O roteador decide pelo endereço de origem."</b> O repasse usa o destino; a origem só importa em políticas específicas, como filtros.</li>
<li><b>"TTL é tempo."</b> No IPv4 de hoje é uma contagem de saltos; o nome vem da definição original, em segundos.</li>
<li><b>"Processador alto no roteador significa que ele não repassa."</b> Com repasse em hardware, o processador alto costuma vir do plano de controle ou do tráfego destinado ao próprio equipamento.</li></ul>
<p><b>No trabalho.</b> No NOC (<i>Network Operations Center</i>), quando um roteador perde os vizinhos de roteamento mas o tráfego continua por um tempo, o plano de controle caiu e o de dados segue com a tabela antiga até as rotas expirarem. Na segurança, um pacote que "vem" de um servidor vizinho com TTL muito baixo atravessou mais saltos do que deveria: pode ser falsificado.</p>`}];
