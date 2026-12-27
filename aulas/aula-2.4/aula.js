/* Aula do professor — Aula 2.4. Uma seção por slide. Conteúdo baseado só na Aula 2.4 do curso v2.
   A regra "o MAC muda a cada salto" (Aula 1.2, Exemplo 1.2.2) só é retomada, não reexplicada. */
window.AULA=[
{t:"Do IP à placa de rede",html:`
<p>Na aula anterior abrimos o quadro e vimos os dois campos de MAC no início dele. Agora a pergunta é: <b>como o computador descobre o MAC que vai escrever ali?</b></p>
<p>O IP diz para onde o pacote vai; o MAC diz para qual placa de rede, dentro do enlace, o quadro vai. O <b>ARP</b> faz a ponte entre os dois.</p>
<p>Problemas como “o gateway não responde” e “dois equipamentos com o mesmo IP” são, no fundo, problemas de ARP. Entendê-lo é o passo entre a camada 2 e a camada 3.</p>
<p>Ao final, você vai conseguir:</p>
<ul><li>ler um MAC e identificar o fabricante e o tipo;</li><li>explicar o pedido, a resposta e a tabela ARP;</li><li>prever os MACs e IPs de cada trecho quando o destino está em outra rede;</li><li>consultar a tabela ARP no Windows, no Linux e no IOS.</li></ul>`},
{t:"O endereço MAC",html:`
<p>O MAC tem <b>48 bits</b>, escritos em 12 dígitos hexadecimais. Diferente do IP, ele é <b>plano</b>: não tem uma parte de rede e uma de host. Por isso não serve para rotear, só para entregar dentro do enlace.</p>
<p>Os primeiros 24 bits formam o <b>OUI</b> (<i>Organizationally Unique Identifier</i>, identificador único da organização), que identifica o fabricante e é atribuído pela IEEE.</p>
<p>O mesmo endereço aparece escrito de três jeitos, conforme o sistema:</p>
<ul><li>Windows: <code>00-00-5E-00-53-0A</code>;</li><li>Linux e macOS: <code>00:00:5e:00:53:0a</code>;</li><li>Cisco IOS: <code>0000.5e00.530a</code>.</li></ul>
<p>São os mesmos 12 dígitos: muda só a pontuação e a caixa das letras. Acostume-se a reconhecê-los, porque você vai comparar saídas de sistemas diferentes o tempo todo.</p>`},
{t:"Tipos de endereço",html:`
<p>Dois bits do <b>primeiro byte</b> dizem o tipo do endereço.</p>
<ul><li><b>Bit menos significativo (I/G):</b> 0 é <b>unicast</b>, uma placa; 1 é <b>multicast</b>, um grupo.</li>
<li><b>Segundo bit menos significativo (U/L):</b> 0 é um endereço <b>atribuído pelo fabricante</b>; 1 é <b>administrado localmente</b>, como os endereços aleatórios que celulares usam no Wi-Fi.</li></ul>
<p>Há ainda o <b>broadcast</b>, <code>ff:ff:ff:ff:ff:ff</code>, para todos no enlace. Dois prefixos de multicast aparecem muito: <code>01:00:5e:…</code>, do IPv4, e <code>33:33:…</code>, do IPv6.</p>
<p>O truque prático é olhar só o segundo dígito hexadecimal: se ele for ímpar, o endereço é multicast.</p>`},
{t:"O ARP",html:`
<p>O ARP (RFC 826) traduz um IP <b>da mesma rede</b> para o MAC correspondente. Funciona em quatro passos:</p>
<ol><li>O host procura o IP na sua <b>tabela ARP</b>. Se achar, usa o MAC e pronto.</li>
<li>Se não achar, envia um <b>pedido ARP em broadcast</b>: “quem tem 10.1.1.1? Diga a 10.1.1.10”. Todos no enlace recebem.</li>
<li>Só o dono do IP responde, e em <b>unicast</b>: “10.1.1.1 está em <code>00:00:5e:00:53:01</code>”.</li>
<li>O resultado entra na tabela, com um tempo de validade.</li></ol>
<p>Agora a regra mais importante da aula, a <b>regra do gateway</b>: para um destino em <b>outra rede</b>, o host não pergunta pelo MAC do destino. Ele pergunta pelo MAC do <b>gateway padrão</b> e entrega o quadro a ele.</p>`},
{t:"Comandos",html:`
<p>Todo sistema deixa ver e limpar a tabela ARP:</p>
<ul><li><b>Windows:</b> <code>arp -a</code> para ver; <code>arp -d *</code>, como administrador, para limpar.</li>
<li><b>Linux:</b> <code>ip neigh</code>; <code>sudo ip neigh flush all</code>.</li>
<li><b>macOS:</b> <code>arp -a</code>; <code>sudo arp -a -d</code>.</li>
<li><b>Cisco IOS:</b> <code>show ip arp</code>; <code>clear ip arp &lt;ip&gt;</code> ou <code>clear arp-cache</code>.</li></ul>
<p>Limpar a tabela é seguro: as entradas voltam sozinhas assim que houver tráfego, porque o host simplesmente pergunta de novo.</p>`},
{t:"ARP gratuito e proxy ARP",html:`
<p>Duas variações aparecem no dia a dia.</p>
<p><b>ARP gratuito.</b> O host envia um ARP sobre o <b>próprio</b> IP. Parece estranho perguntar por si mesmo, mas serve para duas coisas:</p>
<ul><li><b>atualizar as tabelas dos vizinhos</b> depois de uma troca de placa ou de uma falha em um gateway redundante, tema do Módulo 7;</li>
<li><b>revelar um conflito:</b> se outro equipamento já usa o IP, ele pode registrar o aviso.</li></ul>
<p>Para saber <b>antes</b> se um IP está livre, a RFC 5227 define a sonda ARP: o host pergunta pelo endereço com a origem em 0.0.0.0. Se alguém responder, o endereço já tem dono.</p>
<p><b>Proxy ARP.</b> O roteador responde a um pedido ARP por um IP de <b>outra</b> rede, em nome dela. Fica ativo por padrão nas interfaces do Cisco IOS. O efeito colateral é traiçoeiro: hosts com máscara errada funcionam mesmo assim, e o erro fica <b>escondido</b>. O Módulo 4 retoma o tema.</p>`},
{t:"Validade, segurança e IPv6",html:`
<p><b>Tempo de validade.</b> No Cisco IOS, o padrão é de <b>4 horas</b>. Nos sistemas operacionais é bem menor, da ordem de minutos ou menos, e varia com o sistema.</p>
<p><b>Segurança.</b> O ARP não tem autenticação: qualquer um pode responder. Isso permite o <b>envenenamento de ARP</b>, em que um atacante se faz passar pelo gateway e passa a receber o tráfego dos vizinhos. A defesa, a inspeção dinâmica de ARP, está no Módulo 12.</p>
<p><b>No IPv6,</b> a função do ARP é feita pela descoberta de vizinhos, com ICMPv6 (Módulo 5).</p>
<p>Dois erros de interpretação comuns:</p>
<ul><li><b>“O host faz ARP pelo IP do servidor remoto.”</b> Faz pelo gateway.</li>
<li><b>“O MAC identifica o computador para sempre.”</b> Celulares e computadores modernos usam MACs <b>aleatórios</b> no Wi-Fi (bit U/L = 1), e qualquer MAC pode ser alterado por software.</li></ul>`},
{t:"Exemplos 2.4.1 e 2.4.2",html:`
<p><b>Classificar endereços.</b> Escreva o primeiro byte em binário e olhe os dois últimos bits:</p>
<ul><li><code>00:00:5e:00:53:0a</code>: 0000 0000, unicast atribuído pelo fabricante;</li>
<li><code>01:00:5e:00:00:05</code>: 0000 0001, multicast IPv4;</li>
<li><code>02:00:5e:00:53:0a</code>: 0000 0010, unicast administrado localmente;</li>
<li><code>ff:ff:ff:ff:ff:ff</code>: tudo 1, broadcast.</li></ul>
<p><b>Envio para outra rede.</b> A (10.1.1.10/24) quer falar com B (10.2.2.20), atrás do roteador R1.</p>
<ol><li>A compara 10.2.2.20 com a própria rede, 10.1.1.0/24: está fora. Então faz ARP pelo <b>gateway</b>, 10.1.1.1, e não por 10.2.2.20.</li>
<li>O quadro na LAN 1 vai de <code>…:0a</code> para <code>…:01</code>, com IP 10.1.1.10 → 10.2.2.20.</li>
<li>R1 recebe, consulta a rota e faz ARP por 10.2.2.20 na LAN 2. O quadro sai de <code>…:02</code> para <code>…:0b</code>, com os mesmos IPs e o TTL uma unidade menor.</li></ol>
<p>É a regra que você já viu no Exemplo 1.2.2: o MAC muda a cada salto; o IP se mantém, salvo com NAT. Agora você sabe <b>de onde</b> vem cada MAC.</p>`},
{t:"Exemplo 2.4.3 e campo",html:`
<p>No roteador, <code>show ip arp</code> mostra a tabela. Repare na coluna <b>Age</b>: um “-” indica um endereço do próprio roteador; um número indica há quantos minutos a entrada foi aprendida ou renovada.</p>
<p>No trabalho:</p>
<ul><li><b>Help desk:</b> o usuário está “sem acesso a nada fora da rede” e o <code>arp -a</code> não mostra o gateway (no Linux, <code>ip neigh</code> mostra INCOMPLETE ou FAILED). Isso aponta para o gateway (desligado, IP errado, VLAN errada), não para a Internet.</li>
<li><b>NOC:</b> quando outro equipamento usa um endereço do próprio roteador, o log dele mostra <code>%IP-4-DUPADDR</code> e o MAC do outro. Com a tabela MAC do switch, assunto da próxima aula, chega-se à porta onde ele está ligado.</li></ul>`}];
