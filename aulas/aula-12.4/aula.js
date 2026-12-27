/* Aula do professor — Aula 12.4. Uma seção por slide. Base: Aula 12.4 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12d.
   Fontes conferidas em 18/12/2026: Cisco (guias de AAA e de Login Enhancements), RFC 8907 e RFC 9887 (TACACS+), blastradius.fail;
   por resumo de busca: NSA (tipos de senha), Cisco 200606 (aaa new-model e console) e recuperação de senha.
   Comportamento em laboratório: ficha do Lab 12.1 (Packet Tracer 9.0.1 e EVE-NG). */
window.AULA=[
{t:"A chave da casa inteira",html:`<p>Um computador invadido é um quarto arrombado. Um <b>roteador</b> invadido é a chave da casa: quem manda nele desvia o tráfego, desliga filiais e apaga as pistas.</p>
<p>Por isso, o acesso ao equipamento tem quatro trancas:</p>
<ol><li><b>de onde</b> se pode chegar;</li><li><b>por qual caminho</b>: só SSH;</li><li><b>quem</b> é você: conta com o seu nome;</li><li><b>o que</b> você pode fazer, e o registro do que fez.</li></ol>
<p>Se uma falhar, as outras seguram.</p>`},
{t:"O número depois de secret",html:`<p>Na configuração, um número diz como a senha foi guardada.</p>
<ul><li><b>0:</b> está escrita ali.</li><li><b>7:</b> está disfarçada. O disfarce se desfaz em um instante.</li><li><b>5:</b> MD5. Envelheceu.</li><li><b>8 e 9:</b> os atuais.</li></ul>
<p>Qual dos dois? O 9 usa scrypt, que exige muita memória de quem tenta adivinhar. O 8 usa PBKDF2 com SHA-256, e é o que a NSA, agência de segurança dos Estados Unidos, recomenda, porque segue os padrões do NIST. Os dois são boas escolhas. O que não dá é ficar no 7.</p>`},
{t:"SSH, e só de casa",html:`<p>O SSH precisa de um par de chaves. O roteador dá a ele o próprio nome mais o domínio. Sem os dois, ele reclama.</p>
<p>Depois, nas linhas <b>vty</b>, que são as portas virtuais de entrada, três comandos: só SSH, só usuário cadastrado e só a partir da rede de gerência.</p>
<p>Cuidado com a porta dos fundos. Muita gente protege as linhas <b>0 a 4</b> e esquece as <b>5 a 15</b>, que muitos equipamentos têm. E a ACL de IPv4 não vale para quem chega por IPv6: ali se usa outra.</p>`},
{t:"O freio que também prende você",html:`<p>Três erros em um minuto, e o roteador para de aceitar logins por dois. Ótimo contra quem fica adivinhando senhas.</p>
<p>Mas pense como atacante: se eu errar três vezes a cada dois minutos, <b>você</b> também não entra. O freio virou arma.</p>
<p>A saída é uma lista de exceção: <code>login quiet-mode access-class</code>. Durante o silêncio, só a rede de gerência continua entrando.</p>
<p>Sem essa lista, sobra a <b>console</b>.</p>`},
{t:"Nem todos são nível 15",html:`<p>O IOS tem níveis de 0 a 15. No 1, você olha. No 15, você manda.</p>
<p>Entre eles, você inventa. O suporte precisa zerar contadores? Mova esse comando para o nível 5 e dê o nível 5 ao suporte. Quem está num nível faz tudo dos níveis abaixo.</p>
<p>O laboratório ensinou uma coisa: no Packet Tracer, o comando foi gravado pela metade e não funcionou. Sempre <b>entre com a conta</b> e teste, tanto o que deve poder quanto o que não deve.</p>`},
{t:"Três letras, três perguntas",html:`<p>Com 200 equipamentos, ninguém troca senhas um por um. Um servidor central responde às três letras do <b>AAA</b>:</p>
<ul><li><b>autenticação:</b> quem é você?</li><li><b>autorização:</b> o que pode fazer?</li><li><b>contabilização:</b> o que você fez?</li></ul>
<p>Para administrar equipamentos, use <b>TACACS+</b>, que autoriza comando por comando. Para deixar pessoas entrarem na rede, <b>RADIUS</b>.</p>
<p>Você vai ler que o TACACS+ "cifra tudo". A própria norma corrige: é só um <b>disfarce</b>, fraco para hoje. Desde 2025, existe a versão sobre TLS. Sem ela, use a rede de gerência.</p>`},
{t:"Não é não",html:`<p>A regra mais cobrada, e a que mais confunde: <code>group TACACS local</code>.</p>
<p>Muita gente lê: "se o TACACS+ recusar, tenta a senha local". <b>Errado.</b></p>
<p>Se o servidor <b>respondeu não</b>, acabou. O método seguinte só entra se o servidor <b>não respondeu</b>.</p>
<p>No laboratório, o mesmo usuário e a mesma senha: com o servidor desligado, entrou; com o servidor ligado, foi recusado. Pense num porteiro: se ele diz não, você não procura outro. Você só usa a sua chave se não houver porteiro.</p>`},
{t:"Como não se trancar para fora",html:`<p>O <code>aaa new-model</code> muda a regra das linhas no mesmo segundo. Eu mesmo já tranquei um roteador de laboratório assim. A ordem segura:</p>
<ol><li>crie um usuário local;</li><li>ligue o AAA;</li><li>escreva as listas, com <code>local</code> no fim;</li><li>teste numa <b>segunda janela</b>, sem fechar a primeira;</li><li>só então salve.</li></ol>
<p>E dê à console uma lista só dela, local. Ela não herda a proteção automática das outras linhas: configure e teste.</p>
<p>Não salvou e deu errado? Reiniciar desfaz tudo.</p>`},
{t:"Os vizinhos também se identificam",html:`<p>Até aqui, protegemos quem <b>administra</b>. Mas o roteador também acredita nos vizinhos.</p>
<p>Um OSPF sem autenticação aceita rotas de um intruso. Um NTP sem autenticação aceita a hora de um impostor. Um processador sem limite se afoga em pings, e as vizinhanças caem.</p>
<p>A defesa: chave no OSPF, chave no NTP e <b>CoPP</b>, o porteiro do processador.</p>
<p>E a última tranca é de metal. Quem chega à console com tempo reinicia o roteador ignorando as senhas. Feche a <b>porta da sala</b>.</p>`}
];
