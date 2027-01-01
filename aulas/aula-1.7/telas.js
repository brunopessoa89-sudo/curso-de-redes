/* Slides da Aula 1.7. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"A linha de comando do Cisco IOS",g:1,html:`<p class="nota">Uma tela preta e um cursor. E agora?</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"reconhecer os modos pelo prompt;")}${li(1,"usar a ajuda e os comandos <code>show</code>;")}${li(2,"fazer uma configuração básica;")}${li(2,"salvar e provar que salvou.")}</ul><p>Antes: aulas 1.1 a 1.3. Exames: CCST 5.4 e 5.5; CCNA v2.0 2.4.</p>`},
{t:"Onde praticar",g:1,html:`<table>${th("","Cisco Packet Tracer","EVE-NG")}<tr><td>O que é</td><td><span data-s="1">Simulador: imita os equipamentos</span></td><td><span data-s="2">Emulador: executa os sistemas</span></td></tr><tr><td>O que exige</td><td><span data-s="1">Cadastro gratuito na Cisco Networking Academy</span></td><td><span data-s="2">Imagens dos sistemas, obtidas por meio legal</span></td></tr><tr><td>Limite</td><td><span data-s="1">Nem todo comando existe</span></td><td><span data-s="2">Pede mais do computador</span></td></tr></table><p class="nota" data-s="1">Comece pelo Packet Tracer.</p>`},
{t:"Dois jeitos de chegar ao equipamento",html:`${fig("acesso")}<p class="nota alerta" data-s="2"><b>Telnet</b> (porta 23) mostra senha e comandos em claro. Não use em produção.</p>`},
{t:"Os modos e o prompt",html:`${fig("modos")}<p class="nota alerta" data-s="4">No <code>R1#</code>, <code>exit</code> <b>encerra a sessão</b>. Para voltar ao <code>R1&gt;</code>, use <code>disable</code>.</p>`},
{t:"A ajuda está na própria CLI",g:1,html:`<table>${th("Recurso","Exemplo","Resultado")}${tr(1,"<b>?</b>","<code>show ip ?</code>","Lista as opções")}${tr(2,"<b>Tab</b>","<code>conf</code> + Tab","Completa a palavra")}${tr(3,"<b>Abreviar</b>","<code>sh ip int br</code>","<code>show ip interface brief</code>")}${tr(3,"<b>do</b>","<code>do show ip int br</code>","Roda o show dentro da configuração")}${tr(3,"<b>Ctrl+Shift+6</b>","","Interrompe um ping ou traceroute")}</table>`},
{t:"Leia a mensagem de erro",g:1,html:`<pre>SW3#show interfaces status err-disabled
                           ^
% Invalid input detected at '^' marker.</pre><table>${th("Mensagem","O que fazer")}${tr(1,"<code>Invalid input</code>","Conferir a palavra marcada e o modo")}${tr(2,"<code>Incomplete command</code>","Repetir com <code>?</code> no fim")}${tr(3,"<code>Ambiguous command</code>","Digitar mais letras")}</table><p class="nota" data-s="1"><code>err-disabled</code> é a porta que o switch desligou ao notar um problema. A palavra está certa, mas esta versão do Packet Tracer (9.2.0) não tem a opção.</p>`},
{t:"Treine: conserte três recusas",g:1,html:`<pre>R1#sh
% Incomplete command.
R1#s ip
% Ambiguous command: "s ip"
R1#show ip interfaze brief
                  ^
% Invalid input detected at '^' marker.</pre><table><tr><th>Recusado</th><th>Como consertar</th></tr><tr data-s="1"><td><code>sh</code></td><td><code>sh ?</code> lista o que falta; depois, <code>sh ip int br</code></td></tr><tr data-s="2"><td><code>s ip</code></td><td>Escrever <code>sh ip</code>: <code>s</code> sozinho serve para vários comandos</td></tr><tr data-s="3"><td><code>interfaze</code></td><td>Trocar o <code>z</code>, onde está o <code>^</code></td></tr></table>`},
{t:"O que acontece ao ligar",html:`${fig("partida")}`},
{t:"Duas configurações",html:`${fig("memorias")}`},
{t:"Primeira configuração: o básico",g:1,html:`<pre>Router&gt; <b>enable</b>
Router# <b>configure terminal</b>
Router(config)# <b>hostname R1</b>
R1(config)# <b>no ip domain-lookup</b>
R1(config)# <b>enable secret &lt;senha-de-laboratorio&gt;</b></pre><ul>${li(1,"<code>hostname</code>: o prompt muda para o novo nome.")}${li(2,"<code>no ip domain-lookup</code>: um erro de digitação não trava a CLI.")}${li(3,"<code>enable secret</code>: a senha fica guardada como <b>hash</b>, que não se desfaz.")}</ul>`},
{t:"Primeira configuração: a interface",g:1,html:`<pre>R1(config)# <b>interface g0/0</b>
R1(config-if)# <b>description LAN do laboratorio</b>
R1(config-if)# <b>ip address 10.1.1.1 255.255.255.0</b>
R1(config-if)# <b>no shutdown</b>
R1(config-if)# <b>end</b></pre><p class="nota" data-s="1"><code>ip address</code> só funciona no modo de interface. No global, dá erro.</p><p class="nota alerta" data-s="2">Em roteadores, a interface vem desligada. Sem <code>no shutdown</code>, ela não funciona.</p>`},
{t:"O que aparece na tela",g:1,html:`<pre>R1(config-if)#no shutdown
%LINK-3-UPDOWN: Interface GigabitEthernet0/0,
 changed state to up
%LINEPROTO-5-UPDOWN: Line protocol on Interface
 GigabitEthernet0/0, changed state to up</pre><ul>${li(1,"<b>LINK</b>: camada 1. Há sinal no cabo.")}${li(2,"<b>LINEPROTO</b>: camada 2 funcionando.")}</ul><p class="nota" data-s="2">O número é a gravidade: 0 é a mais grave; 7, a menos. Roteador 2911, Packet Tracer 9.2.0.</p>`},
{t:"Salvar",g:1,html:`<pre>R1#<b>copy running-config startup-config</b>
Destination filename [startup-config]?
Building configuration...
[OK]</pre><ul>${li(1,"Tecle <b>Enter</b> para aceitar o nome entre colchetes.")}${li(2,"<code>[OK]</code>: salvo. Para provar, <code>show startup-config</code>.")}</ul><p class="nota alerta">Para guardar: <code>copy running-config startup-config</code> (ou a forma antiga, <code>write memory</code>).</p>`},
{t:"Conferir",g:1,html:`<pre>R1#show ip interface brief
Interface           IP-Address  Status                Protocol
GigabitEthernet0/0  10.1.1.1    up                    up
GigabitEthernet0/1  unassigned  administratively down down</pre><table>${th("Interface","Leitura")}${tr(1,"G0/0","Com endereço e funcionando")}${tr(2,"G0/1","Sem endereço e desligada: falta <code>no shutdown</code>")}</table><p style="font-size:.8em">Saída do Packet Tracer 9.2.0, sem as colunas OK? e Method e sem as linhas G0/2 e Vlan1.</p>`},
{t:"Como ler Status e Protocol",html:`${fig("estados")}`},
{t:"Os comandos show do dia a dia",g:1,html:`<table>${th("Pergunta","Comando")}${tr(1,"Que modelo e versão é este?","<code>show version</code>")}${tr(2,"A porta tem erros? Que velocidade?","<code>show interfaces g0/0</code>")}${tr(2,"Como estão as portas do switch?","<code>show interfaces status</code>")}${tr(3,"Que caminhos ele conhece?","<code>show ip route</code>")}${tr(0,"O que está configurado?","<code>show running-config</code>")}${tr(0,"O que aconteceu?","<code>show logging</code>")}</table>`},
{t:"Achar a linha certa",g:1,html:`<table><tr><th>Depois do <code>|</code></th><th>Mostra</th><th>Exemplo</th></tr><tr data-s="1"><td><code>include</code></td><td>Só as linhas com o texto</td><td><code>show run | include ip address</code></td></tr><tr data-s="2"><td><code>begin</code></td><td>Da primeira linha com o texto em diante</td><td><code>show run | begin interface</code></td></tr><tr data-s="3"><td><code>section</code></td><td>O bloco inteiro</td><td><code>show run | section interface</code></td></tr></table><p class="nota alerta" data-s="4">O filtro diferencia maiúsculas de minúsculas. Saída vazia pode ser só isso.</p>`},
{t:"Uma mudança segura",g:1,html:`<ol>${li(1,"Guarde o antes: <code>show running-config</code>.")}${li(1,"Confira o nome no prompt: é o equipamento certo?")}${li(2,"Mude uma coisa de cada vez.")}${li(2,"Verifique com <code>show</code> e teste com um ping.")}${li(3,"Só então salve. E registre o que mudou.")}</ol><p class="nota" data-s="2">Para desfazer uma linha, repita o comando com <code>no</code> na frente.</p>`},
{t:"Equipamento distante: não se tranque fora",g:1,html:`<ol><li data-s="1">Combine com alguém perto do equipamento.</li><li data-s="2">Anote como está antes de mudar.</li><li data-s="3">Mude, teste e <b>só depois</b> salve.</li></ol><p class="nota" data-s="3">Em equipamento real, <code>reload in 10</code> agenda um reinício. Se você perder o acesso, ele volta com a configuração antiga. Deu certo? <code>reload cancel</code>, e então salve.</p>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>O prompt é <code>R1(config)#</code>. Como ver as interfaces sem sair daí?<p class="resp nota"><code>do show ip interface brief</code></p></li><li>A interface mostra <code>down</code> e <code>down</code>. O que verificar?<p class="resp nota">O <b>sinal físico</b>: cabo, porta da outra ponta, transceptor.</p></li><li>Faltou luz e a configuração de ontem sumiu. Por quê?<p class="resp nota"><b>Não foi salva.</b> Ela estava só na RAM.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Prompt:</b> <code>&gt;</code> usuário, <code>#</code> privilegiado, <code>(config)#</code> configuração.")}${li(2,"<b>Salvar:</b> <code>copy running-config startup-config</code>.")}${li(3,"<b>Ligar:</b> <code>no shutdown</code>.")}<li data-s="3"><b>Achar a linha:</b> <code>| include</code>, <code>| begin</code>, <code>| section</code>. <b>Teste antes de salvar.</b></li>${li(4,"<b>Próxima aula:</b> método de troubleshooting.")}</ul><p style="font-size:.78em"><b>Fontes:</b> Cisco IOS Configuration Fundamentals Command Reference; Cisco IOS XE Fundamentals Configuration Guide; Lab 1.2 no Packet Tracer 9.2.0; Cisco, documento 50421.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 1.7",arquivo:"Aula-1.7-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
