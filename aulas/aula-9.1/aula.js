/* Aula do professor — Aula 9.1. Uma seção por slide. Base: Aula 9.1 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9a,
   e a ficha dos Labs 9.1 e 9.2 (etapa3/fichas/lab-9.1-9.4.md: Ubuntu 26.04, 09/12/2026).
   IP e endereços (Módulo 4), ICMP (Módulo 6), QoS (Módulo 6) e DNS, DHCP e HTTP (citados desde o Módulo 1) já foram apresentados. */
window.AULA=[
{t:"Do host ao processo",html:`<p>O IP entrega pacotes a um <b>host</b>. Mas num host rodam dezenas de programas ao mesmo tempo: navegador, cliente de e-mail, atualização do sistema. A camada de transporte entrega cada dado ao <b>processo</b> certo.</p>
<ul><li><b>Rede:</b> entrega entre hosts, identificados pelo endereço IP.</li>
<li><b>Transporte:</b> entrega entre processos, identificados pela <b>porta</b>, um número de 16 bits (0 a 65.535).</li></ul>
<p>Portas aparecem no PAT (Módulo 10), nas ACLs estendidas (Módulo 12), nos firewalls e em quase todo chamado de "a aplicação não conecta".</p>
<p class="muted">CCST 1.5; base para os tópicos 4.3 (PAT) e 4.6 (ACLs) do CCNA v2.0.</p>`},
{t:"O que o transporte oferece",html:`<p>A Internet tem dois protocolos de transporte principais: o <b>UDP</b> (<i>User Datagram Protocol</i>, RFC 768) e o <b>TCP</b> (<i>Transmission Control Protocol</i>, RFC 9293).</p>
<ul><li><b>Os dois:</b> entregam a processos (portas) e detectam erros (checksum).</li>
<li><b>Só o TCP:</b> abre uma conexão (handshake), garante a entrega e a ordem e controla o fluxo e o congestionamento.</li>
<li><b>Nenhum dos dois:</b> garante banda ou atraso. Isso depende da rede (QoS, Módulo 6).</li></ul>
<p>O UDP é quase só "IP com portas": rápido e simples, e a aplicação cuida do resto. As aulas 9.2 a 9.7 detalham cada serviço.</p>`},
{t:"Portas e faixas",html:`<p>A RFC 6335 divide as portas em três faixas, e a IANA mantém o registro de quem usa cada uma:</p>
<ul><li><b>0 a 1023, bem conhecidas</b> (<i>system ports</i>): serviços padrão, como 22 SSH, 53 DNS, 80 HTTP e 443 HTTPS.</li>
<li><b>1024 a 49151, registradas</b> (<i>user ports</i>): serviços registrados, como 3389 RDP (<i>Remote Desktop Protocol</i>, área de trabalho remota) e 5201 iperf3.</li>
<li><b>49152 a 65535, dinâmicas ou efêmeras:</b> escolhidas pelo sistema para o lado cliente de cada conexão.</li></ul>
<p>Na prática, cada sistema define a sua faixa efêmera. O Windows usa 49152 a 65535. O Linux usa, por padrão, 32768 a 60999 (<span class="mono">sysctl net.ipv4.ip_local_port_range</span>). No Lab 9.1, as conexões do Linux saíram das portas 36214, 36224 e 36230.</p>`},
{t:"Sockets",html:`<p>O <b>socket</b> é a "porta de entrada" de um processo na rede: o par (endereço IP, porta) associado a um programa. O programa pede ao sistema um socket, associa a ele um endereço e uma porta (a chamada <span class="mono">bind</span>) e passa a ler e escrever por ele.</p>
<ul><li><b>Uma porta, um processo:</b> em geral, só um processo escuta numa mesma combinação de protocolo, endereço e porta. O segundo recebe o erro "endereço já em uso" (<span class="mono">EADDRINUSE</span>).</li>
<li><b>TCP e UDP são espaços separados:</b> 53/TCP e 53/UDP são portas diferentes. O DNS usa as duas: UDP para a maioria das consultas, TCP para respostas grandes e transferências de zona (RFC 7766).</li></ul>`},
{t:"Demultiplexação no UDP",html:`<p><b>Demultiplexação</b> é escolher, entre os sockets do host, aquele que recebe o segmento que chegou. A <b>multiplexação</b> é o inverso: juntar os dados de vários sockets na saída.</p>
<p>No UDP, a escolha usa só o par <b>(IP de destino, porta de destino)</b>. Datagramas de origens diferentes caem no <b>mesmo socket</b>.</p>
<p>Um servidor DNS em <span class="mono">:53</span> recebe todas as consultas UDP num único socket; é a aplicação que lê a origem de cada datagrama e responde a ela.</p>
<p>Se nenhum socket UDP está na porta, o host costuma responder com ICMP "porta inalcançável" (tipo 3, código 3). No Lab 9.2, essa resposta apareceu no primeiro datagrama; no segundo, 1 s depois, não veio nada, por causa do limite de taxa do ICMP no Linux.</p>`},
{t:"Demultiplexação no TCP",html:`<p>No TCP, a escolha usa a <b>quádrupla</b> (IP de origem, porta de origem, IP de destino, porta de destino). Cada conexão tem o seu próprio socket.</p>
<p>O servidor tem ainda um socket <b>de escuta</b> (LISTEN), que só recebe pedidos de conexão (SYN). Cada pedido aceito gera um socket conectado novo, na mesma porta do servidor.</p>
<p><b>Exemplo 9.1.1.</b> O servidor 192.0.2.10:443 recebe conexões de 198.51.100.7:50001, 198.51.100.7:50002 e 203.0.113.5:50001. São <b>3 sockets conectados</b> diferentes, mais o de escuta. Dois clientes usam a porta 50001, mas as quádruplas são diferentes.</p>
<p>Se não há socket em escuta na porta, o host responde ao SYN com <b>RST</b>, e o erro na aplicação é imediato. No Lab 9.2, o RST+ACK voltou em 17 µs.</p>`},
{t:"Ver os sockets do host",html:`<ul><li><b>Windows:</b> <span class="mono">netstat -ano</span> mostra conexões e portas em escuta, com o PID (<i>process identifier</i>, o número do processo). No PowerShell, <span class="mono">Get-NetTCPConnection -State Established</span> filtra as conexões TCP.</li>
<li><b>Linux:</b> <span class="mono">ss -tunap</span> mostra TCP e UDP, numérico, todos os estados, com o processo. <span class="mono">ss -tln</span> mostra só as portas TCP em escuta.</li>
<li><b>Cisco IOS:</b> <span class="mono">show tcp brief</span> lista as conexões do próprio roteador (SSH, BGP); <span class="mono">show control-plane host open-ports</span>, as portas abertas nele.</li></ul>
<p>No Linux, o <span class="mono">ss</span> mostra o estado com nomes curtos: LISTEN, ESTAB e, no UDP, UNCONN (sem conexão).</p>`},
{t:"Lendo o netstat",html:`<p><b>Exemplo 9.1.2</b> (saída ilustrativa, Windows):</p>
<ul><li><span class="mono">TCP 0.0.0.0:3389 … LISTENING 1180</span>: área de trabalho remota, aberta em <b>todos</b> os endereços do host.</li>
<li><span class="mono">TCP 127.0.0.1:8000 … LISTENING 7420</span>: um servidor de teste acessível <b>só no próprio host</b>.</li>
<li><span class="mono">TCP 10.1.1.10:51544 → 203.0.113.80:443 ESTABLISHED 9312</span> e a mesma com 51545: duas conexões ao mesmo servidor e porta, do mesmo processo, separadas pela porta de origem.</li>
<li><span class="mono">UDP 0.0.0.0:5353 *:* 3020</span>: sem estado, porque o UDP não tem conexão.</li></ul>
<p>No IPv6, <span class="mono">[::]:443</span> equivale a 0.0.0.0 (todos os endereços) e <span class="mono">[::1]:8000</span> a 127.0.0.1. O PID leva ao programa no Gerenciador de Tarefas ou em <span class="mono">Get-Process -Id 3020</span>.</p>`},
{t:"Quem olha as portas e erros comuns",html:`<p>A porta identifica um processo <b>dentro do host</b>. Roteadores repassam por IP; no caminho, só firewalls, NAT/PAT e ACLs estendidas olham as portas.</p>
<p><b>Erros comuns:</b></p>
<ul><li><b>"Cada conexão a um servidor usa uma porta nova no servidor."</b> Não: todas usam a mesma porta de destino. O que muda é a quádrupla, em geral pela porta de origem do cliente.</li>
<li><b>"Porta aberta é porta segura."</b> Só indica que há um processo escutando; a segurança depende do serviço e dos filtros.</li>
<li><b>"0.0.0.0:443 significa que o serviço não tem endereço."</b> Significa que ele escuta em todos os endereços.</li></ul>
<p><b>Na profissão:</b> "a aplicação não conecta" começa por saber se o serviço está em escuta, em qual endereço e em qual porta. O inventário de portas abertas é a base das regras de firewall e das ACLs.</p>`}];
