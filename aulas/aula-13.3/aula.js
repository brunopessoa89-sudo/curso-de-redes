/* Aula do professor — Aula 13.3. Uma seção por slide. Base: Aula 13.3 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13c.
   API local medida no PC: ficha aula-13.3.md. Fontes no LEIA-ME. */
window.AULA=[
{t:"O balcão de pedidos",html:`<p>Você vai a uma lanchonete. Não entra na cozinha: faz o pedido no balcão, e ele volta pronto.</p>
<p>Uma <b>API</b> é esse balcão. A sigla vem de <i>Application Programming Interface</i>, interface de programação de aplicações. É por onde um programa pede algo a outro, sem saber como a cozinha funciona.</p>
<p>Controladoras, painéis em nuvem e roteadores modernos têm o seu balcão. Quem sabe pedir, automatiza.</p>`},
{t:"O mesmo HTTP do navegador",html:`<p>A boa notícia: você já conhece a língua do balcão. É o HTTP do Módulo 10.</p>
<p>No lugar de uma página bonita, a resposta traz JSON, o formato da aula passada. No lugar do navegador, quem pede é um programa.</p>
<p>O jeito mais comum de organizar isso se chama <b>REST</b>, de <i>Representational State Transfer</i>, transferência de estado representacional. O nome assusta; a ideia é simples: cada coisa tem um endereço, e você age sobre ela com poucos verbos.</p>`},
{t:"Um endereço para cada coisa",html:`<p><code>/vlans</code> é a lista de todas as VLANs. <code>/vlans/20</code> é só a VLAN 20. Cada coisa dessas se chama <b>recurso</b>.</p>
<p>Repare que o endereço não diz o que fazer. Ele só aponta. Quem diz o que fazer é o verbo, que vem antes.</p>
<p>Às vezes o endereço termina com um filtro, depois de um ponto de interrogação: <code>/vlans?site=matriz</code>.</p>`},
{t:"Poucos verbos",html:`<p><b>GET</b> lê. <b>POST</b> cria. <b>PUT</b> põe uma ficha inteira no lugar da outra. <b>PATCH</b> muda só um pedaço. <b>DELETE</b> apaga.</p>
<p>A confusão clássica é entre PUT e PATCH. Pense num formulário de papel. Com o PUT, você joga fora o velho e entrega um novo; o que esqueceu de preencher fica em branco. Com o PATCH, você corrige uma linha.</p>
<p>Na dúvida, leia a documentação daquela API. Ela manda.</p>`},
{t:"A resposta em três números",html:`<p>Todo pedido volta com um código. O primeiro algarismo já conta quase tudo.</p>
<p>Começou com <b>2</b>: deu certo. Com <b>4</b>: o problema está no seu pedido. Com <b>5</b>: o problema está no servidor.</p>
<p>Depois leia o corpo da resposta. Muitas APIs explicam ali o que faltou. E atenção ao <b>204</b>: deu certo, e não há nada para mostrar. Corpo vazio não é defeito.</p>`},
{t:"Crachá em todo pedido",html:`<p>O servidor REST não guarda lembrança de você entre um pedido e outro. Então cada pedido leva a sua credencial.</p>
<p>O mais comum é o <b>token</b>: um crachá em forma de texto, que costuma ter validade. Quem estiver com ele entra, como um ingresso sem nome.</p>
<p>Por isso, só por HTTPS, nunca no endereço e nunca escrito no programa. Vazou? Cancele o token. Apagar o arquivo não resolve.</p>`},
{t:"Base64 não é segredo",html:`<p>Existe um jeito mais antigo, a autenticação <b>básica</b>. Ela manda usuário e senha em todo pedido, embaralhados em <b>Base64</b>.</p>
<p>Só que Base64 não é cifra. É só outra forma de escrever, como trocar letras de forma por cursiva. Qualquer um desfaz, sem chave nenhuma.</p>
<p>Quem protege é o HTTPS, que cifra a conversa toda.</p>`},
{t:"Pedi, e ninguém respondeu",html:`<p>Você mandou criar um recurso e a conexão caiu. O pedido chegou? Você não sabe.</p>
<p>Se era GET, PUT ou DELETE, pode repetir: o efeito é o mesmo. Se era POST, cuidado. Ele pode ter sido atendido, e a repetição cria um segundo.</p>
<p>O certo é olhar antes: faça um GET e veja se o recurso já está lá. Aquela palavra da Aula 13.1, idempotência, aparece aqui de novo, agora valendo dinheiro.</p>`},
{t:"Devagar e em partes",html:`<p>Pediu cinco mil equipamentos? A API entrega em <b>páginas</b>, cem de cada vez, e você vai pedindo a próxima. Programa que esquece disso acha que a rede só tem cem.</p>
<p>E se pedir rápido demais, vem o <b>429</b>: pedidos demais. Não insista. Veja se a resposta diz quanto esperar, no cabeçalho <code>Retry-After</code>.</p>
<p>Um bom programa tem educação: espera, tenta de novo e, depois de algumas vezes, avisa uma pessoa.</p>`}
];
