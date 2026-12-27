/* Aula do professor — Aula 11.5. Uma seção por slide. Base: Aula 11.5 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11e.
   Fontes lidas em 18/12/2026: Cisco, WPA3 Deployment Guide (parte); RFC 8110 (OWE); RFC 5216, seção 5.3; NIST SP 800-63B-4, seção 3.1.1;
   Wikipedia (Wi-Fi Protected Access; IEEE 802.11w-2009). Leitura do Windows 11 em 18/12/2026, sem nomes de rede. */
window.AULA=[
{t:"O ar é público",html:`<p>No cabo, quem quer ouvir precisa chegar à tomada. No Wi-Fi, basta estar na calçada.</p>
<p>Por isso, a segurança sem fio responde a <b>três perguntas</b>, e não a uma:</p>
<ol><li><b>Quem pode entrar?</b> É a autenticação;</li>
<li><b>Quem consegue ler?</b> É a criptografia;</li>
<li><b>O ponto de acesso (AP) é mesmo o da empresa?</b> É a pergunta que quase todos esquecem.</li></ol>
<p>Ao comparar dois modos de segurança, passe pelas três. Uma rede pode cifrar tudo e, ainda assim, cifrar para a pessoa errada.</p>`},
{t:"De WEP a WPA3",html:`<ul><li><b>WEP:</b> quebrado. Trate como rede aberta;</li>
<li><b>WPA com TKIP</b> (<i>Temporal Key Integrity Protocol</i>): um remendo para equipamentos antigos. Já cumpriu o papel;</li>
<li><b>WPA2 com AES:</b> a cifra continua boa. O ponto fraco é a <b>senha compartilhada</b> (PSK, <i>Pre-Shared Key</i>);</li>
<li><b>WPA3:</b> troca o modo de provar a senha e protege os quadros de gerência.</li></ul>
<p><b>Protocolo e cifra são coisas diferentes.</b> Um roteador em "WPA2 (TKIP)" usa o protocolo certo com a cifra errada. Escolha AES, que também aparece como CCMP (<i>Counter Mode with CBC-MAC Protocol</i>).</p>
<p>Na faixa de 6 GHz não há bagagem antiga: só entram WPA3 ou a rede aberta com cifra (OWE, <i>Opportunistic Wireless Encryption</i>).</p>`},
{t:"A senha testada em casa",html:`<p>Quando um aparelho entra numa rede WPA2 com senha, quatro mensagens vão pelo ar. Elas não contêm a senha, mas permitem <b>conferir um palpite</b>.</p>
<p>Quem gravou essas mensagens vai embora e testa milhões de senhas no próprio computador. O AP não percebe nada. É o ataque <b>fora de linha</b>.</p>
<p>A defesa é tornar o palpite inviável:</p>
<ul><li><b>comprimento</b> vale mais que símbolos. O NIST, órgão americano de padrões, pede ao menos <b>15 caracteres</b> quando a senha é a única prova;</li>
<li><b>sorteio</b> vale mais que criatividade. Nome da empresa com o ano está em qualquer lista;</li>
<li>troque quando houver suspeita ou saída de pessoas, e não por calendário.</li></ul>
<p>Desligue também o <b>WPS</b> (<i>Wi-Fi Protected Setup</i>), o botão de conexão fácil: o PIN dele pode ser descoberto em horas e entrega a senha.</p>`},
{t:"O que o SAE muda",html:`<p>O WPA3 Pessoal usa o <b>SAE</b> (<i>Simultaneous Authentication of Equals</i>). A senha é a mesma para o usuário; a conversa é outra.</p>
<ul><li><b>Cada palpite exige falar com o AP.</b> Acabou o teste em casa: o AP vê as tentativas e pode freá-las;</li>
<li><b>O passado fica protegido.</b> Quem descobrir a senha amanhã não lê o que gravou hoje. É o <b>sigilo futuro</b>;</li>
<li><b>O colega não lê o seu tráfego</b> só por saber a senha. No WPA2, se ele viu você entrar, lê.</li></ul>
<p><b>Não é mágica.</b> Em 2019, pesquisadores acharam falhas em implementações do WPA3 (<i>Dragonblood</i>). Mantenha AP e aparelhos atualizados, e a senha, forte.</p>`},
{t:"Uma pessoa, uma credencial",html:`<p>Com uma senha só, a saída de um funcionário obriga a trocar a senha de todos. E, se algo acontece, ninguém sabe quem foi.</p>
<p>No modo <b>Empresarial</b>, o AP não decide nada. Ele é o porteiro: leva a credencial à portaria central, o servidor <b>RADIUS</b>, e obedece à resposta.</p>
<p><b>Três ganhos:</b> bloquear uma pessoa sem incomodar as outras, saber quem entrou e pôr cada perfil na VLAN certa.</p>
<p><b>Um custo:</b> sem o servidor, ninguém novo entra. Planeje dois.</p>
<p>O modo mais forte usa <b>certificado</b> no aparelho (EAP-TLS): não há senha para copiar nem para digitar no lugar errado.</p>`},
{t:"O AP falso",html:`<p>Qualquer pessoa pode criar uma rede com o nome CORP. O aparelho conhece o <b>nome</b>, e não o equipamento. O golpe se chama <i>evil twin</i>, o gêmeo malvado.</p>
<ul><li><b>Rede aberta:</b> o aparelho entra sem desconfiar;</li>
<li><b>OWE:</b> o tráfego é cifrado, mas até o AP falso. O OWE <b>não prova</b> quem é o AP;</li>
<li><b>Senha compartilhada:</b> quem sabe a senha consegue imitar a rede;</li>
<li><b>Empresarial:</b> o servidor mostra um certificado. Se o aparelho o confere, a farsa acaba ali.</li></ul>
<p><b>O elo fraco é o botão "Conectar mesmo assim".</b> Configure os aparelhos pela empresa, com o servidor e a autoridade certificadora fixados. Não deixe a decisão para quem está com pressa.</p>`},
{t:"Quadros de gerência",html:`<p>Os dados são cifrados, mas e o aviso "você foi desconectado"? No Wi-Fi antigo, ele ia sem proteção, e qualquer um podia forjá-lo e derrubar um aparelho.</p>
<p>A proteção se chama <b>PMF</b> (<i>Protected Management Frames</i>), do padrão 802.11w. No WPA3, é obrigatória. No WPA2, é uma opção que vale ligar.</p>
<p><b>O que ela cobre:</b> avisos de desconexão depois que as chaves existem.</p>
<p><b>O que ela não cobre:</b> anúncios e perguntas antes da conexão, e a interferência proposital no rádio. PMF não impede o AP falso.</p>
<p>Um sinal de alerta no dia a dia: vários clientes caem juntos, com sinal bom, e o AP não registra motivo.</p>`},
{t:"Visitantes e aparelhos",html:`<p><b>Visitantes</b> precisam de Internet, e de mais nada. Use uma rede própria, numa VLAN isolada, e impeça que um visitante fale com outro.</p>
<p><b>O portal não é cadeado.</b> A página "aceito os termos" controla o acesso, mas não cifra. Com OWE por baixo, o ar fica cifrado sem ninguém digitar senha.</p>
<p><b>Câmeras, sensores e impressoras</b> costumam aceitar só WPA2 com senha. Assuma que um dia um deles será invadido e pergunte: <b>até onde ele chega?</b> Numa VLAN que só fala com o próprio servidor, o estrago para ali.</p>
<p>Se o equipamento permitir, dê uma senha por aparelho. Uma câmera roubada deixa de comprometer as outras.</p>`},
{t:"Migrar sem parar",html:`<p>O modo de <b>transição</b> aceita WPA2 e WPA3 na mesma rede. É uma ponte, e ponte não é moradia: enquanto o WPA2 estiver aceito, o ponto fraco dele continua lá.</p>
<ol><li>liste os aparelhos e o que cada um aceita;</li><li>ligue o PMF como opcional e observe;</li><li>passe a WPA3 as redes em que todos aceitam;</li>
<li>isole os antigos numa rede própria;</li><li>marque a data de desligar o WPA2.</li></ol>
<p><b>O que não conta como proteção:</b> esconder o nome da rede e filtrar endereço MAC. O nome aparece quando alguém se conecta, e o MAC viaja sem cifra: basta copiar.</p>
<p>E lembre-se: o Wi-Fi protege <b>só o trecho do ar</b>. Do AP em diante, quem protege é o TLS da aplicação.</p>`}
];
