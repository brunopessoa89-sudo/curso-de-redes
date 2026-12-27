/* Aula do professor — Aula 4.3. Uma seção por slide. Base: Aula 4.3 da cópia de revisão (v2_revisao/modulo-04.md).
   Complementos com citação: Silvério, Guia Definitivo CCNA 200-301, p. 126–128 e 132 impressas.
   Estrutura do endereço, máscara e prefixo vêm da aula 4.2; sub-redes de tamanhos diferentes são a aula 4.4. */
window.AULA=[
{t:"A conta de todo dia",html:`
<p>Dado um endereço e um prefixo, qual é a rede, o broadcast e a faixa de hosts? Essa conta aparece em todo projeto, em toda prova e em quase todo chamado de endereçamento. "O host não fala com o gateway" muitas vezes é um gateway fora da sub-rede do host, e só a conta mostra isso.</p>
<p>Na aula 4.2 você viu que a máscara separa rede e host, e que a rede tem os bits de host em 0 e o broadcast os tem em 1. Fazer isso convertendo tudo para binário funciona, mas é lento. Esta aula ensina um método que resolve de cabeça a maioria dos casos: o <b>octeto interessante</b>.</p>
<p>Ao fim, você vai calcular rede, broadcast, primeiro e último host e quantidade de hosts para qualquer prefixo, dizer se dois endereços estão na mesma sub-rede e dividir um bloco em sub-redes iguais. Tópicos CCST 2.2 e CCNA v2.0 1.3.</p>`},
{t:"O octeto interessante e o bloco",html:`
<p>Os dois primeiros passos localizam onde a conta acontece:</p>
<ol><li><b>Ache o octeto interessante:</b> aquele em que a máscara não é nem 255 nem 0. Nos octetos com 255, tudo é rede e nada muda; nos com 0, tudo é host.</li>
<li><b>Calcule o tamanho do bloco:</b> 256 menos o valor da máscara nesse octeto.</li></ol>
<p>Para 172.16.35.123/20, a máscara é 255.255.<b>240</b>.0. O octeto interessante é o 3º, e o bloco é 256 − 240 = <b>16</b>. Isso quer dizer que, no 3º octeto, as sub-redes começam de 16 em 16: 0, 16, 32, 48…</p>
<p>Um cuidado: se o prefixo for múltiplo de 8 (/8, /16, /24), não há octeto interessante. A máscara só tem 255 e 0, e a rede é o endereço com os octetos de host zerados.</p>`},
{t:"Rede, broadcast e hosts",html:`
<p>Os outros três passos dão o resultado:</p>
<ol start="3"><li><b>Rede:</b> o maior múltiplo do bloco que seja menor ou igual ao valor do endereço no octeto interessante. Os octetos à direita ficam em 0.</li>
<li><b>Broadcast:</b> rede + bloco − 1 no octeto interessante. Os octetos à direita ficam em 255.</li>
<li><b>Hosts:</b> do endereço de rede + 1 ao broadcast − 1. Quantidade: 2<sup>(32 − prefixo)</sup> − 2.</li></ol>
<p><b>Exemplo 4.3.1 — 172.16.35.123/20.</b> Bloco 16 no 3º octeto. Múltiplos de 16 até 35: 0, 16, <b>32</b>. A rede é <b>172.16.32.0</b>. O broadcast é 32 + 16 − 1 = 47 no 3º octeto e 255 no 4º: <b>172.16.47.255</b>. Os hosts vão de 172.16.32.1 a 172.16.47.254: 2<sup>12</sup> − 2 = <b>4.094</b>.</p>`},
{t:"No último octeto e a tabela de referência",html:`
<p>Quando o prefixo está entre /25 e /30, o octeto interessante é o 4º, e a conta fica ainda mais direta.</p>
<p><b>Exemplo 4.3.2 — 10.1.1.130/26.</b> Máscara 255.255.255.<b>192</b>; bloco 256 − 192 = 64; múltiplos: 0, 64, <b>128</b>, 192. Rede <b>10.1.1.128</b>; broadcast 128 + 64 − 1 = <b>10.1.1.191</b>; hosts de .129 a .190: <b>62</b>.</p>
<p>Com a prática, alguns valores ficam na memória:</p>
<ul><li>/25: máscara 128, bloco 128, 126 hosts;</li>
<li>/26: 192, bloco 64, 62 hosts;</li>
<li>/27: 224, bloco 32, 30 hosts;</li>
<li>/28: 240, bloco 16, 14 hosts;</li>
<li>/29: 248, bloco 8, 6 hosts;</li>
<li>/30: 252, bloco 4, 2 hosts.</li></ul>
<p>Do /17 ao /23 é a mesma sequência, só que no 3º octeto: /23 tem bloco 2 e 510 hosts; /22, bloco 4 e 1.022; /21, bloco 8 e 2.046; /20, bloco 16 e 4.094.</p>`},
{t:"Por que o método funciona",html:`
<p>Não é mágica: é o binário escondido. A máscara marca com 1 os bits de rede. No octeto interessante, os bits de rede ficam à esquerda e os de host à direita.</p>
<p>Com máscara 240, o octeto é <code>1111 0000</code>: 4 bits de rede, 4 de host. Os 4 bits de rede só conseguem formar os valores 0, 16, 32, 48… 240, ou seja, <b>múltiplos de 16</b>. Os 4 bits de host vão de 0 a 15 dentro de cada bloco.</p>
<p>Então "zerar os bits de host", que é a definição do endereço de rede, é exatamente "descer ao múltiplo do bloco". E "pôr os bits de host em 1", a definição do broadcast, é "ir até o fim do bloco": múltiplo + bloco − 1.</p>
<p>Veja com 35 = <code>0010 0011</code>. Zerando os 4 bits da direita: <code>0010 0000</code> = 32. Pondo-os em 1: <code>0010 1111</code> = 47. Os mesmos 32 e 47 do Exemplo 4.3.1.</p>`},
{t:"Mesma sub-rede?",html:`
<p>Dois endereços estão na mesma sub-rede se, com a mesma máscara, dão o <b>mesmo endereço de rede</b>. É o teste que um host faz antes de enviar qualquer pacote: se o destino está na sua sub-rede, entrega direto; se não, manda para o gateway. E por isso o gateway precisa estar na sub-rede do host.</p>
<p><b>Exemplo 4.3.3.</b> Um host 10.20.33.200/21 tem como gateway 10.20.40.1.</p>
<ul><li>/21 → máscara 255.255.<b>248</b>.0, bloco 8 no 3º octeto.</li>
<li>Host: 33 desce ao múltiplo de 8, que é 32 → rede <b>10.20.32.0</b>, broadcast 10.20.39.255.</li>
<li>Gateway: 40 já é múltiplo de 8 → rede <b>10.20.40.0</b>.</li></ul>
<p>Redes diferentes: o gateway está <b>fora</b> da sub-rede do host, e o host não consegue alcançá-lo. O sintoma típico é "a rede local funciona, mas nada fora dela".</p>`},
{t:"Dividir um bloco em sub-redes iguais",html:`
<p>Cada bit emprestado da parte de host dobra o número de sub-redes. Para dividir um /24 em 4, empreste 2 bits (2<sup>2</sup> = 4): o prefixo vira /26, e as sub-redes são .0, .64, .128 e .192, com 64 endereços cada.</p>
<p><b>Exemplo 4.3.4.</b> 192.168.10.0/24 em 8 sub-redes: 8 = 2<sup>3</sup>, empresta 3 bits, <b>/27</b>, bloco de 32. Sub-redes .0, .32, .64, .96, .128, .160, .192 e .224, cada uma com 30 hosts. O host 192.168.10.77 está na terceira, 192.168.10.<b>64</b>/27 (hosts .65 a .94, broadcast .95).</p>
<p><b>E quando o número não é potência de 2?</b> Arredonde para cima. "Pelo menos 12 sub-redes" a partir de 10.0.0.0/8 pede 4 bits, porque 3 só dariam 8. O resultado é /12, máscara 255.240.0.0, 16 sub-redes de 2<sup>20</sup> = 1.048.576 endereços. O bloco, 16, está no 2º octeto: a primeira vai até 10.15.255.255, a segunda começa em 10.16.0.0. As 4 que sobram ficam de reserva (Silvério, p. 126–128).</p>
<p>O atalho também funciona ao contrário: se você sabe o tamanho do bloco que quer, a máscara no octeto interessante é 256 − tamanho. Bloco de 32, máscara 224; bloco de 4, máscara 252 (Silvério, p. 132).</p>`},
{t:"Endereços que parecem inválidos",html:`
<p>Quem só trabalhou com /24 acostuma a achar que todo endereço terminado em .0 é uma rede e todo terminado em .255 é broadcast. Com prefixos menores que /24, isso deixa de valer:</p>
<ul><li><b>10.0.0.255/23</b> é um host válido. A sub-rede vai de 10.0.0.0 a 10.0.1.255; o .255 do 3º octeto 0 está no meio dela.</li>
<li><b>10.0.1.0/23</b> também é host válido, pelo mesmo motivo.</li>
<li><b>10.5.7.255/22</b> <b>não</b> é: com bloco 4 no 3º octeto, 7 desce a 4, a rede é 10.5.4.0 e o broadcast é 10.5.7.255. É exatamente o broadcast.</li></ul>
<p>A regra é sempre a mesma: só a conta diz se um endereço é rede, broadcast ou host. O último octeto sozinho não diz.</p>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Erros comuns.</b></p>
<ul><li><b>Usar o bloco no octeto errado.</b> Num /20, o bloco 16 está no <b>3º</b> octeto, não no 4º. Primeiro ache o octeto interessante, depois calcule.</li>
<li><b>Esquecer o −2.</b> Um /27 tem 32 endereços e 30 hosts.</li>
<li><b>"Todo endereço terminado em .0 é rede."</b> Depende do prefixo.</li></ul>
<p><b>No trabalho.</b></p>
<ul><li><b>Suporte:</b> conferir se o gateway está na mesma sub-rede que o host é um dos primeiros testes quando a rede local funciona, mas nada fora dela.</li>
<li><b>NOC (<i>Network Operations Center</i>, a central que monitora a rede) e provedor:</b> um pedido de liberação de firewall "para a rede 10.20.33.0/21" não tem endereço de rede válido; a rede é 10.20.32.0/21. Reconhecer isso evita regras erradas.</li></ul>
<p>Na próxima aula, as sub-redes deixam de ter o mesmo tamanho: é o VLSM.</p>`}];
