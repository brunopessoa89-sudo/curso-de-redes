/* Roteiro da videoaula 1.7: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! Uma tela preta e um cursor piscando. E agora?","Nesta aula você vai aprender a andar pela linha de comando da Cisco.","E vai fazer a sua primeira configuração, conferir e salvar."],
["Para praticar, você não precisa comprar equipamentos.","O Packet Tracer é um simulador, e é por ele que você deve começar.","O EVE-NG executa versões virtuais dos sistemas, e serve para laboratórios mais avançados."],
["Há dois jeitos de chegar ao equipamento.","O cabo de console vai direto, e funciona até com a rede fora do ar.","Pela rede, use o SSH, que é cifrado. Evite o Telnet, que mostra a senha."],
["A linha de comando tem modos, e o prompt mostra em qual você está.","Com enable, você passa do modo usuário para o privilegiado.","Com configure terminal, entra na configuração global.","Dali, entra numa interface ou numa linha.","Na configuração, exit volta um nível, e end volta direto ao privilegiado."],
["Ninguém decora tudo. A própria linha de comando ajuda.","A interrogação lista as opções.","A tecla Tab completa a palavra.","E você pode abreviar, desde que não haja dúvida."],
["Errou? Leia a mensagem.","Entrada inválida: o sinal aponta onde está o erro. Muitas vezes, é o modo errado.","Comando incompleto: falta uma parte.","Comando ambíguo: digite mais letras."],
["Existem duas configurações.","A running config é a que está em uso, na memória que se apaga.","A startup config é a que está salva.","Para salvar, copie a primeira para a segunda.","Quando o roteador liga, ele carrega a que foi salva."],
["Agora, a primeira configuração.","Entre na configuração global e dê um nome ao roteador.","Evite que ele tente resolver palavras digitadas errado.","E proteja o modo privilegiado com uma senha."],
["Depois, a interface.","Entre nela, descreva para que serve e informe o endereço.","E ligue a interface com no shutdown. Nos roteadores, ela vem desligada."],
["Veja o que aparece na tela.","A primeira mensagem diz que há sinal no cabo.","A segunda, que a camada dois também subiu."],
["Hora de salvar.","O roteador pergunta o nome do arquivo. Tecle Enter para aceitar.","Quando aparecer OK, está salvo."],
["Para conferir, use o show ip interface brief.","A primeira interface está funcionando.","A segunda está desligada, porque ninguém deu o no shutdown."],
["Aprenda a ler essas duas colunas.","Up e up: funcionando.","Administratively down: desligada por configuração.","Down e down: sem sinal físico. E up com down: problema na camada dois."],
["Outros comandos show que você vai usar sempre.","Modelo e versão: show version.","Velocidade e erros de uma porta: show interfaces.","E a tabela de rotas: show ip route."],
["Uma mudança segura segue uma ordem.","Guarde o antes e confira se está no equipamento certo.","Mude uma coisa de cada vez, verifique e teste.","Só então, salve."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","O prompt mostra o modo.","A configuração em uso se perde se não for salva.","Interface de roteador precisa do no shutdown.","Na próxima aula, um método para resolver problemas. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
