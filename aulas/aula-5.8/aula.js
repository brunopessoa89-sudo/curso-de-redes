/* Aula do professor — Aula 5.8. Uma seção por slide. Base: Aula 5.8 da cópia de revisão (v2_revisao/modulo-05.md), com o lote L5h.
   A sequência de testes do IPv4 é a aula 4.8; o RA e o DAD, a 5.5; o SLAAC e o /64, a 5.6; as rotas IPv6, a 5.7. */
window.AULA=[
{t:"Por que o IPv6 quebrado engana",html:`
<p>Em pilha dupla, o computador tem IPv4 <b>e</b> IPv6 ao mesmo tempo, e o usuário não sabe qual dos dois está usando. Quando o IPv4 quebra, nada funciona, e o problema é óbvio. Quando o <b>IPv6</b> quebra, o sintoma costuma ser estranho:</p>
<ul><li>sites que demoram alguns instantes para abrir e depois abrem normalmente;</li>
<li>um aplicativo funciona e outro, não;</li>
<li>arquivos grandes travam, mas páginas pequenas carregam.</li></ul>
<p>O motivo é que muita coisa continua funcionando pelo IPv4, escondendo a falha. Por isso, o troubleshooting de IPv6 tem uma regra de ouro: <b>teste o IPv6 separado do IPv4</b>. Nada de concluir "a Internet está funcionando".</p>`},
{t:"Os comandos no cliente",html:`
<table><tr><th>Tarefa</th><th>Windows</th><th>Linux</th><th>macOS</th></tr>
<tr><td>Endereços e gateway</td><td><code>ipconfig /all</code></td><td><code>ip -6 addr</code>, <code>ip -6 route</code></td><td><code>ifconfig</code>, <code>netstat -rn -f inet6</code></td></tr>
<tr><td>Ping</td><td><code>ping -6</code></td><td><code>ping -6</code> (ou <code>ping6</code>)</td><td><code>ping6</code></td></tr>
<tr><td>Traceroute</td><td><code>tracert -6</code></td><td><code>traceroute -6</code></td><td><code>traceroute6</code></td></tr>
<tr><td>Vizinhos (a tabela do NDP)</td><td><code>netsh interface ipv6 show neighbors</code></td><td><code>ip -6 neigh</code></td><td><code>ndp -a</code></td></tr>
<tr><td>Resolução de nome</td><td><code>nslookup -type=AAAA</code></td><td><code>dig AAAA</code></td><td><code>dig AAAA</code></td></tr></table>
<p>O <b>AAAA</b> ("quad-A") é o registro do DNS que guarda um endereço IPv6; o registro <b>A</b> guarda um IPv4. Um nome pode ter os dois.</p>
<p>Os comandos do Windows foram conferidos num Windows 11; os de Linux e macOS vêm das páginas de manual desses sistemas.</p>`},
{t:"Ping ao link-local: falta a interface",html:`
<p>O gateway IPv6 de um host é um link-local (aula 5.6). Para testar se ele responde, o ping ao link-local precisa dizer <b>por qual interface</b> sair, pelo mesmo motivo da rota estática da aula 5.7: fe80::1 pode existir em qualquer enlace.</p>
<pre>ping fe80::1%12           (Windows: 12 é o índice da interface)
ping -6 fe80::1%eth0      (Linux: o nome da interface)</pre>
<p>No Windows, o índice aparece no próprio <code>ipconfig</code>, colado no link-local do computador: <code>fe80::…%12</code>. Sem o <code>%</code>, o ping pode falhar mesmo com o gateway funcionando, o que leva a uma conclusão errada.</p>`},
{t:"A sequência de testes",html:`
<p>É a mesma lógica da aula 4.8: de dentro para fora, um degrau de cada vez. Cada resposta "não" aponta onde procurar.</p>
<table><tr><th>#</th><th>Pergunta</th><th>Se a resposta for não…</th></tr>
<tr><td>1</td><td>O host tem link-local?</td><td>O IPv6 está desligado na interface do host</td></tr>
<tr><td>2</td><td>Tem global e gateway (um fe80::…)?</td><td>Não chegou RA com prefixo</td></tr>
<tr><td>3</td><td>Alcança o gateway (ping ao link-local com a interface)?</td><td>Problema no enlace local</td></tr>
<tr><td>4</td><td>Alcança um destino remoto por endereço IPv6?</td><td>Problema de rota (no caminho ou na volta)</td></tr>
<tr><td>5</td><td>O nome resolve para AAAA, e o acesso pelo nome funciona?</td><td>Problema de DNS</td></tr></table>
<p>Os passos 4 e 5 são os que separam "a rede IPv6" do "DNS": se o endereço funciona e o nome não, a rede está boa.</p>`},
{t:"Sintomas e causas",html:`
<table><tr><th>Sintoma</th><th>Causa provável</th></tr>
<tr><td>Host só com link-local</td><td>Roteador sem <code>ipv6 unicast-routing</code>, sem global na interface ou RA bloqueado</td></tr>
<tr><td>Global, mas sem gateway</td><td>RA com tempo de vida do roteador zero, ou endereço manual sem gateway</td></tr>
<tr><td>Ninguém se autoconfigura numa VLAN /56 ou /80</td><td>SLAAC exige /64</td></tr>
<tr><td>Endereço "duplicado"</td><td>O DAD (aula 5.5) encontrou outro nó com o mesmo endereço; no roteador, <code>[DUP]</code></td></tr>
<tr><td>Sites demoram, depois abrem</td><td>IPv6 quebrado; o aplicativo espera e cai para o IPv4</td></tr>
<tr><td>IPv6 funciona dentro, não fora</td><td>Falta a rota padrão IPv6, ou o provedor não entrega IPv6</td></tr>
<tr><td>Transferências grandes travam só em IPv6</td><td>Firewall bloqueando o ICMPv6 "pacote muito grande"</td></tr></table>
<p>O último merece atenção: no IPv6, os roteadores não fragmentam. Quem descobre o tamanho máximo do caminho é o próprio host, por esse aviso ICMPv6. Um firewall que bloqueia todo o ICMPv6 quebra isso; a RFC 4890 lista o que deve passar.</p>`},
{t:"Como o aplicativo escolhe entre IPv4 e IPv6",html:`
<p>Quando um nome tem registro A e AAAA, o sistema <b>prefere o IPv6</b> por padrão (RFC 6724, seleção de endereço padrão).</p>
<p>Se o IPv6 estiver quebrado, esperar o tempo de espera inteiro antes de tentar o IPv4 seria lento demais. Por isso, navegadores e sistemas modernos usam o <b>Happy Eyeballs</b> (RFC 8305): tentam o IPv6 e, se a resposta não vier em pouco tempo (da ordem de centenas de milissegundos), disparam o IPv4 em paralelo e ficam com o que responder primeiro.</p>
<p>É ótimo para o usuário, mas <b>esconde</b> o problema da equipe de rede: o IPv6 quebrado vira só uma pequena lentidão, ou falha apenas nos aplicativos que não implementam o mecanismo.</p>`},
{t:"Erros de interpretação",html:`
<ul><li><b>"O site abre, então o IPv6 está bom."</b> Ele pode estar abrindo pelo IPv4. Teste com <code>ping -6</code> ou pelo endereço IPv6 diretamente.</li>
<li><b>"Desligar o IPv6 nos computadores resolve."</b> Some o sintoma, mas a causa continua na rede, e os computadores passam a se comportar diferente do resto. Corrija a origem.</li>
<li><b>"O ping ao gateway falhou, então o gateway caiu."</b> Faltou o <code>%interface</code> no link-local?</li>
<li><b>"O problema está no R1, porque é dele que sai o pedido."</b> Confira a <b>volta</b>: um ping sem resposta pode ter chegado ao destino e se perdido no retorno.</li></ul>`},
{t:"O caso da VLAN lenta",html:`
<p>O Exemplo 5.8.1 do texto segue a sequência à risca: o PC tem global e gateway (o RA chega), alcança o gateway e a outra VLAN, mas o <code>ping -6</code> a um servidor externo falha, enquanto o IPv4 ao mesmo servidor responde. No roteador de borda, <code>show ipv6 route ::/0</code> não encontra nada: <b>falta a rota padrão IPv6</b>. Com ela, os sites passam a abrir rápido.</p>
<p>A lentidão era a espera pelo IPv6 quebrado antes de recorrer ao IPv4: curta com o Happy Eyeballs, mas repetida a cada conexão nova; sem ele, pode levar segundos.</p>
<p>No Lab 5.4, os três chamados mostraram as mensagens reais de cada falha:</p>
<ul><li><b>só fe80:</b> o R1 dizia <code>No global unicast address is configured</code> na interface da LAN;</li>
<li><b>sem rota padrão:</b> no IOS, <code>% Route not found</code>. No Packet Tracer, o mesmo comando lista as conectadas em formato IPv4; confirme com <code>show running-config | include ipv6 route</code>;</li>
<li><b>sem rota de volta:</b> <code>Destination host unreachable</code> vindo do próprio gateway do PC-B. Corrigindo a rota padrão antes, o tracert mostrou R2 e provedor se alternando até o salto 30: um laço.</li></ul>`},
{t:"Na profissão",html:`
<ul><li><b>Help desk:</b> o roteiro de "lentidão para abrir sites" inclui um teste de IPv6 separado do IPv4.</li>
<li><b>NOC</b> (centro de operações de rede, <i>Network Operations Center</i>): o monitoramento sintético, que testa o acesso aos serviços de tempos em tempos, precisa testar IPv4 e IPv6 separadamente. Senão, uma falha de IPv6 fica invisível, escondida pelo Happy Eyeballs.</li>
<li><b>Registro de chamado:</b> sintoma, testes, causa, correção e verificação, como no Lab 5.4. A verificação vale para os dois protocolos.</li></ul>
<p>Com esta aula, o Módulo 5 fecha o ciclo do IPv6: endereço, plano, identificador, vizinhos, autoconfiguração, roteamento e, agora, diagnóstico.</p>`}
];
