/* Aula do professor — Aula 10.1. Uma seção por slide. Base: Aula 10.1 da cópia de revisão (v2_revisao/modulo-10.md), com o lote L10a,
   e a Parte A do Lab 10.1 executada num Windows 11 (Python 3.14.7, curl 8.23.0, 127.0.0.1, em 17/12/2026).
   Fontes conferidas em 17/12/2026 (texto literal): RFC 9110 (seções 9.1, 9.3.2 e 15), RFC 9112 (seções 3.2, 4 e 9.3), RFC 8297 (103) e RFC 6585 (429). */
window.AULA=[
{t:"Quem fala com quem",html:`<p>Toda aplicação de rede tem programas em pontas diferentes que trocam mensagens. A forma de organizar essa conversa é a <b>arquitetura</b>:</p>
<ul><li><b>Cliente-servidor:</b> o servidor tem endereço conhecido e fica sempre ligado; os clientes pedem e o servidor responde. Os clientes não falam entre si. Exemplos: a web, o e-mail.</li>
<li><b>P2P</b> (<i>peer-to-peer</i>, par a par): os próprios usuários trocam dados diretamente. Cada par que entra traz capacidade nova, mas a gestão é mais difícil. É assunto da aula 10.2.</li></ul>
<p>Cada aplicação também tem <b>requisitos</b>: quanta perda tolera, quanta vazão precisa e quão crítico é o tempo. Um arquivo não pode perder nada, mas pode demorar; uma chamada de voz tolera um pouco de perda, mas não pode atrasar centenas de milissegundos. Por isso a web usa TCP (ou QUIC) e a voz usa UDP com RTP (<i>Real-time Transport Protocol</i>, protocolo de transporte em tempo real).</p>
<p>O transporte da Internet não garante vazão nem tempo (Módulo 9). Essas garantias dependem do projeto da rede: capacidade e QoS (<i>Quality of Service</i>, qualidade de serviço).</p>`},
{t:"A mensagem HTTP",html:`<p>O <b>HTTP</b> (<i>Hypertext Transfer Protocol</i>, protocolo de transferência de hipertexto) é o protocolo da web. O cliente envia uma <b>requisição</b> e o servidor devolve uma <b>resposta</b>. No HTTP/1.x, as duas são texto legível, linha por linha:</p>
<ul><li><b>Requisição:</b> a linha inicial (método, caminho e versão, por exemplo <span class="mono">GET / HTTP/1.1</span>), os cabeçalhos (um por linha, "nome: valor"), uma linha em branco e, se houver, o corpo.</li>
<li><b>Resposta:</b> a linha de estado (versão, código e frase, por exemplo <span class="mono">HTTP/1.0 200 OK</span>), os cabeçalhos, a linha em branco e o corpo.</li></ul>
<p>Os nomes dos cabeçalhos não diferenciam maiúsculas de minúsculas: o servidor do Python, no laboratório, mandou <span class="mono">Content-type</span>, e isso vale o mesmo que <span class="mono">Content-Type</span>.</p>
<p>Duas regras do HTTP/1.1 (RFC 9112): o cliente <b>deve</b> enviar o cabeçalho <span class="mono">Host</span> em toda requisição, e o servidor deve responder <b>400</b> a uma requisição HTTP/1.1 sem ele. É o <span class="mono">Host</span> que permite vários sites no mesmo endereço IP.</p>
<p>O HTTP é <b>sem estado</b>: o servidor não guarda nada de uma requisição para a outra. Os <i>cookies</i>, que criam essa memória, ficam para a aula 10.2.</p>`},
{t:"Métodos",html:`<p>O método diz o que o cliente quer fazer com o recurso:</p>
<ul><li><b>GET:</b> obter o recurso;</li>
<li><b>HEAD:</b> igual ao GET, mas o servidor <b>não envia o conteúdo</b>, só os cabeçalhos. Serve para conferir tamanho, tipo e data sem baixar nada;</li>
<li><b>POST:</b> enviar dados para o servidor processar, como um formulário;</li>
<li><b>PUT:</b> gravar o recurso no caminho indicado;</li>
<li><b>DELETE:</b> apagar o recurso.</li></ul>
<p><b>Método que o servidor não atende.</b> Pela RFC 9110, um método não reconhecido ou não implementado deve receber <b>501</b>. Já um método conhecido, mas não permitido para aquele recurso, deve receber <b>405</b>. No laboratório, o servidor simples do Python não implementa POST e respondeu <span class="mono">501 Unsupported method ('POST')</span>.</p>`},
{t:"Códigos de estado",html:`<p>O código de três dígitos resume o resultado. O primeiro dígito dá a <b>classe</b>:</p>
<ul><li><b>1xx, informativo:</b> resposta provisória; a final vem depois (por exemplo, <b>103 Early Hints</b>, RFC 8297);</li>
<li><b>2xx, sucesso:</b> <b>200 OK</b>;</li>
<li><b>3xx, redirecionamento:</b> <b>301</b> (mudou de endereço para sempre), <b>302</b> (temporariamente) e <b>304</b> (não modificado: a cópia que o cliente já tem continua valendo);</li>
<li><b>4xx, erro do cliente:</b> <b>400</b> (requisição inválida), <b>401</b> (falta autenticação válida), <b>403</b> (entendida, mas recusada), <b>404</b> (não encontrado), <b>405</b> (método não permitido) e <b>429</b> (requisições demais, RFC 6585);</li>
<li><b>5xx, erro do servidor:</b> <b>500</b> (erro interno), <b>501</b> (não implementado), <b>502</b> e <b>504</b> (o proxy recebeu resposta inválida, ou não recebeu a tempo, do servidor de trás) e <b>503</b> (indisponível no momento).</li></ul>
<p><b>O que vale é o número.</b> A frase depois dele é livre: o Python respondeu <span class="mono">404 File not found</span>, e não "Not Found". A RFC 9112 manda o cliente ignorar a frase, porque ela não é um canal confiável de informação.</p>`},
{t:"Um código prova que a rede funcionou",html:`<p>Esta é a regra prática mais útil do suporte: <b>qualquer código HTTP prova que a rede funcionou</b> até o servidor, ou até o proxy que respondeu. Para haver código, o nome resolveu, a conexão abriu, a requisição chegou e a resposta voltou.</p>
<p>Por isso, diante de um código, a pergunta muda de "a rede está fora?" para "quem respondeu e por quê?":</p>
<ul><li><b>4xx:</b> olhe o pedido: o caminho, as credenciais, as permissões;</li>
<li><b>500 e 501:</b> olhe a aplicação;</li>
<li><b>502 e 504:</b> quem respondeu foi um proxy ou balanceador; o problema está entre ele e o servidor de trás, dentro do datacenter, não na rede do usuário;</li>
<li><b>503:</b> sobrecarga ou manutenção.</li></ul>
<p>Sem código nenhum, o problema está antes: DNS, conexão, TLS (aulas 9.8 e 10.8).</p>`},
{t:"Conexões e versões",html:`<p>Uma página tem dezenas de objetos (HTML, imagens, scripts). As versões do HTTP mudaram a forma de buscá-los:</p>
<ul><li><b>HTTP/1.0:</b> uma conexão TCP por objeto. A conexão fecha depois de cada resposta, salvo se as duas pontas combinarem <i>keep-alive</i>.</li>
<li><b>HTTP/1.1:</b> conexões <b>persistentes</b> por padrão, mas uma requisição por vez em cada conexão. Os navegadores abrem até cerca de 6 conexões por servidor para pedir em paralelo.</li>
<li><b>HTTP/2:</b> uma conexão só, com vários <b>fluxos multiplexados</b> e compressão de cabeçalhos (o esquema de prioridades original foi abandonado na RFC 9113). Uma perda no TCP, porém, ainda trava todos os fluxos.</li>
<li><b>HTTP/3:</b> sobre QUIC, que roda em UDP e tem fluxos independentes. A perda de um fluxo não trava os outros (aula 9.7).</li></ul>
<p>No laboratório, o <span class="mono">curl</span> pediu em HTTP/1.1, o Python respondeu em HTTP/1.0, e o <span class="mono">curl</span> avisou que a conexão fecharia depois do corpo. Cada requisição seguinte abriu uma conexão nova, com outra porta de origem.</p>
<p><b>Server push</b>, a promessa do HTTP/2 de enviar objetos antes do pedido, foi abandonada pelos navegadores (o Chrome removeu o suporte em 2022). Hoje se usa a resposta <b>103 Early Hints</b> e o cabeçalho <span class="mono">Link: rel=preload</span>.</p>`},
{t:"HTTPS e o que se vê sem a chave",html:`<p>O <b>HTTPS</b> é o HTTP dentro do <b>TLS</b> (<i>Transport Layer Security</i>, segurança da camada de transporte; detalhes no Módulo 12). O TLS acrescenta sigilo, integridade e autenticação do servidor, ao custo de idas e voltas:</p>
<ul><li><b>TLS 1.3:</b> 1 RTT de handshake depois do TCP;</li>
<li><b>TLS 1.2:</b> 2 RTTs;</li>
<li><b>QUIC:</b> transporte e TLS 1.3 juntos em <b>1 RTT</b>, ou 0 RTT ao retomar uma sessão.</li></ul>
<p><b>Sem a chave, numa captura de HTTPS, o operador vê:</b> endereços, portas, tamanhos, tempos e, em geral, o nome do servidor no campo <b>SNI</b> (<i>Server Name Indication</i>, indicação do nome do servidor) do handshake. O ECH (<i>Encrypted Client Hello</i>, RFC 9849) pode esconder esse nome quando as duas pontas o usam. <b>Não vê</b> o caminho, os cabeçalhos, os códigos nem o conteúdo.</p>
<p>Com isso, os diagnósticos de rede continuam possíveis: RTT, perdas, reinícios e janelas (aula 9.8).</p>`},
{t:"Contando idas e voltas",html:`<p>Com objetos pequenos, o tempo de uma página é dominado pelo <b>RTT</b> (<i>round-trip time</i>, tempo de ida e volta), não pela banda. O modelo simplificado do curso conta assim:</p>
<ul><li>cada conexão nova custa o handshake: 1 RTT de TCP, mais 1 de TLS 1.3 (ou 2 de TLS 1.2); com QUIC, 1 RTT ao todo;</li>
<li>cada requisição custa 1 RTT;</li>
<li>a consulta DNS, quando o servidor local já tem a resposta na cache, custa mais 1 RTT.</li></ul>
<p>Para a página base com 10 objetos e RTT de 50 ms (Exemplos 10.1.1 e 10.1.2):</p>
<ul><li>não persistente, em série: 22 RTTs, 1.100 ms;</li>
<li>persistente, uma requisição por vez: 12 RTTs, 600 ms;</li>
<li>HTTP/2 multiplexado: 3 RTTs, 150 ms; com DNS e TLS 1.3, 5 RTTs, 250 ms;</li>
<li>HTTP/3: 4 RTTs, 200 ms.</li></ul>
<p>Cada RTT economizado vale 50 ms aqui e 150 ms num acesso intercontinental.</p>`},
{t:"Na profissão e erros comuns",html:`<ul><li><b>Suporte:</b> as ferramentas de desenvolvedor do navegador (aba Rede) mostram, por objeto, os tempos de DNS, conexão, TLS, espera e download, e a coluna "Protocolo" (<span class="mono">http/1.1</span>, <span class="mono">h2</span>, <span class="mono">h3</span>).</li>
<li><b>Projeto:</b> uma aplicação interna usada por filiais distantes ganha mais com HTTP/2 ou HTTP/3 e com menos objetos do que com mais banda.</li>
<li><b>Operação:</b> "o ping responde, a porta abre, mas o site dá erro" aponta para a aplicação. Uma captura, ou o <span class="mono">curl -v</span>, confirma se a resposta HTTP chegou.</li></ul>
<p><b>Erros comuns:</b></p>
<ul><li><b>"Página lenta é falta de banda."</b> Com RTT alto e objetos pequenos, quem manda são as idas e voltas.</li>
<li><b>"Erro 502 é problema na rede do usuário."</b> Quem respondeu foi um proxy do datacenter.</li>
<li><b>"HTTPS impede qualquer diagnóstico."</b> Impede ler o conteúdo; o transporte continua visível.</li></ul>`}
];
