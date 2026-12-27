/* Roteiro da videoaula 9.5: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O TCP entrega os dados em ordem e sem falta.","Mas, antes, os dois lados precisam se acertar.","Nesta aula, você vai ver como a conexão abre, como os números andam e como ela fecha."],
["Pense numa ligação: alô, está me ouvindo?","Estou, e você me ouve? Ouço. Aí, a conversa começa.","No fim, cada um se despede; desligar na cara é o reset.","O limite: no TCP não há linha reservada, e a conexão só existe na memória das pontas."],
["Este é o cabeçalho, com vinte bytes.","Primeiro, as portas.","Depois, dois números: a posição do primeiro byte e o próximo byte esperado.","As flags dizem o tipo do segmento, e a janela, quanto ainda cabe.","No fim, vêm o checksum e as opções."],
["As flags são bits de sim ou não.","SYN abre, e ACK confirma.","FIN encerra com educação, e RST aborta na hora.","PSH pede a entrega imediata à aplicação."],
["A abertura usa três segmentos.","O cliente envia um SYN com o seu número inicial, aqui, mil.","O servidor aceita, manda o número dele e confirma com mil e um.","O cliente confirma o número do servidor, e a conexão está aberta.","O SYN não leva dados aqui, mas gasta um número."],
["No SYN, cada lado anuncia o que sabe fazer.","O MSS é o maior bloco de dados que ele aceita.","A escala aumenta a janela, mas só vale se os dois anunciarem.","O SACK permite a confirmação seletiva.","E as marcas de tempo ajudam a medir o RTT."],
["Vamos seguir os números.","O cliente envia quinhentos bytes, a partir do mil e um.","O servidor confirma com mil quinhentos e um: é o próximo que ele espera.","No encerramento, cada FIN também gasta um número.","A regra: ACK é a sequência mais os bytes de dados."],
["No laboratório, vimos tudo isso numa captura.","Os dois lados anunciaram as mesmas opções.","Um segmento com duzentos e seis bytes, a partir do um, recebeu ACK duzentos e sete.","E os dados foram em blocos de mil quatrocentos e quarenta e oito bytes."],
["Agora, o fim da conexão.","Quem fecha primeiro envia o FIN.","O outro lado confirma e fica em close wait, até a aplicação dele fechar.","Então, ele envia o seu FIN.","O primeiro confirma e espera em time wait antes de liberar tudo."],
["Dois estados confundem muita gente.","Time wait fica em quem fechou primeiro, e close wait, em quem recebeu o FIN.","O primeiro é uma espera de segurança; o segundo espera a aplicação.","Muitos time wait são normais; muitos close wait são defeito da aplicação.","No Linux, o time wait dura sessenta segundos."],
["Compare duas portas que não abrem.","A fechada responde com reset, e o erro vem logo.","A filtrada não responde nada, e o cliente tenta até desistir.","Resposta ou silêncio: essa é a pista."],
["No ataque SYN flood, chegam muitos pedidos falsos.","O servidor guarda cada um, até encher a fila.","Com SYN cookies, ele não guarda nada até a confirmação final.","E limites na borda reduzem o que chega."],
["Na captura, ache o SYN e siga a conexão inteira.","Só SYN repetido quer dizer silêncio, e RST quer dizer recusa.","Se veio o SYN ACK, anote as opções.","A escala precisa aparecer nos dois lados.","E confira o último ACK do cliente."],
["Do sintoma à causa.","Recusa imediata: porta fechada. Demora: ninguém respondeu.","Close wait que só cresce: a aplicação não fecha.","E erro ao atribuir endereço pode ser falta de portas efêmeras."],
["Três erros comuns.","O número de sequência conta bytes, não segmentos.","Time wait é normal.","E close wait é da aplicação local, não do outro lado."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","São três segmentos para abrir.","A sequência conta bytes, e o ACK diz o próximo esperado.","Close wait acumulado é defeito da aplicação.","Na próxima aula: quando retransmitir e quanto enviar. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
