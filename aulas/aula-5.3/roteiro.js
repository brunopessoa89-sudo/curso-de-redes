/* Roteiro da videoaula 5.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! No IPv4, planejar era economizar. No IPv6, é organizar.","Nesta aula, você vai dividir um bloco em redes fáceis de ler.","E vai calcular o prefixo de qualquer endereço."],
["Pense num condomínio.","A cidade define o endereço dele, e o síndico numera os blocos.","Cada apartamento tem o seu número.","O limite da comparação: uma rede IPv6 tem muito mais lugares do que alguém vai usar."],
["O endereço tem três partes.","Quarenta e oito bits são do site, e vêm do provedor.","Dezesseis são da sub-rede, e você escolhe.","E sessenta e quatro identificam a interface."],
["Guarde esta regra: toda rede local é barra sessenta e quatro.","A configuração automática precisa disso.","Mesmo que a rede tenha só doze impressoras."],
["Há duas exceções comuns.","Entre dois roteadores, pode ser barra sessenta e quatro ou barra cento e vinte e sete.","E a loopback usa barra cento e vinte e oito, um endereço só."],
["Quantas redes cabem?","Subtraia os prefixos e eleve dois ao resultado.","Num barra cinquenta e seis, cabem duzentas e cinquenta e seis redes.","Num barra quarenta e oito, mais de sessenta e cinco mil."],
["Quem recebe o quê?","Uma empresa costuma receber um barra quarenta e oito por local.","Uma casa, de barra cinquenta e seis a barra quarenta e oito.","E o caminho é o mesmo do IPv4: registros, provedores, clientes."],
["Cada dígito vale quatro bits.","Por isso, o barra cinquenta e dois mantém um dígito do quarto grupo.","O barra cinquenta e seis mantém dois.","O barra sessenta, três.","E o barra sessenta e quatro, o grupo inteiro."],
["Isso ajuda a separar por prédio ou por função.","Tudo que começa com um é do prédio A.","Tudo que começa com dois é do prédio B.","Uma regra só cobre a faixa inteira."],
["E se o prefixo cortar um dígito? Abra em binário.","O barra cinquenta e três pega cinco bits deste grupo.","Mantenha os cinco e zere o resto.","O resultado é cinco mil, em hexadecimal."],
["Veja um plano pronto.","Cada rede repete o número da VLAN.","E a infraestrutura fica no fim do bloco."],
["Um detalhe: o dez do endereço é hexadecimal.","Em decimal, ele vale dezesseis.","Não faz mal: o objetivo é a leitura."],
["Para montar um plano, siga um roteiro.","Anote o bloco e liste as redes.","Dê um barra sessenta e quatro a cada uma.","Reserve o fim para a infraestrutura.","E documente tudo numa tabela."],
["E o endereço interno, o ULA?","Ele é opcional e não vai à Internet.","Depois de FD, vêm quarenta bits sorteados.","Se você escolher um número bonito, outra empresa pode ter escolhido o mesmo."],
["Do sintoma à causa.","Ninguém recebe endereço sozinho? Veja se a rede é barra sessenta e quatro.","O roteador recusou? Pode haver dois prefixos que se cruzam.","Só aparece FD? Falta o prefixo global."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Site, sub-rede e identificador: quarenta e oito, dezesseis, sessenta e quatro.","Toda rede local é barra sessenta e quatro.","Use fronteiras de dígito e agrupe por função.","Na próxima aula, você vai ver de onde vem a outra metade do endereço. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
