/* Aula do professor — Aula 12.7. Uma seção por slide. Base: Aula 12.7 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12g.
   Comportamento em laboratório: ficha do Lab 12.4 (Packet Tracer 9.0.1, EVE-NG e VM Linux). Fontes no LEIA-ME. */
window.AULA=[
{t:"Um envelope dentro do outro",html:`<p>Imagine duas filiais que só se falam pelo correio comum. A carta é secreta. O que fazer?</p>
<p>Coloque a carta num envelope lacrado e ponha esse envelope dentro de outro, endereçado de portaria a portaria. O carteiro só lê o de fora. Não sabe quem escreveu, nem para quem.</p>
<p>Isso é uma <b>VPN</b>, a rede privada virtual. A Internet é o carteiro. Os roteadores são as portarias. E o conjunto de regras que faz o lacre se chama <b>IPsec</b>.</p>`},
{t:"Prédio com prédio, ou pessoa com prédio",html:`<p>Há dois usos:</p>
<ul><li><b>site a site:</b> liga duas redes. Os roteadores cuidam de tudo, e ninguém nos computadores percebe;</li><li><b>acesso remoto:</b> liga uma pessoa à empresa. Ela abre um programa, prova quem é e entra.</li></ul>
<p>No acesso remoto, decida também o que vai pelo túnel. <b>Tudo?</b> A empresa vê e protege mais, mas carrega mais. <b>Só o que é da empresa?</b> Fica leve, mas o computador fala direto com a Internet.</p>`},
{t:"Lacrar ou só carimbar?",html:`<p>O IPsec tem dois protocolos. O <b>AH</b> só carimba: prova que ninguém mexeu, mas o conteúdo fica à vista. O <b>ESP</b> lacra e carimba. Na prática, usa-se o ESP.</p>
<p>E há dois modos. No <b>túnel</b>, o pacote inteiro vai para dentro do envelope novo. No <b>transporte</b>, o endereço original continua do lado de fora, e só o conteúdo é protegido.</p>
<p>Entre duas redes, use o modo túnel: os endereços internos também ficam escondidos.</p>`},
{t:"Primeiro combinar, depois falar",html:`<p>Antes do primeiro pacote protegido, os roteadores precisam combinar as regras. Quem faz isso é o <b>IKE</b>, o protocolo de troca de chaves.</p>
<p>São duas etapas. Na primeira, eles provam quem são e criam um canal seguro para conversar. Na segunda, combinam como proteger os dados.</p>
<p>Cada combinado se chama <b>SA</b>, e vale num sentido só. Ida e volta são duas. Cada uma tem um número, o <b>SPI</b>, para o outro lado saber qual chave usar.</p>
<p>No laboratório, o IKEv1 trocou nove mensagens até ficar pronto. O IKEv2, quatro.</p>`},
{t:"Espelho, espelho meu",html:`<p>A maior causa de túnel que não sobe é simples: um lado foi configurado diferente do outro.</p>
<p>Cifra, hash, grupo e chave precisam ser <b>iguais</b>. Já a lista do que proteger precisa ser <b>invertida</b>: o que para mim é origem, para você é destino.</p>
<p>E o endereço do par? Eu aponto para você, e você aponta para mim.</p>
<p>Por isso, escreva os dois lados numa tabela, lado a lado, antes de digitar. O erro salta aos olhos.</p>`},
{t:"O envelope ocupa espaço",html:`<p>O lacre tem tamanho. Um pacote de 1500 bytes, depois de protegido, vira 1560. Não cabe mais.</p>
<p>O sintoma engana: o ping funciona, o site abre o começo, e o arquivo grande trava.</p>
<p>No nosso laboratório, o maior pacote que coube foi de exatos <b>1438</b> bytes. Com 1439, já não passou.</p>
<p>A solução mais comum é pedir aos computadores que mandem pedaços menores: <code>ip tcp adjust-mss 1360</code> nas portas das LANs.</p>`},
{t:"O tradutor no meio do caminho",html:`<p>O NAT traduz portas, e o ESP não tem portas. O que fazer?</p>
<p>Os dois lados percebem o tradutor durante a negociação e colocam o ESP dentro de um pacote <b>UDP, porta 4500</b>. É o <b>NAT-T</b>.</p>
<p>Quem está atrás do tradutor precisa <b>começar</b> a conversa, porque ninguém de fora consegue chamá-lo. E precisa dar um sinal de vez em quando, para o tradutor não esquecer dele.</p>`},
{t:"O NAT chega antes da VPN",html:`<p>Este erro pega muita gente. O mesmo roteador faz a VPN e o NAT para a Internet.</p>
<p>Na saída, o NAT age <b>primeiro</b>. Ele troca o endereço de origem. Quando chega a vez da VPN, ela procura um pacote da rede interna e não encontra mais.</p>
<p>O pacote sai sem proteção, e a Internet o descarta. No laboratório, o contador do túnel nem se mexeu.</p>
<p>A cura: dizer ao NAT para <b>não</b> traduzir o que vai para a outra filial.</p>`},
{t:"Conte o que sai e o que chega",html:`<p>O túnel parou. Antes de mexer, olhe dois números, nos dois roteadores: <b>encaps</b>, os que foram lacrados, e <b>decaps</b>, os que foram abertos.</p>
<ul><li>Eu não lacro nada? O problema está aqui: rota, lista ou NAT.</li><li>Eu lacro, e você não abre? Perdeu-se no caminho.</li><li>Você abre, e não responde? O problema está aí do seu lado.</li></ul>
<p>Quatro números, e você já sabe em qual ponta procurar.</p>`}
];
