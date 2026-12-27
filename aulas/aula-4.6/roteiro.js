/* Roteiro da videoaula 4.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai escrever as suas próprias rotas.","Vai montar a ida, a volta e uma rota de reserva.","E vai descobrir por que um ping sai e não volta."],
["Uma rota estática é como um papel com o caminho escrito por alguém.","É simples e previsível.","Mas, se abrirem um caminho melhor, o papel não se atualiza.","O limite da comparação: quando a própria saída cai, o roteador percebe e tira a rota da tabela."],
["Quando ela serve?","Em filiais com uma saída, em redes pequenas e como reserva de outra rota.","Em redes grandes, cada mudança exigiria alterar vários roteadores."],
["Veja o comando em partes.","Primeiro, a rede de destino e a máscara.","Depois, o próximo salto: o endereço do vizinho.","No fim, a distância administrativa, que é opcional."],
["O mesmo comando cria vários tipos de rota.","A de rede alcança uma sub-rede inteira, e a de host, um único endereço.","A rota padrão recebe tudo o que não tem rota mais específica.","A flutuante fica de reserva, e a Null zero descarta o pacote."],
["Para onde a rota aponta?","Com o próximo salto, o roteador faz ARP só pelo vizinho: é a forma recomendada em Ethernet.","Só com a interface, ele faz ARP por cada destino, e depende de o vizinho responder em nome do destino.","Com os dois juntos, essa dependência acaba."],
["Siga este método em cada roteador.","Liste as redes e risque as que já estão ligadas a ele.","Para cada rede que sobrou, escolha o vizinho que leva até ela.","Escreva as rotas, confira a tabela e pense na volta."],
["Toda ida precisa de uma volta.","Na ida, o R1 usa a rota padrão e entrega ao R2.","Na volta, o R2 precisa conhecer a rede do R1.","Sem essa rota, o ping sai e não volta."],
["Estes são os comandos do exemplo.","O R1 tem uma única saída, então a rota padrão basta.","O R2 precisa de duas: a volta para a rede do R1 e a saída para o provedor."],
["Depois de configurar, confira.","A tabela mostra só as rotas instaladas; a configuração mostra todas.","No teste, use como origem um endereço da rede local: é assim que a falta da volta aparece."],
["Agora, a rota flutuante.","A principal vai pelo R2, com distância 1.","A reserva vai pelo R3, com distância 5, e fica fora da tabela.","Quando o enlace principal cai, a reserva entra, e o tráfego segue pelo R3 até o R2."],
["No laboratório 4.2, a volta também precisou de reserva.","Com o enlace ativo, o R2 alcança a rede local A pelo R1.","Quando o enlace caiu, entrou a reserva pelo R3.","Sem essa reserva, os quatro pings falharam: a ida funcionava, mas a volta não."],
["A flutuante tem um limite.","Se há um switch no meio e o cabo se solta do outro lado, a interface do R1 continua ativa.","Por isso, a rota principal fica na tabela, e a reserva não entra.","A solução é testar o vizinho com pings: se ele não responde, a rota principal sai e a reserva entra. É o IP SLA com track, um assunto além do CCNA."],
["Qual distância usar na reserva?","Sempre maior que a da rota protegida.","Para proteger uma estática, 5 serve; para o OSPF, use mais de 110; para o RIP, mais de 120."],
["Do sintoma à causa.","O ping sai e não volta: procure a rota de volta em cada roteador.","A rota não está na tabela: confira o próximo salto, a interface e a distância.","O comando foi recusado: a rede e a máscara não combinam."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Uma rota estática tem rede, máscara e próximo salto.","Cada sentido do tráfego precisa da sua rota.","A reserva tem distância maior e só entra quando a principal sai.","Na próxima aula, você vai ver como os computadores recebem seus endereços. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
