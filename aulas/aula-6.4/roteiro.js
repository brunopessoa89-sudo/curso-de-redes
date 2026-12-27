/* Roteiro da videoaula 6.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! A qualidade de serviço não cria banda: ela escolhe quem sofre quando a banda falta.","Nesta aula, você vai conhecer as etapas e as marcas mais usadas.","Vai decidir em que marcas confiar e montar uma política completa."],
["Pense na triagem de um hospital: na entrada, alguém avalia cada pessoa.","Depois, coloca uma pulseira colorida.","E cada setor atende conforme a cor.","O limite: na rede, o computador pode imprimir a própria pulseira; por isso, existe a fronteira de confiança."],
["Estas são as etapas.","Na entrada da rede, você classifica e marca.","Em cada saída congestionada, enfileira por classe e descarta com critério.","E, onde houver um contrato, limita a taxa.","A marca sozinha não protege ninguém."],
["Existem duas marcas.","O DSCP fica no cabeçalho IP; o PCP, na etiqueta do quadro.","O DSCP atravessa roteadores; o PCP não, porque o quadro é refeito.","Mesmo assim, alguém no caminho pode remarcar: com o provedor, vale o contrato."],
["Veja o byte por dentro.","Os seis primeiros bits são o DSCP: aqui, quarenta e seis, a marca da voz.","Os dois últimos são do ECN.","Alguns programas pedem o byte inteiro: cento e oitenta e quatro."],
["Estes são os valores mais usados.","Voz é EF, quarenta e seis, na fila prioritária.","Videoconferência, dados críticos e sinalização têm banda garantida.","O resto é melhor esforço, e o backup fica com a sobra."],
["Você não precisa decorar tudo: há duas contas.","No AF, oito vezes a classe mais duas vezes a chance de descarte.","Quanto maior o segundo número, maior a chance de descarte.","No CS, é só multiplicar por oito."],
["Qualquer computador pode marcar os próprios pacotes, então a rede define uma fronteira.","A marca do telefone é aceita, depois de conferir que há um telefone na porta.","A do computador é trocada pelo switch.","Com provedores e parceiros, vale o contrato."],
["O mesmo tráfego passa do limite duas vezes.","O policiamento corta o excesso na hora.","A moldagem guarda o excesso e envia depois: atrasa, mas perde menos."],
["Os dois funcionam como um balde de fichas.","As fichas entram na taxa contratada, e o balde tem um tamanho máximo.","Cada bit enviado gasta uma ficha.","Se há ficha, o pacote sai na hora.","Sem ficha, o policiador descarta ou remarca, e o shaper põe na fila."],
["A rajada por intervalo é a taxa contratada vezes o tempo do intervalo.","Cinquenta megabits, com dez milissegundos, dão quinhentos mil bits.","No laboratório, o sistema da Cisco usou quatro milissegundos nos dois casos.","E cuidado com a unidade: ora ele mostra bits, ora bytes."],
["A configuração tem três partes.","O class-map diz como reconhecer a classe.","O policy-map diz o que fazer com ela.","E o service-policy diz em que interface e em que sentido."],
["Agora, o caso mais comum: o contrato é menor que a porta.","A porta é de um gigabit e quase nunca enche; a fila se forma no provedor.","A política pai molda a dez megabits e traz a fila para o seu roteador.","A política filha divide esses dez entre as classes.","As porcentagens valem sobre os dez megabits, não sobre a porta."],
["O sentido da política faz diferença.","O que o computador envia entra pela interface da rede local.","O que ele recebe sai por ela.","Limitar só a saída deixa o envio livre."],
["Do sintoma à causa.","A classe de voz não conta pacotes: a marca não chega ou a regra está errada.","Voz ruim sem descarte no seu roteador: falta a moldagem.","O envio continua livre: a política está num sentido só.","Ruim depois do provedor: a marca pode ter sido trocada.","Confira tudo com o comando da tela, durante o problema."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Classifique e marque na entrada, e trate em cada gargalo.","Voz é EF, quarenta e seis; para o resto, use as duas contas.","Policiar descarta ou remarca; moldar atrasa.","E porta mais rápida que o contrato pede uma política dentro da outra.","Na próxima aula, o assunto é o tamanho dos pacotes. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
