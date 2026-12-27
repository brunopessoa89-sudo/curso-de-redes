/* Roteiro da videoaula 5.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Você já conhece a metade do endereço que é da rede.","Agora vem a outra: os sessenta e quatro bits que identificam a interface.","Você vai ver de onde eles saem e por que o computador tem vários endereços."],
["Pense na placa de um carro: ela é a mesma em qualquer cidade.","Quem anota as placas sabe por onde o carro andou.","Já o crachá de visitante vale para um prédio e um dia.","O do MAC é como a placa; o temporário, como o crachá, só que ele ainda atende conexões antigas."],
["São três origens principais.","Alguém escreve à mão.","O aparelho calcula a partir do MAC.","Ou o sistema sorteia."],
["Veja o cálculo a partir do MAC.","Primeiro, divida ao meio.","Depois, coloque FF, FE no centro.","Por fim, inverta o sétimo bit do primeiro byte.","Está pronto o identificador."],
["O que é inverter o sétimo bit?","Contando da esquerda, ele vale dois.","Se era zero, vira um: o byte zero vira dois.","Nesse identificador, o bit em um quer dizer que o MAC veio do fabricante."],
["Com o identificador pronto, junte o prefixo.","Com FE80, você tem o link-local.","Com o prefixo da rede, tem o global."],
["Cuidado: a regra é inverter, e não colocar um.","Se o byte já é dois, ele vira zero.","E AA vira A8."],
["No roteador Cisco, o link-local automático já usa esse cálculo.","Para o global, coloque a palavra eui sessenta e quatro no fim do comando.","Você informa só o prefixo, e o roteador completa.","Na tela, aparece a marca EUI."],
["Qual é o problema de usar o MAC?","O final do endereço é igual em casa e no trabalho: dá para seguir o aparelho.","Com o identificador aleatório, ele muda de uma rede para outra."],
["Então, são quatro formas.","Manual, para roteadores e servidores.","Calculada do MAC, comum no link-local da Cisco.","Aleatória estável: fixa em cada rede.","E temporária: muda de tempos em tempos."],
["Por isso, um notebook mostra vários endereços.","Um global estável, um temporário e o link-local.","Nenhum tem FF, FE no meio: são aleatórios.","Não é erro. É o normal."],
["Dá para fazer a conta de volta.","Complete os zeros.","Tire o FF, FE.","E inverta de novo o sétimo bit: apareceu o MAC."],
["Funciona com as saídas reais dos laboratórios.","Nestes três casos, a conta leva ao MAC da placa.","Já este endereço veio do DHCPv6: não tem a marca, e não revela o MAC."],
["Qual usar em cada lugar?","No gateway e no servidor, endereço manual, fácil de lembrar.","No computador de usuário, deixe o sistema escolher.","E, se a auditoria precisa saber quem usou um endereço, guarde os registros com hora."],
["Três erros comuns.","Esquecer de inverter o bit.","Achar que vários endereços são defeito.","E procurar o MAC num endereço que foi sorteado."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Do MAC: divida, insira FF, FE e inverta o sétimo bit.","O aleatório protege a privacidade.","Manual em roteadores e servidores.","Na próxima aula, você vai ver como o IPv6 encontra os vizinhos sem o ARP. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
