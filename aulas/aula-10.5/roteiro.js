/* Roteiro da videoaula 10.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Na sua casa, muitos aparelhos dividem um único endereço público.","Nesta aula, você vai ver a tradução na ida e na volta e aprender os quatro nomes de endereço.","Vai configurar no roteador e achar o defeito com dois comandos."],
["Pense numa empresa com um só número de telefone.","Cada pessoa tem o seu ramal.","A central anota quem fez cada ligação e devolve a resposta ao ramal certo.","O limite: no NAT, quem chega de fora sem anotação não é passado a ninguém."],
["Siga um pacote.","O computador manda com o endereço privado na origem.","O roteador de borda troca a origem pelo endereço público e anota.","A resposta chega ao endereço público.","O roteador consulta a anotação e devolve ao computador."],
["A Cisco usa quatro nomes.","Inside local é o computador de dentro, como ele se vê.","Inside global é como o mundo o vê.","O destino externo tem os outros dois nomes, e aqui os dois são iguais, porque ele não é traduzido."],
["Há quatro formas de traduzir.","A estática liga um privado a um público, sempre.","A dinâmica empresta endereços de um conjunto.","O PAT põe muitos hosts no mesmo endereço.","O redirecionamento liga uma porta pública a um servidor interno.","Em outros sistemas, você verá os nomes SNAT e DNAT."],
["E se dois hosts usarem a mesma porta de origem?","O primeiro mantém a porta.","Chega o segundo, com a mesma porta.","O roteador dá a ele outra porta pública, e a tabela guarda a troca."],
["Vamos configurar.","Primeiro, diga qual lado é o de dentro e qual é o de fora.","Depois, faça a lista de quem deve ser traduzido e a regra com a palavra overload.","São três peças; se faltar uma, nada funciona."],
["A lista de acesso, aqui, não bloqueia nada.","No laboratório, só a primeira rede estava na lista, e ela saiu.","A segunda foi embora com o endereço privado, e a resposta não voltou.","Com mais uma linha na lista, as duas saíram."],
["A ordem importa.","Na saída, o roteador escolhe a rota e depois traduz a origem.","Na volta, traduz o destino e depois escolhe a rota.","Por isso, as rotas continuam necessárias.","No ping, que não tem porta, um identificador faz esse papel."],
["Agora, publicar um servidor.","De fora, alguém abre a porta oitenta oitenta do endereço público.","O roteador leva à porta oitenta do servidor interno, e a página abre.","Na porta oitenta pública, sem regra, veio um reset: o próprio roteador recusou."],
["Estas linhas vieram do laboratório.","A primeira é um ping que saiu.","A segunda é a regra fixa, que existe mesmo sem tráfego.","A terceira é o computador de fora usando a regra."],
["Cuidado com o que o NAT não faz.","Ele não é firewall: barrar a entrada é só um efeito colateral.","Ele não entende o conteúdo, e alguns protocolos levam endereços lá dentro.","E atrapalha o par a par, que precisa de técnicas de travessia.","Já as linhas de UDP somem por tempo."],
["Às vezes, há um segundo NAT, no provedor.","A sua rede é traduzida em casa.","Entre a casa e o provedor, há uma faixa reservada para isso.","O provedor traduz de novo, para um endereço dividido por vários clientes.","Por isso, abrir uma porta em casa não adianta."],
["Quantos clientes cabem num endereço?","São sessenta e quatro mil quinhentas e doze portas.","Cada cliente recebe um bloco de mil.","Cabem sessenta e quatro clientes.","E, para identificar alguém, o provedor precisa registrar também a porta."],
["Do sintoma à causa.","Só uma rede sem Internet: ela não está na lista.","Ninguém sai e a tabela está vazia: confira os lados das interfaces.","O site publicado não abre: falta a regra ou o lado de fora.","A porta aberta em casa não funciona: veja se há CGNAT."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O PAT separa muitos hosts pela porta.","Na saída, roteia e traduz; na volta, traduz e roteia.","Dois comandos mostram a tabela e as interfaces.","E NAT não é firewall.","Na próxima aula, NTP, DHCP, FTP e TFTP. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
