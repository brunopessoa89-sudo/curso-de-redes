/* Aula do professor — Aula 10.6. Uma seção por slide. Base: Aula 10.6 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10f;
   a ficha do Lab 10.3 (Packet Tracer 9.0.1, 04/12/2026, e EVE-NG); medições de 17/12/2026 no Windows 11 (w32tm, só consulta)
   e o tftp_teste.py desta pasta (127.0.0.1).
   Fontes conferidas em 17 e 18/12/2026 (texto literal): RFC 5905 (7.2 Fig. 6, 7.3 Fig. 11, 9.2, 10, 11.2.3), RFC 1350 (2, 4, 5), RFC 2347, RFC 2348,
   RFC 2131 (4.1), RFC 2132 (8.3), RFC 959 (3.3, 4.1.2). */
window.AULA=[
{t:"Serviços que ninguém vê",html:`<p>Alguns serviços quase não aparecem para o usuário, mas sem eles a rede não opera:</p>
<ul><li><b>NTP</b> (<i>Network Time Protocol</i>, protocolo de tempo de rede): o relógio sincronizado;</li>
<li><b>DHCP</b> (<i>Dynamic Host Configuration Protocol</i>): a configuração automática;</li>
<li><b>FTP</b> (<i>File Transfer Protocol</i>) e <b>TFTP</b> (<i>Trivial File Transfer Protocol</i>): a transferência de imagens e configurações.</li></ul>
<p><b>Por que o relógio importa:</b></p>
<ul><li><b>logs:</b> correlacionar eventos de vários equipamentos exige o mesmo relógio (aula 10.7);</li>
<li><b>segurança:</b> certificados TLS têm validade; Kerberos e senhas de uso único dependem da hora certa;</li>
<li><b>evidência:</b> num incidente, um horário errado pode invalidar a análise.</li></ul>`},
{t:"NTP e os estratos",html:`<p>O NTP (RFC 5905) usa <b>UDP 123</b>. O cliente compensa o atraso da rede medindo os tempos de ida e volta.</p>
<p>O <b>estrato</b> (<i>stratum</i>) é a distância até uma fonte de referência:</p>
<div class="tw"><table><tr><th>Estrato</th><th>Significado (RFC 5905)</th></tr>
<tr><td>0</td><td>não especificado; na prática, a própria referência (relógio atômico, GPS)</td></tr>
<tr><td>1</td><td>servidor primário, ligado à referência (por exemplo, com receptor GPS)</td></tr>
<tr><td>2 a 15</td><td>servidor secundário, sincronizado por NTP: cada nível soma 1</td></tr>
<tr><td>16</td><td><b>não sincronizado</b></td></tr></table></div>
<p>No Brasil, o NTP.br (NIC.br) mantém servidores públicos (<span class="mono">a.ntp.br</span>, <span class="mono">b.ntp.br</span>, <span class="mono">c.ntp.br</span>) ligados à hora legal.</p>
<p><b>No PC do curso</b> (17/12/2026): <span class="mono">w32tm /query /status</span> mostrou "Camada: 5", fonte <span class="mono">time.windows.com</span> e sondagem a cada 1024 s. Comparado ao <span class="mono">a.ntp.br</span> (<span class="mono">w32tm /stripchart</span>, que só consulta), a diferença ficou em cerca de 0,07 s; no dia seguinte, em 0,29 s para o outro lado. O <span class="mono">a.ntp.br</span> e o <span class="mono">b.ntp.br</span> responderam com estrato 2.</p>`},
{t:"NTP no IOS",html:`<pre class="saida mono">R2(config)# ntp server 203.0.113.1
R1(config)# ntp server 10.0.12.2
R1(config)# clock timezone BRT -3</pre>
<ul><li><span class="mono">show ntp associations</span>: os servidores configurados; <span class="mono">*</span> marca o escolhido. A coluna <span class="mono">reach</span> mostra, em octal, as últimas 8 consultas: 377 = todas respondidas; 0 = nenhuma;</li>
<li><span class="mono">show ntp status</span>: sincronizado ou não, estrato e referência;</li>
<li><span class="mono">show clock detail</span>: a hora e a fonte (NTP ou manual).</li></ul>
<p>No laboratório, um roteador pode ser a fonte com o próprio relógio: <span class="mono">ntp master 3</span>. <b>Em produção, use fontes externas confiáveis</b>, com autenticação (Módulo 12).</p>
<p><b>No Lab 10.3 (Packet Tracer 9.0.1):</b></p>
<ul><li>o R2 ficou em estrato 4, e o R1 e o R3 em 5;</li>
<li>o R3 ficou cerca de 8 minutos em <span class="mono">Clock is unsynchronized, stratum 16</span>, embora o <span class="mono">ping</span> ao R2 desse 5/5;</li>
<li>no IOL do EVE-NG, o NTP não sincronizou no tempo do teste. Para o NTP, use IOSv, CSR ou equipamento real.</li></ul>`},
{t:"Erros comuns com o relógio",html:`<ul><li><b>"O roteador mostra a hora certa, então está sincronizado."</b> A hora pode ter sido ajustada à mão; confira <span class="mono">show ntp status</span> e a fonte no <span class="mono">show clock detail</span>.</li>
<li><b>Esperar sincronização imediata.</b> O NTP leva alguns minutos para confiar numa fonte, como o R3 do Lab 10.3.</li>
<li><b>Fuso só no servidor de logs.</b> Configure <span class="mono">clock timezone</span> nos equipamentos ou registre tudo em UTC (<i>Coordinated Universal Time</i>, tempo universal coordenado), de forma consistente.</li></ul>
<p><b>Exemplo 10.6.1, a hierarquia numa empresa:</b></p>
<ul><li>a borda (R2) segue <span class="mono">a.ntp.br</span> e <span class="mono">b.ntp.br</span>;</li>
<li>R1, R3 e os switches seguem o R2: um estrato a mais.</li></ul>
<p>Só a borda consulta a Internet.</p>
<p><b>E se a Internet cair?</b> Os equipamentos continuam alinhados ao R2 <b>por um tempo</b>, não para sempre:</p>
<ul><li>o estrato não passa a 16 na hora (RFC 5905, seção 10);</li>
<li>a incerteza do relógio, chamada de <i>distância de sincronização</i>, cresce 15 microssegundos por segundo;</li>
<li>quando ela passa de <b>1 segundo</b>, a fonte é considerada inapta. Partindo de zero, isso leva 1 ÷ 0,000015 ≈ 66.667 s, cerca de <b>18,5 horas</b>.</li></ul>`},
{t:"DHCP como serviço",html:`<p>O Módulo 4 configurou o servidor DHCP no IOS e o relay (<span class="mono">ip helper-address</span>). Do ponto de vista de serviço:</p>
<ul><li>o DHCP usa UDP: o cliente fala com a porta <b>67</b> do servidor, e o servidor responde na porta <b>68</b> do cliente (RFC 2131);</li>
<li>a troca é a DORA: <i>Discover</i>, <i>Offer</i>, <i>Request</i> e <i>ACK</i>.</li></ul>
<p><b>Opções que importam aos outros serviços:</b></p>
<ul><li>gateway, <b>servidores DNS</b> e sufixo de domínio;</li>
<li><b>servidores NTP</b>: a opção <b>42</b> (RFC 2132), uma lista de endereços;</li>
<li>para telefones IP, o servidor TFTP: a opção 150, da Cisco.</li></ul>
<p>Se o TFTP falhar, os telefones ficam sem configuração e não se registram.</p>`},
{t:"FTP e TFTP",html:`<div class="tw"><table><tr><th></th><th>FTP</th><th>TFTP</th></tr>
<tr><td>Transporte</td><td>TCP: controle na 21; dados em outra conexão</td><td>UDP 69</td></tr>
<tr><td>Autenticação</td><td>usuário e senha <b>em claro</b></td><td>nenhuma</td></tr>
<tr><td>Funcionamento</td><td>comandos e listagem de diretórios</td><td>só ler e gravar arquivos, em blocos</td></tr>
<tr><td>Uso típico</td><td>legado</td><td>imagens e configurações na rede de gerência, telefones IP</td></tr>
<tr><td>Alternativa segura</td><td>SFTP e SCP (Módulo 12)</td><td>SCP, HTTPS</td></tr></table></div>
<p><b>FTP ativo e passivo.</b> No modo <b>ativo</b>, o servidor abre a conexão de dados de volta para o cliente, o que falha com NAT e firewalls (aula 10.5). No modo <b>passivo</b> (comando <span class="mono">PASV</span>), o servidor fica escutando numa porta de dados e o cliente abre as duas conexões; é o padrão atual.</p>
<p>FTP e TFTP só em redes de gerência isoladas. Em produção, prefira SCP e SFTP.</p>`},
{t:"Como o TFTP funciona",html:`<p>O TFTP (RFC 1350) é mínimo:</p>
<ul><li>o cliente manda o pedido para a <b>porta 69</b>: leitura (RRQ, código 1) ou gravação (WRQ, código 2);</li>
<li>o servidor responde de uma <b>porta nova</b>, escolhida para aquela transferência (o TID, identificador de transferência);</li>
<li>os dados vão em blocos de <b>512 bytes</b> (DATA, código 3), e cada bloco precisa do seu ACK (código 4) antes do próximo;</li>
<li><b>um bloco com menos de 512 bytes encerra a transferência.</b> Se o arquivo for múltiplo de 512, vai um último bloco vazio.</li></ul>
<p><b>No teste local</b> (<span class="mono">tftp_teste.py</span>, 17/12/2026):</p>
<ul><li>200.000 bytes vieram em 391 blocos;</li>
<li>um arquivo de 1.024 bytes veio em 3 blocos: 512, 512 e 0;</li>
<li>o pedido foi para a 6969, e a transferência veio de outra porta (52241, por exemplo).</li></ul>`},
{t:"Pare e espere",html:`<p>Como cada bloco espera o ACK, o TFTP manda <b>um bloco por RTT</b> (Módulo 9, aula 9.3). Em caminho com RTT alto, ele é lento, qualquer que seja a banda.</p>
<p><b>Exemplo 10.6.2.</b> Imagem de 20 MB, blocos de 512 bytes e RTT de 50 ms:</p>
<ul><li>20.000.000 ÷ 512 ≈ <b>39.063 blocos</b>;</li>
<li>39.063 × 50 ms ≈ <b>1953 s ≈ 32,6 minutos</b>.</li></ul>
<p><b>A opção de tamanho de bloco</b> (<span class="mono">blksize</span>, RFC 2348) aceita de 8 a 65.464 bytes. O servidor confirma com um OACK (código 6), e o cliente responde com o ACK do bloco 0 (RFC 2347). A motivação da RFC: 512 bytes não é eficiente numa LAN com MTU de 1500 ou mais. Só funciona se os dois lados suportarem.</p>
<p><b>Medido com RTT imitado de 10 ms:</b> com blocos de 512, 391 blocos em 4,17 s (estimativa 3,91 s); com <span class="mono">blksize 1432</span>, 140 blocos em 1,49 s (estimativa 1,40 s). Sem RTT, os mesmos 391 blocos levaram 0,02 s.</p>
<p><b>Alternativa:</b> SCP ou HTTPS sobre TCP, que mantêm muitos dados em voo.</p>`},
{t:"Na prática",html:`<p><b>Padrão de configuração:</b></p>
<ul><li>todos os equipamentos com NTP apontando para dois servidores internos;</li>
<li>fuso definido em todos, ou tudo em UTC;</li>
<li>logs com data e hora (aula 10.7).</li></ul>
<p><b>Telefonia IP:</b> os telefones obtêm a configuração por TFTP, indicado pelo DHCP (opção 150). Falha no TFTP = telefones sem registro.</p>
<p><b>Transferência de imagens:</b> numa WAN, prefira SCP ou HTTPS. Se precisar de TFTP, use <span class="mono">blksize</span> quando os dois lados suportarem, ou um servidor perto do equipamento.</p>
<p><b>Segurança:</b> FTP manda senha em claro; TFTP não tem autenticação nenhuma. Os dois ficam restritos à rede de gerência isolada.</p>`}
];
