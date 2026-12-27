/* Aula do professor — Aula 13.5. Uma seção por slide. Base: Aula 13.5 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13e.
   Fontes: documentação do Catalyst Center (Asynchronous API) e da Meraki (Authorization, Webhooks) em developer.cisco.com; RFC 7426; RFC 6585. Prática: ficha aula-13.5.md. */
window.AULA=[
{t:"Cem switches, um painel",html:`<p>Imagine cuidar de cem switches entrando em cada um, um por vez. Quando você chega no último, o primeiro já mudou.</p>
<p>A <b>controladora</b> é o painel que enxerga todos de uma vez. Você já viu duas: a ideia da SDN, no Módulo 8, e a controladora de Wi-Fi, no Módulo 11.</p>
<p>Hoje ela aparece como ferramenta de trabalho do dia a dia.</p>`},
{t:"O que ela faz",html:`<p>Pense numa portaria de prédio. Ela sabe quem mora ali, entrega a chave ao morador novo, segue as regras do condomínio e avisa quando algo dá errado.</p>
<p>A controladora faz o mesmo com a rede. Faz o <b>inventário</b>: quem está ligado, que modelo, que versão. Faz o <b>provisionamento</b>: o switch novo recebe a configuração ao ser ligado, o chamado <i>zero-touch</i>, sem toque. E faz a <b>garantia</b>, ou <i>assurance</i>: junta os eventos e sugere a causa provável de um problema.</p>`},
{t:"Diga o quê, não o como",html:`<p>Num restaurante, você pede "um prato sem glúten". Não ensina o cozinheiro a cozinhar.</p>
<p>A <b>política por intenção</b> é assim. Você escreve "as câmeras só falam com o gravador", e a controladora gera as VLANs e as listas de acesso em cada switch.</p>
<p>Só que ela obedece à risca. Se a câmera também precisa do relógio da rede e de nomes, e a intenção esqueceu disso, a regra gerada bloqueia os dois.</p>`},
{t:"Para baixo e para cima",html:`<p>A controladora conversa em duas direções.</p>
<p><b>Para baixo</b>, ou <i>southbound</i>, ela fala com os equipamentos: SSH, NETCONF, RESTCONF, SNMP e, no Wi-Fi, o CAPWAP, protocolo de controle e provisionamento de pontos de acesso sem fio.</p>
<p><b>Para cima</b>, ou <i>northbound</i>, os outros sistemas da empresa falam com ela por uma API REST. O sistema de chamados, por exemplo.</p>`},
{t:"O crachá",html:`<p>Num evento, você mostra o documento uma vez na entrada e recebe um crachá. Depois disso, basta mostrar o crachá.</p>
<p>A API da controladora é igual. Primeiro, um <code>POST</code> com usuário e senha devolve um <b>token</b>. Depois, o token vai em cada pedido.</p>
<p>O nome do cabeçalho muda de produto para produto. No Catalyst Center é <code>X-Auth-Token</code>. Na Meraki é <code>Authorization: Bearer</code>, seguido da chave.</p>`},
{t:"Recebido não é feito",html:`<p>Você deixa a roupa na lavanderia e recebe um papel com um número. O papel prova que a loja recebeu. Não prova que a roupa está limpa.</p>
<p>Tarefas grandes, como descobrir equipamentos, respondem <b>202, aceito</b>, com o número de uma tarefa. Você consulta essa tarefa até ela terminar.</p>
<p>A documentação da Cisco dá um exemplo: uma descoberta com nome repetido recebe 202 e depois falha. Quem para no 202 relata sucesso sem ter acontecido nada.</p>`},
{t:"A campainha",html:`<p>Ficar ligando para a loja perguntando se o pedido chegou cansa. Melhor a loja tocar a sua campainha.</p>
<p>O <b>webhook</b> é essa campainha. Quando algo acontece, a controladora manda um <code>POST</code> para um endereço da empresa.</p>
<p>Mas qualquer um pode tocar a campainha. Na Meraki, cada alerta traz um <b>segredo compartilhado</b>, combinado antes. Quem recebe confere esse segredo e descarta o que não bater.</p>`},
{t:"Em casa ou na nuvem",html:`<p>A controladora pode morar num servidor da empresa ou na <b>nuvem</b> do fabricante, como a Meraki.</p>
<p>Na nuvem, o equipamento novo liga e se registra sozinho, e ninguém cuida de servidor. Em troca, os dados de gerência ficam com o fabricante. Leia o contrato.</p>
<p>E se a conexão com o painel cair? Em geral, a rede continua passando tráfego. A exceção é o Wi-Fi em que os dados passam pela própria controladora. O que para são as mudanças e a visão do painel.</p>`},
{t:"O painel não é mágica",html:`<p>Quando a política não funciona, o diagnóstico ainda passa pela configuração que foi parar no switch. Saber a linha de comando continua valendo.</p>
<p>Integração não usa a conta do administrador. Crie uma conta de serviço, só com as permissões necessárias.</p>
<p>E não exagere na pressa. Muitas APIs limitam pedidos por segundo. Quem passa do limite recebe <b>429</b>, e o cabeçalho <code>Retry-After</code>, quando vem, diz quanto esperar.</p>`}
];
