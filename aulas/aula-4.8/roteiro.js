/* Roteiro da videoaula 4.8: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai aprender a achar o erro quando a rede não funciona.","Vai seguir uma sequência de testes, e não adivinhar.","E vai atender três chamados de um laboratório."],
["Faltou água na torneira: você olha primeiro a torneira, depois o registro da casa e só então a rua.","Na rede é igual: comece pelo computador e vá se afastando.","O limite da comparação: a água só precisa chegar, mas o pacote precisa chegar e a resposta precisa voltar."],
["A maioria dos chamados vem de cinco erros.","Dois ficam no computador: a máscara e o gateway.","Os outros são o endereço repetido, o DHCP sem resposta e a rota de volta que falta."],
["Esta é a sequência.","Primeiro, os testes dentro do computador.","Depois, o gateway, que é a porta de saída.","Só então, um destino em outra rede."],
["Cada teste prova uma coisa.","Se o gateway responde, o cabo, a porta e a rede local estão bem.","Se o destino remoto responde, a ida e a volta funcionam.","Se só o nome falha, o problema é o DNS."],
["Os comandos mudam conforme o sistema.","Estes mostram a configuração, as rotas do computador, a tabela ARP e o caminho até o destino."],
["Chamado A: meu computador não acessa nada fora da sala.","Com esta máscara, a rede dele vai do zero ao 127.","O gateway configurado é o 129: fica fora dela, e nem existe."],
["Veja a prova no laboratório.","A configuração já mostra o erro, e o ping à outra rede falha.","Com a máscara e o gateway certos, o mesmo ping responde."],
["A máscara errada engana o computador.","Se ela é maior que a real, parte da rede local parece estar fora.","Se é menor, outras redes parecem locais: o ARP fica sem resposta, ou o roteador responde por elas e esconde o erro."],
["Chamado B: os computadores novos não ganham rede.","Sem resposta do DHCP, o Windows usa um endereço que começa com 169.254.","No R3, o comando mostrou que faltava o relay, que leva o pedido até o servidor DHCP."],
["Dois equipamentos com o mesmo endereço disputam o tráfego.","A tabela ARP mostra um MAC agora e outro depois, e a conexão cai e volta.","Com os dois MACs, você acha a porta de cada um no switch."],
["Às vezes, o erro está do outro lado.","O pacote chega à filial, e o servidor responde ao roteador, que é vizinho dele.","Mas o gateway do servidor está errado, e a resposta não sai de lá.","O traceroute mostra só a ida."],
["O TTL da resposta dá uma pista sobre a volta.","Cada roteador tira 1 do valor inicial.","Um Windows começa em 128: se chegou 126, a volta passou por dois roteadores."],
["Chamado C: o tráfego da filial A passa pela filial B.","O próximo salto da rota principal foi digitado errado, e ela não entrou na tabela.","A reserva assumiu, e a ida passou a ir pelo R3.","A volta continuou direta: o tráfego ficou assimétrico."],
["Como achar um erro que não derruba nada?","Veja o que foi configurado.","E compare com o que está na tabela.","A rota que falta na segunda lista é a suspeita."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Teste de dentro para fora, um passo de cada vez.","Confira a máscara, o gateway e a volta.","No fim, registre o sintoma, os testes, a causa, a correção e a verificação.","Com isso, você fechou o Módulo 4. No próximo, começa o IPv6. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
