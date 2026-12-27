/* Aula do professor — Aula 11.8. Uma seção por slide. Base: Aula 11.8 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11h.
   Fontes lidas em 18/12/2026: Microsoft Learn (ipconfig, Test-NetConnection, mudanças de acesso ao Wi-Fi e localização); RFC 3927; Apple 102509 (endereço privado); ISC (fim do ISC DHCP); manual do nmcli.
   Só por trecho de busca: erro do netsh sem permissão de localização; limpeza do cache de DNS no macOS.
   Comandos executados neste PC (Windows 11) em 18/12/2026. Labs 11.1 e 11.3 (antigo 11.4): ficha etapa3/fichas/lab-11.1-11.4.md. */
window.AULA=[
{t:"Antes de abrir o equipamento",html:`<p>"A rede caiu." Você recebe essa frase e tem vontade de entrar no roteador. Espere.</p>
<p>Pergunte primeiro: <b>só você, ou todo mundo?</b> Essa pergunta custa dez segundos e corta o problema ao meio.</p>
<ul><li><b>Uma pessoa:</b> comece pelo aparelho dela;</li><li><b>todos no mesmo lugar:</b> olhe o AP, o switch ou o cabo daquele lugar;</li><li><b>todos, em toda parte:</b> agora, sim, olhe a infraestrutura.</li></ul>
<p>A segunda pergunta é: <b>o que mudou?</b> Senha nova, VPN instalada, mesa trocada de lugar. Muitas vezes, a resposta já vem pronta.</p>`},
{t:"Seis degraus",html:`<p>Diagnosticar é subir uma escada. Cada degrau só faz sentido se o de baixo está firme.</p>
<ol><li><b>Ligação:</b> há cabo ou Wi-Fi?</li><li><b>Endereço:</b> há um IP que preste?</li><li><b>Gateway:</b> a porta de saída responde?</li><li><b>Longe:</b> um IP externo responde?</li><li><b>Nome:</b> o DNS traduz?</li><li><b>Serviço:</b> a porta do sistema abre?</li></ol>
<p>O defeito está no <b>primeiro degrau que falha</b>. O que falha acima dele é consequência.</p>
<p>Uma exceção: o gateway pode não responder ao <code>ping</code> e funcionar bem. Se o degrau 4 passa, o 3 está bom.</p>`},
{t:"169.254: o endereço do desespero",html:`<p>O computador pediu um endereço e ninguém respondeu. Então, ele inventa um: <b>169.254</b>.algo. É o APIPA (<i>Automatic Private IP Addressing</i>, o endereçamento automático do Windows).</p>
<p>Com ele, dá para falar com vizinhos no mesmo enlace que também o usem. Nenhum roteador deve encaminhar esses endereços: internet, nem pensar.</p>
<p><b>Cuidado com a pista falsa.</b> Neste PC, a placa de cabo, <b>sem cabo nenhum</b>, também aparece com 169.254 em um dos comandos. Isso é normal.</p>
<p>O sinal de alerta é 169.254 numa placa <b>conectada</b> e configurada para DHCP. Aí, siga o caminho do pedido: VLAN, trunk e servidor DHCP.</p>`},
{t:"Três sistemas, as mesmas perguntas",html:`<p>Não decore três listas de comandos. Decore as <b>perguntas</b>: qual é o meu IP? Quem é o gateway? Quem é o DNS? Qual é o sinal?</p>
<p>Windows, macOS e Linux respondem às mesmas perguntas com palavras diferentes.</p>
<p>Um aviso para quem usa Linux: o <code>dhclient</code>, presente em tantos tutoriais, <b>não recebe manutenção desde 2022</b>. Numa instalação nova, ele pode nem existir. Com o NetworkManager, reative a conexão com o <code>nmcli</code>.</p>
<p>E separe os comandos que <b>leem</b> dos que <b>mudam</b>. Num acesso remoto, um <code>/release</code> derruba você junto.</p>`},
{t:"O Wi-Fi em uma tela",html:`<p>No Windows, <code>netsh wlan show interfaces</code> entrega quase tudo: rede, AP, banda, canal, sinal e taxa.</p>
<p>Leia <b>sinal e taxa juntos</b>:</p>
<ul><li>sinal fraco e taxa baixa: você está longe;</li><li>sinal forte e taxa baixa: suspeite de interferência, disputa ou canal de 2,4 GHz;</li><li>sinal forte e taxa alta, mas lento: o problema pode nem ser o Wi-Fi.</li></ul>
<p><b>Se o comando der acesso negado:</b> o Windows 11 passou a proteger os dados de redes próximas, porque eles revelam onde você está. O comando pede a permissão de <b>localização</b>. Não é defeito da placa.</p>`},
{t:"Conectado ao AP errado",html:`<p>O sinal é fraco, mas há um AP bem acima da cabeça. Por quê? Porque o aparelho <b>ainda está preso ao AP da sala anterior</b>.</p>
<p>É o cliente grudento (<i>sticky client</i>). Quem decide a troca é ele, e alguns só largam quando o sinal quase some.</p>
<p>A prova está no <b>BSSID</b>, o endereço do AP. Compare com a lista de APs da empresa: se for o de outra sala, achou.</p>
<p>Desligar e ligar o Wi-Fi resolve na hora e confirma a suspeita. A correção de verdade vem do projeto: potências menores e taxas mínimas mais altas.</p>`},
{t:"O aparelho disfarçado",html:`<p>O celular tinha IP reservado e, de repente, recebeu outro. Ninguém mexeu no servidor.</p>
<p>Sistemas atuais usam um <b>endereço MAC privado</b>, diferente em cada rede, para dificultar o rastreamento. Nos aparelhos da Apple, ele pode ficar fixo naquela rede ou trocar a <b>cada duas semanas</b>.</p>
<p>Para o servidor DHCP, MAC novo é aparelho novo. A reserva falha, e o filtro por MAC também.</p>
<p>Na rede da empresa, use o endereço <b>fixo</b> nessa rede ou, melhor, identifique a pessoa com 802.1X. MAC não é identidade.</p>`},
{t:"Falha de senha tem duas etapas",html:`<p>Com a senha errada, o usuário diz "não conecta". Numa rede <b>WPA2</b>, o registro conta outra história: <b>associação bem-sucedida</b> e, segundos depois, <b>falha na segurança</b>.</p>
<p>Faz sentido: em WPA2, a associação acontece antes. Só na troca de chaves o AP descobre que a senha não bate. Em <b>WPA3 com senha</b>, a prova vem antes, e o aparelho nem chega a se associar.</p>
<p>No Windows, procure no Visualizador de Eventos o registro <b>WLAN-AutoConfig</b>: em WPA2, evento 11001 e, depois, 11006.</p>
<p><b>Não conclua depressa:</b> sinal ruim também pode interromper a troca de chaves. Digite a senha de novo, perto do AP. Se funcionar, era senha ou sinal; se não, compare com outro aparelho.</p>`},
{t:"Feche com prova",html:`<p>"Reiniciei e voltou" não é diagnóstico. O problema volta também.</p>
<p>Um bom registro cabe em quatro linhas:</p>
<ol><li><b>sintoma</b>, com hora e lugar;</li><li><b>evidência:</b> o comando e a linha que provou;</li><li><b>causa</b> e o que foi feito;</li><li><b>teste final</b>, feito pelo usuário.</li></ol>
<p>Colete antes de reiniciar: o reinício apaga as pistas. E mascare os dados sensíveis antes de enviar a um fornecedor.</p>
<p>Com isso, você fecha o Módulo 11: do sinal no ar ao chamado encerrado.</p>`}
];
