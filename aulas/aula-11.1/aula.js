/* Aula do professor — Aula 11.1. Uma seção por slide. Base: Aula 11.1 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11a;
   a ficha dos Labs 11.1 e 11.4 (09/12/2026) e medições de 18/12/2026 no Windows 11 (Intel AX201, 5 GHz, canal 36).
   Fontes conferidas em 18/12/2026 (texto literal): Microsoft Learn (WLAN_ASSOCIATION_ATTRIBUTES), Cisco (VoWLAN Design Recommendations; Site Survey and RF Design Validation),
   Wikipedia (Johnson–Nyquist noise, tabela por largura de canal); Anatel 2026 só por imprensa (Teletime, Canaltech, Minha Operadora).
   Fórmula do espaço livre: ITU-R P.525 não lida; constante recalculada a partir de 20 log(4πdf/c) = 32,45 dB para km e MHz. */
window.AULA=[
{t:"O que o rádio muda",html:`<p>No cabo, o sinal vai de uma ponta à outra quase sem companhia. No ar, quatro coisas mudam:</p>
<ul><li><b>o sinal enfraquece</b> com a distância e a cada parede;</li>
<li><b>há interferência:</b> vizinhos no mesmo canal, Bluetooth, forno de micro-ondas;</li>
<li><b>há múltiplos caminhos:</b> o sinal reflete e chega várias vezes, somando-se ou se cancelando. Por isso, mover o notebook alguns centímetros pode mudar a medida;</li>
<li><b>o meio é de todos:</b> no mesmo canal, um fala por vez.</li></ul>
<p>Quem faz o papel do switch é a <b>estação-base</b>: o ponto de acesso (AP, <i>access point</i>) no Wi-Fi ou a torre na rede celular. Com ela, o modo é <b>infraestrutura</b>; sem ela, aparelhos falando direto, é <b>ad hoc</b>.</p>`},
{t:"dBm sem medo",html:`<p>O sinal recebido é minúsculo. Escrever 0,0000001 mW é ruim de ler e de comparar. O <b>dBm</b> resolve: conta as casas decimais.</p>
<p>O <b>logaritmo de base 10</b> responde "10 elevado a quanto dá este número?". De 100, é 2; de 0,01, é −2. Multiplicado por 10, vira decibel:</p>
<p class="mono">dBm = 10 × log(potência em mW)</p>
<div class="tw"><table><tr><td>100 mW</td><td>20 dBm</td></tr><tr><td>1 mW</td><td>0 dBm</td></tr><tr><td>0,001 mW</td><td>−30 dBm</td></tr><tr><td>0,0000001 mW</td><td>−70 dBm</td></tr></table></div>
<p><b>Negativo não quer dizer "sem sinal".</b> Quer dizer menos de 1 mW. Quanto mais perto de zero, mais forte.</p>`},
{t:"dB: some, não multiplique",html:`<p><b>dBm é uma potência; dB é uma comparação.</b></p>
<ul><li>+3 dB: quase o dobro;</li><li>+10 dB: dez vezes;</li><li>−3 dB: quase a metade;</li><li>−10 dB: um décimo.</li></ul>
<p>De −80 para −60 dBm são 20 dB: 10 × 10 = <b>100 vezes</b> mais forte.</p>
<p>A vantagem: o que seria multiplicar vira <b>somar</b>. Transmissor de 17 dBm, antena de 4 dBi, cabo que perde 1 dB: 17 + 4 − 1 = <b>20 dBm</b>.</p>
<p>Esse total é a <b>EIRP</b> (<i>Equivalent Isotropic Radiated Power</i>, potência isotrópica irradiada equivalente), o valor que a regulamentação limita. O <b>dBi</b> mede o ganho da antena em relação a uma antena ideal que irradia igual para todos os lados. A antena não cria energia: só a concentra numa direção.</p>`},
{t:"Distância e frequência",html:`<p>Sem obstáculos, a perda segue uma conta:</p>
<p class="mono">perda = 20 log(km) + 20 log(MHz) + 32,44</p>
<p>Duas regras saem dela:</p>
<ul><li>dobrou a distância: <b>6 dB</b> a menos;</li><li>de 2,4 para 5 GHz: cerca de <b>6,5 dB</b> a menos, com antenas de mesmo ganho.</li></ul>
<p>A 10 metros, são 60,2 dB no canal 6 e 66,7 dB no canal 36.</p>
<p><b>Este é o melhor caso.</b> Paredes, móveis e pessoas somam perda. A Cisco considera 5 dB só para a cabeça e o corpo de quem segura o telefone.</p>`},
{t:"Sinal, ruído e a diferença",html:`<p><b>RSSI</b> é a força do sinal que chega. <b>Ruído de fundo</b> é o que o rádio ouve quando ninguém fala com ele. O que decide é a distância entre os dois, a <b>SNR</b>:</p>
<p class="mono">SNR = −60 − (−92) = 32 dB</p>
<p>É como conversar num bar: não importa só falar alto, importa falar <b>mais alto que o barulho</b>. Com SNR alta, o rádio usa modulações rápidas; quando ela cai, ele reduz a taxa para continuar sendo entendido.</p>
<p><b>O ruído tem um mínimo físico</b>, que depende da largura do canal: cerca de −101 dBm em 20 MHz, −98 em 40, −95 em 80 e −92 em 160 MHz. Cada vez que o canal dobra, entram 3 dB a mais de ruído. Canal largo é mais rápido, mas exige sinal melhor.</p>`},
{t:"O percentual do Windows",html:`<p>O comando <span class="mono">netsh wlan show interfaces</span> mostra um percentual. A Microsoft define: 0% são −100 dBm, 100% são −50 dBm, com linha reta entre eles.</p>
<p><b>Na prática, nem sempre bate.</b> Neste notebook:</p>
<div class="tw"><table><tr><th>Sinal</th><th>Pela conta</th><th>Campo Rssi</th></tr><tr><td>81%</td><td>−59,5 dBm</td><td>−55 dBm</td></tr><tr><td>85%</td><td>−57,5 dBm</td><td>−55 dBm</td></tr><tr><td>87%</td><td>−56,5 dBm</td><td>−54 dBm</td></tr></table></div>
<p>Se o campo <span class="mono">Rssi</span> aparecer, anote <b>ele</b>. Sem ele, use a conta e escreva "estimado".</p>
<p>O Windows não mostrou o ruído. Sem essa medida, a SNR é uma estimativa.</p>`},
{t:"As três faixas",html:`<ul><li><b>2,4 GHz:</b> vai mais longe e atravessa melhor; tem só três canais de 20 MHz sem sobreposição e muita interferência.</li>
<li><b>5 GHz:</b> mais canais, alcance menor. Em parte deles, o AP precisa procurar radares e sair do canal se achar um (DFS, <i>Dynamic Frequency Selection</i>).</li>
<li><b>6 GHz:</b> canais largos e pouca gente; só para Wi-Fi 6E e 7.</li></ul>
<p><b>No Brasil, a faixa de 6 GHz encolheu.</b> Em agosto de 2026, a Anatel (Agência Nacional de Telecomunicações) limitou o Wi-Fi a 5925–6425 MHz, com obrigatoriedade a partir de 1º/03/2027. Equipamentos com certificado válido depois dessa data terão de ser adequados. Antes de comprar APs ou planejar canais de 6 GHz, confira essa parte da faixa.</p>
<p class="muted">Decisão conferida em três veículos de imprensa; o ato oficial não foi lido.</p>`},
{t:"Mais potência não resolve",html:`<p>Uma conversa tem dois lados. Se o AP grita e o celular sussurra, o celular mostra "sinal cheio", mas o AP não o escuta.</p>
<p>Por isso a Cisco recomenda potências <b>parecidas</b> nos dois lados. Em voz, a diferença aparece como <b>áudio de um lado só</b>.</p>
<p><b>Dois outros motivos para não aumentar:</b></p>
<ul><li>o AP passa a disputar tempo com os APs mais distantes no mesmo canal;</li>
<li>o <b>terminal oculto</b> continua lá: duas estações que ouvem o AP, mas não se ouvem, falam juntas e colidem. A Aula 11.3 mostra como o Wi-Fi reduz isso.</li></ul>
<p>Quase sempre a saída é <b>mais APs com menos potência</b>, e não o contrário.</p>`},
{t:"Medir antes de instalar",html:`<p>O <b>site survey</b> é o levantamento do local: andar pelo ambiente medindo sinal e ruído, para decidir onde pôr cada AP.</p>
<p><b>Meta para voz</b> (guia da Cisco): na borda da área, sinal de <b>−67 dBm</b>, ruído de no máximo −92 dBm e, portanto, SNR de <b>25 dB</b>. É referência de projeto, não norma.</p>
<p><b>Três cuidados:</b></p>
<ul><li>meça com o aparelho que será usado: cada antena ouve de um jeito;</li>
<li>meça com portas fechadas e pessoas no local;</li>
<li>o que não é Wi-Fi (micro-ondas, câmera analógica) não aparece na lista de redes. Para vê-lo, é preciso um analisador de espectro.</li></ul>
<p>E a pergunta do começo, "sinal ótimo e rede lenta"? Sinal forte só mostra que o seu aparelho ouve bem o AP. Se o canal está cheio, a fila é de <b>tempo</b>, não de sinal.</p>`}
];
