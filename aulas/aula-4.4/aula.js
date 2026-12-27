/* Aula do professor — Aula 4.4. Uma seção por slide. Base: Aula 4.4 da cópia de revisão (v2_revisao/modulo-04.md).
   O cálculo de uma sub-rede é a aula 4.3; o prefixo mais longo na tabela é a aula 4.5 (aqui só é usado). */
window.AULA=[
{t:"Segmentos de tamanhos diferentes",html:`
<p>Uma rede real tem segmentos de tamanhos muito diferentes: centenas de usuários, algumas impressoras, enlaces entre roteadores com dois endereços. Na aula 4.3 você dividiu um bloco em sub-redes <b>iguais</b>. Isso funciona, mas desperdiça.</p>
<p>Pense numa filial com 300 usuários, 100 telefones, 50 visitantes e um enlace ponto a ponto. Se todas as sub-redes tiverem o tamanho da maior (/23, 512 endereços), são 4 × 512 = 2.048 endereços, um /21 inteiro, para usar pouco mais de 450. O enlace sozinho gastaria 512 endereços para usar 2.</p>
<p>A solução é o <b>VLSM</b> (<i>Variable Length Subnet Mask</i>, máscara de sub-rede de tamanho variável): cada sub-rede recebe o prefixo do tamanho que precisa. A mesma filial cabe num /22 e ainda sobra reserva.</p>
<p>Ao fim da aula, você vai fazer um plano VLSM sem sobreposição, agregar prefixos contíguos num prefixo resumido e usar um prefixo mais específico como exceção a um agregado. Tópico CCNA v2.0 1.3.</p>`},
{t:"O menor prefixo que atende",html:`
<p>O primeiro passo é saber de quanto cada segmento precisa. Conte os hosts <b>e o gateway</b>: o roteador também ocupa um endereço da sub-rede. Depois ache o menor prefixo cujo número de hosts (2<sup>bits de host</sup> − 2) cobre essa conta.</p>
<ul><li>300 usuários + gateway = 301 → um /24 tem 254 hosts, não cabe; o /23 tem 510. <b>/23</b>.</li>
<li>100 telefones + gateway = 101 → <b>/25</b> (126).</li>
<li>50 visitantes + gateway = 51 → <b>/26</b> (62).</li>
<li>Enlace ponto a ponto: 2 roteadores → <b>/30</b> (2 hosts), ou /31 onde o equipamento aceita (aula 4.2).</li></ul>
<p>Um caso que engana: 62 hosts + gateway = 63, e o /26 só tem 62. Esquecer o gateway faz o plano falhar no primeiro dia.</p>`},
{t:"Ordenar e alocar no limite",html:`
<p>O procedimento completo tem cinco passos:</p>
<ol><li>Liste as necessidades e o menor prefixo de cada uma.</li>
<li><b>Ordene do maior para o menor.</b></li>
<li>Aloque em sequência, cada sub-rede começando num <b>múltiplo do seu próprio tamanho</b>.</li>
<li>Reserve espaço para crescimento.</li>
<li>Confira que nenhuma faixa se sobrepõe a outra.</li></ol>
<p><b>Exemplo 4.4.1 — filial com o bloco 10.32.4.0/22.</b></p>
<ul><li>300 usuários: /23, de 10.32.4.0 a 10.32.5.255.</li>
<li>100 telefones: /25, de 10.32.6.0 a 10.32.6.127.</li>
<li>50 visitantes: /26, de 10.32.6.128 a 10.32.6.191.</li>
<li>Enlace: /30, de 10.32.6.192 a 10.32.6.195.</li>
<li>Reserva: de 10.32.6.196 a 10.32.7.255.</li></ul>
<p>Cada início é múltiplo do tamanho do seu bloco: 6.128 é múltiplo de 64 (o /26) e 6.192 é múltiplo de 4 (o /30).</p>`},
{t:"Por que do maior para o menor",html:`
<p>Um bloco só pode começar num múltiplo do seu tamanho: um /25 começa em .0 ou .128, nunca em .64. Os blocos grandes precisam de limites grandes, que são poucos.</p>
<p>Se um bloco pequeno entra antes, ele ocupa o começo e deixa um "buraco" desalinhado. Imagine um /24 com três necessidades: um enlace /30, os telefones /25 e os visitantes /26. Se o enlace entrar primeiro, em .0, o /25 não pode começar em .4: o próximo limite de 128 é .128. Seguindo em sequência, o /26 viria depois de .255, fora do bloco. Ele só cabe se você voltar ao buraco e encaixá-lo em .64, e o plano fica picado, com o espaço livre no meio.</p>
<p>Na ordem do maior para o menor (.0/25, .128/26, .192/30), cada bloco termina exatamente num limite que serve para o próximo, que é menor. Nenhum buraco aparece no meio, e a reserva (.196 a .255) fica inteira no fim, pronta para crescer.</p>
<p><b>Quando os pedidos chegam um de cada vez</b>, não dá para ordenar. Tanenbaum mostra um provedor que atende na ordem de chegada a partir de 194.24.0.0: Cambridge recebe 2.048 endereços (194.24.0.0/21); Oxford pede 4.096 e não pode começar em 194.24.8.0, que não é múltiplo de 4.096, então vai para 194.24.16.0/20; Edimburgo ocupa parte do buraco, com 194.24.8.0/22, e 194.24.12.0/22 fica livre (5ª ed., p. 280, Tabela 5.6). O buraco não é perdido: é preenchido por pedidos menores que chegarem depois.</p>`},
{t:"Sobreposição, reserva e documentação",html:`
<p><b>Sobreposição</b> é quando duas sub-redes compartilham endereços. O roteador Cisco recusa configurar numa interface uma sub-rede que se sobrepõe à de outra interface. No Lab 4.1, com a VLAN 20 configurada por engano com /24 em vez de /25, a sub-rede da VLAN 30 foi recusada com a mensagem <code>% 10.60.1.128 overlaps with GigabitEthernet0/0.20</code>.</p>
<p>O roteador só vê as próprias interfaces. Uma sobreposição entre filiais diferentes passa sem aviso e aparece depois como tráfego indo para o lugar errado. Por isso a conferência é feita no plano, antes de configurar.</p>
<p>A <b>reserva</b> é o espaço que sobra, deixado contíguo no fim do bloco para que o crescimento caiba sem renumerar. O plano de endereçamento é um documento vivo: cada nova sub-rede é registrada antes de ser configurada.</p>`},
{t:"Agregação: contíguos e alinhados",html:`
<p>Agregar (ou sumarizar) é anunciar vários prefixos como um só, mais curto. Isso deixa as tabelas de roteamento e as regras de firewall pequenas. Só funciona se os prefixos forem:</p>
<ul><li><b>contíguos</b>, sem buracos entre eles;</li>
<li><b>alinhados</b>: juntos, formam um bloco cujo primeiro endereço é múltiplo do tamanho do agregado.</li></ul>
<p>10.1.4.0/24, 10.1.5.0/24, 10.1.6.0/24 e 10.1.7.0/24 formam <b>10.1.4.0/22</b>: são quatro /24 seguidos, e 4 é múltiplo de 4.</p>
<p><b>Como achar o agregado.</b> Escreva em binário o octeto que varia e conte os bits iguais da esquerda: 4 = <code>000001 00</code>, 5 = <code>000001 01</code>, 6 = <code>000001 10</code>, 7 = <code>000001 11</code>. São 6 bits iguais no 3º octeto: 16 + 6 = /22.</p>
<p>Já 10.1.5.0/24 a 10.1.8.0/24 são quatro /24 seguidos, mas não alinhados: 5 não é múltiplo de 4. O menor prefixo que cobre os quatro é o 10.1.0.0/20, que inclui outros 12 /24 que não existem.</p>`},
{t:"Exceção e o agregado que cobre demais",html:`
<p>Um agregado e um prefixo mais específico podem conviver na tabela de roteamento. Vale o <b>prefixo mais longo</b> (detalhado na aula 4.5): o tráfego para o específico segue o caminho dele, e o restante segue o agregado.</p>
<p><b>Exemplo 4.4.2.</b> Quatro filiais com 10.32.0.0/22, 10.32.4.0/22, 10.32.8.0/22 e 10.32.12.0/22 são anunciadas ao núcleo como <b>10.32.0.0/20</b> (de 10.32.0.0 a 10.32.15.255). A filial 3 passa a ser atendida por outro enlace, e ali se anuncia o 10.32.8.0/22. O tráfego para ela segue o caminho novo; o /20 continua valendo para as outras três.</p>
<p><b>O cuidado.</b> Se 10.1.4.0/22 é anunciado, mas só 10.1.4.0/24 e 10.1.5.0/24 existem, o tráfego para 10.1.6.x chega ao roteador e é descartado lá. Pior: se esse roteador tiver uma rota padrão apontando de volta, o pacote entra num laço de roteamento até o TTL acabar (aula 4.1). No exemplo de Tanenbaum, o 194.24.0.0/19 cobre o 194.24.12.0/22 ainda livre: o provedor precisa descartar esse tráfego até alocá-lo.</p>`},
{t:"Um bloco dividido entre clientes",html:`
<p><b>Exemplo 4.4.3.</b> Um provedor, ou a matriz de uma rede corporativa, tem o bloco <b>10.48.0.0/20</b> e o divide em oito /23 iguais, um por cliente. Só o 3º octeto muda: cliente 0 em 10.48.0.0, cliente 1 em 10.48.2.0, cliente 2 em 10.48.4.0… cliente 7 em 10.48.14.0.</p>
<ul><li>Os <b>20 primeiros bits</b> são comuns a todos: é o que o provedor anuncia para fora, um único 10.48.0.0/20.</li>
<li>Os <b>3 bits seguintes</b> numeram os clientes (2<sup>3</sup> = 8).</li>
<li>Sobram <b>9 bits</b> de host por cliente: 2<sup>9</sup> − 2 = 510 hosts.</li></ul>
<p><b>Trocar de provedor mantendo os endereços.</b> Se o cliente do 10.48.4.0/23 passar para o provedor B, B pode anunciar o /23 enquanto A continua anunciando o /20; pelo prefixo mais longo, o tráfego vai por B. Isso depende de A autorizar e de os outros provedores aceitarem um prefixo desse tamanho: em IPv4, muitos não aceitam prefixos maiores que /24. Por isso o caminho mais comum é devolver o bloco e <b>renumerar</b>. Quem não quer depender do provedor pede um bloco próprio ao registro (aula 4.2) e o anuncia por BGP (<i>Border Gateway Protocol</i>, o protocolo de roteamento entre provedores, no Módulo 8).</p>`},
{t:"Erros comuns e o trabalho real",html:`
<p><b>Erros comuns.</b></p>
<ul><li><b>Começar uma sub-rede fora do seu limite:</b> um /25 não pode começar em .64.</li>
<li><b>Esquecer o gateway</b> ao calcular o tamanho.</li>
<li><b>Agregar blocos não alinhados:</b> 10.1.5.0/24 a 10.1.8.0/24 não formam um /22.</li>
<li><b>Agregar o que não existe</b> sem pensar no destino do tráfego que sobra.</li></ul>
<p><b>No trabalho.</b> No corporativo, um plano que dá a cada região um bloco agregável (10.32.0.0/20 para o Sul, por exemplo) deixa as tabelas e as regras de firewall pequenas e legíveis. No provedor, a agregação é obrigatória nos anúncios para a Internet, porque prefixos muito específicos costumam ser filtrados pelos outros.</p>
<p>No <b>Lab 4.1</b> você faz o plano VLSM de uma filial com o bloco 10.60.0.0/22 e o implanta num roteador com subinterfaces, como na aula 3.5. Entregue a tabela antes de configurar.</p>`}];
