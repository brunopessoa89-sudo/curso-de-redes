/* Roteiro da videoaula 1.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! A rede está lenta. Mas lenta como?","Nesta aula você vai transformar essa reclamação em números.","E vai descobrir onde está o problema antes de comprar mais banda."],
["Antes das contas, um cuidado com as unidades.","A taxa da rede é medida em bits por segundo.","O tamanho de um arquivo, em bytes.","Um byte tem oito bits. Converta sempre antes de comparar."],
["Em cada roteador, o atraso tem quatro partes.","Processamento: conferir o pacote e decidir a saída.","Fila: esperar a vez.","Transmissão: pôr os bits no enlace. E propagação: atravessar a distância."],
["Transmissão e propagação confundem muita gente.","A transmissão depende do tamanho do pacote e da taxa do enlace.","A propagação depende só da distância e do meio."],
["Vamos calcular com um pacote de mil e quinhentos bytes.","A cem megabits por segundo, a transmissão leva cento e vinte microssegundos.","Em mil quilômetros de fibra, a propagação leva cinco milissegundos."],
["Qual das duas domina? Depende do caso.","Num caminho longo e rápido, a propagação.","Num enlace curto e lento, a transmissão."],
["Por isso, mais banda nem sempre resolve.","Trocar um giga por dez quase não muda o tempo até outro continente.","A distância continua a mesma."],
["Agora, a fila. Ela depende da intensidade de tráfego.","Com pouco tráfego, quase não há espera.","Perto de um, a espera cresce depressa.","Acima de um, chega mais do que sai, a memória enche, e pacotes são perdidos."],
["Veja dois casos, num enlace de dez megabits por segundo.","Com seiscentos pacotes por segundo, a intensidade é zero vírgula sete dois. A fila é moderada.","Com novecentos, passa de um. A fila cresce até haver perda."],
["Três palavras parecidas, e diferentes.","Banda é a capacidade do enlace.","Vazão é o que passa de fato.","E taxa útil é só a parte dos dados da aplicação."],
["A vazão de ponta a ponta é decidida por um trecho só.","Aqui, o servidor tem mil megabits, e o núcleo, quinhentos.","O cliente tem cem. Ele é o gargalo, e aumentar os outros trechos não muda nada."],
["O TCP envia uma quantidade e espera a confirmação. Essa quantidade é a janela.","Se ela é pequena e o caminho é longo, o cano fica quase vazio.","Com janela maior, o cano enche."],
["A conta tem duas partes.","Janela dividida pelo tempo de ida e volta.","Com janela de sessenta e cinco mil bytes, passam só cinco megabits por segundo.","Com um vírgula vinte e cinco megabyte, passam cem."],
["Para medir, escolha a ferramenta certa.","O teste de velocidade vai até um servidor na Internet.","O iperf três mede entre dois pontos que você escolhe."],
["Agora, medidas reais deste curso, numa rede sem fio.","Até o roteador de casa, a média foi de quatro milissegundos.","Até a Internet, vinte e dois.","O mínimo mostra o atraso fixo do caminho. A diferença até o máximo mostra o quanto ele varia."],
["E a vazão? Um arquivo de cem megabytes, mais ou menos, levou vinte e quatro segundos e meio.","Multiplicando por oito e dividindo pelo tempo, são trinta e quatro megabits por segundo."],
["Olhe este enlace, minuto a minuto.","A média dos cinco minutos é quarenta por cento. Parece folgado.","Mas, no primeiro minuto, houve fila e perda."],
["O gráfico está calmo, e o usuário reclama. Quem está certo?","Pergunte a hora e a duração.","Veja de quanto em quanto tempo o gráfico mede.","E procure descartes na interface. Os dois podem estar certos."],
["Com os números, o sintoma aponta a causa.","Tempo alto e estável: distância.","Tempo que sobe e desce: fila ou rede sem fio.","Perda só no pico: fila cheia. Perda a qualquer hora: suspeite do cabo."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O atraso tem quatro partes, e cada uma pede uma solução.","Perto de um, a fila cresce depressa.","O trecho mais lento decide a vazão.","Na próxima aula, os primeiros conceitos de segurança. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
