/* Roteiro da videoaula 9.8: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Não abre, está lento, picota: o chamado traz o sintoma, não a causa.","Nesta aula, você vai juntar tudo o que viu no módulo num roteiro de diagnóstico.","E vai aprender a escrever a conclusão com evidência."],
["Pense no médico: dói a cabeça não diz a causa.","Ele mede e pede exames.","Só depois receita.","O limite: na rede, o problema pode estar em qualquer ponto, e importa onde você mede."],
["A conexão não abre? Veja o que voltou depois do SYN.","Reset é recusa.","Silêncio é filtro, rota ou servidor desligado.","SYN ACK quer dizer que abriu.","E, se abriu mas os dados grandes somem, suspeite do MTU."],
["Cada mensagem tem a sua assinatura.","Conexão recusada: reset logo depois do SYN.","Tempo esgotado: SYN repetido e nenhuma resposta.","Conexão reiniciada: um reset no meio.","No Windows, a recusa pode levar dois segundos, e isso não prova firewall."],
["E a conexão que cai depois de um tempo parada? Muitas vezes, o firewall esqueceu dela.","No encerramento normal, a aplicação só vê o fim dos dados.","No reset, ela vê um erro.","As saídas são ajustar o tempo no firewall ou ativar o keepalive."],
["Está lenta? São três causas principais.","Janela: o RTT é estável, e não há reenvios.","Perda: há reenvios, e o RTT quase não muda.","Fila: o RTT sobe muito durante a cópia.","O sintoma é o mesmo, mas a correção muda."],
["Há um teste para cada uma.","Na janela, faça a conta e compare com a vazão.","Na perda, olhe os contadores de erro.","Na fila, faça um ping durante a cópia.","Reenvios com contadores zerados apontam para a fila."],
["Veja o laboratório.","Com uma fila curta, o RTT ficou em vinte milissegundos.","Com uma fila longa, foi a duzentos e sessenta e cinco.","E a vazão foi exatamente a mesma: a fila longa só atrasou."],
["Três chamados, todos a cinco megabits.","No A, a conta da janela bate com a vazão.","No B, há reenvios e erros subindo na interface: é perda física.","No C, o RTT dispara durante a cópia: é a fila.","Mais banda no enlace de um gigabit não resolveria nenhum."],
["Estes filtros do Wireshark economizam tempo.","Dois mostram as aberturas e os resets.","Os outros mostram reenvios, janela zero e tudo o que a análise marcou.","Cuidado com o filtro de segmento perdido: ele só diz que não foi capturado."],
["Onde capturar?","No remetente, você vê o que foi enviado.","No receptor, o que chegou.","O que está na primeira captura e falta na segunda se perdeu no caminho."],
["No Linux, o comando ss mostra a conexão por dentro.","O RTT vem com a média e a variação.","Com a janela, o MSS e o RTT, dá para estimar a vazão.","O campo retrans mostra os reenvios.","E o ssthresh mostra que a primeira partida lenta já terminou."],
["E no roteador?","O comando show tcp brief mostra só as conexões dele mesmo.","Para o tráfego que passa, olhe os contadores das interfaces.","A janela de cada conexão está nas pontas, não no roteador."],
["Agora, escreva o que descobriu.","Comece pelo sintoma exato.","Depois, a evidência.","A conta liga uma coisa à outra.","E feche com a causa e a ação, sempre medindo de novo."],
["Três erros comuns.","Capturar só de um lado e concluir que houve perda.","Achar que a banda do enlace é a vazão do TCP.","E estranhar segmentos enormes na captura: é a placa que divide depois."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular o módulo.","Não abre: veja o que voltou depois do SYN.","Está lenta: janela, perda ou fila.","Medir o RTT durante a cópia é o teste mais rápido.","Todo diagnóstico tem sintoma, evidência, conta e causa.","No próximo módulo, as aplicações. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
