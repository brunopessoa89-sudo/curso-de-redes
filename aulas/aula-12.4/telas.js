/* Slides da Aula 12.4. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Segurança do equipamento e AAA",g:1,html:`<p class="nota">Às 14h05, alguém desligou uma interface e a filial caiu. Todos usam a conta "admin". Quem foi?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"escolher o tipo certo de senha no IOS;")}${li(1,"configurar SSH e restringir as linhas vty;")}${li(2,"ligar o AAA sem se trancar para fora;")}${li(2,"proteger o plano de controle.")}</ul><p>Antes: aulas 12.2 e 12.3; modos do IOS (Módulo 1). Exame: CCNA v2.0 4.1; CCST 5.5 e 6.2.</p><p style="font-size:.78em"><b>AAA:</b> autenticação, autorização e contabilização. <b>IOS:</b> o sistema dos equipamentos Cisco. <b>vty:</b> linhas virtuais de acesso remoto.</p>`},
{t:"Quatro trancas, como num prédio",html:`${fig("trancas")}<p style="font-size:.74em">O limite da comparação: um guarda estranha um comportamento. O roteador só faz o que está escrito.</p>`},
{t:"O número depois de secret",g:1,html:`<table>${th("Tipo","Como guarda","Usar?")}${tr(1,"0","Em claro","Não")}${tr(2,"7","Disfarce reversível","Não: desfaz-se em um instante")}${tr(3,"5","MD5 com sal","Evite: envelheceu")}${tr(4,"<b>8</b>","PBKDF2 com SHA-256","Sim; é o que a NSA recomenda")}${tr(5,"<b>9</b>","scrypt, que exige muita memória","Sim")}</table><p class="nota" data-s="6"><code>service password-encryption</code> gera o tipo 7: só evita leitura por cima do ombro.</p><p style="font-size:.74em">PBKDF2: Password-Based Key Derivation Function 2. NSA: agência de segurança dos Estados Unidos. Sal: valor aleatório somado à senha antes do hash.</p>`},
{t:"Conta individual, senha forte",g:1,html:`<pre data-s="1" style="font-size:.66em">R2(config)# enable algorithm-type scrypt secret &lt;senha-de-laboratorio&gt;
R2(config)# username joana privilege 15 algorithm-type scrypt secret &lt;senha-de-laboratorio&gt;
R2(config)# security passwords min-length 10</pre><ul>${li(2,"<b>Uma conta por pessoa.</b> Com \"admin\" para todos, o registro não diz quem foi.")}${li(3,"Use sempre <code>secret</code>, nunca <code>password</code>.")}${li(4,"Confira: <code>show running-config | include secret</code>.")}</ul><p class="nota" data-s="5">No Packet Tracer 9.0.1, <code>algorithm-type</code> é recusado: o segredo fica no tipo 5.</p>`},
{t:"SSH no IOS",g:1,html:`<pre data-s="1">R2(config)# ip domain name lab.example
R2(config)# crypto key generate rsa modulus 2048
R2(config)# ip ssh version 2
R2(config)# line vty 0 15
R2(config-line)#  login local
R2(config-line)#  transport input ssh
R2(config-line)#  exec-timeout 10 0
R2(config-line)#  access-class ADM-SSH in</pre><ul>${li(2,"O par de chaves leva o nome do equipamento e o domínio: sem eles, falha.")}${li(3,"<code>transport input ssh</code> recusa o Telnet; o limite encerra sessões paradas em 10 minutos.")}${li(4,"<code>ADM-SSH</code> é uma ACL que só permite o PC-ADM, 10.1.1.10.")}</ul>`},
{t:"O freio que também prende você",html:`${fig("freio")}`},
{t:"Níveis de privilégio",g:1,html:`<table>${th("Nível","O que pode")}${tr(1,"<b>1</b>","Olhar: modo usuário, <code>&gt;</code>")}${tr(2,"<b>2 a 14</b>","O que você definir")}${tr(3,"<b>15</b>","Tudo: modo privilegiado, <code>#</code>")}</table><pre data-s="4" style="font-size:.66em">R2(config)# privilege exec level 5 clear counters
R2(config)# username suporte privilege 5 algorithm-type scrypt secret &lt;senha-de-laboratorio&gt;</pre><p class="nota" data-s="5">Entre com a conta e teste o que ela <b>deve</b> e o que <b>não deve</b> poder. No Packet Tracer 9.0.1, este exemplo não funcionou. No EVE-NG, ainda não foi testado.</p>`},
{t:"Um servidor central de contas",html:`${fig("aaa")}<p style="font-size:.74em">TACACS+ e RADIUS: os dois protocolos que ligam o equipamento ao servidor de contas.</p>`},
{t:"TACACS+ ou RADIUS?",g:1,html:`<table>${th("","TACACS+","RADIUS")}${tr(1,"Uso típico","<b>Administrar equipamentos</b>","<b>Acesso à rede</b>: 802.1X, Wi-Fi, VPN")}${tr(2,"Transporte","TCP 49","UDP 1812 e 1813")}${tr(3,"Autoriza cada comando?","Sim","De forma limitada")}${tr(4,"O que esconde","O corpo do pacote, com proteção fraca","Só a senha")}</table><p class="nota" data-s="5">Muitos textos dizem que o TACACS+ \"cifra tudo\". A RFC 8907 avisa que é só um disfarce. Use a versão sobre TLS (RFC 9887) ou uma rede de gerência isolada.</p>`},
{t:"Configurar o AAA",g:1,html:`<pre>R2(config)# aaa new-model
R2(config)# tacacs server TAC1
R2(config-server-tacacs)#  address ipv4 10.3.3.30
R2(config-server-tacacs)#  key &lt;chave-de-laboratorio&gt;
R2(config)# aaa group server tacacs+ GRUPO-TAC
R2(config-sg-tacacs+)#  server name TAC1
R2(config)# aaa authentication login default group GRUPO-TAC local
R2(config)# aaa authentication login CONSOLE local
R2(config)# line con 0
R2(config-line)#  login authentication CONSOLE</pre><ul>${li(3,"A lista <b>default</b> vale para as linhas sem lista própria.")}${li(4,"A console ganha uma lista só local: é a sua saída de emergência.")}</ul>`},
{t:"Não é não",html:`${fig("metodos")}`},
{t:"Como não se trancar para fora",g:1,html:`<ol>${li(1,"Crie um usuário local e teste-o.")}${li(2,"Digite <code>aaa new-model</code>.")}${li(3,"Escreva as listas, com <code>local</code> no fim, e a da console.")}${li(4,"Teste numa <b>segunda sessão</b>, sem fechar a primeira.")}${li(5,"Só então salve.")}</ol><p class="nota" data-s="6"><code>aaa new-model</code> vale na hora nas linhas vty; a console só entra quando você escreve as listas. Dê a ela uma lista própria. Se der errado antes de salvar, reiniciar volta ao que estava.</p><p style="font-size:.85em" data-s="7">Para o usuário entrar direto no nível dele: <code>aaa authorization exec default group GRUPO-TAC local</code>.</p>`},
{t:"Quem fez o quê",g:1,html:`<pre data-s="1">03/12/2026 14:02:11  joana  tty2  start  service=shell
03/12/2026 14:05:40  joana  tty2  cmd=interface GigabitEthernet0/2
03/12/2026 14:05:52  joana  tty2  cmd=shutdown</pre><p style="font-size:.78em">Saída ilustrativa, com campos resumidos.</p><ul>${li(2,"Para registrar sessões: <code>aaa accounting exec</code>.")}${li(3,"Para registrar comandos: <code>aaa accounting commands 15 default start-stop group GRUPO-TAC</code>.")}</ul><p class="nota" data-s="4">Está respondida a pergunta das 14h05. Sem conta individual, ela não teria resposta.</p>`},
{t:"O roteador também acredita nos vizinhos",html:`${fig("controle")}<p style="font-size:.74em">CoPP: Control Plane Policing, um limite para o que chega ao processador (além do CCNA). NTP: acerto do relógio. OSPF: protocolo de roteamento (Módulo 7).</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("O que você vê","O que pensar")}${tr(1,"A geração da chave RSA falha","Falta nome ou domínio")}${tr(2,"A senha certa é recusada por 2 minutos","O freio disparou: <code>show login</code>")}${tr(3,"O usuário local não entra, com o servidor no ar","Normal: o servidor disse não")}${tr(4,"O servidor caiu e ninguém entra","Lista sem <code>local</code>, ou sem usuário local")}${tr(5,"A configuração some a cada reinício","Registro em 0x2142: volte a 0x2102")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Lista <code>group GRUPO-TAC local</code>. O servidor recusou a senha. A base local é consultada?<p class="resp nota"><b>Não.</b> Só se o servidor não responder.</p></li><li>Uma configuração com <code>password 7</code> vazou. Basta trocar por outra do tipo 7?<p class="resp nota"><b>Não.</b> O tipo 7 é reversível: nova senha, com <code>secret</code> 8 ou 9.</p></li><li>Você protegeu as vty 0 a 4. O que falta?<p class="resp nota"><b>As vty 5 a 15</b>, se existirem, e o acesso por IPv6.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Quatro trancas:</b> de onde, por onde, quem e o quê.")}${li(2,"<b>Senhas:</b> tipo 8 ou 9. <b>Acesso:</b> só SSH, só da gerência.")}${li(3,"<b>AAA:</b> TACACS+ para equipamentos, RADIUS para a rede.")}${li(4,"<b>Lista de métodos:</b> recusa encerra; silêncio passa adiante.")}${li(5,"<b>Próxima aula:</b> 12.5, listas de controle de acesso.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco, <i>Securing User Services</i>, <i>AAA</i> e <i>Login Block</i>; NSA, <i>Cisco Password Types</i> (2022); RFC 8907, 9887, 2865 e 6192. Testes no Packet Tracer 9.0.1 e no EVE-NG: Lab 12.1.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 12.4",arquivo:"Aula-12.4-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
