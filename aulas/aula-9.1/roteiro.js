/* Roteiro da videoaula 9.1: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O pacote chegou ao computador, mas para qual programa ele vai?","Nesta aula, você vai entender as portas e os sockets.","E vai aprender a listar as conexões de um computador."],
["Pense no endereço de um prédio: ele leva a carta até a portaria.","O número do apartamento leva até a pessoa: é a porta.","O carteiro só precisa do endereço do prédio, como o roteador.","O limite: no TCP, cada conversa tem a sua própria caixa."],
["Veja o caminho.","O IP leva o pacote de um computador a outro.","A porta leva o dado de um programa a outro."],
["Existem dois transportes principais: UDP e TCP.","Os dois usam portas e detectam erros.","Só o TCP abre conexão, garante a entrega e controla o ritmo.","E nenhum dos dois garante banda ou atraso."],
["A porta é um número de zero a sessenta e cinco mil, quinhentos e trinta e cinco.","As primeiras são as bem conhecidas, dos serviços padrão.","Depois, vêm as registradas.","E as dinâmicas, no fim.","O lado cliente usa uma porta temporária, e cada sistema tem a sua faixa."],
["Socket é o endereço IP mais a porta, ligados a um programa.","Em geral, só um programa escuta em cada combinação.","O segundo recebe um erro: endereço já em uso.","E atenção: TCP e UDP têm portas separadas."],
["Como o dado encontra o socket certo?","No TCP, contam quatro informações: endereço e porta de origem, endereço e porta de destino.","Esse conjunto é a quádrupla.","No UDP, conta só o destino, e todos caem no mesmo socket."],
["Vamos contar.","O primeiro cliente abre duas conexões, com portas de origem diferentes.","O segundo repete a porta cinquenta mil e um, mas o endereço dele é outro.","São três sockets conectados, mais o de escuta."],
["Repare em qual endereço o serviço escuta.","Quatro zeros quer dizer todos os endereços: a rede alcança.","Já o cento e vinte e sete só atende o próprio computador."],
["No Windows, use netstat ou o PowerShell.","No Linux, use o comando ss.","No roteador Cisco, show tcp brief mostra só as conexões dele mesmo."],
["Vamos ler uma saída.","A porta três mil trezentos e oitenta e nove está aberta para a rede.","A oito mil só atende localmente.","Estas duas conexões vão ao mesmo servidor e mudam só na porta de origem.","E o UDP não tem estado, porque não tem conexão."],
["E se ninguém escuta na porta?","No TCP, volta um reset, e a aplicação mostra conexão recusada.","No UDP, volta um aviso do ICMP: porta inalcançável."],
["A aplicação não conecta? Primeiro, descubra a porta e o protocolo.","Depois, veja se há alguém escutando.","E em qual endereço.","Recusou? Em geral, o problema está no serviço ou na porta.","Demorou e desistiu? Procure firewall ou rota."],
["Do sintoma à causa.","Conexão recusada: ninguém escuta ali.","Funciona no servidor, mas não de fora: ele só atende localmente.","Endereço em uso: outro programa já ocupa a porta."],
["Três erros comuns.","O servidor não gasta uma porta por cliente: a porta é a mesma.","Porta aberta não quer dizer porta segura.","E quatro zeros quer dizer todos os endereços."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O IP entrega ao computador, e a porta, ao programa.","O UDP olha só o destino; o TCP olha a quádrupla.","Confira sempre em qual endereço o serviço escuta.","Na próxima aula, o UDP por dentro. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
