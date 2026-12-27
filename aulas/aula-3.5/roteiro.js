/* Roteiro da videoaula 3.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O STP clássico pode deixar usuários quase um minuto sem rede.","Nesta aula você vai conhecer a versão rápida, com uma árvore para cada VLAN.","E vai proteger as portas contra quem liga o equipamento errado."],
["Veja o segredo da rapidez.","Quando o enlace sobe, um switch envia uma proposta.","O outro bloqueia por um instante as portas para outros switches.","E responde com um acordo.","Pronto: a porta encaminha em milissegundos."],
["Compare com um cruzamento.","O clássico é um semáforo de tempo fixo. O rápido é um aceno entre motoristas.","Só que o aceno precisa dos dois lados. Sem resposta, volta a espera."],
["Os papéis ganham nomes mais precisos.","Raiz e designada continuam como antes.","A alternativa é a reserva do caminho até a raiz.","A outra reserva é rara: duas portas do mesmo switch no mesmo segmento.","E os estados passam a ser três."],
["Agora, a ideia do Rapid PVST+: uma árvore para cada VLAN.","Um switch é a raiz de duas VLANs, e o outro, das outras duas.","Assim, parte do tráfego sobe por um cabo.","E o resto sobe pelo outro. Os dois trabalham."],
["Bastam três comandos.","A raiz primária recebe a prioridade 24576.","A secundária recebe 28672.","Quem não foi configurado fica com o padrão.","Na tela, o número da VLAN aparece somado."],
["Voltemos ao triângulo da aula passada.","O enlace entre SW1 e SW2 foi desligado.","O SW2 passou a chegar à raiz pelo SW3.","E a porta que estava bloqueada voltou a trabalhar."],
["Esta é a saída real do SW2 depois da queda.","A palavra rstp confirma o modo rápido.","E o custo passou a ser oito, porque agora são dois enlaces até a raiz."],
["Agora, as proteções. Cada uma tem o seu lugar.","Nos computadores, o PortFast libera a porta na hora.","E o BPDU guard desliga a porta se aparecer um switch.","Na distribuição, o root guard olha para baixo.","Nos uplinks do acesso, o loop guard vigia o silêncio."],
["Nas portas de computador, são dois comandos.","Sem PortFast, o computador espera, e pode ficar sem endereço.","Com PortFast, a porta trabalha assim que ele liga.","E, se chegar uma mensagem do STP, o BPDU guard desliga a porta."],
["Entre switches, a vigilância é outra.","O root guard impede que um switch de baixo vire a raiz. O loop guard age quando as mensagens param.","Um fica na distribuição, e o outro, nas portas que levam à raiz.","Na saída do comando, cada um tem a sua marca.","Os dois se recuperam sozinhos. O BPDU guard, não."],
["Este teste foi feito no laboratório.","Um switch extra foi ligado na tomada, e a porta caiu.","Reativamos com ele ligado, e ela caiu de novo.","Só voltou depois que o equipamento foi retirado.","Então, primeiro a causa. Depois, a porta."],
["Para preparar o STP, siga um roteiro.","Escolha as raízes.","Ligue o modo rápido em todos os switches.","Coloque cada proteção no seu lugar.","Confira a raiz e a porta bloqueada.","E teste a queda de um cabo."],
["Do sintoma à causa.","Demora para pegar endereço? Falta PortFast.","Porta desligada por erro? Alguém ligou um switch.","A raiz mudou? Entrou um equipamento sem controle.","Um cabo parado? Divida as raízes entre os switches."],
["Dois erros são muito comuns.","Usar PortFast entre switches, o que pode criar um laço.","E confundir o filtro com o BPDU guard. O filtro só esconde o problema."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O modo rápido negocia, em vez de esperar.","Com uma árvore por VLAN, os dois uplinks trabalham.","E cada tipo de porta tem a sua proteção.","Na próxima aula, você vai juntar vários cabos em um só. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
