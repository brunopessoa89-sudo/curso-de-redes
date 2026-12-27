/* Roteiro da videoaula 1.6: uma lista de frases por slide. É a legenda e, por ferramentas/falado.cjs, o texto da narração.
   Mudou uma frase? O áudio daquele slide precisa ser gerado de novo. */
(function(r){const R=[
["Olá! O servidor parou. É uma falha ou um ataque?","Nesta aula você vai conhecer as ameaças mais comuns.","E vai aprender a reconhecer os sinais, sem tirar conclusões apressadas."],
["Segurança protege três propriedades.","Confidencialidade: só quem deve consegue ler.","Integridade: os dados não foram alterados.","Disponibilidade: o serviço está no ar quando você precisa."],
["Três palavras se confundem.","Vulnerabilidade é a fraqueza, como um servidor sem atualização.","Ameaça é quem, ou o que, pode explorar essa fraqueza.","E ataque é a ação. Corrigir a fraqueza corta a sequência."],
["Cada ameaça age num ponto da rede.","O phishing e os programas maliciosos atingem o usuário.","A captura de tráfego, o Wi-Fi e os meios compartilhados.","E a negação de serviço, o enlace ou o próprio servidor."],
["Malware é qualquer programa malicioso.","O vírus depende de alguém abrir um arquivo.","O worm se espalha sozinho pela rede.","E o ransomware cifra os arquivos e pede resgate."],
["O phishing engana pessoas, e não máquinas.","Desconfie do remetente parecido, mas diferente.","Desconfie da pressa e da ameaça.","E nunca informe a sua senha por mensagem."],
["Na captura de tráfego, alguém lê o que passa.","Se os dados estiverem em claro, dá para ler tudo.","Se estiverem cifrados, o conteúdo fica protegido."],
["A negação de serviço tira o serviço do ar.","Ela pode encher o enlace.","Ou esgotar o servidor, mesmo com pouco tráfego.","Quando vem de muitas origens, é um ataque distribuído, o DDoS."],
["Por que o ataque distribuído é difícil de barrar?","São milhares de origens, e não um endereço só.","E o enlace enche antes do firewall. Filtrar ali é tarde demais.","A defesa precisa agir antes, no provedor."],
["Também é possível falsificar o endereço de origem.","O roteador encaminha pelo destino e, em geral, não confere a origem.","Por isso, a resposta ao ataque pode ir para quem não tem nada a ver com ele."],
["A defesa contra isso é uma boa prática, a bê cê pê trinta e oito.","Se a origem pertence ao cliente, o pacote passa.","Se não pertence, o provedor descarta logo na entrada."],
["Voltando à pergunta: falha ou ataque?","O enlace está com vinte por cento de uso. Não falta banda.","Mas o processador está no limite, e há muitas conexões incompletas.","Isso sugere esgotamento do servidor."],
["Antes de concluir, siga um roteiro.","Veja o que parou e o que está no limite.","Compare com a linha de base e procure uma causa legítima.","Guarde as evidências e avise a equipe de segurança."],
["O mesmo sintoma pode ter duas explicações.","Enlace cheio pode ser ataque, ou uma cópia de segurança.","Processador alto pode ser ataque, ou uma falha na aplicação.","A linha de base ajuda a separar."],
["Dois erros são muito comuns.","Achar que o firewall resolve tudo. Ele não impede o phishing.","E achar que todo ataque tem tráfego alto."],
["Agora é a sua vez: pause a aula e resolva as três questões.","Depois, clique em mostrar respostas para conferir."],
["Vamos recapitular.","Três propriedades: confidencialidade, integridade e disponibilidade.","Vulnerabilidade, ameaça e ataque são coisas diferentes.","Compare com o normal antes de concluir.","Na próxima aula, a linha de comando da Cisco. Até lá!"]
];
if(typeof module!=="undefined")module.exports={R};else r.ROTEIRO={R}})(this);
