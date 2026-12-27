/* Aula do professor — Aula 13.2. Uma seção por slide. Base: Aula 13.2 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13b.
   Comportamento do Python medido no PC: ficha aula-13.2.md. Fontes no LEIA-ME. */
window.AULA=[
{t:"O programa que lia com régua",html:`<p>Imagine um programa que lê a tela do roteador. Ele aprendeu assim: "a situação da porta é a quinta palavra da linha".</p>
<p>Funciona, até aparecer uma porta desligada. Aí a tela mostra <code>administratively down</code>: duas palavras no lugar de uma. A quinta palavra vira <code>administratively</code>, e o programa não reconhece a porta parada.</p>
<p>Fizemos esse teste num roteador do Packet Tracer. Havia quatro interfaces paradas. O programa achou uma.</p>
<p>A tela foi feita para os seus olhos. Programas precisam de <b>dados estruturados</b>: cada informação com o seu nome.</p>`},
{t:"Uma ficha com etiquetas",html:`<p>Pense numa ficha de cadastro. "Nome: R1. Ligado: sim." Cada valor tem uma etiqueta ao lado.</p>
<p>É isso que os três formatos de hoje fazem. Mudou a ordem? Entrou um campo novo? O programa continua procurando pela etiqueta.</p>
<p>Os três contam a mesma história. Só muda o jeito de escrever.</p>`},
{t:"JSON: o mais falado",html:`<p><b>JSON</b> quer dizer <i>JavaScript Object Notation</i>, notação de objetos do JavaScript. Nasceu numa linguagem, mas hoje todas leem.</p>
<p>São só duas caixas. As chaves <code>{ }</code> guardam uma ficha, com nomes e valores. Os colchetes <code>[ ]</code> guardam uma fila de coisas.</p>
<p>E uma caixa pode ir dentro da outra. Um roteador é uma ficha; as interfaces dele são uma fila de fichas.</p>`},
{t:"Texto, número, sim ou não",html:`<p>Com aspas é texto. Sem aspas é número, verdadeiro, falso ou nada. O "nada" se escreve <code>null</code>.</p>
<p>Cuidado com a diferença entre <code>true</code> e <code>"true"</code>. O primeiro é um sim. O segundo é só uma palavra de quatro letras. Para o Python, até a palavra <code>"false"</code> conta como verdadeira, porque não está vazia.</p>
<p>E o JSON é rigoroso: aspas duplas, nada de comentário e nenhuma vírgula sobrando no fim.</p>`},
{t:"XML: tudo entre etiquetas",html:`<p><b>XML</b> é <i>Extensible Markup Language</i>, linguagem de marcação extensível. Cada dado fica entre uma etiqueta que abre e outra que fecha: <code>&lt;nome&gt;R1&lt;/nome&gt;</code>.</p>
<p>Abriu, tem de fechar, na ordem certa, com as mesmas maiúsculas. E tudo mora dentro de uma única etiqueta de fora, a raiz.</p>
<p>É mais comprido. Mas o NETCONF, protocolo que configura equipamentos, fala XML. Vale saber ler.</p>`},
{t:"YAML: o espaço tem significado",html:`<p><b>YAML</b> é uma sigla brincalhona: <i>YAML Ain't Markup Language</i>, "YAML não é linguagem de marcação". Parece uma lista escrita à mão.</p>
<p>Não há chaves nem colchetes. Quem mostra o que está dentro do quê é o <b>recuo</b>: os espaços no começo da linha.</p>
<p>Então um espaço a mais muda o sentido. E a tecla Tab é proibida no recuo. É o formato do Ansible, que veremos na Aula 13.6.</p>`},
{t:"O país que virou falso",html:`<p>Alguém escreveu <code>pais: NO</code>, de Noruega. O programa entendeu "não" e guardou <b>falso</b>.</p>
<p>É uma armadilha do YAML 1.1, a versão antiga da regra, ainda muito usada. Ela tenta adivinhar: <code>yes</code>, <code>no</code>, <code>on</code> e <code>off</code> viram sim ou não. A versão <code>1.10</code> vira o número 1,1.</p>
<p>O remédio é simples: aspas. Com aspas, o YAML para de adivinhar.</p>`},
{t:"Siga o caminho até o dado",html:`<p>"Na ficha do R1, abra as interfaces, pegue a primeira e me diga o endereço." Em código, isso é um caminho: <code>["interfaces"][0]["ipv4"]</code>.</p>
<p>Entre chaves, use o nome. Entre colchetes, use a posição. E a contagem começa em <b>zero</b>: o primeiro é o 0.</p>
<p>Errou o nome? O programa para e avisa que a chave não existe. Quase sempre é uma letra trocada ou um nível esquecido.</p>`},
{t:"Bem escrito não é o mesmo que certo",html:`<p>"A VLAN é a 5000." A frase está bem escrita, mas é impossível: VLANs vão até 4094.</p>
<p>Com dados é igual. O leitor de JSON só confere a escrita. Quem confere o sentido é o <b>esquema</b>: uma lista de regras que diz o que é obrigatório, de que tipo e em que faixa.</p>
<p>Confira os dois antes de mandar para a rede. O erro no arquivo custa um minuto. No switch, custa a tarde.</p>`}
];
