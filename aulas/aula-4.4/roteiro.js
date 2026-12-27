/* Roteiro da videoaula 4.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai dividir um bloco de endereços sob medida.","Vai também fazer o contrário: juntar várias redes num anúncio só.","E vai conferir o resultado no roteador."],
["Uma rede real tem partes de tamanhos muito diferentes.","Dar o mesmo prefixo a todas desperdiça endereços.","Com o VLSM, a máscara de tamanho variável, cada sub-rede recebe só o que precisa."],
["Pense em caixas numa prateleira.","Se as pequenas entram primeiro, a grande pode não achar lugar.","No endereçamento há mais uma regra: a sub-rede só começa num múltiplo do próprio tamanho."],
["O procedimento tem cinco passos.","Conte os hosts, com o gateway, e ache a menor sub-rede em que eles cabem.","Ordene do maior para o menor.","Coloque uma depois da outra, cada uma no seu limite.","Reserve espaço para crescer e confira se nada se sobrepõe."],
["Esta tabela responde qual prefixo atende.","Um exemplo: 62 hosts mais o gateway dão 63. Não cabe no barra 26, então use o barra 25."],
["Veja por que a ordem importa, num bloco de 256 endereços.","Com o pequeno primeiro, o barra 25 só pode começar em 128, e sobra um buraco no meio.","Com o maior primeiro, o espaço livre fica junto, no fim."],
["Agora, uma filial com o bloco 10.32.4.0, barra 22.","Os 300 usuários pedem um barra 23, a metade do bloco.","Os 100 telefones pedem um barra 25, e os 50 visitantes, um barra 26.","O enlace leva um barra 30, e o resto fica de reserva."],
["Nem sempre todos os pedidos chegam juntos.","Neste exemplo do livro de Tanenbaum, o primeiro cliente ocupa 2.048 endereços.","O segundo pede 4.096 endereços e precisa pular até o próximo limite.","O terceiro aproveita parte do buraco que ficou."],
["Agregar é o caminho inverso: informar várias redes aos outros roteadores com um prefixo só.","Estas quatro redes têm os seis primeiros bits do terceiro octeto iguais.","Por isso, cabem num anúncio só, com 22 bits de rede."],
["Para agregar, há duas condições.","As redes precisam ser vizinhas, sem falhas entre elas.","E o conjunto precisa começar num múltiplo do seu tamanho.","De 10.1.5 a 10.1.8 são quatro vizinhas, mas não alinhadas: não formam um barra 22."],
["O agregado aceita exceção.","O núcleo alcançava as quatro filiais por uma rota só, o barra 20.","A filial 3 ganhou outro enlace, com uma rota barra 22. Ela é mais longa e vence, só para essa filial."],
["Cuidado com o agregado que cobre demais.","A matriz entrega ao R1 o barra 22 inteiro, mas só duas redes existem.","O pacote para uma rede que não existe volta pela rota padrão, a saída de tudo o que não tem rota própria, e começa um laço."],
["A proteção é uma rota para Null zero, que descarta o que sobra.","As redes que existem não são afetadas, porque o prefixo delas é mais longo."],
["No roteador, confira o plano com dois comandos.","O show ip interface brief mostra o endereço e o estado de cada interface.","O show ip route connected mostra uma linha para cada sub-rede ativa.","Estas são as seis sub-redes do laboratório 4.1."],
["Do sintoma à causa.","Se o roteador reclama de sobreposição, confira a máscara da interface que ele cita.","Se falta uma sub-rede na tabela, veja se a interface dela está ativa.","E se um destino que não existe fica em laço, falta a rota para Null zero."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","No VLSM, comece pela maior e respeite os limites.","Na agregação, as redes precisam ser vizinhas e alinhadas.","O prefixo mais longo vence, e a rota para Null zero protege o que sobra.","Na próxima aula, você vai ler a tabela de roteamento. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
