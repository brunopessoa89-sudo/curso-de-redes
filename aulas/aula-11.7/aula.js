/* Aula do professor — Aula 11.7. Uma seção por slide. Base: Aula 11.7 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11g.
   Fontes lidas em 18/12/2026 (trechos literais): RFC 9000, seção 9 (QUIC); RFC 4555 (MOBIKE); RFC 5944, seção 1 (IP móvel); RFC 3819, seção 8 (repetição no enlace); RFC 4022 (contadores do TCP).
   Só por trecho de busca: saída pela rede de origem no roaming internacional. Medição de retransmissões: este PC, 18/12/2026. */
window.AULA=[
{t:"Duas perguntas",html:`<p>Um coletor de dados anda pelo armazém e o sistema cai. A reação comum é "o sinal é ruim". Antes disso, faça duas perguntas:</p>
<ol><li><b>O endereço mudou?</b> Se mudou, a conexão TCP morreu, por melhor que seja o sinal;</li>
<li><b>O endereço é o mesmo, mas ficou lento?</b> Então o problema está na perda ou no atraso do rádio.</li></ol>
<p>A primeira é de <b>mobilidade</b>; a segunda, de <b>transporte</b>. São defeitos diferentes, com consertos diferentes. Esta aula ensina a separá-los.</p>`},
{t:"Por que a conexão morre",html:`<p>Uma conexão TCP é identificada por quatro valores: IP e porta de cada lado. Mude um deles e, para o servidor, você é um estranho.</p>
<p>É como mudar de número no meio de uma ligação: não adianta continuar falando.</p>
<p>O pior é o <b>silêncio</b>. O servidor não sabe que você mudou e continua enviando para o endereço antigo. A tela congela, e o programa só percebe quando o tempo se esgota.</p>
<p>Por isso, "congelou e voltou ao abrir de novo" é uma pista de <b>troca de endereço</b>, e não de sinal.</p>`},
{t:"O endereço que não muda",html:`<p>A solução clássica é ter alguém em casa que encaminhe as cartas.</p>
<p>No <b>IP móvel</b>, o aparelho mantém o endereço permanente. Um agente na rede de origem recebe os pacotes e os repassa por um <b>túnel</b> até onde você está. No caso básico, a resposta vai direto. O desenho é um <b>triângulo</b>.</p>
<p>O IP móvel foi pouco adotado, mas a ideia venceu: é o que a rede celular e a controladora Wi-Fi fazem por dentro.</p>
<p><b>Repare no padrão:</b> sempre que a mobilidade funciona, há um túnel e alguém que sabe onde você está.</p>`},
{t:"A troca de torre",html:`<p>No 4G, quem decide a troca é a <b>rede</b>, e não o celular. Ele só informa o que ouve.</p>
<p>O detalhe engenhoso está no meio: enquanto você troca de torre, os pacotes continuam chegando à antiga. Em vez de jogá-los fora, ela os <b>repassa à nova</b>.</p>
<p>Só depois o túnel do núcleo é redirecionado. O TCP percebe um soluço, e não um corte.</p>
<p>Compare com o Wi-Fi: ali, quem decide trocar de AP é o <b>aparelho</b>. Alguns insistem no AP distante por muito tempo, e nenhuma configuração do núcleo corrige isso sozinha.</p>`},
{t:"O desvio do viajante",html:`<p>Você está em Lisboa, com chip brasileiro, e abre um site hospedado em Lisboa. O pacote vai a São Paulo e volta.</p>
<p>O motivo: em geral, a operadora de origem entrega o endereço IP, e todo o tráfego sai por ela. É a saída pela rede de origem (<i>home routing</i>).</p>
<p><b>Não é um triângulo:</b> a resposta também passa por São Paulo, pois o endereço é de lá. São quatro travessias do Atlântico: pelo menos <b>158 ms</b> a mais em cada ida e volta, só de propagação.</p>
<p>Nenhum servidor mais rápido resolve. Um chip local ou o Wi-Fi do hotel, sim.</p>`},
{t:"O mal-entendido do TCP",html:`<p>O TCP nasceu no cabo, onde perder pacote quase sempre significa <b>fila cheia</b>. Então ele freia.</p>
<p>No rádio, o pacote pode se perder por uma porta que fechou ou um micro-ondas ligado. Não havia fila. Frear não ajuda: o ar continua livre, e você anda devagar à toa.</p>
<p>É um motorista que reduz a 20 por hora a cada buraco, achando que é congestionamento.</p>
<p>O CUBIC, padrão no Windows e no Linux, recupera a velocidade mais depressa que o TCP clássico. Melhora, mas não cura: ele também entende perda como aviso.</p>`},
{t:"Consertar perto",html:`<p>A melhor defesa é o TCP <b>nem ficar sabendo</b>. O AP e a torre repetem o quadro ali mesmo, em milissegundos.</p>
<p>A conta impressiona. Se 10% das tentativas falham, quatro tentativas deixam passar 1 erro em 10.000.</p>
<p>O preço é o <b>tempo</b>. Um pacote passa de primeira; o seguinte precisa de quatro tentativas. O atraso passa a oscilar.</p>
<p>E há limite: se o enlace insiste demais, o TCP desiste de esperar e reenvia também. Agora há <b>duas cópias</b> na mesma fila. Repetir é bom; repetir sem fim, não.</p>`},
{t:"QUIC: um nome próprio",html:`<p>O QUIC, do HTTP/3, resolve a troca de endereço na raiz: a conexão tem um <b>identificador próprio</b>. Saiu do Wi-Fi e entrou no 4G? O servidor reconhece o identificador e continua.</p>
<ul><li>só o <b>cliente</b> pode migrar;</li><li>o servidor <b>testa</b> o endereço novo, para não ser enganado;</li>
<li>ele pode <b>recusar</b> a migração;</li><li>a velocidade <b>recomeça</b>: o caminho novo é desconhecido.</li></ul>
<p>Para sistemas antigos, a saída é uma VPN que aceite troca de endereço (<b>MOBIKE</b>, uma extensão do IKEv2). Por dentro do túnel, o endereço é sempre o mesmo, e o programa velho nem percebe.</p>`},
{t:"No armazém",html:`<p>De volta ao coletor que cai. Em ordem:</p>
<ol><li><b>anote o IP antes e depois</b> de andar. Mudou? Corrija o projeto: mesma VLAN em toda a área, ou controladora com ancoragem;</li>
<li><b>não mudou?</b> Meça a pausa durante a troca e a taxa de repetição;</li>
<li><b>compare com o cabo</b>, no mesmo horário. Assim você separa o rádio do servidor;</li>
<li><b>teste o programa:</b> ele se reconecta sozinho e retoma de onde parou? Muitos "problemas de Wi-Fi" são programas que não sabem esperar três segundos.</li></ol>
<p>Rede sem fio perfeita não existe. Projete a rede para falhar pouco e o programa para <b>falhar bem</b>.</p>`}
];
