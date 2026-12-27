/* Roteiro da videoaula 5.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Um endereço IPv6 completo tem trinta e dois dígitos.","Nesta aula, você vai aprender a encurtar esse endereço sem errar.","E a reconhecer o tipo dele só pelo começo."],
["Pense num número comum.","Quarenta e dois, com zeros à esquerda, continua sendo quarenta e dois.","Mas quatro mil e duzentos é outro número.","No IPv6 é igual, com uma diferença: há um sinal para vários grupos de zeros."],
["O IPv6 é escrito em hexadecimal.","Pegue o número cento e dezoito.","Escreva em binário e corte em duas metades de quatro bits.","Cada metade vira um dígito: sete e seis."],
["São oito grupos de quatro dígitos.","Cada grupo tem dezesseis bits, e o total é cento e vinte e oito.","Com o prefixo barra sessenta e quatro, os quatro primeiros grupos são a rede.","Os outros quatro identificam a interface."],
["As regras para encurtar são poucas.","Tire os zeros à esquerda de cada grupo.","Troque a sequência mais longa de zeros por dois-pontos duplos, uma única vez.","Se houver empate, use a primeira.","E um grupo zero sozinho continua zero."],
["Veja o caminho inteiro.","Primeiro, saem os zeros à esquerda.","Depois, você acha a maior sequência de grupos zero.","E troca essa sequência pelos dois-pontos duplos."],
["Dois casos que confundem.","Aqui, a sequência de três ganha, e o zero sozinho fica.","E aqui há empate: a primeira é abreviada."],
["Agora, o caminho de volta.","Conte os grupos que aparecem: são quatro.","Faltam quatro para chegar a oito: são zeros.","Depois, complete cada grupo com zeros à esquerda."],
["O começo do endereço diz o tipo.","Dois ou três: é global, público.","FD: é interno, o ULA.","FE80: é link-local.","E FF: é multicast, um grupo."],
["O link-local merece atenção.","Toda interface com IPv6 tem um.","Ele só vale no enlace, e nenhum roteador repassa.","E costuma ser o endereço do gateway."],
["O multicast começa com FF.","Depois vêm as flags.","O dígito do escopo diz até onde ele vai.","E o resto identifica o grupo."],
["Estes grupos vão aparecer muito.","O um reúne todos os nós do enlace.","O dois, todos os roteadores.","Eles ocupam o lugar do broadcast, que não existe no IPv6."],
["É normal uma placa ter vários endereços.","Um link-local, para falar no enlace.","Um global, para ir a outras redes.","E a participação em alguns grupos."],
["Esta é a saída real de um computador do laboratório.","FE80: link-local.","Dois mil e um: global.","E o gateway é um link-local. Isso é normal."],
["Três erros comuns.","Usar os dois-pontos duplos duas vezes: o endereço fica ambíguo.","Tirar o zero da direita: vira outra rede.","E achar que o link-local serve para a Internet."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","São oito grupos, e cada dígito vale quatro bits.","Saem os zeros da esquerda, e uma sequência vira dois-pontos duplos.","Olhe o começo para saber o tipo.","Na próxima aula, você vai organizar as redes de uma empresa inteira. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
