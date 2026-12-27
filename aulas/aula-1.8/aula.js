/* Aula do professor — Aula 1.8. Uma seção por slide. Conteúdo baseado só na Aula 1.8 do curso v2. */
window.AULA=[
{t:"Por que um método",html:`
<p>Imagine a cena: o usuário liga dizendo que “a internet não funciona”. O técnico chega, troca o cabo, reinicia o roteador, desliga e liga o computador… e, de repente, funciona. Problema resolvido? Mais ou menos. Ninguém sabe <b>o que</b> resolveu, ninguém sabe <b>por que</b> deu errado e, na semana seguinte, o problema volta.</p>
<p>Trocar cabos e reiniciar equipamentos “para ver se resolve” às vezes funciona, mas <b>não explica nada</b> e <b>não evita a repetição</b>. Esta aula apresenta um <b>método</b> e as <b>ferramentas</b> que o curso vai usar em todos os laboratórios daqui em diante.</p>
<p>Ao final, você vai conseguir:</p>
<ol><li>aplicar um ciclo de troubleshooting com <b>hipótese, teste e evidência</b>;</li>
<li>escolher a abordagem adequada: de baixo para cima, de cima para baixo, dividir ao meio, seguir o caminho;</li>
<li>usar <code>ping</code>, ping estendido, <code>traceroute</code>, <code>nslookup</code> e os comandos de configuração IP no Windows, no Linux e no macOS;</li>
<li>capturar tráfego com o Wireshark e salvar a captura em arquivo;</li>
<li>documentar o atendimento num chamado.</li></ol>
<p>A palavra “troubleshooting” vem do inglês e significa, literalmente, “resolver problemas”. Mas, no mundo de redes, ela tem um sentido mais preciso: encontrar a causa de uma falha de forma organizada.</p>
<p>Por que isso importa tanto? Porque o método transforma o troubleshooting num <b>processo verificável</b>, que <b>outra pessoa consegue acompanhar e repetir</b>. Quando você registra o que testou e o que viu, o colega do próximo turno não começa do zero, o especialista do segundo nível recebe evidências em vez de palpites, e a empresa aprende com cada falha.</p>
<p>Repare também que esta aula junta tudo o que você viu no módulo: as camadas da Aula 1.2 dizem por onde começar; o atraso e a vazão da Aula 1.5 explicam o que o ping e o traceroute medem; a CLI da Aula 1.7 é onde você roda os comandos nos equipamentos.</p>
<p>Esta aula se relaciona com os tópicos 3.4, 5.1, 5.2 e 5.3 do CCST e com os tópicos 1.6 e 2.4 do CCNA.</p>
<div class="quadro"><b>Para levar desta parte:</b> “reiniciar para ver se resolve” não explica a causa nem evita a repetição. O método dá um processo verificável, que outra pessoa acompanha e repete.</div>`},
{t:"O ciclo de troubleshooting",html:`
<p>O coração do método é um <b>ciclo de sete passos</b>. Vamos percorrê-lo com calma, porque cada passo existe por uma razão.</p>
<p><b>1. Definir o problema.</b> Antes de mexer em qualquer coisa, descubra: o que acontece? Para quem? Desde quando? O que mudou? “A internet não funciona” é vago; “desde as 9h, os 20 computadores do 3º andar não abrem nenhum site, e ontem à noite houve manutenção no rack” é um problema definido. Se possível, <b>reproduza</b> o problema: veja com os próprios olhos.</p>
<p><b>2. Coletar informações.</b> Comandos <code>show</code> nos equipamentos, logs, capturas de tráfego e relatos das pessoas. Quanto mais fatos, melhores as hipóteses.</p>
<p><b>3. Formular hipóteses</b>, da mais provável para a menos provável. Uma hipótese é uma explicação possível que pode ser testada: “o cabo do uplink do switch do 3º andar se soltou na manutenção”.</p>
<p><b>4. Testar uma hipótese de cada vez</b>, registrando o teste e o resultado. Este é o passo mais importante — e o mais desrespeitado. Se você muda três coisas ao mesmo tempo e o problema some, não sabe qual delas resolveu.</p>
<p><b>5. Aplicar a correção</b> — com <b>plano de volta</b>, se for produção. Plano de volta é saber exatamente como desfazer a mudança se ela piorar as coisas. Lembra da Aula 1.7? Guardar o “antes” com <code>show running-config</code> é parte disso.</p>
<p><b>6. Verificar</b> que o problema sumiu <b>e que nada mais quebrou</b>. Uma correção que resolve um problema e cria outro não é uma correção.</p>
<p><b>7. Documentar</b> a causa, a correção e a <b>prevenção</b>. A prevenção responde: o que fazer para isso não voltar a acontecer?</p>
<p>Por que é um “ciclo”? Porque, se o teste do passo 4 derruba a hipótese, você volta ao passo 3 com uma informação nova e testa a próxima. Hipótese, teste, evidência — e de novo, até encontrar a causa.</p>
<p>Na animação desta página, avance pelo ciclo passo a passo. Depois, resolva o Exemplo 1.8.1 e veja o ciclo funcionando num caso real.</p>
<div class="quadro"><b>Para levar desta parte:</b> definir, coletar, formular hipóteses, testar uma de cada vez com registro, corrigir com plano de volta, verificar e documentar com prevenção.</div>`},
{t:"As abordagens",html:`
<p>O ciclo diz <b>o que fazer</b>; as <b>abordagens</b> dizem <b>por onde começar</b>. A aula apresenta cinco, e cada uma tem o seu momento.</p>
<p><b>De baixo para cima.</b> Você começa pela camada 1 e sobe: cabo, link, endereço, rota, aplicação. É a abordagem certa quando há <b>suspeita de problema físico</b> ou quando <b>muitos usuários</b> estão afetados. Se um andar inteiro parou, a chance de ser um cabo, um switch ou uma porta é grande; não faz sentido começar pela aplicação.</p>
<p><b>De cima para baixo.</b> O contrário: você começa pela aplicação e desce. É a abordagem para quando <b>um só serviço</b> está afetado e <b>a rede parece boa</b>. Se o usuário navega normalmente, mas um sistema específico não abre, o cabo dele está funcionando — comece pelo sistema.</p>
<p><b>Dividir ao meio.</b> Você testa na camada 3, com um ping, e, conforme o resultado, sobe ou desce. Se o ping funciona, as camadas 1, 2 e 3 estão boas até ali: suba. Se falha, comece pela camada 3 e desça, mas lembre que o ping pode estar bloqueado. É a abordagem para quando <b>não há pista clara</b>, e é a <b>mais rápida em média</b>, porque cada teste elimina metade das possibilidades.</p>
<p><b>Seguir o caminho.</b> Você vai salto a salto, da origem ao destino. Serve para problemas <b>entre duas pontas</b>, com <b>vários equipamentos no meio</b>. O traceroute é a ferramenta natural dessa abordagem.</p>
<p><b>Comparar.</b> Você compara com um equipamento ou uma configuração que funciona. Serve quando há um <b>“gêmeo” que está bom</b>: dois switches de acesso iguais, um funcionando e o outro não. As diferenças entre eles são os primeiros suspeitos.</p>
<p>Repare que nenhuma abordagem é “a melhor” sempre. O profissional experiente escolhe a abordagem pelo sintoma — e é isso que a tabela de sintomas, mais adiante, vai ensinar.</p>
<p>Lembra da Aula 1.2? “As camadas dividem o problema.” Três das cinco abordagens usam exatamente as camadas como mapa.</p>
<div class="quadro"><b>Para levar desta parte:</b> baixo → cima (físico, muitos usuários); cima → baixo (um serviço); dividir ao meio (sem pista, mais rápida em média); seguir o caminho (entre duas pontas); comparar (há um gêmeo bom).</div>`},
{t:"Ferramentas do sistema",html:`
<p>Agora as ferramentas. Boa parte do diagnóstico começa no próprio computador do usuário, com comandos que existem em todos os sistemas — só mudam os nomes.</p>
<p><b>Ver IP, máscara, gateway e DNS.</b> No Windows, <code>ipconfig /all</code>. No Linux, <code>ip addr</code> (endereços), <code>ip route</code> (rotas e gateway) e <code>resolvectl status</code> (DNS). No macOS, <code>ifconfig</code>, <code>networksetup -getinfo Wi-Fi</code> e <code>route -n get default</code>. É quase sempre o primeiro comando: muitos problemas aparecem aqui, como um DNS errado ou um gateway ausente.</p>
<p><b>Testar o alcance.</b> O <code>ping</code> envia mensagens e espera a resposta, medindo o RTT — o tempo de ida e volta da Aula 1.5. Atenção a uma diferença: no Windows, ele envia <b>4 pacotes</b> e para (com <code>-t</code>, fica contínuo); no Linux e no macOS, ele é <b>contínuo</b> (com <code>-c 4</code>, limita a 4).</p>
<p><b>Ver o caminho.</b> <code>tracert</code> no Windows; <code>traceroute</code> (ou <code>tracepath</code>) no Linux; <code>traceroute</code> no macOS. Mostra cada roteador do caminho e o RTT até ele.</p>
<p><b>Testar o DNS.</b> <code>nslookup &lt;nome&gt;</code> em todos; no Linux e no macOS também <code>dig &lt;nome&gt;</code>. Pergunta ao DNS qual é o IP de um nome.</p>
<p><b>Renovar o DHCP (<i>Dynamic Host Configuration Protocol</i>: entrega IP, máscara, gateway e DNS automaticamente).</b> O DHCP é o serviço que entrega automaticamente IP, gateway e DNS aos computadores. No Windows, <code>ipconfig /release</code> e <code>ipconfig /renew</code>; no Linux, <code>nmcli connection up &lt;conexão&gt;</code> (varia com a distribuição); no macOS, Preferências de Rede → Renovar concessão DHCP.</p>
<p>E no celular? Em Android e iOS, as informações de IP, gateway e DNS ficam nas configurações da rede Wi-Fi, e os testes exigem aplicativos de diagnóstico.</p>
<p>Na animação, use o seletor “Qual comando no meu sistema?” para treinar. Não precisa decorar tudo de uma vez: com o uso, os comandos do seu sistema vão ficar automáticos.</p>
<div class="quadro"><b>Para levar desta parte:</b> ipconfig /all (ip addr, ip route) para a configuração; ping para alcance; tracert/traceroute para o caminho; nslookup/dig para nomes; ipconfig /renew para o DHCP.</div>`},
{t:"Ping estendido no IOS",html:`
<p>O ping que você roda no computador é simples. O ping do <b>roteador Cisco</b> tem uma versão mais poderosa: o <b>ping estendido</b>, que permite escolher a <b>origem</b>, a <b>quantidade</b>, o <b>tamanho</b> e o <b>bit de não fragmentar</b>. Veja o exemplo da aula:</p>
<p style="text-align:center"><code>R1# ping 10.2.2.20 source g0/0 repeat 100 size 1500 df-bit</code></p>
<p>Lendo por partes:</p>
<ul><li><code>10.2.2.20</code> — o destino;</li>
<li><code>source g0/0</code> — o ping sai com o endereço da interface G0/0 como origem;</li>
<li><code>repeat 100</code> — envia 100 pacotes, em vez dos poucos do padrão;</li>
<li><code>size 1500</code> — cada pacote tem 1500 bytes;</li>
<li><code>df-bit</code> — liga o bit de “não fragmentar”: se o pacote não couber em algum enlace do caminho, ele não pode ser dividido.</li></ul>
<p><b>Por que a origem é essencial?</b> Um roteador tem várias interfaces, cada uma numa rede. Quando você roda um ping simples, ele sai por uma delas, com o endereço dela. Pode acontecer de o ping funcionar saindo dessa interface, enquanto o tráfego real — que vem dos usuários de <b>outra rede</b> — falha. Por exemplo: a rota de volta para a rede dos usuários está faltando no destino. O ping comum diz “está tudo bem”; os usuários dizem “não funciona”. Escolhendo a origem certa, você testa o mesmo caminho que o tráfego real usa.</p>
<p><b>E o tamanho com df-bit?</b> Lembra do MTU da Aula 1.2 — o maior datagrama que cabe num quadro, 1500 bytes na Ethernet padrão? Se algum enlace do caminho tiver um MTU menor, o ping de 1500 bytes com df-bit falha. Por isso, em datacenters e provedores, esse é o <b>teste padrão para verificar o MTU de um caminho novo</b> antes de colocá-lo em produção.</p>
<p>E o <code>repeat 100</code>? Com 100 pacotes, uma perda pequena aparece; com 4 ou 5, passaria despercebida.</p>
<div class="quadro"><b>Para levar desta parte:</b> o ping estendido escolhe origem, quantidade, tamanho e df-bit. A origem certa testa o caminho do tráfego real; size 1500 + df-bit verifica o MTU de um caminho novo.</div>`},
{t:"Wireshark e o chamado",html:`
<p>Às vezes os comandos não bastam e você precisa <b>ver os pacotes</b> passando. Para isso existe o <b>Wireshark</b>, um capturador e analisador de tráfego. Ele mostra cada pacote, camada por camada — exatamente o encapsulamento da Aula 1.2, só que de verdade.</p>
<p>O uso básico tem quatro passos: <b>escolha a interface</b> (a do Wi-Fi ou a do cabo, a que está em uso), <b>inicie a captura</b>, <b>reproduza o problema</b> e <b>pare</b>. Capture só o necessário: uma captura de horas fica enorme e difícil de analisar.</p>
<p>Depois, use <b>filtros de exibição</b> para focar no que interessa. Alguns da aula:</p>
<ul><li><code>dns</code> — só as consultas e respostas de nomes;</li>
<li><code>tcp.port == 443</code> — só o tráfego HTTPS;</li>
<li><code>icmp</code> — só os pings e as mensagens de erro;</li>
<li><code>ip.addr == 10.1.1.10</code> — só o que envolve aquele endereço.</li></ul>
<p>E, muito importante: <b>salve</b> a captura em File → Save As, no formato <b>.pcapng</b> (o padrão) ou <b>.pcap</b> (mais compatível com outras ferramentas). A captura salva é <b>evidência</b>: pode ser reaberta por outra pessoa. No NOC, anexada ao chamado, ela permite que o especialista analise sem precisar reproduzir o problema.</p>
<p>Isso nos leva à <b>documentação</b>. Um bom registro de chamado tem:</p>
<ol><li>quem relatou e quem foi afetado;</li>
<li>o sintoma, com horário;</li>
<li>a prioridade — que combina <b>impacto</b> (quantas pessoas, que serviço) e <b>urgência</b> (quanto tempo dá para esperar);</li>
<li>os testes feitos, com a saída relevante;</li>
<li>a causa encontrada;</li>
<li>a correção aplicada e a verificação.</li></ol>
<p>No help desk, seguir um roteiro de perguntas, registrar o chamado com evidências e escalar com as informações certas <b>reduz o tempo de solução no segundo nível</b>. O colega que recebe o chamado começa de onde você parou.</p>
<p>Um cuidado de privacidade: capturas mostram endereços e, às vezes, conteúdo. Não as compartilhe fora de quem precisa.</p>
<div class="quadro"><b>Para levar desta parte:</b> Wireshark: interface, iniciar, reproduzir, parar, filtrar, salvar em .pcapng. Chamado: quem, sintoma e horário, impacto × urgência, testes, causa, correção e verificação.</div>`},
{t:"Como os firewalls afetam os testes",html:`
<p>As ferramentas que vimos são poderosas, mas têm limites — e não conhecê-los leva a conclusões erradas. A maior parte desses limites vem de um mesmo fato: <b>o ping usa o ICMP, e o traceroute depende dos avisos ICMP dos roteadores</b>. O ICMP é um protocolo de mensagens de controle (RFC 792), e muitos equipamentos o tratam de forma especial.</p>
<p><b>1. Um ping sem resposta não prova que o destino está fora do ar.</b> Muitos firewalls e sistemas operacionais bloqueiam o ICMP de eco, a mensagem que o ping usa. O servidor pode estar funcionando perfeitamente e simplesmente não responder ao ping. Como confirmar? <b>Teste o serviço</b>: no PowerShell, <code>Test-NetConnection &lt;destino&gt; -Port 443</code>; ou <code>curl</code> contra a porta. Se a porta responde, o serviço está no ar.</p>
<p>O inverso também vale: um ping respondendo não prova que o serviço está bom. O servidor pode responder ao ping e ter a aplicação parada.</p>
<p><b>2. Um <code>* * *</code> num salto do traceroute não indica perda.</b> Costuma ser um roteador que não responde ou que limita as respostas ICMP. Se os <b>saltos seguintes respondem</b>, os pacotes estão passando por ele normalmente.</p>
<p><b>3. Um salto do meio com RTT maior que o seguinte</b> costuma ser um roteador que dá <b>baixa prioridade</b> às respostas ICMP. Responder ao traceroute é uma tarefa secundária para ele; repassar o tráfego é a principal. Isso <b>não afeta</b> o tráfego que ele repassa. Por isso, o que vale é o RTT dos saltos depois dele.</p>
<p><b>4. A volta pode seguir outro caminho.</b> O traceroute mostra <b>só a ida</b>. A resposta pode voltar por roteadores completamente diferentes, que o traceroute não mostra.</p>
<p>Na Aula 1.6 vimos que a disponibilidade é um pilar da segurança e que firewalls protegem a rede. Aqui está o outro lado da moeda: esses mesmos firewalls tornam os testes menos óbvios. O bom técnico sabe disso e confirma pelo serviço.</p>
<div class="quadro"><b>Para levar desta parte:</b> ping sem resposta ≠ fora do ar (teste a porta); * * * com saltos seguintes respondendo ≠ perda; salto do meio lento = baixa prioridade do ICMP; o traceroute mostra só a ida.</div>`},
{t:"Lendo um traceroute",html:`
<p>Vamos aplicar tudo isso a um traceroute de exemplo. Este é o <b>Exemplo 1.8.2</b> da aula — com endereços de documentação e valores ilustrativos. No leitor da animação, clique em cada linha enquanto acompanha a explicação.</p>
<p>Cada linha é um salto. Os três números são três medidas de RTT até aquele roteador, e o endereço no fim é o roteador que respondeu.</p>
<p><b>Salto 1 (1 ms, 10.1.1.1):</b> o gateway local — o roteador da sua rede. RTT baixíssimo, como esperado.</p>
<p><b>Salto 2 (cerca de 8 ms, 198.51.100.1):</b> a saída para o provedor.</p>
<p><b>Salto 3 (cerca de 45 ms, 198.51.100.9):</b> um aumento de cerca de <b>37 ms</b> em relação ao salto anterior. É o <b>trecho longo</b> do caminho. Dá para estimar a distância com a propagação da Aula 1.5. O RTT é ida e volta, então a ida é metade: 37 ÷ 2 = 18,5 ms. Na fibra, o sinal anda a cerca de 2 × 10⁸ m/s. Logo: 0,0185 s × 2 × 10⁸ m/s ≈ <b>3.700 km</b>. Mas atenção: isso é um <b>limite superior</b>, porque parte do aumento pode ser fila, e não distância. Use a calculadora da página para treinar com outros valores.</p>
<p><b>Salto 4 (<code>* * *</code>):</b> não responde. Mas os saltos 5 e 6 respondem, então <b>não há perda</b> no caminho. Esse roteador só não responde ao ICMP.</p>
<p><b>Salto 5 (120, 48 e 47 ms):</b> a primeira medida, de 120 ms, é <b>isolada</b>; as outras estão em 48 ms. Isso indica <b>baixa prioridade do ICMP</b> naquele roteador, e não um problema.</p>
<p><b>Salto 6 (cerca de 47 ms):</b> o destino responde com o mesmo RTT do salto 5, confirmando que o caminho está bom.</p>
<p>Agora, um exercício de pensamento: um colega olha esse traceroute e diz “o salto 4 está perdendo pacotes e o salto 5 tem 120 ms de atraso”. Você já consegue responder às duas afirmações — e é exatamente o exercício 16 do módulo.</p>
<div class="quadro"><b>Para levar desta parte:</b> procure o maior aumento de RTT (distância máxima ≈ aumento ÷ 2 × 2 × 10⁸ m/s); * * * com saltos seguintes respondendo não é perda; uma medida isolada alta é baixa prioridade do ICMP.</div>`},
{t:"Abordagem por sintoma",html:`
<p>Lembra das cinco abordagens? Agora vamos ver como escolher entre elas a partir do <b>sintoma</b> que o usuário relata. A aula traz quatro casos típicos.</p>
<p><b>“Nada funciona” num andar.</b> Muitos usuários afetados ao mesmo tempo: <b>de baixo para cima</b>. Primeiro teste: os LEDs do switch e o <code>show interfaces status</code>.</p>
<p><b>“Só o sistema X não abre.”</b> Um só serviço, o resto funciona: <b>de cima para baixo</b>. Primeiro teste: acessar o X por IP e por nome, e testar a porta do serviço.</p>
<p><b>“Funciona por IP, não por nome.”</b> O sintoma já aponta a camada: vá <b>direto ao DNS</b>, com <code>nslookup &lt;nome&gt;</code>. Se o acesso por IP funciona, a rede, a rota e o servidor estão bons.</p>
<p><b>“Está lento.”</b> Sem pista clara: <b>dividir ao meio, com medição</b>. Primeiro teste: <code>ping</code> (RTT e perda) e um teste de vazão até o ponto suspeito. Lembre-se da Aula 1.5: lentidão pode ser propagação, fila ou gargalo.</p>
<p>Agora o <b>Exemplo 1.8.1</b>, “Funciona por IP, não por nome”, resolvido de cima para baixo:</p>
<ol><li>Abrir <code>http://intranet.lab.example</code> → erro “servidor não encontrado” → <b>sintoma confirmado</b>.</li>
<li>Abrir pelo IP, <code>http://10.1.1.50</code> → a página abre → <b>rede e servidor estão bons</b>.</li>
<li><code>nslookup intranet.lab.example</code> → “Non-existent domain” → <b>falha na resolução de nomes</b>.</li>
<li><code>ipconfig /all</code> → DNS configurado: 8.8.8.8 → o PC usa um <b>DNS público, que não conhece o domínio interno</b>.</li>
<li>Correção: entregar o DNS interno pelo DHCP; <code>ipconfig /renew</code> → o <code>nslookup</code> responde 10.1.1.50 → <b>resolvido e verificado</b>.</li></ol>
<p>Repare no ciclo inteiro ali dentro: definir (passo 1), coletar e testar hipóteses uma de cada vez (passos 2 a 4), corrigir e verificar (passo 5). E o registro no chamado fecha o ciclo: a <b>causa</b> (escopo DHCP com DNS errado), a correção, a verificação e a <b>prevenção</b> (revisar os outros escopos). Resolva esse caso na animação, escolhendo cada teste.</p>
<div class="quadro"><b>Para levar desta parte:</b> andar inteiro → de baixo para cima; um sistema → de cima para baixo; IP sim, nome não → DNS; lento → dividir ao meio com medição.</div>`},
{t:"Erros comuns",html:`
<p>Para fechar a aula — e o Módulo 1 —, os três erros de interpretação que a aula destaca.</p>
<p><b>1. Mudar várias coisas ao mesmo tempo.</b> É a tentação de quem está com pressa: trocar o cabo, reiniciar o switch e mudar a configuração de uma vez. Se resolver, você não sabe o que resolveu — e não sabe o que documentar nem como prevenir. Se piorar, não sabe o que desfazer. Uma hipótese, um teste, um registro.</p>
<p><b>2. Não registrar os testes negativos.</b> Um teste negativo é aquele que mostra que algo <b>não</b> é o problema: “o cabo está bom”, “o DNS responde”. Parece perda de tempo anotar o que não deu em nada, mas saber o que <b>não</b> é o problema <b>economiza o tempo do próximo técnico</b>, que não precisa repetir os mesmos testes.</p>
<p><b>3. Concluir pelo ping</b> que o serviço está fora do ar — ou que está bom. Como vimos, o ICMP pode estar bloqueado, e o ping testa só a camada 3. Confirme pelo serviço.</p>
<p>E uma lembrança das aplicações profissionais da aula:</p>
<ul><li><b>Help desk (CCST):</b> roteiro de perguntas, chamado com evidências e escalonamento com as informações certas.</li>
<li><b>NOC:</b> a captura <code>.pcapng</code> anexada ao chamado permite a análise sem reproduzir o problema.</li>
<li><b>Datacenter e provedor:</b> o ping estendido com origem definida e df-bit verifica o MTU de um caminho novo.</li></ul>
<p>Recapitulando a aula:</p>
<ol><li>O ciclo: definir, coletar, hipóteses, testar uma de cada vez, corrigir, verificar, documentar.</li>
<li>A abordagem vem do sintoma.</li>
<li>Conheça os comandos do seu sistema e o ping estendido do IOS.</li>
<li>Ping e traceroute têm limites: confirme pelo serviço.</li>
<li>Capture, salve e registre: evidência é o que torna o trabalho verificável.</li></ol>
<p>Com isso, você tem as bases do Módulo 1: o que é uma rede, as camadas, o meio físico, a comutação, o desempenho, a segurança, a CLI e o método. Daqui em diante, todo laboratório vai usar este método. Agora resolva os chamados da simulação e faça a atividade prática com o seu computador.</p>
<div class="quadro"><b>Para levar desta parte:</b> uma mudança por vez; registre também os testes negativos; não conclua nada só pelo ping.</div>`}];
