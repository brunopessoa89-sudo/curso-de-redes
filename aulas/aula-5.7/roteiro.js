/* Roteiro da videoaula 5.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Chegou a hora de levar pacotes IPv6 de uma rede a outra.","Você vai ligar o roteamento e configurar as interfaces.","Depois, vai criar rotas estáticas e ler a tabela."],
["Imagine a ordem: deixe a caixa com o porteiro.","Se há dois prédios, falta dizer qual.","O link-local é assim: pode haver um igual em cada enlace.","Por isso, a rota precisa dizer a interface. O limite: o roteador não guarda nada, ele repassa."],
["Tudo começa com um comando global.","Sem ele, o roteador tem endereço, mas não repassa IPv6.","E também não envia o anúncio aos computadores."],
["Na interface, configure dois endereços.","O global, com barra sessenta e quatro.","E um link-local fácil, como FE80, dois-pontos duplos, um.","Se você não escolher, o roteador cria o link-local a partir do MAC."],
["Confira com show ipv6 interface brief.","O mesmo link-local pode aparecer em várias interfaces.","Não é conflito: cada um vale só no seu enlace."],
["Esta é a rede do laboratório.","Temos uma rede local de cada lado.","No meio, o enlace entre os dois roteadores.","E, abaixo, o provedor."],
["A rota tem o prefixo de destino e o próximo salto.","A primeira usa o endereço global do vizinho.","A segunda usa o link-local, com a interface.","A rota padrão é dois-pontos duplos, barra zero."],
["Por que a interface é obrigatória?","Porque pode existir o mesmo link-local em dois enlaces.","Com a interface, a ordem fica completa."],
["Existem quatro tipos de rota estática.","Para uma rede.","Para um único computador, com barra cento e vinte e oito.","A padrão, para todo o resto.","E a flutuante, que é a reserva: ela tem distância maior."],
["Como ler uma linha da tabela?","A letra é a origem.","Depois vem a rede de destino.","Entre colchetes, a distância e a métrica.","Na linha de baixo, o próximo salto.","E a interface de saída."],
["Veja a tabela real do R1.","C é a rede ligada à interface.","L é o endereço da própria interface.","S é a rota estática.","E a rota FF00 é interna, para o multicast."],
["Quando várias rotas combinam, qual vence?","A padrão combina com tudo.","A de rede combina com sessenta e quatro bits.","A de host combina com o endereço inteiro, e vence."],
["O pacote precisa ir e voltar.","O R1 precisa de uma rota para a rede B.","E o R2 precisa de uma rota para a rede A.","Falta uma? O ping falha."],
["No laboratório, desligamos o roteamento IPv6 do R2.","O PC-B perdeu o endereço global e o gateway.","O IPv4 continuou funcionando.","Ligamos de novo, e o PC-B se recuperou sozinho."],
["Do sintoma à causa.","O comando foi recusado? Falta a interface.","Os computadores não recebem prefixo? Falta o roteamento IPv6.","A rota não aparece na tabela? O próximo salto não é alcançável."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Ligue o roteamento IPv6 em cada roteador.","Com o link-local, informe a interface.","Pense sempre na ida e na volta.","Na próxima aula, você vai diagnosticar problemas de IPv6. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
