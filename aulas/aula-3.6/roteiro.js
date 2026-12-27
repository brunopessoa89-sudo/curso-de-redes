/* Roteiro da videoaula 3.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Dois cabos entre dois switches, e um deles parado. Dá para usar os dois?","Dá, com o EtherChannel. Você vai entender como ele funciona e como configurar.","E vai aprender a ler o que o switch mostra."],
["Compare as duas situações.","Sem o canal, o STP bloqueia um dos cabos.","Com o canal, os dois cabos viram uma interface só, a port-channel.","O STP vê um enlace, e os dois trabalham."],
["É como abrir mais caixas no supermercado: mais gente é atendida.","Mas cada cliente passa por um caixa só.","E, no switch, ninguém escolhe a fila: uma conta decide."],
["Para formar o canal, os dois lados precisam combinar.","Com active de um lado, o outro pode ser active ou passive.","Dois lados em passive não formam nada, porque ninguém começa.","O modo on não negocia, e só combina com outro on.","A recomendação é usar o LACP, que é um padrão aberto."],
["As portas do grupo precisam ser iguais em velocidade e duplex.","Também no modo: todas em acesso, ou todas em trunk.","E nas VLANs, inclusive a nativa.","O limite é de oito portas ativas."],
["A configuração tem uma ordem.","Primeiro, coloque as portas no grupo.","Depois, entre na interface port-channel e configure o trunk ali.","E faça o mesmo no outro switch."],
["O canal também pode ser de camada 3.","Nesse caso, as portas e o canal recebem o comando no switchport.","E o endereço IP fica no port-channel."],
["Veja a saída real do laboratório.","SU quer dizer canal em uso, e P, porta dentro do canal.","E o trunk agora aparece com o nome do canal."],
["Vale guardar algumas letras.","P é a porta no canal.","D é a porta fora do ar.","S minúsculo é porta suspensa: ela não combina com as outras.","E, se ela estiver sozinha ou esperando, o outro lado não respondeu."],
["Como o switch divide o tráfego?","Ele faz uma conta com os endereços. A conversa A vai por um cabo.","A conversa B vai pelo outro.","A conversa C cai no mesmo cabo da primeira.","Por isso, nenhuma conversa passa da velocidade de um cabo."],
["E se um cabo cair?","A porta aparece como fora do ar.","O canal continua em uso.","Mas com menos capacidade.","Por isso, o monitoramento precisa olhar cada membro."],
["Por que não usar o modo on?","Porque ele não confere o outro lado.","Se só um switch tiver o canal, pode haver laço ou perda de tráfego.","Há uma proteção nos switches Catalyst, mas não conte só com ela."],
["Para criar um canal, siga um roteiro.","Compare as portas e limpe a configuração antiga.","Desligue as portas dos dois lados.","Crie o grupo e configure o port-channel.","Religue e confira as letras.","Por fim, teste a queda de um cabo."],
["Do sintoma à causa.","Canal fora do ar com portas sozinhas? Veja se os dois lados estão em passive.","Porta suspensa? Compare a configuração.","Um cabo cheio e outro vazio? São poucas conversas.","O primeiro caso foi reproduzido no laboratório."],
["Dois erros são muito comuns.","Esperar que uma única cópia use os dois cabos.","E configurar o trunk em cada porta, em vez de configurar no canal."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O canal é um enlace só para o STP.","Negocie com LACP e configure o port-channel.","Mais cabos somam capacidade, mas cada conversa usa um.","Na próxima aula, você vai ligar telefones e pontos de acesso e aprender um roteiro de diagnóstico. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
