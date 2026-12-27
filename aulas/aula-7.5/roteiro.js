/* Roteiro da videoaula 7.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Um site abre por IPv4, mas não por IPv6, e o OSPF está funcionando. A pergunta é: qual deles?","Nesta aula, você vai comparar o OSPFv2 com o OSPFv3 e configurar o segundo.","Vai ler os vizinhos e as rotas, e entender por que há duas eleições."],
["Pense em duas empresas de entrega no mesmo prédio: uma leva cartas, a outra leva pacotes.","As ruas e o método são os mesmos.","Mas as equipes e os chefes são separados. Se uma para, a outra continua.","O limite: em algumas versões, o OSPFv3 também leva IPv4, sempre em outra instância."],
["Lado a lado, fica fácil.","O OSPFv3 leva IPv6 e só é ativado na interface.","Os pacotes saem do endereço link-local, para dois grupos multicast do IPv6.","O router ID continua com trinta e dois bits. E o cálculo, o custo, as áreas e os estados são os mesmos."],
["É a mesma rede das aulas anteriores.","O segmento entre os roteadores e o enlace até o R4 ganham um prefixo cada.","As redes locais também.","O R2 está no mesmo segmento. E cada roteador tem um link-local fácil de ler."],
["Aqui há uma diferença importante.","Os roteadores se encontram pelo link-local, que existe em toda interface com IPv6.","Então, dois vizinhos podem nem ter um prefixo global em comum.","O endereço global serve para ser anunciado."],
["A ordem é esta.","Primeiro, permitir que o roteador encaminhe IPv6.","Depois, o processo, com a identidade e a referência.","Por fim, os endereços e a ativação em cada interface."],
["Este é o processo no R1.","A identidade parece um endereço IPv4, mas é só um número.","Num roteador só com IPv6, ela é obrigatória: sem ela, o processo não inicia.","E use a mesma referência do OSPFv2, para os caminhos coincidirem."],
["Agora, as interfaces.","Cada uma recebe o endereço global, um link-local fácil de ler e a linha que ativa o OSPFv3.","Não existe o comando network aqui. Se você esquecer a interface, a rede fica de fora.","Em versões mais novas, a escrita muda um pouco, mas a ideia é a mesma."],
["Nos vizinhos, quase tudo é familiar.","O vizinho aparece pela identidade.","No lugar do endereço, vem um número: o da interface do vizinho.","Ele muda conforme a plataforma. No laboratório, foi um."],
["Agora, a rota.","O destino é a LAN D, e o próximo salto é um link-local.","Ele é o endereço do R3 naquele segmento.","Como o mesmo link-local pode existir em outros enlaces, a rota sempre mostra a interface."],
["O laboratório mostrou as duas eleições.","No OSPFv2, o R1 era o DR, porque tinha a maior prioridade.","No OSPFv3, venceu o R3, pelo maior router ID.","A prioridade do IPv4 não vale para o IPv6: cada protocolo tem o seu comando."],
["E a rota padrão?","Funciona igual: uma estática, e o anúncio no processo.","Mas são anúncios separados: um pode existir sem o outro.","Nos nossos laboratórios, o provedor tem só IPv4; por isso, não aparece aqui."],
["Sobre segurança, há duas formas de autenticar.","A primeira usa IPsec, por fora do OSPF.","A segunda acrescenta um bloco no fim do pacote.","E cuidado com um mito: o IPv6 não chega protegido. Sem configuração, qualquer roteador no enlace pode virar vizinho."],
["Do sintoma à causa.","O processo não inicia: falta a identidade.","O OSPFv3 não ativa, ou o IPv6 não passa: falta permitir o encaminhamento.","Uma rede não aparece: falta ativar aquela interface.","Só o IPv4 funciona: lembre que são dois protocolos."],
["Por isso, em pilha dupla, verifique tudo em dobro.","Vizinhos de um e de outro.","Interfaces e rotas, também.","No laboratório, as duas rotas até a LAN D tiveram o mesmo custo: sinal de que os planos combinam."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O OSPFv3 leva o IPv6 e roda ao lado do OSPFv2.","Ele é ativado por interface e fala pelo link-local.","A identidade tem trinta e dois bits e é sempre necessária.","As eleições são separadas.","Na próxima aula, vamos ver o que acontece quando o gateway falha. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
