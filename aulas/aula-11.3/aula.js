/* Aula do professor — Aula 11.3. Uma seção por slide. Base: Aula 11.3 e Lab 11.2 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11c.
   Fontes lidas em 18/12/2026: Wikipedia (DCF Interframe Space, Short Interframe Space, IEEE 802.11e-2005, 802.11 frame types, NAV, RTS/CTS, Frame aggregation);
   RFC 9119 (quadros para grupos sem ACK e na taxa mais lenta); campos do tshark 4.6.0 (local).
   Congelamento do recuo e anomalia de desempenho: vêm das fontes do curso (IEEE 802.11; Heusse et al.), não relidas. */
window.AULA=[
{t:"Falar sem conseguir ouvir",html:`<p>No cabo antigo, a placa transmitia e escutava ao mesmo tempo. Se algo se misturasse, ela percebia e parava.</p>
<p>No rádio, isso não funciona. O seu próprio sinal, na antena, é milhões de vezes mais forte que o do vizinho. É como tentar ouvir um sussurro enquanto grita.</p>
<p>E há o <b>terminal oculto</b>: dois clientes em pontas opostas ouvem o AP (o ponto de acesso), mas não ouvem um ao outro.</p>
<p>Por isso o Wi-Fi troca a estratégia: em vez de detectar a colisão, <b>evita</b> que ela aconteça e <b>confirma</b> o que chegou. O nome é <b>CSMA/CA</b>: <i>Carrier Sense Multiple Access with Collision Avoidance</i>.</p>`},
{t:"Esperar, sortear, confirmar",html:`<p>Três pausas organizam a conversa:</p>
<ul><li><b>DIFS</b> (<i>DCF Interframe Space</i>): o silêncio que todos esperam antes de disputar. Em 5 GHz, 34 µs;</li>
<li><b>recuo:</b> um número sorteado de intervalos (<i>slots</i>), de 9 µs cada. Quem tira o menor transmite primeiro;</li>
<li><b>SIFS</b> (<i>Short Interframe Space</i>): a pausa curta antes da confirmação, o <b>ACK</b>. Em 5 GHz, 16 µs.</li></ul>
<p><b>Por que o ACK não colide?</b> Porque 16 é menor que 34. Quando os outros terminam de esperar, o ACK já está no ar.</p>
<p><b>Quem perdeu não sorteia de novo.</b> Ele guarda o que faltava e continua depois. Por isso, quem espera há mais tempo tende a chegar logo à vez.</p>
<p>Se dois tiram o mesmo número, há colisão. Ninguém recebe ACK, e ambos sorteiam numa faixa maior.</p>`},
{t:"Reservar o ar",html:`<p>O terminal oculto não ouve o outro cliente, mas <b>ouve o AP</b>. Essa é a saída.</p>
<ol><li>O cliente envia um pedido curto, o <b>RTS</b> (<i>Request to Send</i>);</li>
<li>o AP responde com o <b>CTS</b> (<i>Clear to Send</i>), que todos ouvem;</li>
<li>o CTS traz a <b>duração</b> da conversa. Cada aparelho ajusta um cronômetro, o <b>NAV</b> (<i>Network Allocation Vector</i>), e fica quieto até zerar.</li></ol>
<p>Se houver colisão, perde-se só o pedido, que é pequeno, e não o quadro grande.</p>
<p><b>Há um custo:</b> dois quadros a mais por reserva. Para quadros pequenos e sem terminal oculto, não compensa.</p>
<p>Em capturas, é comum ver CTS <b>sem RTS antes</b>: pode ser um aparelho que reserva o ar para si mesmo, ou um RTS que a captura não ouviu.</p>`},
{t:"A conta de um quadro",html:`<p>Um quadro de 1500 bytes a 100 Mb/s leva 120 µs. Em volta dele há cerca de 162 µs de espera, preâmbulo e ACK. <b>Mais da metade do tempo não leva dados.</b></p>
<p>Agora a surpresa: aumente a taxa para 650 Mb/s. Os dados caem para 18 µs, mas o resto <b>continua igual</b>. Resultado: cerca de 66 Mb/s.</p>
<p>A taxa ficou 6,5 vezes maior, e a entrega, 1,6 vez. É como trocar de carro para ir à padaria da esquina: o tempo está em sair da garagem.</p>`},
{t:"Agregar: muitos por viagem",html:`<p>A solução é levar vários quadros em cada viagem. Com 32 quadros de 1500 bytes a 650 Mb/s, a mesma espera é paga <b>uma vez</b>, e a entrega sobe para cerca de 510 Mb/s.</p>
<p>A forma mais usada é o <b>A-MPDU</b> (<i>Aggregated MAC Protocol Data Unit</i>): cada quadro mantém o próprio cabeçalho. O receptor responde com uma <b>confirmação em bloco</b>, que diz quais chegaram. Só os perdidos são repetidos.</p>
<p><b>Por que a voz pouco se beneficia?</b> Ela manda um pacote pequeno a cada 20 ms. Não há 32 pacotes para juntar, e esperar por eles estragaria a conversa.</p>`},
{t:"O cliente lento",html:`<p>O acesso é justo em <b>quadros</b>, não em <b>tempo</b>. Um quadro a 300 Mb/s ocupa 40 µs; a 6 Mb/s, 2000 µs.</p>
<p>Se os dois se revezam, cada um recebe cerca de 5,9 Mb/s. O rápido passa 98% do tempo esperando o lento.</p>
<p><b>O aviso geral também pesa.</b> Um quadro para todos (<i>broadcast</i>) costuma sair na taxa do cliente mais lento e, em geral, <b>não tem ACK</b>: se alguém perder, ninguém repete. Por isso, vídeo em <i>multicast</i> no Wi-Fi costuma falhar.</p>
<p><b>O que fazer:</b> aproximar o cliente, pôr outro AP ou desligar as taxas mais baixas. Muitos APs também oferecem divisão por tempo de uso (<i>airtime fairness</i>).</p>`},
{t:"Voz na frente",html:`<p>O sorteio pode ser desigual de propósito. O <b>WMM</b> (<i>Wi-Fi Multimedia</i>) cria quatro filas, e as urgentes esperam menos e sorteiam números menores.</p>
<ul><li><b>Voz:</b> sorteia de 0 a 3;</li><li><b>vídeo:</b> de 0 a 7;</li><li><b>comum:</b> de 0 a 15, com espera maior;</li><li><b>segundo plano:</b> de 0 a 15, com a maior espera.</li></ul>
<p>Em média, a voz aguarda cerca de 48 µs, e o tráfego comum, 111 µs.</p>
<p><b>É uma vantagem, não uma garantia.</b> Com faixa tão curta, muitos telefones no mesmo AP colidem entre si. E a fila certa depende da marcação do pacote (Módulo 6).</p>`},
{t:"Três endereços",html:`<p>Um quadro Ethernet tem origem e destino. O do Wi-Fi tem também o <b>meio do caminho</b>: o AP.</p>
<p><b>Leia assim:</b> endereço 1 é quem deve <b>ouvir agora</b>; endereço 2, quem está <b>falando agora</b>; endereço 3, a ponta que falta.</p>
<p>Dois bits dizem o sentido: <b>To DS</b> (para a rede cabeada) na subida e <b>From DS</b> (vindo dela) na descida. DS é <i>Distribution System</i>, a rede por trás dos APs.</p>
<p>Ao passar para o cabo, o AP retira a si mesmo: sobram o cliente e o roteador. <b>É por isso que a tabela MAC do switch mostra o notebook na porta do AP.</b> Com comutação central, ele aparece na porta da controladora (aula 11.4).</p>`},
{t:"Medir as repetições",html:`<p>Cada quadro repetido traz o bit <b>Retry</b>. Contar esses quadros mostra a saúde do canal.</p>
<p><b>Compare coisas iguais:</b> quadros de dados repetidos, divididos pelo total de quadros de dados. Se você contar as repetições de todos os tipos, o resultado sai inflado.</p>
<p>Muitas repetições têm três causas principais:</p>
<ul><li><b>sinal fraco:</b> só os clientes distantes sofrem;</li><li><b>disputa:</b> piora com a sala cheia;</li><li><b>interferência ou terminal oculto:</b> acontece mesmo com sinal bom.</li></ul>
<p>Compare o horário calmo com o cheio, e um cliente perto com um longe. A diferença aponta a causa melhor que um número isolado.</p>`}
];
