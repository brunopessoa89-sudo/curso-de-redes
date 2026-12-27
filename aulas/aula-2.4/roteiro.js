/* Roteiro da videoaula 2.4: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O computador sabe o IP do gateway, mas no quadro vai um endereço MAC. Como ele descobre?","Nesta aula você vai conhecer o MAC e o ARP.","E vai investigar um gateway que não responde."],
["O endereço MAC tem quarenta e oito bits, escritos em doze dígitos.","A primeira metade identifica o fabricante.","A segunda, a placa."],
["O mesmo endereço aparece escrito de três jeitos.","O Windows usa traços. O Linux e o Mac, dois pontos.","E a Cisco usa pontos, em três grupos.","Os dígitos são os mesmos. Só muda a pontuação."],
["Dois bits do primeiro byte dizem o tipo.","Se o último bit é zero, vai para uma placa. Se é um, vai para um grupo.","O penúltimo diz se o endereço veio do fabricante ou foi definido localmente.","E, com tudo em efe, o quadro vai para todos."],
["Pense numa recepção.","Você pergunta em voz alta: quem é Ana?","Só Ana responde, e você anota a mesa dela.","A diferença é que o ARP acredita em qualquer resposta."],
["Na rede é igual.","A pergunta: quem tem este IP? O pedido vai para todos.","Quem não é o dono ignora.","O dono responde só para quem perguntou, e a resposta entra na tabela."],
["E se o destino estiver longe?","Na mesma rede, a pergunta é pelo próprio destino.","Em outra rede, a pergunta é pelo gateway.","O pedido ARP não passa do roteador."],
["Veja um pacote que vai para outra rede.","No primeiro trecho, o quadro vai do computador para o roteador.","No segundo, o roteador monta outro quadro, com outros MACs. Os endereços IP são os mesmos."],
["Você pode ver e limpar essa tabela.","No Windows, arp traço a. No Linux, ip neigh.","No roteador, show ip arp.","Limpar é seguro: as entradas voltam sozinhas."],
["Esta é a tabela real de um roteador.","O traço indica um endereço do próprio roteador.","O sete indica há quantos minutos a entrada foi aprendida ou renovada.","E aqui há dois endereços IP com o mesmo MAC. Vale investigar."],
["O ARP tem variações.","No ARP gratuito, o equipamento anuncia o próprio endereço.","Na sonda, ele pergunta antes, para saber se o endereço está livre.","E, no proxy ARP, o roteador responde no lugar de outra rede."],
["O ARP também ajuda a achar um equipamento.","Com o IP, você acha o MAC na tabela do roteador.","Com o MAC, acha a porta na tabela do switch.","E no fim do cabo está o equipamento."],
["Quando o gateway não responde, siga um roteiro.","Confira a configuração, faça ping e olhe a tabela ARP.","Se o gateway não aparece, ninguém respondeu. O problema está no enlace.","Se aparece, limpe a tabela e repita. Se voltar, o enlace funciona.","E, se o MAC não é o esperado, desconfie."],
["Do sintoma à causa.","Um IP que troca de MAC sugere endereço duplicado.","Depois de trocar o roteador, limpe a tabela dos computadores.","Se só a rede local funciona, confira o gateway.","E cuidado: respostas ARP falsas podem desviar o tráfego."],
["Dois erros são muito comuns.","Achar que o computador pergunta pelo MAC do servidor remoto. Ele pergunta pelo gateway.","E achar que o MAC nunca muda."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O MAC tem quarenta e oito bits, e a primeira metade é do fabricante.","O ARP pergunta a todos e recebe a resposta do dono.","Para outra rede, pergunta-se pelo gateway.","Na próxima aula, você vai ver como o switch usa os endereços MAC. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
