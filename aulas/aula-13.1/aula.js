/* Aula do professor — Aula 13.1. Uma seção por slide. Base: Aula 13.1 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13a.
   Comportamento em laboratório: ficha aula-13.1.md (EVE-NG, 18/12/2026). Fontes no LEIA-ME. */
window.AULA=[
{t:"O mesmo recado em trezentas portas",html:`<p>O relógio da empresa mudou de endereço. Você precisa avisar cada equipamento. Com três, é um café. Com trezentos, são dias.</p>
<p>E tem coisa pior que a demora. No equipamento 187, cansado, você digita um número errado. Ninguém percebe.</p>
<p>No fim, alguém pergunta: "ficaram todos iguais?". E você não tem como provar. É esse problema que a automação resolve.</p>`},
{t:"Três trabalhos dentro da mesma caixa",html:`<p>Pense num restaurante. Os garçons levam os pratos: é o plano de <b>dados</b>, que encaminha os pacotes. O chefe decide o que vai para cada mesa: é o plano de <b>controle</b>, que escolhe os caminhos.</p>
<p>E o gerente contrata, define o cardápio e olha os números: é o plano de <b>gerência</b>, por onde configuramos e vigiamos.</p>
<p>A automação trabalha com o gerente. Ela não carrega pacotes.</p>`},
{t:"Cinco jeitos de mandar na rede",html:`<ul><li><b>Por equipamento:</b> você entra em cada um e digita.</li><li><b>Por controladora:</b> você diz a regra a um chefe central, e ele configura todos.</li><li><b>Em nuvem:</b> o chefe central mora na Internet, no site do fabricante.</li><li><b>Por automação:</b> um programa seu visita os equipamentos.</li><li><b>Infraestrutura como código</b>, ou IaC: a rede desejada fica escrita em arquivos, com histórico, e uma ferramenta faz a rede obedecer.</li></ul>
<p>Não precisa escolher um só. Muita empresa usa três ao mesmo tempo.</p>`},
{t:"Quem tem razão?",html:`<p>A planilha diz que o relógio é o 20. O roteador usa o 30. Quem está certo?</p>
<p>Sem uma resposta combinada, vira discussão. Por isso se escolhe um lugar só para guardar como a rede <b>deveria</b> ser. É a <b>fonte da verdade</b>.</p>
<p>Pode ser um arquivo simples. O que importa é todos concordarem: se o equipamento está diferente, quem muda é o equipamento. Ou alguém corrige o arquivo, com explicação.</p>`},
{t:"A receita ou o prato?",html:`<p>Há duas formas de pedir.</p>
<p>A <b>imperativa</b> dá a receita: entre aqui, digite isto, depois aquilo. A <b>declarativa</b> descreve o prato: "o relógio deve ser o 30, e só ele". A ferramenta olha o que existe e descobre o que falta fazer.</p>
<p>Parece detalhe, mas não é. No nosso laboratório, mandamos o comando do relógio novo. O roteador aceitou e ficou com <b>dois</b>: o novo e o velho. A receita esqueceu de mandar tirar.</p>`},
{t:"Aperte de novo, sem medo",html:`<p>Aperte o botão do elevador cinco vezes. Ele vem uma vez só. Isso tem um nome feio: <b>idempotência</b>.</p>
<p>Uma boa automação é assim. Rodou uma vez, acertou tudo. Rodou de novo, não muda nada.</p>
<p>Por que isso vale tanto? Porque, se a luz cair no meio, você simplesmente roda outra vez. Em três roteadores, nosso programa fez quatro mudanças em cada um. Na segunda vez, zero.</p>`},
{t:"A rede que sai do lugar",html:`<p>Sexta-feira, seis da tarde. Alguém entra no roteador e muda "só uma coisinha". Não anota.</p>
<p>A rede e o arquivo já não contam a mesma história. Essa diferença se chama <b>deriva</b>, e cresce calada.</p>
<p>A cura é comparar sempre. No laboratório, acrescentamos um relógio à mão em um dos três roteadores. O programa passou, achou a diferença só naquele e corrigiu.</p>`},
{t:"O erro também anda rápido",html:`<p>Quem digita erra em um equipamento. Quem automatiza pode errar em trezentos, em minutos.</p>
<p>Por isso a mudança passa por barreiras. Um colega lê a diferença. Um teste confere o arquivo. Depois vem o <b>piloto</b>: um equipamento só.</p>
<p>Deu certo? Um lote pequeno. Conferiu? O próximo. Deu errado? Pare ali, com poucos feridos.</p>`},
{t:"Comece olhando",html:`<p>Por onde começar? Pelo que não estraga nada: só ler. Faça cópia das configurações, monte o inventário, compare.</p>
<p>Depois, mude coisas pequenas: um aviso, um relógio, uma descrição. Só então pense em rotas e segurança.</p>
<p>E uma regra de ouro: não automatize o que você ainda não sabe fazer à mão. O programa só repete o que você ensinou, inclusive o erro.</p>`}
];
