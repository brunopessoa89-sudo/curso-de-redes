/* Roteiro da videoaula 1.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Muito chamado de rede lenta termina num cabo.","Nesta aula você vai conhecer os cabos, as fibras e os conectores.","E vai aprender a escolher e a conferir cada um."],
["Os bits viajam de três formas.","No cobre, como eletricidade.","Na fibra, como luz.","E no ar, como ondas de rádio."],
["O cabo de cobre tem quatro pares de fios trançados, e a categoria indica quanto ele suporta.","A cat cinco e leva um gigabit por segundo a cem metros.","A cat seis leva dez, mas só até cinquenta e cinco metros.","Para dez gigabits a cem metros, use a cat seis A."],
["Dentro do conector, os fios seguem uma ordem.","Há duas normas, que trocam os pares verde e laranja de lugar.","Mesma norma nas duas pontas é cabo direto; normas diferentes, cabo cruzado. Hoje, os equipamentos se ajustam sozinhos."],
["Existe cabo com e sem capa metálica.","O comum se protege só pela torção dos pares.","O blindado ajuda perto de motores.","Mas exige aterramento. Sem ele, pode até piorar."],
["Compare o alcance a dez gigabits por segundo.","O cobre vai até cem metros.","A fibra multimodo, até quatrocentos.","E a monomodo chega a dez quilômetros, ou mais."],
["Por que essa diferença entre as fibras?","Na multimodo, a luz segue vários caminhos, e o pulso chega espalhado.","Na monomodo, segue um só, e o pulso chega inteiro."],
["Então, qual fibra escolher?","Dentro do prédio, a multimodo costuma bastar.","Entre prédios e cidades, use a monomodo."],
["Os conectores de fibra têm formatos diferentes.","O mais comum nos equipamentos é o LC, pequeno e em dupla.","O SC é quadrado, e o ST, redondo.","O MPO junta várias fibras. E um cuidado: nunca olhe para a ponta de uma fibra ligada."],
["Muitas portas recebem um módulo, o transceptor, que define o meio.","Ele precisa combinar com a fibra no tipo e no comprimento de onda.","Se não combinar, o link não sobe, mesmo com a configuração certa."],
["A luz enfraquece no caminho.","Ela perde um pouco na fibra, nas conexões e na emenda.","Chega com menos treze vírgula dois. O receptor precisa de menos catorze vírgula quatro. Sobra pouco."],
["Vamos fazer a conta.","O orçamento é a diferença entre o que sai e o mínimo que precisa chegar.","Tire a perda da fibra.","Tire a das conexões.","Tire a da emenda.","Sobra um vírgula dois decibel. Funciona, mas com folga pequena."],
["Nem toda porta leva dados.","As portas Ethernet e SFP levam.","A de console serve para configurar o equipamento de perto.","E a de gerência fica separada do tráfego."],
["Ao ligar o cabo, as portas combinam a velocidade.","Automático dos dois lados funciona.","Fixo e igual dos dois lados também.","O problema é misturar: um lado fala e escuta, o outro só faz uma coisa por vez.","O link fica ligado, mas lento e com erros."],
["O switch também pode fornecer energia pelo cabo. É o PoE.","Este modelo põe trinta watts na porta.","Uma parte se perde no cabo, e o aparelho tem garantidos vinte e cinco e meio."],
["Existem quatro níveis de potência.","Escolha a norma pelo que chega ao aparelho.","E lembre: o switch tem um limite total para todas as portas."],
["Fora do prédio, a pergunta é: a capacidade é só sua ou é dividida?","Na Ethernet corporativa e no DSL, o acesso é dedicado.","No cabo, na fibra PON, no Wi-Fi e no celular, é compartilhado. Por isso a velocidade varia."],
["O link subiu. Ele está bom?","Confira o sinal, a velocidade e os erros.","Um contador que continua subindo indica problema agora."],
["Cada sintoma aponta uma causa provável.","Luz apagada: cabo solto ou aparelho desligado.","Velocidade menor que a esperada: um par com defeito.","Erros subindo: cabo ruim ou interferência."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A distância e a taxa decidem o meio.","Transceptor e fibra precisam combinar.","E link aceso não quer dizer link saudável.","Na próxima aula, como os pacotes atravessam a Internet. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
