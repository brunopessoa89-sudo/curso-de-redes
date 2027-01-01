/* Roteiro da videoaula 1.2: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai aprender a linguagem que todo profissional de redes usa: as camadas.","Quando alguém diz que o problema é de camada um, está dizendo por onde começar.","Ao final, você também vai saber o que acontece com os dados no caminho."],
["Por que dividir a rede em camadas?","Porque cada uma cuida de uma parte e não precisa saber como as outras trabalham.","Se você trocar o cabo pelo Wi-Fi, só as duas camadas de baixo mudam."],
["O modelo OSI tem sete camadas.","Em cima, três cuidam do programa: aplicação, apresentação e sessão.","No meio, o transporte entrega ao programa certo, e a rede escolhe o caminho.","Embaixo, o enlace entrega ao vizinho, e a camada física transmite o sinal."],
["A Internet usa a pilha TCP/IP.","Nela, as três camadas de cima do OSI viram uma só.","No dia a dia, porém, os números são sempre os do OSI."],
["Compare com uma encomenda.","O endereço de destino é o mesmo do começo ao fim, e cada trecho tem a sua própria entrega.","O limite da comparação: na rede, a mensagem vai dividida, e uma parte pode se perder."],
["Agora acompanhe os dados descendo. A aplicação cria a mensagem.","O transporte põe o seu cabeçalho: temos um segmento.","A rede põe o dela: um pacote.","E o enlace põe um cabeçalho na frente e uma verificação no fim: um quadro."],
["Cada unidade tem um nome.","Segmento é do transporte, pacote é da rede, e quadro é do enlace.","No destino, acontece o contrário: cada camada retira o seu cabeçalho."],
["Como o destino sabe o que vem depois de cada cabeçalho?","Cada um tem um campo que indica o próximo.","O último, a porta, indica o programa."],
["Nem todo equipamento lê tudo.","O switch lê até a camada dois e decide pelo endereço MAC.","O roteador lê até a três e decide pelo endereço IP."],
["Veja as camadas quando você abre um site.","O nome vira um endereço IP, e o pedido é cifrado.","Ele segue para a porta certa, no endereço certo.","E sai pelo Wi-Fi, como onda de rádio."],
["O que muda pelo caminho?","Os endereços MAC mudam em cada trecho.","Os endereços IP continuam os mesmos, se não houver tradução de endereços.","E o TTL cai um em cada roteador."],
["Os cabeçalhos ocupam espaço.","Numa mensagem grande, quase tudo o que passa são dados.","Numa pequena, quase metade é cabeçalho."],
["Três medidas parecidas confundem muita gente.","O MSS conta só os dados.","O MTU conta o pacote inteiro.","O quadro soma o que a Ethernet acrescenta.","Se páginas pequenas abrem e arquivos grandes travam, suspeite do MTU."],
["Para achar a camada do problema, faça uma pergunta por vez.","Há sinal? O vizinho responde?","Outra rede responde?","A porta do serviço abre? E o nome funciona?"],
["Cada sintoma dá uma pista.","Sem luz na porta, comece pela camada um.","Abre pelo endereço, mas não pelo nome? Olhe o DNS.","Pista não é diagnóstico: confirme com um teste."],
["Dois alarmes chegam do mesmo roteador, no mesmo minuto.","Um diz que a interface perdeu o sinal.","O outro diz que um vizinho sumiu.","O segundo é consequência do primeiro. Comece pela camada mais baixa."],
["Três erros comuns.","O switch de camada dois não olha o IP para decidir.","O roteador não troca o IP de destino a cada salto.","E o OSI não é inútil: ele é a linguagem do diagnóstico."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Camadas dividem o trabalho e o diagnóstico.","Ao descer, cada uma acrescenta o seu cabeçalho.","A cada salto, o MAC muda, e o IP fica.","Na próxima aula, a camada física: cabos, fibras e conectores. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
