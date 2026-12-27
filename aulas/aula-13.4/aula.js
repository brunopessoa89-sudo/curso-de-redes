/* Aula do professor — Aula 13.4. Uma seção por slide. Base: Aula 13.4 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13d.
   Medidas do roteador: ficha lab-13.2.md (CSR 1000V, IOS XE 17.3.5). Programa do PC: ficha aula-13.4.md. Fontes no LEIA-ME. */
window.AULA=[
{t:"O formulário do equipamento",html:`<p>Na aula passada você aprendeu a pedir. Agora falta saber o que existe para pedir.</p>
<p>Imagine um formulário de papel: há o campo nome, o campo data, uma caixinha de sim ou não. Ninguém escreve um telefone no campo da data.</p>
<p>Um <b>modelo de dados</b> é esse formulário em branco. Ele diz quais campos um equipamento tem e o que cabe em cada um.</p>`},
{t:"YANG desenha o formulário",html:`<p>A linguagem que descreve esses formulários se chama <b>YANG</b>, de <i>Yet Another Next Generation</i>.</p>
<p>São poucas peças. Um <b>contêiner</b> agrupa, como uma pasta. Uma <b>lista</b> repete, como as linhas de uma planilha, e tem uma <b>chave</b> que não se repete. Uma <b>folha</b> guarda um valor só.</p>
<p>Na lista de interfaces, a chave é o nome. A descrição e o ligado ou desligado são folhas.</p>`},
{t:"O que se muda e o que só se lê",html:`<p>Você pode escrever a descrição de uma porta. Mas não pode escrever que o cabo está conectado. Isso só o equipamento sabe.</p>
<p>O YANG separa as duas coisas: <b>configuração</b>, que você muda, e <b>estado</b>, que você só consulta.</p>
<p>No desenho em árvore do modelo, aparecem as marcas <code>rw</code>, de ler e escrever, e <code>ro</code>, de só ler.</p>`},
{t:"Errou o campo, nem entra",html:`<p>Num roteador de verdade, pedimos para pôr a palavra <code>sim</code> no campo que só aceita <code>true</code> ou <code>false</code>.</p>
<p>Ele recusou na hora, com o código 400, e disse qual valor estava errado. Nada mudou na configuração.</p>
<p>É como o caixa que confere o formulário antes de carimbar. Muito melhor do que descobrir o erro depois, com a rede parada.</p>`},
{t:"Dois carteiros para o mesmo formulário",html:`<p>O formulário precisa chegar ao equipamento. Há dois carteiros.</p>
<p>O <b>NETCONF</b>, protocolo de configuração de rede, vai por SSH, na porta 830, e escreve em XML. Abre uma sessão, conversa e fecha.</p>
<p>O <b>RESTCONF</b> vai por HTTPS, com verbos que você já conhece, em JSON ou XML. Cada pedido é uma carta separada. O formulário é o mesmo.</p>`},
{t:"O rascunho",html:`<p>Pense em editar um contrato. Você não risca o original assinado. Faz um rascunho, revisa e só então assina.</p>
<p>O NETCONF pode trabalhar assim. A configuração em uso é a <code>running</code>. O rascunho é a <code>candidate</code>. O <b>commit</b> é a assinatura: tudo entra de uma vez.</p>
<p>Nem todo equipamento oferece rascunho. No roteador que testamos, ele vinha desligado. Um comando ligou.</p>`},
{t:"Confirma ou volta atrás",html:`<p>Todo mundo tem medo de mudar uma regra e ficar trancado para fora do roteador.</p>
<p>Existe um remédio, o <b>commit com prazo</b>. A mudança entra, e um relógio começa a contar: dez minutos, se você não disser outra coisa. Se você não confirmar, o equipamento desfaz sozinho.</p>
<p>Ficou trancado? A confirmação não chega, e a porta abre de novo.</p>
<p>Fizemos o teste num roteador: pedimos 15 segundos, e ele voltou atrás em 16. Depois derrubamos a conexão de propósito, e ele desfez na hora.</p>`},
{t:"O endereço com barra",html:`<p>No RESTCONF, o endereço acompanha o modelo: primeiro a pasta, depois a lista, depois a chave.</p>
<p>Só que muitas portas têm barra no nome, como <code>GigabitEthernet1/0/1</code>. E a barra, num endereço, separa pedaços.</p>
<p>A saída é escrevê-la disfarçada: <code>%2F</code>. Esquecer isso é motivo clássico de 404.</p>`},
{t:"Cada ferramenta no seu lugar",html:`<p>Então a linha de comando morreu? Não. Para olhar um problema com os próprios olhos, ela continua ótima.</p>
<p>O SNMP segue firme nos gráficos. O RESTCONF é prático para scripts pequenos. O NETCONF brilha quando a mudança é grande e precisa entrar inteira.</p>
<p>E lembre: se o equipamento fala por modelos, o seu programa para de adivinhar texto de tela.</p>`}
];
