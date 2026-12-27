/* Aula do professor — Aula 13.8. Uma seção por slide. Base: Aula 13.8 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13h.
   Fontes: RFC 9846 (TLS 1.3), RFC 8305 (Happy Eyeballs v2), RFC 9000 (QUIC). Medição: ficha aula-13.8.md. */
window.AULA=[
{t:"Um clique, o curso inteiro",html:`<p>Alguém liga o notebook no escritório e abre <code>https://www.example.com</code>. A página aparece em menos de um segundo.</p>
<p>Nesse segundo passam quase todos os protocolos que você estudou. Seguir esse pedido do começo ao fim é a melhor revisão do curso. E é o roteiro de todo chamado que diz "não abre".</p>`},
{t:"Entrar e ganhar um endereço",html:`<p>Primeiro o notebook entra na rede. No Wi-Fi, ele se associa ao ponto de acesso e se autentica, por exemplo com 802.1X e um servidor RADIUS.</p>
<p>Depois pede um endereço ao DHCP, em quatro mensagens: Discover, Offer, Request e Ack.</p>
<p>Se o DHCP não responde, o Windows inventa um endereço 169.254.x.x. Esse endereço é um aviso: o problema está aqui embaixo, não na Internet.</p>`},
{t:"Quem é o portão?",html:`<p>O site está fora da rede local, então o pacote vai para o gateway, o roteador da saída. Para entregar o quadro, o notebook precisa do endereço MAC do gateway.</p>
<p>Ele pergunta pelo ARP: "quem tem este IP?". No IPv6, quem faz esse papel é o ND, a descoberta de vizinhos.</p>`},
{t:"Qual é o número?",html:`<p>O navegador conhece o nome, mas a rede só entrega por número. O DNS faz a tradução, normalmente em UDP na porta 53.</p>
<p>Se o nome já está no cache, a resposta sai na hora. Se não, o resolvedor pergunta a outros servidores, e isso custa tempo.</p>
<p>Na nossa medição, a segunda consulta ao mesmo nome levou menos de 1 ms: veio do cache.</p>`},
{t:"Atravessar e sair",html:`<p>Dentro da empresa, o pacote passa por switches, VLANs e roteadores. Uma ACL entre VLANs pode barrá-lo no caminho.</p>
<p>Na saída para a Internet, o NAT troca o endereço privado pelo público. É por isso que uma falha de NAT dá um sintoma típico: dentro funciona, fora não.</p>`},
{t:"Aperto de mão e cadeado",html:`<p>O TCP abre a conexão em três mensagens: SYN, SYN-ACK e ACK. Isso custa uma ida e volta, o RTT.</p>
<p>Depois, o TLS 1.3 combina as chaves em mais uma ida e volta. O TLS 1.2 precisava de duas.</p>
<p>O HTTP/3 usa o QUIC, que junta conexão e cadeado num aperto só, sobre UDP 443. Se um firewall bloqueia o UDP 443, o navegador volta ao TCP: mais lento, mas funciona.</p>`},
{t:"Pedir a página",html:`<p>Com o cadeado fechado, o navegador pede a página por HTTP e espera o primeiro byte da resposta.</p>
<p>Na conta da teoria, essa espera é um RTT. Na prática, ainda entra o trabalho do servidor. Na nossa medição, a espera foi de 93 a 116 ms, mas a causa não foi medida. Com o <code>curl</code>, no mesmo dia, ficou perto de 30 ms na maioria das vezes.</p>`},
{t:"Onde o tempo vai",html:`<p>Some as idas e voltas. Com o servidor a 40 ms, cache vazio e TLS 1.3, são DNS, TCP, TLS e HTTP: cerca de 152 ms até o primeiro byte, no exemplo do módulo.</p>
<p>Por isso, quem está longe do servidor sente cada ida e volta a mais. Uma VPN aumenta o caminho e cada RTT junto.</p>
<p>Uma linha do tempo, etapa por etapa, mostra onde o tempo foi. Uma média só mostra quanto demorou.</p>`},
{t:"Onde procurar quando não abre",html:`<p><b>De baixo para cima:</b> quando há sinal físico, como Wi-Fi sem conexão ou endereço 169.254.</p>
<p><b>De cima para baixo:</b> quando só uma aplicação falha.</p>
<p><b>Dividindo ao meio:</b> comece no meio, com um ping ao IP do servidor. Funcionou? O problema está acima, no DNS, na porta ou no TLS. Não funcionou? Teste a porta 443 antes de concluir: o ping pode estar bloqueado.</p>`}
];
