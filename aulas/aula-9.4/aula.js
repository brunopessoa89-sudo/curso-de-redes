/* Aula do professor — Aula 9.4. Uma seção por slide. Base: Aula 9.4 da cópia de revisão (v2_revisao/modulo-09.md), com o lote L9d,
   e o desafio 3 da Trilha Python (Go-Back-N e repetição seletiva executados em 17/12/2026, Windows 11, Python 3.14.7, 127.0.0.1).
   Opções do SYN (9.5) e filtros de análise do Wireshark (9.6 e 9.8) ficam para as aulas seguintes.
   ACK, número de sequência, temporizador, "pare e espere" e pipelining vêm da aula 9.3. */
window.AULA=[
{t:"Por que estudar o Go-Back-N e a repetição seletiva",html:`<p>Na aula 9.3, o pipelining resolveu o desperdício do "pare e espere": o remetente passou a ter vários pacotes em voo. Mas isso abre uma pergunta nova: <b>quando um deles se perde, o que fazer com os que vieram depois?</b></p>
<p>Há duas respostas clássicas:</p>
<ul><li><b>Go-Back-N</b> (GBN, "volte N"): o remetente volta ao pacote perdido e reenvia tudo a partir dele;</li>
<li><b>repetição seletiva</b> (SR, <i>selective repeat</i>): o remetente reenvia só o que se perdeu.</li></ul>
<p>O TCP combina as duas. Sem entender ambas, fica difícil ler uma captura com retransmissões e saber se o que o remetente fez era o esperado.</p>
<p class="muted">Fundamentos além do CCNA.</p>`},
{t:"A janela deslizante",html:`<p>O remetente não envia sem limite. Ele pode ter até <b>N</b> pacotes enviados e ainda não confirmados. N é o tamanho da <b>janela</b>.</p>
<p>Imagine os números de sequência numa fila:</p>
<ul><li><b>base</b>: o pacote mais antigo ainda sem confirmação;</li>
<li><b>próximo</b>: o primeiro número ainda não usado;</li>
<li>a janela vai de base até base + N − 1. Dentro dela, o remetente pode enviar; fora dela, espera.</li></ul>
<p>Quando a base é confirmada, a janela <b>desliza</b> para a frente e libera o envio de um pacote novo. Por isso o nome "janela deslizante".</p>
<p>Com N = 1, volta-se ao "pare e espere". Com N grande o bastante (aula 9.3: 1 + RTT ÷ (L/R)), o enlace fica ocupado.</p>`},
{t:"Go-Back-N: o receptor simples",html:`<p>No Go-Back-N, o receptor é o mais simples possível:</p>
<ul><li>ele só aceita o pacote que está esperando, <b>em ordem</b>;</li>
<li>um pacote que chega fora de ordem é <b>descartado</b>, mesmo que esteja correto;</li>
<li>o ACK é <b>cumulativo</b>: "ACK n" quer dizer "recebi tudo até n". A cada pacote descartado, o receptor repete o ACK do último pacote em ordem.</li></ul>
<p>O remetente usa <b>um só temporizador</b>, o do pacote mais antigo sem confirmação. Quando ele vence, o remetente volta à base e reenvia <b>o perdido e todos os seguintes</b> já enviados. Daí o nome: volta N.</p>
<p>O ACK cumulativo tem uma vantagem: se um ACK se perde e o seguinte chega, o seguinte confirma os dois. Ninguém precisa retransmitir.</p>`},
{t:"Exemplo 9.4.1: uma perda no Go-Back-N",html:`<p>Janela 4, seis pacotes (0 a 5), e o pacote 2 se perde:</p>
<ol><li>O remetente envia 0, 1, 2 e 3.</li>
<li>O receptor recebe 0 e 1 e confirma (ACK 0, ACK 1). O 2 se perde.</li>
<li>Os ACKs 0 e 1 fazem a janela deslizar, e o remetente envia 4 e 5.</li>
<li>O receptor recebe 3, 4 e 5 fora de ordem: descarta os três e repete o ACK 1 três vezes.</li>
<li>O temporizador do 2 vence. O remetente reenvia 2, 3, 4 e 5, que agora chegam em ordem.</li></ol>
<p><b>Total:</b> 6 pacotes úteis e <b>10 transmissões</b>. Uma única perda custou 4 retransmissões, porque 3, 4 e 5 chegaram bem e foram jogados fora.</p>
<p>Com uma janela maior, a conta piora: mais pacotes estão em voo depois do perdido, e todos voltam.</p>`},
{t:"Repetição seletiva: só o que falta",html:`<p>A repetição seletiva muda os dois lados:</p>
<ul><li>o receptor <b>guarda</b> no buffer os pacotes corretos que chegam fora de ordem e confirma cada um;</li>
<li>o ACK é <b>individual</b>: "ACK n" quer dizer "recebi o n";</li>
<li>o remetente tem <b>um temporizador por pacote</b> e reenvia só aquele cujo prazo venceu;</li>
<li>quando o pacote que faltava chega, o receptor entrega à aplicação, em ordem, tudo o que estava guardado.</li></ul>
<p><b>Exemplo 9.4.2</b>, mesmo cenário: o receptor guarda 3, 4 e 5 e envia ACK 3, ACK 4 e ACK 5. Vence só o temporizador do 2, e só o 2 é reenviado. Ao recebê-lo, o receptor entrega 2, 3, 4 e 5 de uma vez.</p>
<p><b>Total: 7 transmissões</b>, uma só retransmissão.</p>`},
{t:"Comparação e custos",html:`<p>Lado a lado:</p>
<ul><li><b>ACK:</b> cumulativo no GBN, individual na SR;</li>
<li><b>pacote fora de ordem:</b> o GBN descarta, a SR guarda;</li>
<li><b>temporizador:</b> um só no GBN, um por pacote na SR;</li>
<li><b>numa perda:</b> o GBN reenvia o perdido e os seguintes, a SR só o perdido.</li></ul>
<p>A SR retransmite menos, mas não sai de graça: o receptor precisa de buffer e de reordenação, e o remetente precisa de um temporizador por pacote.</p>
<p><b>Dois erros comuns:</b></p>
<ul><li>"No GBN, o receptor guarda os pacotes fora de ordem." Não guarda: descarta. É justamente por isso que o remetente reenvia todos.</li>
<li>"A repetição seletiva sempre retransmite menos, então não tem custo." O custo é a memória e o processamento no receptor e os vários temporizadores no remetente.</li></ul>`},
{t:"O limite da janela",html:`<p>Os números de sequência ocupam um campo de tamanho fixo. Com k bits, existem 2ᵏ números, e eles se repetem: depois do último vem o 0 de novo.</p>
<p>Isso impõe um limite à janela:</p>
<ul><li><b>repetição seletiva:</b> no máximo 2ᵏ ÷ 2;</li>
<li><b>Go-Back-N:</b> no máximo 2ᵏ − 1.</li></ul>
<p><b>Exemplo 9.4.3:</b> 2 bits (números 0 a 3) e janela 3 na SR.</p>
<ol><li>O remetente envia 0, 1 e 2. O receptor recebe os três, confirma e passa a aceitar 3, 0 e 1.</li>
<li>Os três ACKs se perdem. Sem confirmação, o remetente retransmite o 0 <b>antigo</b>.</li>
<li>O receptor está esperando um 0 <b>novo</b> e aceita o antigo como se fosse novo: um dado duplicado vai para a aplicação.</li></ol>
<p>Com janela 2 (4 ÷ 2), o 0 antigo cai fora da janela do receptor, que o reconhece como repetido e apenas confirma de novo.</p>`},
{t:"E o TCP?",html:`<p>O TCP é um híbrido das duas estratégias:</p>
<ul><li>o ACK é <b>cumulativo</b>, como no GBN;</li>
<li>mas o receptor <b>guarda</b> os segmentos fora de ordem, como na SR;</li>
<li>com a opção <b>SACK</b> (<i>selective acknowledgment</i>, confirmação seletiva; RFC 2018), o receptor informa os blocos que já tem, e o remetente retransmite <b>só o que falta</b>. Os dois lados combinam o SACK no início da conexão (aula 9.5).</li></ul>
<p>Os números de sequência do TCP têm 32 bits e contam <b>bytes</b>, não pacotes. São cerca de 4,3 bilhões de valores, e o limite da janela não é problema na prática.</p>
<p>Em enlaces muito rápidos, o contador pode dar a volta enquanto um segmento antigo ainda vaga pela rede. A opção de <i>timestamps</i> (marcas de tempo) protege contra isso: é o PAWS (<i>Protection Against Wrapped Sequences</i>, proteção contra números de sequência que deram a volta; RFC 7323).</p>`},
{t:"Na profissão",html:`<p><b>Captura.</b> Suponha que o Wireshark marque vários segmentos seguidos como retransmissão depois de uma única perda. Esse é o padrão do Go-Back-N. O par de hosts provavelmente não combinou o SACK. Como ler as opções do SYN fica para a aula 9.5, e os filtros de análise do Wireshark, para as aulas 9.6 e 9.8.</p>
<p>A pergunta a fazer diante de cada retransmissão é a desta aula: o remetente reenviou só o que faltava ou tudo a partir da perda?</p>
<p><b>Enlaces sem fio.</b> O Wi-Fi (Módulo 11) também confirma e retransmite no próprio enlace. Entender as estratégias ajuda a interpretar a interação entre as retransmissões no rádio e as do TCP.</p>`}
];
