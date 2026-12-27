/* Roteiro da videoaula 5.8: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Quando o IPv4 quebra, todo mundo percebe.","Quando o IPv6 quebra, os sinais são estranhos: um site demora, um aplicativo falha e outro não.","Nesta aula, você vai aprender a achar a causa."],
["Pense numa casa com duas portas.","A da frente é o IPv6, e a dos fundos é o IPv4.","Se a da frente emperra, a visita entra pelos fundos, e ninguém avisa.","O limite: na rede, a pessoa nem sabe por qual porta entrou."],
["Cada sistema tem os seus comandos.","Para ver os endereços, ipconfig, ip ou ifconfig.","Para testar só o IPv6, use a opção menos seis.","E, para ver se o nome tem endereço IPv6, consulte o registro quádruplo A."],
["Um cuidado: o ping ao link-local precisa da interface.","No Windows, é o número depois do sinal de porcento.","Sem ele, o teste pode falhar com o gateway funcionando."],
["Faça cinco testes, nesta ordem.","O computador tem link-local?","Tem endereço global e gateway?","Alcança o gateway?","Alcança outra rede?","E o nome funciona? Pare no primeiro que falhar."],
["Só link-local quer dizer que não chegou um anúncio com prefixo.","Tem global, mas sem gateway? O roteador pode ter avisado que não é gateway, ou o endereço foi escrito à mão.","Ninguém monta endereço? Veja se a rede é barra sessenta e quatro."],
["Outros três sinais.","O site demora e depois abre: suspeite do IPv6.","Funciona dentro e não fora: veja a rota padrão.","Só arquivos grandes travam: um aviso do ICMPv6 está bloqueado."],
["Por que o site demora e depois abre?","O aplicativo tenta primeiro o IPv6.","Sem resposta, ele espera um pouco, da ordem de duzentos e cinquenta milissegundos.","Então, tenta o IPv4, e a página abre."],
["Esse mecanismo se chama Happy Eyeballs.","Ele é bom para o usuário.","Mas esconde o problema de quem cuida da rede.","E, num aplicativo sem esse mecanismo, a espera pode ser de segundos."],
["Primeiro chamado: a rede A só tem link-local.","No computador, o endereço global está vazio.","No roteador, a interface não tem endereço global.","Basta configurar o endereço de novo."],
["Segundo chamado: o IPv6 não chega à Internet, mas o IPv4 chega.","No roteador, procure a rota padrão do IPv6.","A resposta foi: rota não encontrada.","Falta a rota dois-pontos duplos, barra zero."],
["Terceiro chamado: a rede A não fala com a rede B.","O próprio gateway do PC-B avisa que não sabe o caminho.","Isso é pista de rota, e não de cabo."],
["E a ordem da correção muda o que você vê.","O PC-B envia para o PC-A.","O R2 não conhece a rede A e manda para o provedor.","O provedor devolve ao R2.","E o pacote fica girando, até o limite de saltos acabar."],
["Num chamado real, siga um roteiro.","Teste os dois protocolos separados.","Pare no primeiro teste que falhar e confirme a causa.","Corrija uma coisa por vez.","E teste de novo antes de fechar."],
["Três conclusões erradas.","O site abre, então o IPv6 está bom: talvez seja o IPv4.","Desligar o IPv6 resolve: só esconde a causa.","O ping falhou, então a ida está errada: pode ser a volta."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Teste o IPv6 separado do IPv4.","Siga os cinco testes, na ordem.","Desconfie da lentidão e confira a rota de volta.","Com isso, você concluiu o módulo de IPv6. Até a próxima!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
