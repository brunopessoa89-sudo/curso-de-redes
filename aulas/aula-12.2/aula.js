/* Aula do professor — Aula 12.2. Uma seção por slide. Base: Aula 12.2 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12b.
   Fontes lidas em 18/12/2026 (trechos literais): RFC 5116 (AEAD), RFC 2104 (HMAC), RFC 8017 (RSA), RFC 3526 (grupo 14), RFC 6151 (MD5);
   NIST: retirada do SHA-1 e do 3DES, padrões pós-quânticos de 2024 e suas perguntas frequentes; manual do ssh-keygen (OpenBSD).
   Hash, HMAC e assinatura testados neste PC em 18/12/2026, com chave descartável. */
window.AULA=[
{t:"Quatro perguntas",html:`<p>Criptografia assusta pelos nomes. Então, esqueça os nomes por um minuto. Uma mensagem protegida responde a quatro perguntas:</p>
<ol><li><b>Alguém mais leu?</b> Sigilo;</li><li><b>Alguém mexeu?</b> Integridade;</li><li><b>Quem mandou?</b> Autenticidade;</li><li><b>É de agora ou é gravação?</b> Frescor.</li></ol>
<p>Cada ferramenta responde a algumas, e nenhuma responde a todas. O erro clássico é usar a ferramenta da primeira pergunta e achar que ela respondeu às outras três.</p>`},
{t:"Um cadeado, duas chaves iguais",html:`<p>Na cifra <b>simétrica</b>, a chave que fecha é a que abre. É rápida: protege o vídeo, o arquivo, a VPN. A de hoje se chama <b>AES</b>.</p>
<p>O DES já foi padrão e caiu: a chave é curta demais. O 3DES, seu remendo, foi retirado pelo NIST: desde 2024, não serve para proteger dados novos.</p>
<p>Ninguém sério ataca a AES na força bruta. Ataca a <b>chave</b>: escrita num script, enviada por e-mail, igual à senha do Wi-Fi.</p>
<p>E sobra um problema: como entregar a chave a quem está longe, sem que ninguém a veja?</p>`},
{t:"Cifrar do jeito errado",html:`<p>A AES trabalha em blocos de 16 bytes. Se você cifra cada bloco sozinho, blocos iguais saem iguais. É o modo <b>ECB</b>. O conteúdo some, mas o <b>desenho</b> fica.</p>
<p>Veja na ferramenta "O desenho que vaza": a letra continua lá, com AES de verdade.</p>
<p>O modo <b>CBC</b> mistura cada bloco com o anterior, e o desenho desaparece. Mas ele não avisa se alguém mexeu.</p>
<p>O <b>GCM</b> faz as duas coisas: esconde e confere. Exige um cuidado: o número usado em cada mensagem, o <b>nonce</b>, nunca se repete com a mesma chave. Se repetir, a proteção contra alteração desmorona.</p>`},
{t:"Combinar um segredo em público",html:`<p>Parece mágica: duas pessoas conversam em voz alta, todos ouvem, e no fim só elas sabem um número.</p>
<p>É o <b>Diffie-Hellman</b>. Pense em tintas. Os dois partem da mesma cor pública. Cada um mistura a sua cor secreta e mostra o resultado. Depois, cada um acrescenta a própria cor ao que recebeu. Os dois chegam à <b>mesma cor</b>.</p>
<p>Quem assistiu viu só as misturas, e separar tintas é muito difícil.</p>
<p>Há um buraco: você combinou um segredo com <b>quem?</b> Se havia alguém no meio, combinou com ele. O Diffie-Hellman não confere identidade.</p>`},
{t:"Um par de chaves",html:`<p>Na chave pública, cada um tem duas: uma para <b>divulgar</b> e outra para <b>guardar</b>.</p>
<p>No RSA, há dois usos:</p>
<ul><li><b>sigilo:</b> você usa a chave pública de quem vai receber, e só essa pessoa abre;</li><li><b>assinatura:</b> você usa a sua chave privada, e qualquer um confere com a pública.</li></ul>
<p>Cuidado com a frase "o que uma fecha, a outra abre". Ela descreve o RSA. Outros sistemas de chave pública só assinam, e o Diffie-Hellman só combina segredos.</p>
<p>E nunca use a conta da aula em produção: o RSA de verdade exige um preenchimento especial (OAEP ou PSS). Sem ele, é quebrável.</p>`},
{t:"A impressão digital do arquivo",html:`<p>O <b>hash</b> transforma qualquer arquivo num resumo de tamanho fixo. Troque um "1" por um "9", e o resumo muda por inteiro.</p>
<p>Serve para descobrir se o arquivo baixado chegou inteiro. Mas pense como atacante: se eu troco o arquivo <b>e</b> o hash da mesma página, você não percebe nada.</p>
<p>O hash precisa vir de um lugar confiável, ou precisa de um <b>segredo</b> junto.</p>
<p>Aposente os antigos: o MD5 já permite criar dois arquivos com o mesmo resumo em minutos, e o NIST manda abandonar o SHA-1 até o fim de 2030. Use <b>SHA-256</b>.</p>`},
{t:"Selo ou assinatura?",html:`<p>O <b>HMAC</b> é um hash com segredo. Só quem tem o segredo faz ou confere o selo. É rápido e protege cada pacote de uma VPN.</p>
<p>Mas há uma limitação: se nós dois temos o segredo, <b>qualquer um dos dois</b> pode ter feito o selo. Diante de um juiz, não prova nada.</p>
<p>A <b>assinatura digital</b> resolve: só você tem a chave privada. Por isso, ela está nos certificados e nas atualizações de programas.</p>
<p>No teste com o <code>ssh-keygen</code>, neste PC, bastou trocar 100 por 900 reais, e a verificação falhou.</p>`},
{t:"A gravação perfeita",html:`<p>O atacante não consegue ler a sua resposta cifrada. Tudo bem: ele <b>grava</b> e repete amanhã. Cifrada ou não, ela abre a porta.</p>
<p>A defesa é um desafio novo a cada vez. "Responda a este número, que nunca usei." A gravação de ontem responde ao número de ontem.</p>
<p>O número se chama <b>nonce</b>: usado uma vez só. Você já viu isso no handshake do Wi-Fi.</p>
<p>O <b>sigilo futuro</b> tem a mesma alma: um segredo novo em cada sessão, apagado depois. Quem roubar a chave do servidor no ano que vem não abre as conversas de hoje.</p>`},
{t:"O que escolher hoje",html:`<p>Numa VPN, num SSH ou num servidor, você não inventa: escolhe numa lista. Guarde:</p>
<ul><li><b>cifra:</b> AES-GCM, de 128 ou 256 bits;</li><li><b>hash:</b> SHA-256 ou maior;</li><li><b>troca de chaves:</b> grupo de 2048 bits ou mais, ou curva elíptica;</li><li><b>fora:</b> DES, 3DES, MD5 e SHA-1.</li></ul>
<p>E o computador quântico? Ele ameaça o RSA, o Diffie-Hellman e as curvas. A AES, não: o NIST considera que até a de 128 bits segue segura por décadas. Os substitutos já existem, como o <b>ML-KEM</b>.</p>
<p>Seu dever de casa é saber <b>onde</b> a empresa usa cada um. Não se troca o que não se encontra.</p>`}
];
