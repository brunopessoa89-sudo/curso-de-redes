/* Aula do professor — Aula 10.8. Uma seção por slide. Base: Aula 10.8 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10h;
   a ficha do Lab 10.4 (Packet Tracer 9.0.1, 04/12/2026); medições de 18/12/2026 no Windows 11 com curl.exe e Test-NetConnection contra o servicos_teste.py (127.0.0.1).
   Fontes conferidas em 18/12/2026 (texto literal): Everything curl (códigos de saída), RFC 1035 (4.1.1), RFC 8914 (resumo, 4.7, 4.23, 4.24), RFC 9293 (3.5.2),
   Microsoft Learn (Test-NetConnection). */
window.AULA=[
{t:"Da rede ou do serviço?",html:`<p>"Não abre o sistema", "o e-mail volta", "só a filial não acessa a Internet". Quem reclama descreve o sintoma, não a causa.</p>
<p>O primeiro trabalho é separar dois mundos:</p>
<ul><li><b>da rede:</b> endereço, alcance, portas, tradução e filtro;</li>
<li><b>do serviço:</b> nome, configuração e aplicação.</li></ul>
<p>Duas perguntas encurtam o caminho: <b>quem mais tem o problema?</b> (um usuário, uma rede, todos) e <b>o que mudou?</b> (ontem funcionava?). Só depois vêm os comandos.</p>`},
{t:"O roteiro em seis passos",html:`<ol><li><b>Configuração do cliente:</b> endereço, gateway e DNS. <span class="mono">ipconfig /all</span></li>
<li><b>Nome:</b> resolve, e para o endereço certo? <span class="mono">nslookup</span></li>
<li><b>Alcance:</b> <span class="mono">ping</span> e <span class="mono">tracert</span></li>
<li><b>Porta:</b> <span class="mono">Test-NetConnection -Port</span></li>
<li><b>Resposta do serviço:</b> <span class="mono">curl.exe -v</span>, código HTTP e logs</li>
<li><b>Tradução ou filtro no caminho:</b> tabela do NAT, regras do firewall, captura nas duas pontas</li></ol>
<p>Não é obrigatório começar do 1. Se o usuário recebe "erro 503", os passos 1 a 4 já estão provados: o serviço respondeu. <b>Cada evidência elimina tudo o que vem antes dela.</b></p>`},
{t:"Recusada × tempo esgotado",html:`<p>Duas falhas parecidas para o usuário contam histórias opostas:</p>
<ul><li><b>Recusada na hora:</b> alguém respondeu com um reset. O pacote chegou, mas ninguém escuta naquela porta (RFC 9293), ou um equipamento no caminho recusou em nome do destino.</li>
<li><b>Tempo esgotado:</b> ninguém respondeu. O pacote foi descartado por um filtro, não há rota de ida ou de volta, ou o destino está desligado.</li></ul>
<p>No Lab 10.4, sem a regra de publicação, o R2 respondeu ele mesmo: <span class="mono">Server Reset Connection</span>. O reset veio do <b>roteador</b>, não do servidor.</p>
<p><b>E o ping?</b> Ele testa o ICMP (<i>Internet Control Message Protocol</i>), não o serviço. O ping pode falhar com o site no ar, e passar com a porta bloqueada.</p>`},
{t:"Porta aberta não é serviço bom",html:`<p>Um teste de porta só prova que o TCP conectou. No teste local, quatro portas abrem, e só uma funciona:</p>
<div class="tw"><table><tr><th>O que acontece</th><th>O curl mostra</th></tr>
<tr><td>serviço saudável</td><td>HTTP 200</td></tr>
<tr><td>a aplicação falhou</td><td>HTTP 503, e o curl termina com código <b>0</b></td></tr>
<tr><td>fecha sem responder</td><td><span class="mono">(52) Empty reply from server</span></td></tr>
<tr><td>aceita e nunca responde</td><td><span class="mono">(28) Operation timed out … 0 bytes received</span></td></tr></table></div>
<p><b>Atenção ao 28:</b> ele aparece em dois casos. Com "Connection timed out", nem conectou: pense na rede. Com "0 bytes received", conectou e ficou sem resposta: pense na aplicação.</p>
<p>Em scripts, use <span class="mono">curl.exe -f</span>: aí um erro HTTP de 400 para cima faz o comando falhar (código 22).</p>`},
{t:"DNS: compare as respostas",html:`<p>Pergunte ao servidor <b>autoritativo</b> e a cada <b>resolvedor</b>. Se diferirem, veja o TTL restante: é cache antigo.</p>
<p><b>Os erros têm causas diferentes</b> (RFC 1035):</p>
<ul><li><b>NXDOMAIN</b> (código 3): o nome não existe. É problema de <b>dados</b>: nome digitado errado ou registro não criado;</li>
<li><b>SERVFAIL</b> (código 2): o servidor não conseguiu processar. É problema do <b>servidor</b>, da delegação ou da validação do DNSSEC (<i>DNS Security Extensions</i>);</li>
<li><b>REFUSED</b> (código 5): o servidor se recusa, por política;</li>
<li><b>sem resposta:</b> o servidor não foi alcançado. Volte ao passo do alcance.</li></ul>
<p>O SERVFAIL é vago. Alguns servidores explicam o motivo com um código estendido (RFC 8914): 6 = assinatura DNSSEC inválida, 22 = nenhum autoritativo alcançável.</p>`},
{t:"NAT: duas telas bastam",html:`<p>Os três defeitos foram provocados no R2 do Lab 10.4, um por vez:</p>
<div class="tw"><table><tr><th>Linha removida</th><th>De fora</th><th>O que denuncia</th></tr>
<tr><td><span class="mono">ip nat outside</span></td><td>reset</td><td><span class="mono">show ip nat statistics</span>: <span class="mono">Outside Interfaces:</span> vazio</td></tr>
<tr><td>regra estática</td><td>reset</td><td><span class="mono">show ip nat translations</span> sem a linha da 8080</td></tr>
<tr><td><span class="mono">permit 10.3.3.0</span> da ACL</td><td><b>abre</b></td><td>o sintoma é outro: a LAN-B fica sem Internet</td></tr></table></div>
<p><b>A armadilha:</b> sem <span class="mono">ip nat outside</span>, a linha estática <b>continua na tabela</b>. Quem olha só a tabela conclui que o NAT está certo. Olhe as estatísticas primeiro.</p>
<p>Depois de corrigir, <span class="mono">clear ip nat translation *</span> apaga traduções antigas que mascaram o resultado.</p>`},
{t:"O chamado da filial B",html:`<p><b>Exemplo 10.8.1: "a filial B não acessa a Internet".</b></p>
<ol><li>O PC da LAN-B pinga o gateway e o R2. <b>O roteamento interno está bom.</b></li>
<li>Ele não pinga 198.51.100.1, mas o PC da LAN-A pinga. <b>O problema é só da LAN-B.</b></li>
<li>Durante o ping, a tabela do NAT só tem 10.1.1.x. <b>A LAN-B não está sendo traduzida.</b></li>
<li>A ACL tem só <span class="mono">permit 10.1.1.0 0.0.0.255</span>. <b>Causa encontrada.</b></li>
<li>Correção: <span class="mono">permit 10.3.3.0 0.0.0.255</span>. <b>Novo ping da LAN-B: verificado.</b></li></ol>
<p>Repare no passo 2: comparar quem funciona com quem não funciona valeu mais que qualquer comando avançado.</p>`},
{t:"Enganos que custam horas",html:`<ul><li><b>Testar só no próprio servidor.</b> <span class="mono">curl http://localhost</span> funciona, mas o serviço pode escutar só em 127.0.0.1.</li>
<li><b>Limpar só o cache do cliente</b> quando a resposta velha está no resolvedor.</li>
<li><b>Concluir pelo ping</b> que o serviço funciona, ou que não funciona.</li>
<li><b>Ler "PingSucceeded: False" como problema.</b> No teste local, o <span class="mono">Test-NetConnection</span> mostrou <span class="mono">False</span> no ping para o próprio PC com a porta <b>aberta</b>. Com <span class="mono">-Port</span>, o que vale é <span class="mono">TcpTestSucceeded</span>.</li>
<li><b>Mudar duas coisas de uma vez.</b> Se voltar a funcionar, você não sabe qual era.</li></ul>`},
{t:"Registrar e prevenir",html:`<p><b>Todo chamado termina com seis campos:</b> sintoma, evidências (comando e saída), causa, correção, verificação e prevenção.</p>
<p>A verificação é feita <b>pelo lado de quem reclamou</b>. No site publicado, isso quer dizer de fora para dentro.</p>
<p><b>Prevenção:</b></p>
<ul><li>monitore o serviço como o usuário o vê: consultas DNS e páginas pedidas de tempos em tempos, e não só o estado do equipamento;</li>
<li>antes de uma "limpeza" na configuração, salve a versão atual e compare depois;</li>
<li>mudanças de DNS, NAT e e-mail têm plano de volta.</li></ul>`}
];
