/* Roteiro da videoaula 6.3: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Quando o enlace está cheio, alguém precisa escolher quem sai primeiro.","Nesta aula, você vai comparar as formas de escolher e calcular a banda de cada classe.","Vai ver por que a prioridade precisa de limite e quanto ocupa uma chamada de voz."],
["Pense no embarque de um avião: uma fila só, por ordem de chegada.","Quem tem prioridade passa na frente.","Ou dois balcões, em que um chama três pessoas para cada uma do outro.","O limite: no avião há lugar para todos; na rede, se não cabe, alguém é descartado."],
["Veja a mesma fila atendida de duas formas.","Por ordem de chegada, a voz espera todos os dados que chegaram antes.","Com prioridade, ela passa na frente, mas não interrompe o pacote que já está saindo."],
["São cinco disciplinas.","Na ordem de chegada, ninguém tem preferência.","Na prioridade estrita, as outras classes podem não sair nunca.","No rodízio, sai uma vez cada classe.","No WFQ, a fatia da banda segue o peso; no WRR, o peso conta pacotes."],
["O rodízio tem um detalhe.","A classe A tem pacotes grandes, e a B, pequenos.","Sai um de cada vez, alternando.","Mesmo assim, a classe A leva setenta e cinco por cento da banda."],
["A conta dos pesos é simples.","Multiplique a banda pelo peso da classe e divida pela soma dos pesos.","Com noventa megabits e pesos três e um, dá sessenta e sete e meio e vinte e dois e meio.","Some para conferir: noventa."],
["Esta é a porta inteira, de cem megabits.","Com todas as classes cheias, cada uma recebe a sua fatia.","Se a classe crítica fica parada, o resto pode usar o que sobrou.","O peso garante um mínimo; a sobra não é desperdiçada."],
["No sistema da Cisco, há dois nomes.","O CBWFQ garante um mínimo por classe, com o comando bandwidth.","A LLQ acrescenta uma fila que sai primeiro, até um limite, com o comando priority.","Lembre: bandwidth não limita a classe."],
["Por dentro, a LLQ separa os pacotes por classe.","A voz encontra primeiro um limite: durante o congestionamento, o excesso é descartado.","O que respeita o limite entra na fila prioritária e sai antes de todos.","As outras classes têm as suas filas, com um mínimo garantido."],
["Por que limitar a prioridade?","Sem limite, ela pode ocupar o enlace inteiro.","E as outras classes param.","Uma recomendação comum é ficar em até um terço do enlace.","Se tudo é prioritário, nada é."],
["Mesmo com prioridade, há uma espera.","Num enlace de um megabit, um pacote grande leva doze milissegundos para sair.","A dez megabits, um milissegundo e pouco; a um gigabit, quase nada.","A prioridade não interrompe uma transmissão que já começou."],
["Quanto ocupa um pacote de voz?","São cento e sessenta bytes de voz a cada vinte milissegundos.","Mais os cabeçalhos: duzentos e dezoito bytes no total.","Com cinquenta pacotes por segundo, dá oitenta e sete vírgula dois quilobits por chamada."],
["Agora, várias chamadas.","Uma chamada G.711 ocupa oitenta e sete vírgula dois quilobits em cada sentido.","Dez chamadas cabem numa classe de um megabit.","Com o G.729, cada chamada ocupa cerca de trinta e um."],
["Medimos isso no laboratório, com a mesma banda.","Só com a moldagem, a voz perdeu sessenta e quatro por cento.","Com a LLQ, perdeu um vírgula sete, e o tempo voltou a um milissegundo.","A perda que restou foi na própria classe, provavelmente por causa das rajadas."],
["Do sintoma à causa.","Voz ruim só com download: há uma fila só no gargalo.","Voz ruim com mais chamadas: a classe passou do limite.","Dados quase parados: a prioridade está grande demais.","Voz variando num enlace lento: é a espera pelo pacote que já estava saindo."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Escalonar é escolher quem sai; não cria banda.","Os pesos garantem um mínimo, e a sobra é usada.","Na LLQ, a voz sai primeiro, com limite.","E cada chamada G.711 ocupa oitenta e sete vírgula dois quilobits.","Na próxima aula, vamos configurar a qualidade de serviço completa. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
