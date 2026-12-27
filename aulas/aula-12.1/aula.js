/* Aula do professor — Aula 12.1. Uma seção por slide. Base: Aula 12.1 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12a.
   Fontes lidas em 18/12/2026 (trechos literais): NIST SP 800-63B-4; CVSS v4.0 (especificação e guia); W3C WebAuthn nível 3; catálogo KEV da CISA; EPSS (FIRST); RFC 4949.
   Funções do NIST CSF 2.0: por busca no site do NIST (o PDF não foi lido diretamente). Exemplos de cenários: didáticos. */
window.AULA=[
{t:"Segurança é escolher",html:`<p>Bem-vindo ao Módulo 12. Comece aceitando um fato: <b>você não vai proteger tudo</b>. Falta tempo, dinheiro e gente.</p>
<p>Então, o trabalho é escolher bem. E quem escolhe bem responde a quatro perguntas:</p>
<ol><li>O que eu tenho de valioso?</li><li>O que pode dar errado com isso?</li><li>O que é mais urgente?</li><li>Como vou saber que a proteção funciona?</li></ol>
<p>Repare: nenhuma delas cita um produto. Firewall sem essas respostas é só uma caixa cara com luzes.</p>`},
{t:"A porta, a chave e o ladrão",html:`<p>Pense numa casa com a fechadura quebrada.</p>
<ul><li>a casa é o <b>ativo</b>;</li><li>a fechadura quebrada é a <b>vulnerabilidade</b>;</li><li>o ladrão é a <b>ameaça</b>;</li><li>entrar por aquela porta é a <b>exploração</b>.</li></ul>
<p>E o <b>risco</b>? É a chance de isso acontecer, pesada pelo estrago. A mesma fechadura quebrada preocupa pouco num galpão vazio e muito numa joalheria.</p>
<p>Você raramente manda no ladrão. Mas manda na fechadura, e em quanto vale o que está lá dentro.</p>`},
{t:"Seis verbos",html:`<p>Um programa de segurança precisa de ordem. O NIST, instituto de padrões dos Estados Unidos, organiza o seu guia (CSF 2.0) em seis funções:</p>
<ul><li><b>governar:</b> quem decide, e com que regras;</li><li><b>identificar:</b> o que existe e quais são os riscos;</li><li><b>proteger:</b> dificultar o ataque;</li><li><b>detectar:</b> perceber que algo aconteceu;</li><li><b>responder:</b> conter o estrago;</li><li><b>recuperar:</b> voltar a funcionar.</li></ul>
<p>Muita empresa gasta quase tudo em <b>proteger</b>. No dia do incidente, descobre que ninguém lia os logs e que o backup nunca foi testado.</p>`},
{t:"Camadas que não caem juntas",html:`<p>Nenhuma barreira é perfeita. Por isso, usamos várias. É a <b>defesa em profundidade</b>.</p>
<p>O segredo está em uma palavra: <b>independentes</b>. Dois cadeados com a mesma chave são um cadeado só. O backup ligado o tempo todo à mesma rede pode ser criptografado junto com os dados.</p>
<p>Teste cada camada com uma pergunta: "Se esta falhar hoje, o que segura o atacante?" Se a resposta for "nada", você achou a sua próxima tarefa.</p>
<p>O <b>menor privilégio</b> ajuda aqui: quem recebe pouco acesso perde pouco quando é enganado.</p>`},
{t:"A senha que o NIST recomenda",html:`<p>Esqueça "uma maiúscula, um número e um símbolo". Todo mundo responde com Empresa@2026. O atacante também sabe disso.</p>
<p>A norma atual do NIST pede:</p>
<ul><li><b>15 caracteres</b>, se a senha for a única proteção; 8, se houver outro fator;</li><li>nenhuma regra de composição;</li><li>nenhuma troca por calendário: troque quando houver <b>sinal de vazamento</b>;</li><li>recusa de senhas comuns ou já vazadas;</li><li><b>gerenciadores de senha</b> liberados.</li></ul>
<p>O limite de tentativas também conta: contra quem tenta adivinhar pela tela de login, ele vale mais do que um símbolo a mais.</p>`},
{t:"Dois fatores, de tipos diferentes",html:`<p>Autenticar é provar quem você é, com algo que você <b>sabe</b>, <b>tem</b> ou <b>é</b>.</p>
<p>MFA é misturar tipos. Senha e pergunta secreta? Duas coisas que você sabe: <b>um fator só</b>. Senha e chave física? Dois.</p>
<p>E a biometria? O NIST só a aceita junto de um <b>dispositivo físico</b>. Faz sentido: você troca uma senha vazada, mas não troca o dedo.</p>
<p>No celular, é isso que acontece: o rosto libera a chave guardada no aparelho.</p>`},
{t:"O código também se rouba",html:`<p>"Tenho código por SMS, estou seguro." Nem sempre. Se a vítima digita a senha numa página falsa, digita o código também. A página repassa os dois na hora.</p>
<p>O NIST é direto: códigos digitados à mão <b>não resistem a phishing</b>. O SMS ainda tem uso restrito, e o e-mail não serve para essa confirmação.</p>
<p>Com uma chave de acesso (<b>passkey</b>), o navegador só usa a credencial no <b>site em que ela foi criada</b>. Na página falsa, não há o que entregar.</p>
<p>Não despreze o SMS onde só ele existe: ainda é melhor do que a senha sozinha. Só não pare nele.</p>`},
{t:"Qual corrigir primeiro?",html:`<p>Chega uma lista com 300 falhas. Você corrige 20 por semana. Por onde começar?</p>
<p>A nota <b>CVSS</b> diz quanto a falha é <b>grave</b>. O próprio guia avisa: ela não deve ser usada sozinha para medir <b>risco</b>. Falta saber:</p>
<ul><li>alguém <b>já explora</b> essa falha? Consulte o catálogo KEV, da agência americana CISA;</li><li>qual é a <b>chance</b> de explorarem nos próximos 30 dias? O EPSS estima;</li><li>o equipamento está <b>exposto</b> à internet?</li></ul>
<p>Uma falha de nota 7,5, explorada e exposta, passa na frente de uma 9,8 num equipamento isolado.</p>`},
{t:"A planilha que vale mais que o firewall",html:`<p>Seu primeiro produto de segurança pode ser uma tabela simples: ativo, vulnerabilidade, ameaça, risco, controle, <b>responsável</b> e <b>prazo</b>.</p>
<p>As duas últimas colunas são as que faltam quase sempre. Risco sem dono é risco esquecido.</p>
<p>E existe uma quarta saída além de reduzir, transferir (um seguro, por exemplo) ou evitar: <b>aceitar</b>. Vale, se quem tem autoridade assinar, com data para rever. Aceitar em silêncio não é decisão.</p>
<p>Nas próximas aulas, cada configuração será um controle. Pergunte sempre: que linha da planilha ela resolve?</p>`}
];
