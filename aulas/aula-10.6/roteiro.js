/* Roteiro da videoaula 10.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Um relógio errado estraga logs, certificados e até uma investigação.","Nesta aula, você vai configurar o NTP e saber se ele está mesmo sincronizado.","Vai ver também o que mais o DHCP entrega e comparar FTP com TFTP."],
["Pense numa fila em que o primeiro olha o relógio da torre.","Cada um diz a hora ao de trás, e a posição na fila é o estrato.","Quem perdeu o contato não sabe a hora.","O limite: o NTP mede a demora da resposta e desconta."],
["Veja os estratos do nosso laboratório.","O provedor foi configurado como estrato três.","O roteador ligado a ele ficou em quatro.","E os dois seguintes, em cinco.","A conta é simples: cada nível soma um."],
["Como o cliente acerta o relógio?","Ele pergunta e anota a hora em que perguntou.","O servidor informa quando recebeu e quando respondeu.","O cliente anota quando a resposta chegou.","Com os quatro horários, ele acha a diferença e o atraso da rede."],
["No roteador, basta indicar o servidor e o fuso.","O primeiro comando de verificação diz se está sincronizado.","O segundo mostra as fontes.","O terceiro mostra a hora e a origem dela.","Usar o próprio relógio como fonte, só em laboratório."],
["Está mesmo sincronizado?","O asterisco marca a fonte escolhida.","A palavra synchronized confirma.","E o campo reach resume as oito últimas consultas: trezentos e setenta e sete é o melhor valor, e zero é o pior."],
["O NTP não é instantâneo.","No laboratório, um roteador levou menos de um minuto, e outro, cerca de oito.","E se a fonte sumir, o roteador não perde a hora de repente.","A incerteza cresce devagar: em no máximo dezoito horas e meia, a fonte deixa de valer."],
["Por que tanto cuidado com a hora?","Sem ela, você não junta os eventos de dois equipamentos.","Certificados parecem vencidos.","Alguns sistemas de acesso recusam o usuário.","E a investigação de um incidente perde o valor."],
["O DHCP entrega mais que o endereço.","Entrega o gateway e os servidores de nome.","Pode entregar o domínio e os servidores de hora.","E, para telefones da Cisco, o servidor de arquivos.","Se o servidor está em outra rede, o roteador leva o pedido."],
["Agora, dois protocolos de arquivos.","O FTP usa TCP e duas conexões; o TFTP usa UDP.","O FTP pede senha, mas ela vai em claro; o TFTP não pede nada.","O TFTP nem lista diretórios.","No lugar deles, prefira opções cifradas.","Se precisar usar, que seja numa rede isolada."],
["No FTP, o problema costuma ser a conexão de dados.","O cliente abre o controle, e está tudo bem.","No modo ativo, o servidor tenta abrir os dados de volta e é barrado.","No modo passivo, o cliente abre também a segunda.","Como as duas saem de dentro, elas passam."],
["O TFTP é bem simples.","O pedido vai para a porta sessenta e nove.","O servidor responde de outra porta, e o cliente confirma o bloco.","Só depois da confirmação vem o próximo.","Um bloco menor avisa que o arquivo acabou."],
["Isso tem um preço, que nós medimos.","Com blocos de quinhentos e doze bytes, foram mais de quatro segundos.","Com blocos maiores, um segundo e meio: menos blocos, menos idas e voltas."],
["Imagine copiar vinte megabytes para um roteador distante.","São cerca de trinta e nove mil blocos.","Cada um custa uma ida e volta de cinquenta milissegundos.","Total: mais de trinta e dois minutos.","Aumentar a banda não resolve; trocar de protocolo, sim."],
["Do sintoma à causa.","Estrato dezesseis: a fonte não responde, ou falta esperar.","Diferença exata de três horas: falta o fuso.","A listagem do FTP trava: tente o modo passivo.","Telefones sem registro: confira o DHCP e o TFTP."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","No NTP, cada nível soma um, e dezesseis é sem sincronismo.","Confira pelo comando, e não pela hora na tela.","O FTP usa duas conexões e senha em claro.","O TFTP não tem senha e manda um bloco por vez.","Na próxima aula, SNMP e syslog. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
