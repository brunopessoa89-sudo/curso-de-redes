/* Aula do professor — Aula 11.2. Uma seção por slide. Base: Aula 11.2 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11b;
   medições de 18/12/2026 no Windows 11 (Intel AX201): netsh wlan e log WLAN-AutoConfig (conexão de 14/12/2026).
   Fontes conferidas em 18/12/2026 (texto literal): Wikipedia (List of WLAN channels; Wi-Fi 6; IEEE 802.11ac-2013; Wi-Fi 7; Beacon frame).
   Cisco, "Channel Deployment Issues for 2.4-GHz 802.11 WLANs": só por trechos de resultado de busca. A norma IEEE não foi lida. */
window.AULA=[
{t:"Quatro siglas, uma rede",html:`<p>Imagine uma empresa com três pontos de acesso (AP) e uma rede chamada CORP.</p>
<ul><li><b>SSID</b> (<i>Service Set Identifier</i>): o nome, CORP. É o que a pessoa vê;</li>
<li><b>BSS</b> (<i>Basic Service Set</i>): um AP com os clientes ligados a ele. São três;</li>
<li><b>BSSID:</b> o endereço de cada BSS, em geral o MAC do rádio. São pelo menos três, e mais se o AP usar duas faixas;</li>
<li><b>ESS</b> (<i>Extended Service Set</i>): os três BSS juntos, com o mesmo nome e a mesma rede cabeada por trás.</li></ul>
<p><b>No chamado, anote o BSSID.</b> "A CORP está lenta" não diz qual dos APs tem o problema; o BSSID diz.</p>`},
{t:"As gerações",html:`<p>O nome comercial facilita a compra. O que muda por dentro:</p>
<ul><li><b>Wi-Fi 4</b> (802.11n): várias antenas enviando fluxos em paralelo, o MIMO (<i>Multiple-Input Multiple-Output</i>);</li>
<li><b>Wi-Fi 5</b> (802.11ac): canais de 80 e 160 MHz, só em 5 GHz;</li>
<li><b>Wi-Fi 6</b> (802.11ax): OFDMA (<i>Orthogonal Frequency-Division Multiple Access</i>), que atende vários clientes na mesma transmissão. Na versão <b>6E</b>, usa também 6 GHz;</li>
<li><b>Wi-Fi 7</b> (802.11be): usa mais de uma faixa ao mesmo tempo, o MLO (<i>Multi-Link Operation</i>). Canais de 320 MHz são opcionais.</li></ul>
<p><b>Vale o menor dos dois lados.</b> O notebook das medições é Wi-Fi 6, mas o roteador aparece como 802.11ac: a conexão é Wi-Fi 5.</p>`},
{t:"2,4 GHz: 1, 6 e 11",html:`<p>Os canais ficam a 5 MHz um do outro, mas cada transmissão é reservada com 20 MHz. Resultado: o canal 1 invade o 2, o 3 e o 4.</p>
<p>Com <b>1, 6 e 11</b>, sobram 5 MHz livres entre eles.</p>
<p><b>E o plano 1, 5, 9 e 13?</b> No papel, os canais só se encostam. Mas o sinal real não termina numa parede reta: ele vaza para o lado, e vizinhos próximos se atrapalham. A Cisco recomenda ficar com três canais.</p>
<p><b>Pior que repetir é sobrepor.</b> No mesmo canal, os APs se entendem e revezam. Nos canais 1 e 3, cada um ouve o outro como ruído. Na dúvida, repita o 1; não invente o 3.</p>`},
{t:"5 e 6 GHz: blocos",html:`<p>Aqui os canais de 20 MHz já nascem separados. Canais largos juntam vizinhos em <b>blocos fixos</b>: 36+40 formam 40 MHz; 36+40+44+48, 80 MHz.</p>
<p>Por isso, dois APs em 80 MHz, um no canal 36 e outro no 44, estão no <b>mesmo bloco</b>, e dividem tudo.</p>
<p><b>DFS:</b> do canal 52 ao 144, o AP divide a faixa com radares. Se ouvir um, tem de sair do canal, e os clientes caem ou mudam junto. Não é defeito. Se acontece todo dia, escolha outro canal.</p>
<p><b>6 GHz:</b> nos 500 MHz que o Brasil destina ao Wi-Fi cabem 24 canais de 20 MHz, 3 de 160 ou só 1 de 320.</p>`},
{t:"Largura: um ou todos",html:`<p>Dobrar a largura dobra a faixa de um cliente e corta pela metade os canais disponíveis.</p>
<p>Com 9 canais de 20 MHz (5 GHz sem DFS), sobram 4 de 40 ou 2 de 80.</p>
<ul><li><b>Casa com um AP:</b> 80 MHz, sem culpa.</li><li><b>Escritório:</b> 40 MHz.</li><li><b>Auditório com muitos APs:</b> 20 MHz.</li></ul>
<p>É como uma estrada: uma pista larga serve a um caminhão grande; muitas pistas estreitas servem a mais gente ao mesmo tempo.</p>`},
{t:"De onde vem 585 Mb/s?",html:`<p>A taxa que o Windows mostra sai de uma tabela. Ela depende de quatro coisas:</p>
<ul><li><b>largura</b> do canal;</li><li><b>fluxos</b> (transmissões em paralelo, limitadas pelas antenas);</li>
<li><b>modulação:</b> quantos bits cabem em cada símbolo. O número que resume modulação e proteção contra erro é o <b>MCS</b> (<i>Modulation and Coding Scheme</i>);</li>
<li><b>intervalo de guarda:</b> a pausa entre símbolos, que protege contra reflexões.</li></ul>
<p>Com 80 MHz e 2 fluxos no Wi-Fi 5, 585 e 650 Mb/s podem ser a <b>mesma</b> modulação: só muda a pausa.</p>
<p>Os "9,6 Gb/s" do Wi-Fi 6 exigem 8 fluxos e 160 MHz. O notebook tem 2 fluxos. E nenhuma dessas taxas é a velocidade do download: parte do tempo vai em esperas e confirmações (Aula 11.3).</p>`},
{t:"Do nome ao endereço IP",html:`<ol><li><b>Descoberta:</b> o cliente escuta os anúncios do AP (<i>beacons</i>) ou pergunta (<i>probe request</i>);</li>
<li><b>Autenticação 802.11:</b> em WPA2, uma formalidade; em WPA3 com senha, a senha é provada aqui;</li>
<li><b>Associação:</b> o AP aceita e registra o cliente;</li>
<li><b>Segurança:</b> troca de chaves. Em WPA2, é aqui que a senha é provada;</li>
<li><b>DHCP:</b> só agora o cliente pede um endereço.</li></ol>
<p>Numa conexão real deste notebook, a associação levou <b>34 ms</b> e a segurança, <b>101 ms</b>. Ao todo, do início ao "conectado", 146 ms.</p>
<p><b>Use a ordem no diagnóstico.</b> Senha errada: em WPA2, associa e falha na segurança; em WPA3, falha antes de associar. Endereço 169.254: passou por tudo e parou no DHCP. O problema não é o sinal nem a senha.</p>`},
{t:"O preço dos anúncios",html:`<p>Cada rede anunciada envia um <i>beacon</i> a cada 102,4 ms, quase dez por segundo, <b>mesmo sem ninguém conectado</b>. E envia na taxa mais baixa, para todos entenderem.</p>
<p>Um AP com 4 SSIDs envia 4 anúncios. Se o cliente ouve 5 APs no mesmo canal, são 20.</p>
<p>A 1 Mb/s, com anúncios de 300 bytes, isso ocupa cerca de <b>metade</b> do tempo do canal. A 6 Mb/s, cerca de 8%.</p>
<p><b>Duas decisões saem daí:</b> poucos SSIDs (corporativo, visitantes, IoT) e taxas mínimas mais altas, quando não houver aparelhos antigos.</p>
<p><b>SSID oculto</b> não economiza nem protege: o AP continua anunciando, e o nome aparece quando um cliente se conecta.</p>`},
{t:"Quem escolhe é o cliente",html:`<p>O AP pode sugerir a faixa de 5 ou 6 GHz (<i>band steering</i>), mas <b>a decisão final é do aparelho</b>. É por isso que um celular às vezes fica preso ao AP distante.</p>
<p><b>Roteiro de projeto:</b></p>
<ol><li>conte os clientes, não os metros quadrados;</li>
<li>ponha as pessoas em 5 e 6 GHz; deixe 2,4 GHz para aparelhos simples;</li>
<li>escolha a largura pelo número de APs vizinhos;</li>
<li>distribua os canais e ajuste a potência;</li>
<li>anote nome, local, canal, largura e potência de cada AP.</li></ol>
<p>Se um vizinho instalar um AP amanhã, o plano muda. Por isso ele é revisado, e não guardado.</p>`}
];
