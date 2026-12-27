/* Roteiro da videoaula 6.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! A rede está lenta é o chamado mais comum, e o mais vago.","Nesta aula, você vai seguir um roteiro e separar as causas.","E vai escolher a correção certa para cada uma."],
["Pense numa consulta médica: primeiro, onde dói e desde quando.","Depois vêm os exames.","O remédio é para a causa, e o exame se repete no fim.","O limite: na rede, o próprio exame pode piorar o sintoma."],
["São seis etapas.","Primeiro, delimite o problema.","Depois, meça o caminho e teste o tamanho do pacote.","Leia os contadores duas vezes e compare com o uso do enlace.","Por fim, corrija a causa e repita os testes; se não melhorou, volte ao começo."],
["Delimitar é fazer perguntas.","Quem: uma pessoa só, ou a filial inteira?","O quê: tudo, ou uma aplicação?","Quando: só em alguns horários, ou o tempo todo?","Isso dá uma suspeita, e os próximos passos confirmam."],
["Quantos pings bastam? Imagine uma perda real de dois por cento.","Com cinco pings, a chance de ver a perda é de só dez por cento.","Com cem, sobe para oitenta e sete; com trezentos, quase cem.","Por isso, use uma contagem maior, e no horário da reclamação."],
["No traceroute, não se assuste com um salto alto.","Se só ele é alto e os seguintes estão bem, não há problema ali.","Se o atraso começa nele e continua até o fim, aí sim."],
["Um contador só vale pela diferença.","Leia uma vez, espere dez minutos e leia de novo.","Aqui, os descartes subiram, e o CRC ficou parado: há fila agora, não erro de cabo.","Você também pode zerar antes, mas anote os valores."],
["Quatro perguntas levam a quatro causas.","Só o pacote grande falha? É o MTU.","Só no pico, com descartes na saída? É congestionamento.","A qualquer hora, com CRC subindo? É erro físico.","Só o ping ao roteador é lento? Ele apenas dá pouca prioridade a essa resposta."],
["Cuidado com três confusões.","O link parece ruim, mas pode ser o Wi-Fi: repita no cabo.","O roteador parece lento, mas pode ser só a resposta dele: meça através dele.","A rede parece lenta, mas pode ser uma aplicação: teste outra.","E, no Wi-Fi, alguma variação é normal."],
["Cada causa tem a sua correção.","Para congestionamento, qualidade de serviço, mais banda ou outro horário.","Para bufferbloat, gerência de fila ou moldagem.","Para erro físico, cabo, transceptor ou duplex.","Para o MTU, libere o aviso e ajuste o MSS; banda não ajuda."],
["Vamos a um caso: a voz da filial picota à tarde.","O ping mostra seis por cento de perda.","A saída do roteador está cheia, e os descartes sobem.","A voz e o backup disputam uma fila só."],
["Veja o caminho até a causa.","Só a filial, só à tarde: algo ligado ao horário.","A perda e os contadores mostram a saída cheia.","Não há política de qualidade, e o backup começa às quatorze horas.","A correção é moldar, priorizar a voz e deixar o backup com a sobra; depois, medir de novo."],
["Para medir a vazão, use o iperf3.","No nosso teste, em Wi-Fi, os dois sentidos deram resultados diferentes.","Com UDP, vimos a perda e a variação: três por cento num sentido e dezesseis no outro.","Por isso, meça sempre nos dois sentidos."],
["Meça sem atrapalhar.","O teste de vazão enche o enlace: faça fora do pico.","Teste até o seu servidor, não só até um site de velocidade.","E guarde uma linha de base, medida num dia bom.","Sem ela, você não sabe se piorou."],
["Do sintoma à causa.","Lento no pico, com descartes: congestionamento.","Latência alta durante envios, sem perda: bufferbloat.","Perda a qualquer hora, com CRC: erro físico.","A conexão abre e trava: MTU.","Voz ruim só com download: falta qualidade de serviço."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular o módulo.","Delimite antes de medir.","Use um ping longo e leia os contadores duas vezes.","Atraso que não continua não é o problema.","E mais banda só resolve congestionamento.","Na próxima aula, começa o Módulo 7: o protocolo OSPF e a redundância. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
