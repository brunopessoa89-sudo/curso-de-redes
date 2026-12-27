/* Aula do professor — Aula 9.3. Uma seção por slide. Base: Aula 9.3 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9c,
   a Trilha Python do Módulo 9 (executada em 17/12/2026, Windows 11, Python 3.14.7, endereço de loopback 127.0.0.1)
   e o complemento TFTP da ficha do Lab 12.1 (10/12/2026).
   RTT (Módulo 1), ACK (Módulo 4), checksum (aula 9.2) e portas (aula 9.1) já foram apresentados. */
window.AULA=[
{t:"Por que estudar a transferência confiável",html:`<p>A rede por baixo do transporte é o IP, que trabalha no "melhor esforço": um pacote pode chegar com bits trocados, pode não chegar e pode chegar fora de ordem. Mesmo assim, um arquivo baixado chega inteiro e na ordem certa.</p>
<p>Quem faz isso é um pequeno conjunto de mecanismos. Eles aparecem, com nomes e detalhes diferentes, em todo protocolo confiável: no TCP, no QUIC e até no Wi-Fi, que confirma cada quadro.</p>
<p>Nesta aula, você monta esse protocolo peça por peça, sempre respondendo à mesma pergunta: <b>que falha a peça anterior não resolve?</b> Depois, mede o preço da solução mais simples, o "pare e espere".</p>
<p class="muted">Fundamentos além do CCNA; base para as aulas 9.4 a 9.7.</p>`},
{t:"Os quatro mecanismos",html:`<p>Toda transferência confiável combina quatro peças:</p>
<ul><li><b>Checksum:</b> detecta que os bits mudaram no caminho (aula 9.2).</li>
<li><b>Confirmação (ACK):</b> o receptor avisa o remetente de que recebeu.</li>
<li><b>Número de sequência:</b> identifica cada pacote. Com ele, o receptor reconhece uma cópia repetida (duplicata) e põe os pacotes em ordem.</li>
<li><b>Temporizador:</b> se o ACK não chega no prazo, o remetente supõe que algo se perdeu e envia de novo (retransmite).</li></ul>
<p>Nenhuma peça resolve tudo sozinha. Cada uma entra para cobrir uma falha que as outras deixam passar, como você verá a seguir.</p>`},
{t:"Canal que corrompe: checksum, ACK e NAK",html:`<p>Comece com um canal perfeito: o remetente envia e pronto. Agora suponha que o canal troque bits. O receptor recebe lixo e não tem como saber.</p>
<p>A primeira correção tem três partes:</p>
<ol><li>O remetente envia o pacote com um <b>checksum</b>.</li>
<li>O receptor confere. Se estiver certo, responde <b>ACK</b> (confirmação positiva). Se estiver errado, responde <b>NAK</b> (<i>negative acknowledgment</i>, confirmação negativa).</li>
<li>Ao receber um NAK, o remetente <b>retransmite</b> o mesmo pacote.</li></ol>
<p>Enquanto espera a resposta, o remetente não envia nada novo. Esse é o "pare e espere" (<i>stop-and-wait</i>): um pacote de cada vez.</p>
<p>O NAK não é obrigatório. Basta o receptor repetir o ACK do último pacote correto: o remetente entende que o pacote seguinte não chegou bem. O TCP não tem NAK e usa ACKs repetidos (aula 9.6).</p>`},
{t:"Quando o ACK também se corrompe: o número de sequência",html:`<p>A resposta do receptor também atravessa o canal e também pode chegar com bits trocados. O remetente recebe algo que não é nem ACK nem NAK. O que fazer?</p>
<p>A saída mais segura é retransmitir. Mas isso cria outro problema: se o pacote tinha chegado bem, o receptor recebe uma <b>duplicata</b> e não sabe se é um dado novo ou o mesmo de novo.</p>
<p>A solução é o <b>número de sequência</b>. O remetente marca cada pacote. Quando chega um número já recebido, o receptor descarta a cópia, mas confirma de novo, para o remetente poder seguir.</p>
<p>No "pare e espere", só existe um pacote em trânsito. O receptor só precisa distinguir "o próximo" de "o mesmo outra vez". Por isso <b>bastam os números 0 e 1</b>, alternados.</p>`},
{t:"Canal que perde: o temporizador",html:`<p>Agora o canal também perde pacotes. Se o dado ou o ACK some, ninguém avisa nada: o remetente fica esperando para sempre.</p>
<p>A peça que falta é o <b>temporizador</b>. A cada envio, o remetente dispara um prazo. Se o ACK não chega até lá, ele retransmite.</p>
<ul><li>Se o <b>dado</b> se perdeu, a retransmissão resolve.</li>
<li>Se o <b>ACK</b> se perdeu, a retransmissão chega como duplicata. O número de sequência permite descartá-la.</li></ul>
<p>O prazo é um compromisso:</p>
<ul><li><b>curto demais:</b> o temporizador vence antes de o ACK chegar. O remetente retransmite sem necessidade e ocupa a rede com cópias;</li>
<li><b>longo demais:</b> cada perda custa uma espera longa.</li></ul>
<p>O prazo certo depende do RTT medido; o TCP o calcula continuamente (aula 9.6).</p>`},
{t:"O preço do \"pare e espere\"",html:`<p>O protocolo agora é confiável. Mas quanto do enlace ele usa?</p>
<p>Chame de L o tamanho do pacote em bits e de R a taxa do enlace em bits por segundo:</p>
<ul><li>L/R é o tempo para colocar o pacote no enlace (tempo de transmissão);</li>
<li>depois disso, o remetente fica parado até o ACK voltar, cerca de um RTT.</li></ul>
<p>A <b>utilização</b> é a fração do tempo em que o remetente está transmitindo:</p>
<p class="mono" style="text-align:center">U = (L/R) ÷ (RTT + L/R)</p>
<p><b>Exemplo 9.3.1:</b> enlace de 1 Gb/s, pacote de 1500 bytes (12.000 bits), RTT de 30 ms:</p>
<ul><li>L/R = 12.000 ÷ 10⁹ = <b>12 µs</b>;</li>
<li>U = 0,012 ÷ 30,012 ≈ <b>0,04%</b>;</li>
<li>a vazão fica em cerca de <b>400 kb/s</b>, num enlace de 1 Gb/s.</li></ul>
<p>O remetente passa mais de 99,9% do tempo esperando.</p>`},
{t:"Vários pacotes em voo (pipelining)",html:`<p>A saída é não esperar: o remetente mantém <b>vários pacotes "em voo"</b>, enviados e ainda sem confirmação. Esse envio em sequência, sem parar, chama-se <i>pipelining</i>.</p>
<p>Quantos pacotes? Enquanto o primeiro vai e o ACK dele volta (um RTT), o remetente deveria continuar transmitindo. Então ele precisa ter em voo pelo menos:</p>
<p class="mono" style="text-align:center">1 + RTT ÷ (L/R) pacotes</p>
<p>No Exemplo 9.3.1: 1 + 30 ms ÷ 12 µs ≈ <b>2.501 pacotes</b>. Em bytes, isso é aproximadamente o <b>produto banda × atraso</b>, assunto da aula 9.6.</p>
<p>O pipelining tem um custo:</p>
<ul><li>números de sequência numa faixa maior que 0 e 1;</li>
<li>memória (buffer) no remetente, para guardar o que pode precisar ser retransmitido, e, conforme o método, também no receptor;</li>
<li>uma regra para recuperar as perdas: Go-Back-N ou repetição seletiva (aula 9.4).</li></ul>`},
{t:"Erros comuns",html:`<p><b>"Basta um enlace mais rápido."</b> No "pare e espere", isso piora a utilização. Com R maior, L/R diminui, mas o tempo parado (RTT) continua igual e passa a pesar ainda mais. Com 10 Gb/s no Exemplo 9.3.1, a vazão quase não muda, e U cai para cerca de 0,004%.</p>
<p><b>"Numa LAN, o atraso é tão pequeno que não importa."</b> Exemplo 9.3.2: enlace de 100 Mb/s, pacote de 1460 bytes, RTT de 1 ms:</p>
<ul><li>L/R = 11.680 ÷ 10⁸ = 116,8 µs;</li>
<li>U = 0,1168 ÷ 1,1168 ≈ <b>10,5%</b>, cerca de 10,5 Mb/s.</li></ul>
<p>Mesmo com 1 ms de RTT, o "pare e espere" desperdiça quase 90% do enlace.</p>
<p><b>"O temporizador resolve tudo, então pode ser curto."</b> Um prazo menor que o RTT faz o remetente retransmitir pacotes que não se perderam. As cópias ocupam a rede e não aceleram nada.</p>`},
{t:"Na profissão",html:`<p><b>Protocolos legados.</b> O TFTP (<i>Trivial File Transfer Protocol</i>, RFC 1350; Módulo 10) envia um bloco de 512 bytes e espera o ACK antes do próximo. No Lab 12.1, a captura mostrou exatamente isso: bloco 1, ACK 1, bloco 2, ACK 2. Por isso, copiar uma imagem de IOS por TFTP através de uma WAN é muito lento. Prefira SCP (<i>Secure Copy</i>, cópia de arquivos sobre o SSH) ou HTTP(S) (Módulo 12).</p>
<p><b>Aplicações.</b> Uma aplicação que faz uma requisição, espera a resposta e só então faz a próxima se comporta como "pare e espere", mesmo sobre TCP. A lentidão vem do desenho da aplicação, não da rede: mais banda não ajuda, menos RTT ou requisições em paralelo ajudam.</p>
<p><b>Diagnóstico.</b> Quando uma transferência fica muito abaixo da banda do enlace, compare a vazão com L/RTT, o que caberia se só um pacote estivesse em voo por RTT. Se forem parecidas, o gargalo é a espera, não a banda.</p>`}
];
