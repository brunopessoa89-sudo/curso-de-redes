/* Slides da Aula 10.5. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"NAT e PAT",g:1,html:`<p class="nota">Dezenas de aparelhos em casa e um único endereço público. O roteador faz essa mágica com uma tabela, e a tabela explica quase todos os defeitos.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"explicar a tradução na ida e na volta;")}${li(1,"usar os termos inside e outside, local e global;")}${li(2,"configurar PAT e publicar um servidor no IOS;")}${li(2,"achar o defeito com dois comandos.")}</ul><p>Antes: aula 9.1 e Módulos 4 e 7. Exames: CCNA 4.3; CCST 2.1.</p>`},
{t:"Uma comparação: um número, cem ramais",g:1,html:`<table>${th("Na empresa","No NAT")}${tr(0,"Um só número aparece lá fora","<b>Endereço público</b>")}${tr(1,"Cada pessoa tem um ramal","<b>Endereço privado</b> e porta")}${tr(2,"A central anota quem ligou","<b>Tabela de tradução</b>")}</table><p class="nota" data-s="3"><b>O limite:</b> a central pode perguntar "com quem deseja falar?". No NAT, quem chega sem anotação não é passado a ninguém.</p>`},
{t:"Um pacote na ida e na volta",html:`${fig("traducao")}`},
{t:"Os quatro endereços",html:`${fig("quatro")}`},
{t:"Os tipos de NAT",g:1,html:`<table>${th("Tipo","Mapeamento","Uso")}${tr(1,"<b>Estático</b>","1 privado ↔ 1 público, fixo","Servidor alcançado de fora")}${tr(2,"<b>Dinâmico</b>","Privados → um conjunto de públicos","Raro hoje")}${tr(3,"<b>PAT</b> (<i>overload</i>)","Muitos → 1, pela porta","Saída para a Internet")}${tr(4,"<b>Redirecionamento</b>","1 porta pública → IP e porta internos","Publicar um serviço")}</table><p class="nota" data-s="5">Em outros sistemas: <b>SNAT</b> troca a origem de quem sai; <b>DNAT</b> troca o destino de quem entra.</p>`},
{t:"PAT: a porta separa os hosts",html:`${fig("portas")}`},
{t:"Configurar o PAT",g:1,html:`<pre>R2(config)# interface g0/0
R2(config-if)# ip nat inside
R2(config-if)# interface g0/2
R2(config-if)# ip nat inside
R2(config-if)# interface g0/1
R2(config-if)# ip nat outside
R2(config-if)# exit
R2(config)# ip access-list standard NAT-INTERNO
R2(config-std-nacl)# permit 10.0.0.0 0.255.255.255
R2(config-std-nacl)# exit
R2(config)# ip nat inside source list NAT-INTERNO interface g0/1 overload</pre><p class="nota" data-s="3">Três peças: os lados, a lista de quem traduzir e a regra que junta tudo.</p>`},
{t:"A ACL só escolhe quem é traduzido",html:`${fig("acl")}`},
{t:"Rotear e traduzir: a ordem",g:1,html:`<table>${th("Sentido","Primeiro","Depois")}${tr(1,"De dentro para fora","Roteia","Traduz a <b>origem</b>")}${tr(2,"De fora para dentro","Traduz o <b>destino</b>","Roteia")}</table><p data-s="3">Por isso as rotas continuam necessárias: a padrão, para sair, e as internas, para voltar.</p><p class="nota" data-s="4">Mudou endereço ou porta? O roteador também atualiza as somas de verificação. No ICMP, o <b>identificador</b> faz o papel da porta.</p>`},
{t:"Publicar um servidor",html:`${fig("publica")}`},
{t:"Ler a tabela",g:1,html:`<pre>Pro  Inside global     Inside local   Outside local    Outside global
icmp 203.0.113.2:5     10.1.1.10:5    198.51.100.1:5   198.51.100.1:5
tcp  203.0.113.2:8080  10.3.3.10:80   ---              ---
tcp  203.0.113.2:8080  10.3.3.10:80   192.0.2.10:1025  192.0.2.10:1025</pre><ul>${li(1,"Linha 1: um <code>ping</code> do PC-A que saiu.")}${li(2,"Linha 2: a regra fixa. Existe mesmo sem tráfego.")}${li(3,"Linha 3: o PC-EXT usando a regra.")}</ul><p style="font-size:.8em">Linhas de <code>show ip nat translations</code>, Lab 10.2, Packet Tracer 9.0.1, vistas em momentos diferentes.</p>`},
{t:"O que o NAT não faz",g:1,html:`<ul>${li(1,"<b>Não é firewall.</b> Barrar quem vem de fora é efeito colateral, não política.")}${li(2,"<b>Não entende o conteúdo.</b> FTP ativo e SIP levam endereços dentro dos dados e precisam de ajuda (ALG).")}${li(3,"<b>Atrapalha o par a par.</b> STUN descobre o endereço público; TURN repassa os dados.")}</ul><p class="nota" data-s="4">Mapeamentos UDP somem por tempo: no mínimo 2 minutos, recomendado 5 ou mais (RFC 4787; portas de destino até 1023 podem ter menos).</p>`},
{t:"CGNAT: o segundo NAT",html:`${fig("cgnat")}`},
{t:"Quantos clientes por endereço?",g:1,html:`<ol>${li(1,"Portas usadas: de 1024 a 65535 = <b>64.512</b>.")}${li(2,"Bloco de 1000 portas por cliente.")}${li(3,"64.512 ÷ 1000 = <b>64 clientes</b>, e sobram 512 portas.")}</ol><p class="nota" data-s="4">Para achar o responsável por um acesso, o provedor precisa do endereço, da <b>porta</b> e do horário.</p><p style="font-size:.85em">Exemplo 10.5.2.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("Você ouve","Pense em")}${tr(1,"\"Só a LAN-B está sem Internet\"","Ela não está na ACL do NAT")}${tr(2,"\"Ninguém sai, e a tabela está vazia\"","<i>inside</i> e <i>outside</i> trocados ou faltando")}${tr(3,"\"O site publicado não abre de fora\"","Regra estática ou <code>ip nat outside</code>")}${tr(4,"\"Abri a porta em casa e nada entra\"","CGNAT: a WAN está em 100.64.0.0/10")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>Na tabela, 203.0.113.2:1024 ↔ 10.3.3.11:51544. Qual é o <i>inside global</i>?<p class="resp nota"><b>203.0.113.2:1024</b>, o que o mundo vê.</p></li><li>Uma rede 10.5.5.0/24 fica fora da ACL. O que acontece com os pacotes dela?<p class="resp nota">Saem <b>sem tradução</b>, e a resposta não volta.</p></li><li>Blocos de 2000 portas em 64.512. Quantos clientes por endereço?<p class="resp nota">64.512 ÷ 2000 = <b>32 clientes</b>, e sobram 512 portas.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>PAT:</b> muitos hosts, um endereço, portas diferentes.")}${li(2,"<b>Saída:</b> roteia e traduz. <b>Volta:</b> traduz e roteia.")}${li(3,"<b>Dois comandos:</b> <code>show ip nat translations</code> e <code>show ip nat statistics</code>.")}${li(4,"<b>NAT não é firewall.</b>")}${li(5,"<b>Próxima aula:</b> 10.6, NTP, DHCP, FTP e TFTP.")}</ul><p style="font-size:.78em"><b>Fontes:</b> RFC 1918, 3022, 4787 e 6598 (NAT); RFC 8489 e 8656 (STUN e TURN); Cisco, <i>IP Addressing: NAT Configuration Guide</i> e <i>NAT Order of Operation</i>; Kurose e Ross, seção 4.3.3; Lab 10.2 deste curso.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 10.5",arquivo:"Aula-10.5-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
