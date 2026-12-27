/* Roteiro da videoaula 10.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Uma equipe pequena consegue cuidar de centenas de equipamentos, com dois protocolos.","Nesta aula, você vai ver quem pergunta, quem avisa e como proteger essa conversa.","Vai calcular a utilização de um enlace e ler mensagens de syslog."],
["Pense no síndico que passa lendo os medidores.","Se um cano estoura, o alarme toca sem esperar a ronda.","E o porteiro anota tudo no livro, com hora.","O limite: os logs devem ir para outro lugar, porque o equipamento que reinicia perde os seus."],
["Veja os sentidos.","O gerente consulta o equipamento na porta cento e sessenta e um.","O equipamento responde.","Quando algo acontece, é ele que avisa, na porta cento e sessenta e dois.","E as mensagens de syslog vão para a quinhentos e quatorze."],
["O que dá para consultar está num catálogo em árvore.","Este trecho leva aos objetos padrão.","Depois vem o grupo do sistema.","E, nele, o nome do equipamento: cada item tem um número único.","O gerente pede o número e recebe o valor."],
["As operações são poucas.","Os pedidos Get leem, e o agente responde.","O Set altera, e por isso é melhor evitá-lo.","A trap avisa sem confirmação.","O inform avisa e espera a confirmação."],
["A versão faz diferença, e nós capturamos as duas.","Na dois c, aparecem a comunidade, que funciona como senha, e o valor.","Na três, com cifra, aparece só o nome do usuário."],
["Para configurar a versão três, comece por uma lista de quem pode consultar.","Depois, crie o grupo e o usuário, com duas senhas.","E indique para onde vão os avisos, só dos eventos que interessam.","O usuário não aparece na configuração, por segurança.","No Packet Tracer, faça só a versão dois c."],
["O contador de trinta e dois bits tem um limite.","A primeira leitura estava perto dele.","O contador chegou ao fim e recomeçou do zero.","Para corrigir, some dois elevado a trinta e dois à diferença.","Assim, a taxa sai certa: cerca de dez megabits e meio."],
["Isso acontece rápido.","A um gigabit por segundo, ele dá a volta em trinta e quatro segundos.","Lendo a cada cinco minutos, ele pode voltar várias vezes, e a conta não tem conserto.","Use os contadores de sessenta e quatro bits.","E lembre: um valor menor também pode ser um reinício."],
["No syslog, a gravidade vai de zero a sete.","De zero a quatro estão os casos mais sérios.","Se você escolhe o nível warnings, envia de zero a quatro.","Os demais ficam de fora.","Quanto menor o número, mais grave."],
["Vamos ler uma mensagem.","O asterisco no início diz que a hora não é confiável.","Depois vem de onde partiu a mensagem.","O número é a gravidade.","E a última parte é o nome do evento."],
["No pacote, a origem e a gravidade viram um número só.","Cento e oitenta e nove, por exemplo.","São vinte e três vezes oito.","Mais cinco, que é a gravidade.","Para desfazer, divida por oito e olhe o resto."],
["Para configurar, ligue a data e a hora e indique o servidor.","O nível escolhido e os mais graves vão para ele.","E uma cópia fica na memória do equipamento.","No Packet Tracer, a forma dos comandos é mais curta."],
["Com os logs juntos, você investiga.","Os dois lados caíram no mesmo instante: parece cabo.","O roteamento caiu logo depois, como consequência.","Mas isso só vale se os relógios estiverem sincronizados."],
["Do sintoma à causa.","O gráfico mostra pouco tráfego justo no pico: é o contador dando a volta.","A consulta funciona e o aviso não chega: olhe a outra porta, no outro sentido.","Só chegam erros: o nível está baixo demais.","Reiniciou e o log sumiu: faltava um servidor."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O SNMP mede: uma porta para consultar, outra para avisar.","A versão três autentica e cifra.","Prefira os contadores de sessenta e quatro bits.","No syslog, zero é o mais grave.","Na próxima aula, troubleshooting de serviços. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
