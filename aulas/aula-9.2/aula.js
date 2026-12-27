/* Aula do professor — Aula 9.2. Uma seção por slide. Base: Aula 9.2 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9b,
   e a ficha dos Labs 9.1 a 9.4 (etapa3/fichas/lab-9.1-9.4.md: Ubuntu 26.04, 09/12/2026).
   Portas, sockets e demultiplexação (aula 9.1), fragmentação e MTU (Módulo 6), QoS (Módulo 6) e o FCS da Ethernet (Módulo 2) já foram apresentados. */
window.AULA=[
{t:"Por que estudar o UDP",html:`<p>O UDP (<i>User Datagram Protocol</i>, RFC 768) faz quase nada além de acrescentar portas e um checksum ao IP. Justamente por ser tão simples, ele é a base de muita coisa:</p>
<ul><li>DNS, DHCP, NTP (<i>Network Time Protocol</i>, a hora da rede), SNMP e syslog;</li>
<li>voz e vídeo em tempo real;</li>
<li>o QUIC, sobre o qual roda o HTTP/3.</li></ul>
<p>Boa parte do tráfego sensível a atraso é UDP, e ele reage à perda e ao congestionamento de forma diferente do TCP.</p>
<p class="muted">CCST 1.5.</p>`},
{t:"O cabeçalho de 8 bytes",html:`<p>O cabeçalho UDP tem só quatro campos de 16 bits:</p>
<ul><li><b>Porta de origem</b> e <b>porta de destino</b>: identificam os processos (aula 9.1).</li>
<li><b>Comprimento:</b> cabeçalho + dados, em bytes. O mínimo é 8 (só o cabeçalho, sem dados).</li>
<li><b>Checksum:</b> detecta erros no datagrama.</li></ul>
<p>Não há número de sequência, confirmação, janela nem conexão. Um datagrama de 6 bytes de dados tem comprimento 14.</p>`},
{t:"O pseudocabeçalho",html:`<p>O checksum não cobre só o UDP. Ele inclui um <b>pseudocabeçalho</b>, montado com dados do IP, que nunca é transmitido: serve só para a conta.</p>
<p>No IPv4, são 12 bytes: endereço de origem (4), endereço de destino (4), um byte zero, o número do protocolo (17, o UDP) e o comprimento UDP (2).</p>
<p>Depois vêm o cabeçalho UDP (com o checksum em zero durante a conta) e os dados. Se os dados têm número ímpar de bytes, acrescenta-se um byte zero só para a conta.</p>
<p><b>Para que serve:</b> se um erro mudar o endereço de destino e o datagrama chegar ao host errado, a conta do receptor, feita com o endereço dele, não fecha.</p>`},
{t:"Como se calcula o checksum",html:`<p>O checksum é o <b>complemento de 1</b> da soma em complemento de 1 das palavras de 16 bits (RFC 1071):</p>
<ol><li>Some as palavras de 16 bits.</li>
<li>Se a soma passar de 16 bits, o "vai um" volta e é somado ao bit menos significativo.</li>
<li>No fim, inverta todos os bits (complemento de 1).</li></ol>
<p><b>Exemplo 9.2.1:</b> 0x1234 + 0xF0F0 = 0x10324; o vai-um volta: 0x0324 + 1 = 0x0325. Depois, 0x0325 + 0x0F0F = 0x1234. Invertendo: <b>checksum = 0xEDCB</b>.</p>
<p><b>No receptor:</b> a soma de todas as palavras, <b>com</b> o checksum, deve dar 0xFFFF. No exemplo, as três palavras somam 0x1234, e 0x1234 + 0xEDCB = 0xFFFF. Se algum bit der 0, há erro.</p>`},
{t:"Checksum no IPv4 e no IPv6",html:`<ul><li><b>IPv4:</b> o checksum é opcional; o valor 0 significa "não calculado". Por isso, quando a conta dá 0, o remetente transmite 0xFFFF, que vale o mesmo em complemento de 1 (RFC 768).</li>
<li><b>IPv6:</b> obrigatório (RFC 8200, seção 8.1), porque o cabeçalho IPv6 não tem checksum próprio. Há exceções restritas para túneis (RFC 6935).</li></ul>
<p><b>Limite:</b> o checksum detecta muitos erros, mas não todos. Duas trocas de bits que se compensam na soma passam sem ser notadas. Por isso, o enlace também tem o seu CRC, o FCS da Ethernet, mais forte.</p>`},
{t:"Por que escolher o UDP",html:`<ul><li><b>Sem conexão:</b> o primeiro dado sai sem esperar handshake.</li>
<li><b>Sem estado no servidor:</b> um servidor DNS atende muito mais clientes, sem guardar nada de cada um.</li>
<li><b>Cabeçalho de 8 bytes:</b> pouca sobrecarga em mensagens pequenas.</li>
<li><b>A aplicação controla o envio:</b> nenhuma retransmissão atrasa os dados seguintes. Na voz, um pacote atrasado é inútil.</li></ul>
<p><b>Portas típicas:</b> DNS 53, DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162, syslog 514, voz e vídeo com RTP (<i>Real-time Transport Protocol</i>) e QUIC 443/UDP.</p>`},
{t:"O que a aplicação assume",html:`<p>Quem escolhe o UDP assume o que o TCP faria. A RFC 8085 pede que a aplicação cuide de:</p>
<ul><li><b>Perda e ordem</b>, se importarem: o DNS repete a consulta; o RTP numera os pacotes.</li>
<li><b>Tamanho:</b> não ultrapassar o MTU do caminho. Acima dele, o IP fragmenta, e a perda de um fragmento perde o datagrama inteiro.</li>
<li><b>Congestionamento:</b> reduzir a taxa quando houver perda. Um fluxo UDP que não reduz tira a banda dos fluxos TCP (aula 9.7).</li></ul>
<p>O campo de comprimento permite até 65.535 bytes: no IPv4, até 65.507 bytes de dados (65.535 − 20 − 8).</p>`},
{t:"DNS e QUIC: o UDP na prática",html:`<p><b>DNS.</b> Sem a extensão EDNS(0), a resposta por UDP vai até 512 bytes (RFC 1035). Com EDNS(0) (RFC 6891), o cliente anuncia quanto consegue receber; valores abaixo de 512 contam como 512. Se a resposta não cabe, o servidor a marca como truncada (bit TC), e o cliente repete a consulta por TCP 53 (RFC 7766).</p>
<p><b>QUIC</b> (RFC 9000). Implementa sobre UDP a confiabilidade, o controle de congestionamento e a criptografia (TLS 1.3, RFC 9001), dentro da aplicação. O UDP foi escolhido porque atravessa os firewalls e NATs existentes, que não conheceriam um protocolo de transporte novo.</p>
<p><b>Exemplo 9.2.2:</b> consulta DNS comum, UDP; resposta grande ou transferência de zona, TCP; voz, UDP com RTP; arquivo e HTTP/1.1 ou HTTP/2, TCP; HTTP/3, UDP com QUIC.</p>`},
{t:"Na profissão e erros comuns",html:`<ul><li><b>Firewall:</b> liberar o DNS só em UDP 53 quebra as respostas grandes; o DNS também precisa de TCP 53.</li>
<li><b>Voz:</b> a perda e a variação de atraso (<i>jitter</i>) de fluxos UDP se medem com <span class="mono">iperf3 -u</span> (Lab 9.3) e se protegem com QoS.</li>
<li><b>Captura:</b> o filtro <span class="mono">udp</span> do Wireshark mostra o tráfego sem conexão; não há handshake nem ACK para acompanhar.</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li><b>"UDP não é confiável, então não serve para nada importante."</b> DNS e DHCP são críticos e usam UDP; a aplicação faz a confiabilidade que precisa.</li>
<li><b>"O UDP não tem checksum."</b> Tem: opcional no IPv4, obrigatório no IPv6.</li>
<li><b>"O Wireshark mostra checksum errado, então o pacote está corrompido."</b> Nos pacotes que o próprio host envia, a placa calcula o checksum depois da captura (<i>checksum offload</i>). Por padrão, o Wireshark nem verifica ("unverified").</li></ul>`}];
