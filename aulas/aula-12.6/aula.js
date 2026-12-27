/* Aula do professor — Aula 12.6. Uma seção por slide. Base: Aula 12.6 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12f.
   Comportamento em laboratório: ficha do Lab 12.3 (Packet Tracer 9.0.1 e EVE-NG). Fontes no LEIA-ME. */
window.AULA=[
{t:"O switch confia em todo mundo",html:`<p>O firewall fica na porta do prédio. Mas e quem já está dentro?</p>
<p>O switch nasceu para entregar quadros, e não para desconfiar. Alguém diz "eu sou o servidor de endereços", e ele entrega o recado. Alguém diz "eu sou o gateway", e ele entrega também.</p>
<p>Nem sempre é um ataque. Muitas vezes, é só um roteador doméstico que alguém trouxe de casa. O estrago é o mesmo.</p>
<p>A boa notícia: para cada confiança cega existe uma trava, e quase todas moram na porta do usuário.</p>`},
{t:"Quantos rostos por porta?",html:`<p>O <b>port security</b> limita quantos endereços MAC (o endereço físico da placa) podem aparecer numa porta.</p>
<p>Passou do limite? Você escolhe a reação:</p>
<ul><li><code>protect</code>: descarta calado;</li><li><code>restrict</code>: descarta, avisa e conta;</li><li><code>shutdown</code>: desliga a porta. É o padrão.</li></ul>
<p>O <code>sticky</code> anota sozinho os MACs que aprendeu. Mas anota na configuração em execução: sem salvar, ele esquece tudo quando reinicia.</p>`},
{t:"Só uma porta pode oferecer endereço",html:`<p>O <b>DHCP snooping</b> divide as portas em duas: as confiáveis e o resto. Oferta de endereço só entra pela confiável. Nas outras, vai para o lixo.</p>
<p>Ao ligar, <b>todas</b> são não confiáveis. Esqueceu de marcar a porta do servidor? Ninguém ganha endereço.</p>
<p>E há um bônus. Enquanto vigia, o switch anota: este MAC ganhou este IP, nesta porta, nesta VLAN. Essa tabela vale ouro para a próxima defesa.</p>`},
{t:"Quem disse que você é o gateway?",html:`<p>O ARP (que descobre o MAC de um IP) acredita em qualquer resposta. A <b>inspeção dinâmica de ARP</b>, ou DAI, confere antes: este IP pertence mesmo a este MAC, nesta porta?</p>
<p>Ela consulta a tabela do snooping. Por isso, a ordem importa: primeiro o snooping, depois os computadores renovam o endereço, e só então a DAI.</p>
<p>E quem tem IP fixo? Não está na tabela, e seria barrado. Para ele, escreva uma lista própria, a ACL de ARP.</p>`},
{t:"A enchente tem comporta",html:`<p>Uma tempestade de broadcast afoga a rede inteira. O <b>storm control</b> é a comporta: ele mede o broadcast a cada segundo.</p>
<p>Atingiu o limite? A porta <b>bloqueia</b> esse tipo de tráfego. E só volta quando o volume cai. Não é um filtro que deixa passar "até o limite" o tempo todo.</p>
<p>Um por cento parece pouco, mas numa porta de 1 Gb/s são 10 Mb/s de broadcast. Um computador normal não chega nem perto.</p>`},
{t:"Duas etiquetas, um salto",html:`<p>Lembra da VLAN nativa, que anda sem etiqueta no trunk? Ela abre uma brecha.</p>
<p>Quem está nela põe <b>duas</b> etiquetas no quadro. O primeiro switch tira a de fora. O segundo encontra a de dentro e entrega na VLAN da vítima.</p>
<p>É uma viagem só de ida, porque a resposta não volta pelo mesmo truque. Mesmo assim, serve para incomodar.</p>
<p>A cura é simples: ninguém mora na VLAN nativa. E porta de usuário nunca negocia trunk.</p>`},
{t:"Mostre o crachá antes de entrar",html:`<p>O <b>802.1X</b> muda a pergunta. Em vez de "qual é o seu MAC?", ele pergunta "quem é você?".</p>
<p>São três personagens: o computador, que apresenta a credencial; o switch, que segura a porta; e o servidor RADIUS, que decide.</p>
<p>O switch não conhece a senha. Ele é só o porteiro que leva o crachá até a recepção e espera o sim.</p>
<p>Impressora não tem crachá. Para ela existe o <b>MAB</b>, que aceita o MAC como identidade. É melhor que nada, mas MAC se copia.</p>`},
{t:"Da parede para o ar",html:`<p>O mesmo 802.1X protege o Wi-Fi Empresarial. Ali, o ponto de acesso faz o papel do switch.</p>
<p>No laboratório, apagamos uma usuária no servidor, e o notebook dela deixou de entrar. Nenhum outro aparelho precisou mudar nada. Com senha única, seria preciso avisar todo mundo.</p>
<p>A telefonia celular tem a mesma ideia: o chip guarda uma chave, e a rede também precisa provar quem é. No 5G, até o nome do assinante viaja escondido.</p>`},
{t:"Ligue uma defesa por vez",html:`<p>Estas proteções derrubam redes quando chegam todas juntas. No nosso laboratório, o snooping parou o DHCP na hora, por causa da <b>opção 82</b>, um carimbo que o switch acrescenta ao pedido.</p>
<p>Por isso, vá com calma:</p>
<ol><li>comece por uma VLAN pequena;</li><li>ligue uma defesa, teste e olhe os contadores;</li><li>só então ligue a próxima;</li><li>no 802.1X, comece pelo modo que só observa.</li></ol>
<p>Porta que caiu está avisando algo. Descubra o motivo <b>antes</b> de religar.</p>`}
];
