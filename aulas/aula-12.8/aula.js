/* Aula do professor — Aula 12.8. Uma seção por slide. Base: Aula 12.8 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12h.
   Comportamento em laboratório: ficha do Lab 12.2 (EVE-NG e VM Linux). Fontes no LEIA-ME. */
window.AULA=[
{t:"O porteiro que lembra",html:`<p>A lista de acesso é um porteiro sem memória. Ele olha cada pacote, compara com a lista e esquece.</p>
<p>O <b>firewall com estado</b> anota. "O computador 10 ligou para o site tal, às nove horas." Quando a resposta chega, ele confere no caderno: alguém daqui chamou você? Então entre. Ninguém chamou? Fica na rua.</p>
<p>Esse caderno se chama <b>tabela de estado</b>. É ele que resolve aquele problema da resposta do DNS, que a lista comum não sabia tratar.</p>`},
{t:"Quatro porteiros diferentes",html:`<ul><li><b>Sem estado:</b> confere endereço e porta, pacote a pacote.</li><li><b>Com estado:</b> confere e lembra das conversas.</li><li><b>Proxy:</b> não deixa ninguém passar. Ele mesmo vai lá fora, busca e entrega. Por isso consegue ler o conteúdo.</li><li><b>Nova geração</b>, ou NGFW: lembra das conversas e ainda reconhece qual é o programa e quem é o usuário.</li></ul>
<p>Mais recursos, mais trabalho para o equipamento. Escolha pelo que você precisa proteger.</p>`},
{t:"Separe a casa em cômodos",html:`<p>Uma loja tem balcão, estoque e cofre. O cliente chega ao balcão, e só.</p>
<p>Na rede é igual. Cada cômodo é uma <b>zona</b>: a interna, a de visitantes, a Internet. E o balcão é a <b>DMZ</b>, sigla em inglês de zona desmilitarizada. É lá que ficam o site e o e-mail, que o público precisa alcançar.</p>
<p>Por que separar? Se alguém invadir o site, ainda estará no balcão. Entre ele e o cofre existe outra porta.</p>`},
{t:"Tudo fechado, e poucas chaves",html:`<p>Comece com tudo proibido entre as zonas. Depois libere, uma a uma, as passagens de que o trabalho precisa.</p>
<p>Escreva numa tabela: de onde, para onde, qual serviço, permite ou nega, registra ou não. Essa é a <b>matriz de política</b>. Ela vem antes do equipamento.</p>
<p>E cuidado com a frase "libera tudo só para testar". O teste acaba, e a porta fica aberta.</p>`},
{t:"O firewall dentro do roteador",html:`<p>O roteador Cisco também pode trabalhar com zonas. Você põe cada interface numa zona e cria um <b>par</b>: de dentro para fora, por exemplo.</p>
<p>No par, escolha a ação. <code>inspect</code> deixa ir e anota, e a resposta volta sozinha. <code>pass</code> deixa ir, mas não anota: a resposta precisa de outra regra. <code>drop</code> descarta em silêncio.</p>
<p>Uma armadilha: se uma interface está numa zona e a outra não está em nenhuma, nada passa entre elas. É o susto clássico de quem configura pela metade.</p>`},
{t:"A câmera e o segurança",html:`<p>O <b>IDS</b>, sistema de detecção de intrusão, é a câmera. Recebe uma cópia do tráfego, vê e avisa. Mas não segura ninguém.</p>
<p>O <b>IPS</b>, sistema de prevenção, é o segurança na porta. Está no caminho e barra. Se ele se enganar, barra um cliente honesto: é o <b>falso positivo</b>.</p>
<p>Como eles reconhecem o ataque? Por <b>assinatura</b>, comparando com retratos conhecidos. Ou por <b>anomalia</b>, estranhando o que foge do normal.</p>
<p>Comece sempre só avisando. Ajuste. Depois deixe bloquear.</p>`},
{t:"Quando a multidão fecha a porta",html:`<p>Há ataques que não querem entrar. Querem que ninguém entre.</p>
<p>Um deles enche a fila do servidor com pedidos de conexão que nunca terminam. A defesa são os <b>SYN cookies</b>: o servidor não guarda lugar na fila para quem ainda não confirmou.</p>
<p>Outro enche a sua linha. Aí o firewall não resolve: quando o pacote chega a ele, a linha já está cheia. Quem ajuda é o provedor, antes de chegar a você.</p>
<p>E faça a sua parte. Servidor de DNS que responde a qualquer um vira arma contra os outros: a pergunta é pequena, a resposta é enorme e vai para a vítima.</p>`},
{t:"A carta lacrada",html:`<p>O firewall protege o caminho. Mas e a mensagem, depois que sai daqui?</p>
<p>Para proteger o próprio e-mail, usam-se duas chaves. Com a chave <b>pública de quem recebe</b>, eu fecho: só essa pessoa abre. Com a <b>minha chave privada</b>, eu assino: todos conferem que fui eu.</p>
<p>Há dois padrões, o <b>OpenPGP</b> e o <b>S/MIME</b>. O segundo usa certificados, como os dos sites.</p>`},
{t:"\"É o firewall!\" Será?",html:`<p>Todo mundo acusa o firewall. Você vai provar.</p>
<p>Primeiro, defina a conversa: de onde, para onde, que porta, a que horas. Depois, teste a <b>porta</b>, não só o ping.</p>
<p>Então capture dos dois lados dele. O pacote entrou e não saiu? Parou nele: veja a regra, a rota e o NAT. Saiu, e a resposta não voltou? O problema está adiante.</p>
<p>E se a resposta voltou por outro firewall? Esse outro não tem a conversa no caderno e descarta. É a <b>assimetria</b>: a ida por uma porta, a volta por outra.</p>`}
];
