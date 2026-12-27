/* Aula do professor — Aula 12.3. Uma seção por slide. Base: Aula 12.3 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12c.
   Fontes lidas em 18/12/2026: RFC 9846 (TLS 1.3, substitui a 8446), RFC 9849 (ECH), RFC 8996, RFC 9525, RFC 4251;
   CA/Browser Forum (SC-081 e Baseline Requirements); notas do OpenSSH 9.0; manual do curl; guia de SCP da Cisco.
   Certificados, erros do curl, tempos e known_hosts testados neste PC em 18/12/2026. */
window.AULA=[
{t:"O cadeado promete pouco",html:`<p>O cadeado do navegador promete três coisas: ninguém lê, ninguém altera, e você fala com o <b>nome</b> que está na barra de endereço.</p>
<p>Ele <b>não</b> promete que o dono do site seja honesto. Um golpista registra um nome parecido e também consegue um certificado válido.</p>
<p>O <b>TLS</b> protege a web. O <b>SSH</b> protege o terminal do roteador. Os dois usam as peças da aula passada: um segredo novo por sessão, uma assinatura para provar a identidade e uma cifra que confere cada pedaço.</p>
<p>A diferença está em <b>como</b> cada um prova a identidade.</p>`},
{t:"Um aperto de mão",html:`<p>Acompanhe o começo de uma conexão TLS:</p>
<ol><li>o cliente diz o que aceita e o <b>nome</b> do site que procura;</li><li>o servidor escolhe e manda a sua parte do segredo;</li><li>ele mostra o certificado e <b>assina</b> a conversa, provando que tem a chave privada;</li><li>os dois conferem se viram a mesma conversa.</li></ol>
<p>O último passo é o mais esperto. Se alguém no meio trocou uma palavra para forçar uma cifra fraca, as duas versões não batem, e a conexão cai.</p>`},
{t:"Por que o 1.3 é melhor",html:`<p>O TLS 1.3 jogou fora o que era perigoso. Ficaram só cifras que conferem a integridade e só trocas com segredo novo por sessão.</p>
<p>E ficou mais rápido: uma ida e volta no lugar de duas. Neste PC, o aperto de mão levou uns 32 milissegundos no 1.3 e uns 55 no 1.2, no mesmo site.</p>
<p>Também ficou mais discreto: o certificado passa cifrado.</p>
<p>As versões 1.0 e 1.1 estão proibidas. Se a tela de um switch antigo só fala TLS 1.0, o problema é o switch, e não o navegador.</p>`},
{t:"O que ainda dá para ver",html:`<p>Mesmo com TLS 1.3, quem está no caminho vê os endereços, os horários, os tamanhos e, quase sempre, o <b>nome do site</b>. Esse nome se chama <b>SNI</b> e vai em claro, porque o servidor precisa saber qual certificado mostrar.</p>
<p>Por isso, o filtro da empresa bloqueia um site sem ler a página.</p>
<p>Em 2026, saiu o padrão que cifra também esse pedido, o <b>ECH</b>. Com ele, o observador vê só o nome público do provedor. Os filtros por nome perdem essa informação.</p>`},
{t:"Quatro defeitos de certificado",html:`<p>Um certificado é um crachá. Diante de um erro, pergunte:</p>
<ul><li>está <b>na validade</b>?</li><li>o <b>nome</b> é o que eu digitei?</li><li>quem <b>emitiu</b> é conhecido?</li><li>a <b>cadeia</b> até o emissor veio completa?</li></ul>
<p>Confira antes o seu próprio relógio: um computador no ano errado acha todos os crachás vencidos.</p>
<p>O quarto defeito engana. No teste deste PC, um site com cadeia incompleta abriu normalmente, porque o Windows achou sozinho a peça que faltava. Em outro aparelho, o mesmo site pode falhar.</p>`},
{t:"Um crachá de 47 dias",html:`<p>Certificados públicos já duraram anos. O limite vem caindo: 200 dias desde março de 2026, 100 dias em março de 2027 e <b>47 dias</b> em março de 2029.</p>
<p>Com 47 dias, são umas oito renovações por ano, para <b>cada</b> serviço. Ninguém faz isso na mão sem esquecer uma.</p>
<p>A saída é automatizar: o protocolo <b>ACME</b> pede, prova o domínio e instala. E monitorar, porque a automação também quebra.</p>
<p>Os certificados da autoridade interna da empresa não seguem esse prazo, mas a boa prática é a mesma.</p>`},
{t:"O SSH confia na primeira vez",html:`<p>O SSH normalmente não tem um cartório. Na primeira conexão, ele mostra a <b>impressão digital</b> da chave do servidor e pergunta: é esse mesmo?</p>
<p>Quase todo mundo digita "yes" sem olhar. É aí que mora o risco.</p>
<p>Daí em diante, ele lembra. Se a chave mudar, vem um aviso enorme. Pode ser só um roteador trocado, ou pode ser alguém no meio.</p>
<p>A regra é simples: confira por <b>outro caminho</b>, como um cabo ligado direto ao equipamento. Apagar o aviso sem conferir é tirar a bateria do detector de fumaça.</p>`},
{t:"Levar o arquivo com segurança",html:`<p>A configuração de um roteador tem hashes de senhas, chaves e o mapa da rede. Mandá-la por TFTP é enviar tudo isso num cartão-postal.</p>
<p>Dentro do SSH, há dois jeitos: o <b>SCP</b>, que só copia, e o <b>SFTP</b>, que também lista, renomeia e apaga. Não confunda com <b>FTPS</b>, que é o FTP antigo com TLS.</p>
<p>Uma pegadinha: desde a versão 9.0, o comando <code>scp</code> do OpenSSH fala SFTP por dentro. Diante de um equipamento antigo, use <code>scp -O</code>.</p>
<p>Outra: nem todo IOS tem cópia por <code>sftp:</code>. O do nosso laboratório não tinha.</p>`},
{t:"Conferir antes de reiniciar",html:`<p>A imagem chegou ao roteador. <b>Não reinicie ainda.</b> Rode o <code>verify</code> e compare o resumo com o do site do fabricante.</p>
<p>Prefira <b>SHA-512</b>, se a sua versão oferecer. O MD5 ainda flagra uma cópia corrompida, mas não é uma boa defesa contra quem altera o arquivo de propósito.</p>
<p>Leve três hábitos:</p>
<ul><li>não ensine a equipe a clicar em "continuar mesmo assim";</li><li>não aceite uma chave nova sem conferir;</li><li>não faça backup por um protocolo sem cifra.</li></ul>
<p>Os três nascem da pressa. E os três são portas abertas.</p>`}
];
