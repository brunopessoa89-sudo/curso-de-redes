/* Roteiro da videoaula 10.8: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Quando alguém diz que o sistema não abre, a causa pode estar em muitos lugares.","Nesta aula, você vai seguir seis etapas e ler o que a ferramenta diz.","Vai diagnosticar os serviços deste módulo e registrar o caso com evidências."],
["Pense numa encomenda que não chegou: o endereço está certo?","A rua existe, e alguém abriu a porta?","Entregaram a coisa certa?","O limite: na rede, dá para começar do meio, porque um código de erro já prova o que vem antes."],
["Estas são as seis etapas.","Primeiro o cliente, o nome e o endereço.","Depois a porta e o serviço.","Por fim, a tradução e os filtros no caminho.","Se veio um código HTTP, as quatro primeiras já estão provadas."],
["Cada etapa tem a sua ferramenta.","Veja a configuração do cliente e consulte o nome.","Teste o endereço e depois a porta.","E peça a página com o curl, que mostra a conversa inteira."],
["O DNS tem três respostas de erro.","A primeira diz que o nome não existe: confira a digitação e o registro.","A segunda diz que o servidor não conseguiu: olhe o servidor e a delegação.","A terceira é uma recusa por política.","Às vezes, vem um código a mais, que explica o motivo."],
["Mudou um endereço, e só alguns usuários veem o novo?","Pergunte ao servidor autoritativo: ele diz o que vale agora.","Pergunte ao resolvedor do usuário: ele pode ter a cópia antiga.","Resposta antiga, com o TTL diminuindo, é cache: o TTL diz quanto falta."],
["O curl diz até onde chegou.","Erro seis: parou no nome.","Erro vinte e oito: ninguém respondeu; sete: não conectou.","Cinquenta e dois: conectou, e o serviço fechou.","E um código HTTP mostra que a aplicação respondeu."],
["Testamos cinco serviços no mesmo computador.","O saudável respondeu duzentos.","O que tinha erro respondeu quinhentos e três, e outro fechou sem dizer nada.","O mudo só terminou no tempo limite, e a porta fechada deu erro na hora.","Em scripts, peça ao curl que falhe quando vier um erro HTTP."],
["Um cuidado com o tempo.","No Windows, o curl acusou a recusa em até três milissegundos.","Outros programas, na mesma porta, levaram dois segundos.","Então, dois segundos não provam firewall: leia a mensagem."],
["No NAT, removemos três linhas, uma de cada vez.","Sem o lado de fora, o site não abre, e só as estatísticas denunciam.","Sem a regra estática, também não abre, e a tabela mostra a falta.","Sem a rede na lista, o site abre, mas aquela rede fica sem Internet."],
["Por isso, comece pelas estatísticas.","Se o campo das interfaces de fora está vazio, achou o defeito.","A regra continua na tabela, e isso engana.","Corrija, limpe as traduções e teste de novo, de fora."],
["Veja um caso completo.","A filial alcança o roteador, mas não a Internet; a outra rede sai normalmente.","Na tabela, não há nenhuma linha dela.","A lista só tem a outra rede: é a causa.","Com mais uma linha, a filial sai, e o teste confirma."],
["Os outros serviços também deixam pistas.","E-mail recusado: leia o resultado da autenticação no cabeçalho.","Logs com horas desencontradas: confira o NTP.","Picos absurdos no gráfico: é o contador de trinta e dois bits."],
["Resolveu? Registre.","Escreva o sintoma como o usuário vê.","Depois, a evidência e a causa.","A correção e o teste que confirmou.","E o que fazer para não acontecer de novo."],
["Quatro frases pedem cuidado.","O ping responde: ele não testa o serviço.","No servidor funciona: ele pode atender só a si mesmo.","Limpei o DNS: a cópia velha pode estar no resolvedor.","Deu verdadeiro no teste de porta: ainda falta testar a aplicação."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular o fim do módulo.","São seis etapas, do cliente aos filtros.","Comece de onde o erro parou.","No NAT, olhe primeiro as estatísticas.","E só está resolvido quando funciona para o usuário.","Na próxima aula, começa o Módulo onze. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
