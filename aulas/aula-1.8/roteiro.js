/* Roteiro da videoaula 1.8: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Reiniciou e voltou. Mas qual era o problema?","Nesta aula você vai aprender um método para achar a causa, e não só o alívio.","E vai usar as ferramentas do seu próprio computador."],
["O método é um ciclo.","Primeiro, defina o problema e colete informações.","Depois, levante hipóteses e teste uma de cada vez. Se não era essa, volte.","Então corrija, verifique e documente."],
["Definir o problema é fazer boas perguntas.","O que acontece, e com quem?","Desde quando?","E o que mudou antes disso?"],
["Dois chamados ao mesmo tempo. Qual vem antes?","Muita gente parada, com pressa: crítico. Uma pessoa, sem pressa: baixo."],
["Por onde começar? Pense nas camadas.","Muita gente afetada: comece pelo cabo e suba.","Um só serviço com problema: comece pela aplicação e desça.","Sem pista nenhuma: comece pelo meio, com um ping."],
["Existem mais dois caminhos.","Seguir o trajeto, salto a salto, quando há vários equipamentos.","E comparar com um equipamento igual que funciona."],
["No computador, cada pergunta tem um comando.","Qual é a minha configuração?","O destino responde? E por onde passo?","E o nome, vira endereço?"],
["O ping mede duas coisas: se há resposta e quanto tempo leva.","Mas cuidado: muitos equipamentos bloqueiam o ping.","Sem resposta, teste a porta do serviço antes de concluir."],
["Como o traceroute descobre o caminho?","A primeira sonda só pode dar um salto. O primeiro roteador a descarta e avisa.","A segunda chega ao segundo roteador.","E assim por diante, até o destino."],
["Vamos ler um caminho com seis saltos.","No salto quatro, só asteriscos. Mas os seguintes respondem, então não há perda.","No salto cinco, um tempo alto isolado. O roteador só demorou a responder."],
["Quando funciona pelo endereço, mas não pelo nome, olhe o DNS.","Aqui, o servidor respondeu que o nome não existe.","Depois da correção, ele devolve o endereço."],
["Num roteador, a origem do ping importa.","O ping comum sai com o endereço da ligação entre os roteadores, e funciona.","Com a origem na rede do usuário, ele falha. É esse o teste que mostra o problema."],
["O ping estendido também testa o tamanho do pacote.","A exclamação é resposta. O ponto, falta de resposta.","E a letra M avisa: grande demais para passar sem dividir."],
["Quando os comandos não bastam, capture o tráfego.","Comece a captura, reproduza o problema e pare.","Filtre o que interessa e salve o arquivo. Ele é a sua evidência."],
["O Wireshark tem dois filtros.","Um decide o que será gravado. O outro, o que aparece.","A escrita também muda.","O primeiro pode jogar uma prova fora. Na dúvida, grave tudo por pouco tempo."],
["Terminou? Registre.","Quem relatou, o sintoma e o horário.","Os testes, inclusive os que deram negativo.","A causa, a correção e a prevenção."],
["Devolver o serviço e resolver o problema são coisas diferentes.","O contorno devolve o serviço.","A correção elimina a causa.","Escreva no chamado qual das duas você fez."],
["Passar o chamado adiante não é fracasso.","Faça isso se faltar acesso, tempo ou se houver suspeita de ataque.","Leve quem foi afetado e o que você testou.","E o que já descartou. Assim, ninguém recomeça do zero."],
["Três erros atrapalham muito.","Mudar várias coisas ao mesmo tempo.","Não anotar o que já foi descartado.","E concluir só pelo ping."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular o método.","Defina, colete, suponha e teste.","Escolha a abordagem pelo sintoma.","E registre tudo o que fez.","Você concluiu as aulas do Módulo um. Agora, faça os laboratórios. Até o próximo módulo!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
