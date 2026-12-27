/* Roteiro da videoaula 4.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Nesta aula você vai ler a tabela de roteamento.","Vai saber por que o roteador escolheu uma saída, e não outra.","E vai usar a tabela para achar a causa de um caminho errado."],
["Pense nas placas de uma estrada.","Uma diz Brasil, outra diz São Paulo, outra diz o seu bairro: você segue a mais específica.","A placa outros destinos é a rota padrão.","O limite da comparação: o roteador não interpreta nomes, só compara bits."],
["A tabela recebe rotas de várias origens.","As redes ligadas às interfaces entram sozinhas, com a letra C.","A letra L marca o endereço da própria interface.","A letra S é a rota estática, escrita à mão.","E há as rotas aprendidas de protocolos, como o OSPF, com a letra O."],
["Veja uma linha da tabela, em partes.","Primeiro, a origem e a rede de destino.","Entre colchetes, a distância administrativa e a métrica.","Depois, o próximo salto, a idade da rota e a interface de saída."],
["A escolha tem dois momentos.","Ao montar a tabela, o roteador decide quais rotas entram nela.","Depois, a cada pacote, ele procura o prefixo mais longo que contém o destino."],
["Quando duas fontes oferecem o mesmo prefixo, decide a distância administrativa.","Ela mede a confiança na fonte, e a menor vence.","A rede conectada tem zero, a estática tem 1 e o OSPF tem 110."],
["Não confunda distância com métrica.","A métrica compara caminhos dentro do mesmo protocolo.","A distância compara fontes diferentes, para o mesmo prefixo."],
["Agora, a regra usada a cada pacote.","A rota padrão não confere nenhum bit, por isso aceita qualquer destino.","A barra 8, a barra 16 e a barra 24 também contêm este destino.","Vence a que confere mais bits: a barra 24."],
["Com a mesma tabela, veja quatro destinos.","O primeiro casa com a barra 24, e o segundo, só até a barra 16.","O terceiro casa só com a barra 8.","O último não está em nenhuma delas: usa a rota padrão."],
["No laboratório 4.2, o R1 alcança a rede local B pelo R3.","Uma rota de host, barra 32, manda um único endereço pelo R2.","O traceroute confirmou: esse endereço foi pelo R2, e o seguinte, pelo R3."],
["Quando nenhuma rota específica casa, vale a rota padrão.","O roteador a mostra como gateway of last resort, a última opção.","Se ela não existe e nada casa, o pacote é descartado."],
["Veja a mesma rota padrão em dois momentos do laboratório.","Com o enlace principal ativo, só a principal aparece, com distância 1.","Quando o enlace caiu, entrou a reserva, com distância 5."],
["Estes são os comandos para ler a tabela.","O mais útil é o show ip route seguido do destino: ele mostra a rota escolhida para aquele endereço."],
["Três enganos comuns.","A distância não decide entre prefixos diferentes: quem decide é o prefixo mais longo.","Métricas de protocolos diferentes não se comparam.","E a falta de rota padrão só é um problema se a rede precisa dela."],
["Do sintoma à causa.","Se o tráfego sai pelo caminho errado, procure uma rota mais específica.","Se a rota está na configuração, mas não na tabela, outra fonte venceu, ou a interface está inativa.","Se só os destinos de fora falham, procure a rota padrão."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","A métrica e a distância decidem o que entra na tabela.","O prefixo mais longo decide por onde o pacote sai.","A rota padrão é a última opção.","Na próxima aula, você vai escrever as suas próprias rotas. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
