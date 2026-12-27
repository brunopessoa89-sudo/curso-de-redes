/* Aula do professor — Aula 2.6. Uma seção por slide. Conteúdo baseado só na Aula 2.6 do curso v2.
   Colisões e half/full (Aula 2.2), FCS/CRC (Aula 2.1), runts e giants (Aula 2.3) e LEDs (Aula 1.3) só são retomados. */
window.AULA=[
{t:"“Lenta só para este usuário”",html:`
<p>Você já sabe como o switch escolhe a porta de cada quadro. Agora vamos olhar para a própria porta. Uma reclamação clássica do suporte, “a rede está lenta só para este usuário”, muitas vezes termina numa porta com <b>duplex errado</b> ou <b>cabo ruim</b>.</p>
<p>A boa notícia é que a interface conta o que está acontecendo. Os contadores de erro são a evidência objetiva de um problema físico ou de configuração. Sem eles, a investigação vira troca de peças por tentativa.</p>
<p>Ao final, você vai conseguir explicar a autonegociação e o que acontece quando ela falha, configurar e verificar velocidade, duplex e descrição de uma porta, interpretar os contadores de erro e diagnosticar a incompatibilidade de duplex olhando as duas pontas.</p>`},
{t:"Autonegociação",html:`
<p>Num enlace de par trançado, as duas pontas trocam pulsos com as suas capacidades e escolhem a <b>maior velocidade comum</b> e o <b>full-duplex</b>, se ambas suportam. No 1000BASE-T e acima, a autonegociação é <b>obrigatória</b> pela norma.</p>
<p>O problema aparece quando <b>só um lado negocia</b>. Imagine um lado fixo em <code>speed 100</code> e <code>duplex full</code>, e o outro em automático:</p>
<ul><li>o lado automático <b>detecta a velocidade</b> pelo próprio sinal;</li>
<li>mas <b>não consegue saber o duplex</b> e, pela norma, assume <b>half-duplex</b>;</li>
<li>resultado: um lado em full, o outro em half. É o <b>duplex incompatível</b>.</li></ul>
<p>Daí a regra prática, que vale decorar: <b>automático nas duas pontas, ou fixo e igual nas duas</b>.</p>`},
{t:"Configurar e verificar",html:`
<p>Configurar uma porta é curto:</p>
<pre>SW1(config)# interface fa0/1
SW1(config-if)# description PC-RECEPCAO
SW1(config-if)# speed auto
SW1(config-if)# duplex auto</pre>
<p>A <code>description</code> parece detalhe, mas é ela que aparece na coluna Name das saídas e diz o que está ligado ali.</p>
<p>Para verificar, três comandos:</p>
<ul><li><code>show interfaces status</code>: uma linha por porta, com estado, VLAN, duplex e velocidade. O prefixo <b><code>a-</code></b> (como <code>a-full</code> e <code>a-100</code>) indica valor <b>negociado</b>; sem ele, o valor foi fixado.</li>
<li><code>show interfaces fa0/1</code>: o detalhe da porta, com os contadores.</li>
<li><code>show interfaces counters errors</code>: só os contadores de erro, de todas as portas.</li></ul>`},
{t:"Estados e LEDs",html:`
<p>A coluna Status de <code>show interfaces status</code> tem quatro valores importantes:</p>
<ul><li><b>connected:</b> enlace ativo.</li>
<li><b>notconnect:</b> sem enlace. Cabo desligado, equipamento remoto desligado ou cabo com defeito.</li>
<li><b>disabled:</b> a porta foi desligada com <code>shutdown</code>.</li>
<li><b>err-disabled:</b> a porta foi desligada <b>pelo próprio switch</b> por uma violação, como segurança de porta, BPDU (<i>Bridge Protocol Data Unit</i>, a mensagem do STP) guard ou detecção de laço (Módulos 3 e 12).</li></ul>
<p>Repare na diferença entre os dois últimos: em disabled, uma pessoa desligou; em err-disabled, o switch se protegeu.</p>
<p>E os LEDs? Como vimos na aula 1.3, cores e piscar variam de modelo para modelo. Numa porta suspeita, o estado na CLI é a leitura que vale.</p>`},
{t:"Os contadores de erro",html:`
<p>Cada contador aponta para uma família de causas:</p>
<ul><li><b>CRC:</b> quadros com FCS errado. Cabo, conector, transceptor, interferência ou o lado full de um duplex incompatível.</li>
<li><b>Runts:</b> quadros menores que 64 B. Colisões ou duplex incompatível.</li>
<li><b>Giants:</b> quadros maiores que o máximo. MTU ou jumbo frames diferentes entre as pontas.</li>
<li><b>Input errors:</b> a soma dos erros de entrada. Olhe os contadores específicos para saber a causa.</li>
<li><b>Collisions:</b> normais só em half-duplex.</li>
<li><b>Late collision:</b> colisões depois de 64 bytes. Lado half de um duplex incompatível, ou cabo longo demais.</li>
<li><b>Output drops:</b> quadros descartados na fila de saída. É congestionamento: a porta não dá conta (Módulo 6). Não é erro físico.</li>
<li><b>Interface resets:</b> a interface foi reiniciada. Enlace instável, problemas de keepalive.</li></ul>`},
{t:"A assinatura do duplex incompatível",html:`
<p>Este é o diagnóstico mais elegante da aula, porque cada ponta conta um sintoma diferente:</p>
<ul><li>O lado em <b>half-duplex</b> escuta antes de transmitir e vê o outro lado transmitindo ao mesmo tempo. Ele conta <b>colisões e colisões tardias</b>.</li>
<li>O lado em <b>full-duplex</b> não escuta nada: transmite quando quer e recebe quadros que o outro interrompeu no meio. Ele conta <b>CRC e runts</b>.</li></ul>
<p>O enlace <b>funciona</b>, mas lento, e piora com carga. Por isso o problema passa despercebido por muito tempo.</p>
<p>Há ainda uma ajuda: o CDP denuncia o problema com mensagens no log como <code>%CDP-4-DUPLEX_MISMATCH</code> (aula 2.7).</p>`},
{t:"Limpar e observar",html:`
<p>Os contadores acumulam desde o último reinício ou a última limpeza. Um número alto pode ser de um problema que já acabou. Para saber se o problema está <b>ativo</b>:</p>
<ol><li>registre os valores;</li><li>rode <code>clear counters fa0/1</code>;</li><li>observe por alguns minutos com carga;</li><li>compare.</li></ol>
<p>Três erros de interpretação aparecem sempre:</p>
<ul><li><b>“Fixar 100/full no switch melhora a estabilidade.”</b> Se o outro lado estiver em automático, cria exatamente o problema que se queria evitar.</li>
<li><b>“Output drops são erros do cabo.”</b> São descartes por fila cheia: um problema de capacidade.</li>
<li><b>“O contador tem 5.000 erros, então o problema é grave.”</b> Depende do período e da tendência. Limpe e observe.</li></ul>`},
{t:"Exemplo 2.6.1: lendo o show interfaces status",html:`
<p>Leia porta a porta:</p>
<ul><li><b>Fa0/1</b> (<code>a-full a-100</code>): negociou 100 Mb/s em full-duplex. Normal.</li>
<li><b>Fa0/2</b> (<code>half 100</code>, sem o prefixo): fixada em 100/half. Se a impressora estiver em automático, ela detecta 100 Mb/s e assume half: as duas pontas ficam iguais, mas sem full-duplex. Se a impressora estiver fixada em full, há incompatibilidade. A lição: <b>verifique o outro lado</b>.</li>
<li><b>Fa0/3</b> (<code>notconnect</code>): sem enlace.</li>
<li><b>Fa0/4</b> (<code>err-disabled</code>): desligada pelo switch por violação. <code>show interfaces status err-disabled</code> e o log mostram o motivo.</li>
<li><b>Gi0/1</b> (<code>trunk a-full a-1000</code>): o uplink, em trunk (Módulo 3), a 1 Gb/s.</li></ul>`},
{t:"Exemplo 2.6.2 e campo",html:`
<p>Duas pontas do mesmo enlace, Fa0/24 de SW1 e Fa0/24 de SW2:</p>
<ul><li><b>SW1</b>, em full-duplex: 845 runts, 1532 CRC, 2377 input errors e nenhuma colisão.</li>
<li><b>SW2</b>, em half-duplex: nenhum erro de entrada, 1250 colisões e 312 colisões tardias.</li></ul>
<p><b>Diagnóstico:</b> CRC e runts no lado full; colisões tardias no lado half. É a assinatura da incompatibilidade de duplex.</p>
<p><b>Correção:</b> deixar as duas pontas em <code>speed auto</code> e <code>duplex auto</code> (ou fixar as duas iguais). Depois, <code>clear counters</code> nas duas e observar com carga: os contadores devem ficar parados.</p>
<p>No trabalho:</p>
<ul><li><b>Suporte:</b> diante de “rede lenta” de um único usuário, o primeiro passo é <code>show interfaces status</code> na porta dele. Uma velocidade negociada abaixo do esperado (10 ou 100 em vez de 1000) é uma pista: o limite pode ser do cabo, da placa ou do próprio equipamento, se ele só vai até 100 Mb/s. Confira o que cada ponta suporta.</li>
<li><b>NOC:</b> o monitoramento coleta os contadores por SNMP (<i>Simple Network Management Protocol</i>, protocolo simples de gerência de rede; Módulo 10) e alarma pela <b>taxa de crescimento</b>, não pelo valor absoluto.</li>
<li><b>Campo:</b> antes de trocar um equipamento, peça o <code>show interfaces</code> das duas pontas. A comparação costuma apontar o lado com problema.</li></ul>`}];
