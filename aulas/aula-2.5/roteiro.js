/* Roteiro da videoaula 2.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Você liga um switch novo, sem configurar nada, e ele funciona. Como ele sabe por qual porta enviar?","Nesta aula você vai ver como o switch aprende e decide.","E vai usar isso para achar um equipamento na rede."],
["Pense num porteiro novo.","Ele vê quem sai de cada apartamento e anota.","Se não conhece o destinatário, pergunta em todos. Se conhece, entrega direto.","A diferença é que o switch esquece quem fica cinco minutos sem enviar nada."],
["Para cada quadro, o switch faz sempre a mesma coisa.","Primeiro, anota o MAC de origem na porta de entrada.","Depois, procura o destino. Se está em outra porta, envia só por ela.","Se está na mesma porta, não repassa.","E, se não conhece, ou se é para todos, envia por todas as outras."],
["Vamos ver na prática, com a tabela vazia.","A envia para B. O switch anota que A está na porta um.","Como não conhece B, ele inunda as portas dois e três.","B responde. O switch anota B e envia só para A."],
["E se a conversa continuar?","C envia um broadcast: o switch aprende C e inunda as outras portas.","Agora A envia para C, e o quadro sai só pela porta três.","Quem não envia nada por trezentos segundos sai da tabela."],
["Até onde vai um broadcast?","Até o roteador. Cada lado dele é um domínio de broadcast.","E cada enlace é um domínio de colisão. Aqui são seis."],
["Compare os dois equipamentos.","O switch decide pelo MAC. O roteador, pelo IP.","O switch repassa broadcast. O roteador, não.","E caminhos repetidos entre switches formam laços, assunto do Módulo três."],
["Quando o switch começa a enviar o quadro?","Em armazenar e repassar, só depois de receber tudo e conferir.","Em livre de fragmentos, depois de sessenta e quatro bytes.","No corte direto, assim que lê o destino."],
["Cada método tem um custo.","Armazenar e repassar não espalha erros, mas espera o quadro inteiro.","O corte direto é mais rápido, mas repassa quadros com erro.","Quem define é o modelo do switch."],
["Repare nesta tabela.","A e B estão ligados no próprio switch.","C e D estão no outro, e por isso aparecem na porta de uplink. Isso é normal."],
["Esta tabela é real. O PC1 falou com o PC2, e só os dois aparecem.","Quando o PC3 enviou o primeiro ping, surgiu a linha dele.","A lição: o switch só conhece quem já falou."],
["Estes são os comandos.","Você pode ver a tabela toda ou só uma porta.","Pode procurar um MAC e apagar o que foi aprendido.","No Packet Tracer, nem todas as opções existem."],
["Onde está o equipamento?","Primeiro, descubra o MAC dele.","Depois, procure na tabela. Se não achar, faça um ping e tente de novo.","Porta com muitos MACs leva a outro switch. Vá até ele e repita."],
["Do sintoma à causa.","Se o MAC não aparece, o equipamento pode estar calado ou em outro switch.","Se ele pula entre portas, desconfie de um laço.","Muitos MACs numa porta de usuário merecem investigação.","E uma tabela cheia de MACs falsos é um ataque."],
["Dois erros são muito comuns.","Achar que o switch aprende pelo destino. Ele aprende pela origem.","E achar que inundar é defeito."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O switch aprende pela origem e decide pelo destino.","Ele encaminha, filtra ou inunda.","E o broadcast só para no roteador ou na VLAN.","Na próxima aula, vamos ler o que cada porta conta. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
