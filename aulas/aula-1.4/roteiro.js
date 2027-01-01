/* Roteiro da videoaula 1.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Por que a Internet não reserva uma linha só para você?","Nesta aula você vai comparar duas formas de dividir a rede: pacotes e circuitos.","E vai ver como os provedores se ligam para formar a Internet."],
["São duas respostas para a mesma pergunta: como muitos dividem o mesmo enlace?","O circuito reserva um lugar para cada um.","A comutação de pacotes não reserva nada: usa quem precisa, na hora em que precisa."],
["Na comutação de pacotes, a mensagem é dividida.","Cada pacote é tratado de forma independente, e eles até podem seguir caminhos diferentes.","No destino, a mensagem é remontada."],
["Compare o uso do mesmo enlace.","No circuito, cada usuário tem a sua faixa, e ela fica vazia nos silêncios.","Com pacotes, o espaço é de quem tem algo a enviar."],
["Cada forma tem um preço.","O circuito garante a banda, mas desperdiça.","O pacote aproveita melhor, mas pode formar fila nos picos."],
["O que o roteador faz com um pacote?","Primeiro, recebe o pacote inteiro.","Depois, consulta a tabela e escolhe a saída.","E só então transmite. É o armazenar e repassar."],
["Veja isso no tempo, com três enlaces de dez megabits por segundo.","No primeiro, o pacote leva um vírgula dois milissegundo.","Só depois começa o segundo, e depois o terceiro.","No total, três vírgula seis milissegundos."],
["A conta é simples: em cada enlace, divida os bits pela taxa.","Se as taxas forem iguais, multiplique pelo número de enlaces.","Se forem diferentes, some uma a uma. O enlace mais lento pesa mais."],
["Por que dividir a mensagem?","Inteira, cada enlace espera o anterior terminar: trinta e seis milissegundos.","Em pacotes, os três enlaces trabalham juntos: catorze vírgula quatro."],
["A conta é simples.","N é o número de enlaces.","P é o número de pacotes.","L dividido por R é o tempo de um pacote num enlace.","Doze vezes um vírgula dois: catorze vírgula quatro milissegundos."],
["Agora, a vantagem em números.","Um enlace de dez megabits, e cada usuário usa um, mas só dez por cento do tempo.","Com circuitos, cabem dez usuários.","Com pacotes, vinte são atendidos, e o enlace quase nunca satura."],
["E se entrarem mais usuários?","A chance de saturar cresce depressa.","Com cinquenta usuários, chega perto de um por cento do tempo.","E a conta só vale se eles não agirem todos juntos."],
["Então, quando usar cada um?","Pacotes servem bem ao tráfego em rajadas, como a navegação.","Circuitos servem ao tráfego constante, com exigência rígida de atraso."],
["A Internet é uma rede de redes.","Os clientes se ligam a provedores de acesso, que se ligam a regionais, e estes, a globais.","Quem está abaixo compra trânsito de quem está acima.","E redes também trocam tráfego diretamente. Isso é o peering."],
["A Internet é uma rede de redes, e cada uma manda em si.","Cada rede dessas é um sistema autônomo.","Ela tem um número, o ASN.","E conversa com as outras pelo BGP, assunto do Módulo 8."],
["Trânsito e peering não são a mesma coisa.","O trânsito dá acesso à Internet inteira, e é pago.","O peering troca só o tráfego dos clientes das duas redes, em geral sem pagamento."],
["Muitas redes se encontram num ponto de troca de tráfego, o IXP.","Assim, o tráfego local não precisa dar uma volta longa.","No Brasil, o IX ponto br mantém esses pontos em várias cidades."],
["O dono do conteúdo pode guardar cópias perto de você.","Sem cópia, o pedido atravessa muitas redes.","Com cópia, ele termina na sua região. Por isso o vídeo abre bem e outro sistema pode estar lento."],
["O que isso explica no dia a dia?","Atraso que varia: fila nos horários de pico.","Voz picotada: ela espera atrás dos dados.","E perda: a fila encheu."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Circuito reserva; pacote compartilha.","O roteador recebe o pacote inteiro antes de repassar.","Trânsito é acesso à Internet inteira; peering é troca direta.","Na próxima aula, você vai calcular atraso, perda e vazão. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
