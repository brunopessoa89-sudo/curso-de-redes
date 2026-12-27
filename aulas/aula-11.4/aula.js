/* Aula do professor — Aula 11.4. Uma seção por slide. Base: Aula 11.4 (e o antigo Lab 11.3, retirado em 22/12/2026) da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11d;
   testes no Packet Tracer 9.0.1 (fichas de 04 e 10/12/2026).
   Fontes lidas em 18/12/2026: Cisco (Understand the AP Join Process with the Catalyst 9800 WLC; Configure DHCP Option 43; FlexConnect Branch Deployment Guide);
   RFC 5415 (início); Wikipedia (IEEE 802.11r-2008). WLAN central que cai sem a WLC: só por trecho de busca da Cisco. */
window.AULA=[
{t:"Cem APs, uma configuração",html:`<p>Com dois pontos de acesso (AP), você configura um e repete no outro. Com cem, trocar uma senha vira cem tarefas, e basta esquecer uma para o usuário cair ao andar pelo prédio.</p>
<p>A saída é separar o trabalho. O AP cuida do que é urgente no rádio, como confirmar quadros. A <b>controladora</b>, ou <b>WLC</b> (<i>Wireless LAN Controller</i>), cuida do que é comum a todos: nomes de rede, segurança, canais e potência.</p>
<p>Esse AP que depende da controladora se chama <b>AP leve</b>. Você troca a senha num lugar só.</p>`},
{t:"Quatro jeitos de organizar",html:`<ul><li><b>Autônomo:</b> cada AP se vira sozinho. Bom para um ou dois;</li>
<li><b>WLC:</b> um equipamento, físico ou virtual, comanda todos. É o modelo de campus;</li>
<li><b>Controladora embarcada:</b> um dos próprios APs comanda os outros. Bom para uma filial;</li>
<li><b>Nuvem:</b> o painel fica na Internet, e os dados dos usuários, não. Bom para muitas lojas pequenas.</li></ul>
<p><b>Duas perguntas decidem:</b> quantos APs existem no mesmo lugar, e o que precisa continuar funcionando quando o link cair?</p>`},
{t:"CAPWAP: dois canais",html:`<p>O AP leve e a WLC conversam por <b>CAPWAP</b>, sobre UDP, em dois canais:</p>
<ul><li><b>controle</b>, porta 5246: ordens e relatórios. Cifrado depois da descoberta da controladora;</li>
<li><b>dados</b>, porta 5247: os quadros dos clientes. A cifra é <b>opcional</b>.</li></ul>
<p>Pense num malote: o quadro do cliente vai fechado num envelope endereçado à WLC. O switch no caminho lê só o envelope. Ele não sabe que há um cliente ali dentro.</p>
<p>É por isso que, no modo local, a porta do AP só precisa de <b>uma</b> VLAN. E é por isso que o firewall entre o AP e a WLC tem de liberar as duas portas.</p>`},
{t:"Da tomada ao sinal",html:`<p>Quando um AP leve não funciona, descubra <b>em que etapa ele parou</b>:</p>
<ol><li>energia, em geral pelo cabo (PoE, <i>Power over Ethernet</i>);</li><li>endereço IP, em geral por DHCP;</li>
<li><b>Discovery:</b> procurar a controladora;</li><li><b>DTLS Setup:</b> abrir o canal cifrado, com certificados;</li>
<li><b>Join:</b> pedir para entrar;</li><li><b>Image Data:</b> baixar a versão certa do sistema, se for preciso, e reiniciar;</li>
<li><b>Configure</b> e <b>Run:</b> receber as redes e começar a transmitir.</li></ol>
<p>Um AP novo que reinicia sozinho uma vez pode estar só se atualizando. Espere antes de devolvê-lo.</p>`},
{t:"Como ele acha a WLC",html:`<p>O AP tenta vários caminhos: perguntar a todos na própria sub-rede, usar um endereço já gravado, consultar o DNS ou ler a <b>opção 43</b> do DHCP.</p>
<p>A opção 43 é um campo livre. Para os APs da Cisco, ela tem três partes: <b>f1</b> (o tipo), o <b>tamanho</b> (4 bytes por controladora) e os <b>endereços</b> em hexadecimal.</p>
<p>Para 10.10.50.2: <b>f1 04 0a0a3202</b>. Com duas controladoras, o tamanho passa a 08.</p>
<p><b>Mesma sub-rede funciona, outra não?</b> Então faltou justamente esta pista: a pergunta geral não atravessa o roteador.</p>`},
{t:"Por onde saem os dados",html:`<p>Esta é a decisão que mais muda a rede:</p>
<ul><li><b>Comutação central</b> (modo local): tudo vai no túnel e sai na WLC;</li>
<li><b>Comutação local</b> (FlexConnect): o AP entrega direto ao switch, com a etiqueta da VLAN.</li></ul>
<p>O nome confunde: no <b>modo local</b>, a comutação é <b>central</b>.</p>
<p><b>A tabela MAC entrega a resposta.</b> Nos testes no Packet Tracer, o mesmo celular apareceu na porta da WLC com a comutação central e na porta do AP, VLAN 90, com a local.</p>
<p>Numa filial distante, a comutação central faz o arquivo da impressora da sala ao lado ir até a matriz e voltar.</p>`},
{t:"A porta do AP",html:`<p>A porta segue a decisão anterior:</p>
<ul><li><b>modo local:</b> porta de <b>acesso</b>, na VLAN de gerência dos APs;</li>
<li><b>autônomo ou FlexConnect com comutação local:</b> <b>trunk</b>. A gerência vai sem etiqueta, na VLAN nativa; cada rede vai na sua VLAN.</li></ul>
<p>Nos dois casos, ative o PortFast, ou o AP espera o spanning tree sem necessidade.</p>
<p><b>Sintoma clássico:</b> o cliente vê a rede, digita a senha, conecta e fica com 169.254. Falta a VLAN dele no trunk. Como o rádio e a senha funcionaram, muita gente procura o defeito no lugar errado.</p>`},
{t:"Andar sem cair",html:`<p>Ao trocar de AP, duas coisas importam: <b>o endereço muda?</b> e <b>quanto demora?</b></p>
<p><b>Endereço.</b> Na mesma VLAN, ele fica, e as conexões sobrevivem. Em VLANs diferentes, sem controladora, o endereço muda e tudo cai. A WLC evita isso levando o tráfego de volta à VLAN original: é a <b>ancoragem</b>.</p>
<p><b>Tempo.</b> Com senha em WPA2, é só a troca de chaves, curta. Em WPA3, em geral, há também a prova da senha. Com login individual (802.1X), o AP novo pode consultar o servidor de novo. O <b>802.11r</b> dispensa essa consulta: as chaves já ficam preparadas.</p>
<p>Para voz, a referência é não passar de <b>50 ms</b> de interrupção.</p>`},
{t:"E se a WLC cair?",html:`<p>Centralizar simplifica, mas cria uma dependência.</p>
<ul><li><b>Modo local:</b> sem WLC, os dados não têm por onde sair. Por isso há duas, e cada AP sabe qual é a primária e a secundária;</li>
<li><b>FlexConnect:</b> o AP passa ao modo independente (<i>standalone</i>), com a última configuração. As redes locais continuam; as centrais param.</li></ul>
<p><b>Cuidado com o login.</b> Se a rede local usa 802.1X e o servidor fica inacessível, quem já está conectado continua, mas quem chega não entra.</p>
<p>A WLC também cuida do <b>RRM</b> (<i>Radio Resource Management</i>): ouve os vizinhos de cada AP e ajusta canais e potências. É um bom ponto de partida, não um substituto da medição no local.</p>`}
];
