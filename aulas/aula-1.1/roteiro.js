/* Roteiro da videoaula 1.1: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Boas-vindas ao Curso de Redes.","Nesta aula você vai aprender a descrever uma rede: quem faz parte dela, que regras ela segue e quem cuida de cada parte.","É isso que permite responder à primeira pergunta de um chamado: onde está o problema?"],
["Quatro palavras vão aparecer o tempo todo.","O servidor oferece um serviço.","O switch liga os aparelhos de uma mesma rede, e o roteador liga redes diferentes.","E o pacote é um pedaço dos dados, com o endereço de quem envia e de quem recebe."],
["A Internet não é uma rede só.","Nas pontas ficam os sistemas finais, onde os programas rodam.","No meio, os provedores. Cada um tem a sua rede, e elas se ligam: é uma rede de redes."],
["Para o aplicativo, a Internet funciona como o correio.","Ele entrega os dados com o endereço e não precisa saber o caminho.","O limite da comparação: a carta viaja inteira, e os dados viajam divididos em pacotes."],
["Todo serviço tem quem pede e quem responde.","Quem pede é o cliente. Quem responde é o servidor.","São papéis: a mesma máquina pode fazer os dois.","No par a par, cada participante pede e também responde."],
["Use isso no atendimento.","Se só um falha, comece por ele.","Se todos falham no mesmo serviço, comece pelo servidor.","Se tudo parou para todos, olhe a saída da rede.","Uma pergunta, e você já sabe para onde ir."],
["Para conversar, as máquinas seguem um protocolo.","Ele define o formato das mensagens.","Define também a ordem.","E as ações: o que fazer ao receber, ou se a resposta não chegar."],
["Se dois equipamentos não se entendem, use esses três pontos como roteiro.","Os campos trazem valores compatíveis?","A sequência foi até o fim?","E os tempos de espera combinam?"],
["Alguém precisa escrever os protocolos.","O IETF cuida dos protocolos da Internet, em documentos chamados RFC.","O IEEE cuida da Ethernet e do Wi-Fi.","As outras três cuidam das telecomunicações, da rede celular e do modelo OSI."],
["As redes também são classificadas pelo alcance.","A PAN cobre alguns metros, e a LAN, um andar ou um prédio.","A CAN liga prédios próximos, e a MAN, uma cidade.","A WAN liga cidades e países."],
["Topologia é o desenho das ligações.","Na estrela, todos se ligam a um switch. Várias estrelas juntas formam a estrela estendida.","Na malha, há vários caminhos. No ponto a ponto, só dois equipamentos."],
["O roteador de casa é uma caixa com quatro funções.","A primeira converte o sinal da operadora.","A segunda liga a sua rede à do provedor.","A terceira liga os aparelhos por cabo, e a quarta, por Wi-Fi.","Na empresa, são equipamentos diferentes."],
["O cliente diz: a Internet está ruim. É a Internet, ou o Wi-Fi?","Cabo bom e Wi-Fi ruim: o problema é o Wi-Fi.","Os dois ruins: olhe o roteador e a operadora.","Só o cabo ruim: olhe o cabo ou a porta.","E mude uma coisa por vez."],
["Para entender cada desenho, pergunte: e se um cabo se romper?","Na estrela, só um aparelho para.","Na malha, o tráfego usa outro caminho."],
["A topologia física mostra os cabos. A lógica mostra como os dados circulam.","No mesmo switch, o financeiro e o RH podem estar em redes separadas, chamadas VLANs."],
["Onde está o serviço que você usa?","Se ele é local, a organização cuida de tudo.","Na nuvem, o provedor cuida de uma parte, que cresce do primeiro modelo até o terceiro."],
["Quando um sistema em nuvem está lento, há vários lugares para procurar.","A rede local é da organização.","O enlace de saída envolve também a operadora, e depois vêm os provedores.","No fim, o próprio serviço."],
["Dá para ver um caminho com um comando.","O tracert mostra uma linha por parada.","Aqui, o roteador da filial, o da matriz e o destino."],
["O que a Internet promete? Tentar entregar.","O IP não garante a entrega, a ordem, o atraso nem a banda.","Quando isso importa, outra parte cuida, como o TCP."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A Internet é uma rede de redes, e os protocolos são as regras.","O alcance e a topologia descrevem a rede.","E saber quem reclama indica por onde começar.","Na próxima aula, você vai ver como a rede se organiza em camadas. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
