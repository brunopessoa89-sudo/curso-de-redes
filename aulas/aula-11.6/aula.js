/* Aula do professor — Aula 11.6. Uma seção por slide. Base: Aula 11.6 da cópia de revisão (v2_revisao/modulo-11.md), com o lote L11f.
   Fontes lidas em 18/12/2026: Wikipedia (5G; LTE; GPRS Tunnelling Protocol; System Architecture Evolution); RFC 6877 (464XLAT);
   Android Developers (CellSignalStrengthLte e CellSignalStrengthNr). Só por trecho de busca: faixas de RSRP (Ubiquiti, Teltonika) e exigência de 5G autônomo no leilão (Tecnoblog, Teletime). */
window.AULA=[
{t:"Sem disputa pelo ar",html:`<p>No Wi-Fi, cada aparelho ouve e espera uma brecha. Na rede celular, quem já está conectado não disputa: a torre <b>distribui vagas</b>. A cada milissegundo, no 4G, ela decide quem usa qual pedaço da frequência.</p>
<p>Isso só funciona porque a faixa é <b>licenciada</b>: a operadora pagou por ela, e ninguém mais pode transmitir ali.</p>
<p>O resultado é previsível, mas não é infinito. Mais gente na célula significa menos vagas para cada um. É por isso que a mesma antena voa de madrugada e se arrasta no fim do jogo.</p>`},
{t:"Quem é quem no 4G",html:`<p>Pense numa empresa de encomendas:</p>
<ul><li><b>eNodeB</b>: a torre, o carteiro da sua rua;</li>
<li><b>MME</b>: a gerência. Confere quem é você e sabe onde você está, mas <b>não toca nos pacotes</b>;</li>
<li><b>HSS</b>: o cadastro dos clientes;</li>
<li><b>S-GW</b>: o centro de distribuição da região;</li>
<li><b>P-GW</b>: a portaria para a Internet. É ele que dá o <b>endereço IP</b>.</li></ul>
<p>Controle de um lado, dados do outro: a operadora aumenta a capacidade de um sem mexer no outro.</p>`},
{t:"O túnel que guarda o IP",html:`<p>Você anda de ônibus com uma chamada aberta e passa por dez torres. Por que o IP não muda?</p>
<p>Porque o endereço não pertence à torre: ele mora na <b>portaria</b>, o P-GW. Entre a portaria e a torre, o pacote viaja embrulhado num <b>túnel</b>, o GTP (<i>GPRS Tunnelling Protocol</i>), sobre a porta <b>UDP 2152</b>.</p>
<p>Ao mudar de torre, a rede só troca a ponta do túnel. Essa troca se chama <b>handover</b>. O IP fica, mas há uma pausa: no 5G, medições citadas vão de 50 a 150 ms.</p>
<p>Por isso, o <span class="mono">tracert</span> mostra poucos saltos: ele não enxerga dentro do túnel.</p>`},
{t:"O ícone 5G engana",html:`<p>Há dois jeitos de ter 5G:</p>
<ul><li><b>não autônomo</b> (NSA, <i>Non-Standalone</i>): antena 5G ligada ao <b>núcleo do 4G</b>. Ganha velocidade, mas não ganha as novidades do núcleo;</li>
<li><b>autônomo</b> (SA, <i>Standalone</i>): antena e núcleo 5G.</li></ul>
<p>O celular pode mostrar "5G" nos dois casos. Se um fornecedor promete fatiamento ou latência garantida, pergunte: <b>é autônomo?</b></p>
<p>No Brasil, o leilão de 2021 exigiu redes autônomas na faixa de 3,5 GHz. Isso não garante que o seu aparelho, plano e local usem uma.</p>`},
{t:"O núcleo 5G",html:`<p>O 5G separou as tarefas em <b>funções</b>, que são programas e podem rodar onde convier:</p>
<ul><li><b>AMF</b> cuida do acesso e da mobilidade;</li><li><b>SMF</b> cuida das sessões;</li><li><b>UPF</b> leva os pacotes. É a nova portaria.</li></ul>
<p>A torre se chama <b>gNB</b>. O caminho ficou curto: torre → UPF → Internet.</p>
<p><b>O pulo do gato:</b> como o UPF é um programa, ele pode ficar perto de você, até dentro da fábrica. Nenhuma antena vence a distância: se o servidor está a 1.000 km, o 5G não faz milagre.</p>`},
{t:"Alcance contra velocidade",html:`<p>A física é a mesma do Wi-Fi: frequência alta leva mais dados e vai menos longe.</p>
<ul><li><b>700 MHz:</b> atravessa paredes e cobre a estrada, com pouca banda;</li>
<li><b>3,5 GHz:</b> o equilíbrio das cidades;</li>
<li><b>acima de 24 GHz</b> (ondas milimétricas): enorme capacidade, mas uma parede ou até a mão atrapalha.</li></ul>
<p>Num galpão com telhado metálico, "ter 5G na rua" não significa nada. <b>Meça lá dentro</b>, no ponto do roteador, antes de assinar. Muitas vezes, uma antena externa resolve mais que um plano mais caro.</p>`},
{t:"Barrinhas não bastam",html:`<p>As barrinhas variam de um aparelho para outro. Dois números dizem mais:</p>
<ul><li><b>RSRP</b> (<i>Reference Signal Received Power</i>), em dBm: a <b>força</b>. Mais perto de zero é melhor;</li>
<li><b>SINR</b> (<i>Signal to Interference plus Noise Ratio</i>), em dB: a <b>limpeza</b>. Em 0 dB, o sinal e a sujeira têm o mesmo tamanho.</li></ul>
<p><b>Leia os dois juntos:</b></p>
<ul><li>fraco: falta cobertura. Mude o lugar ou use antena externa;</li>
<li>forte e sujo: há interferência. Aumentar o ganho aumenta a sujeira junto;</li>
<li>forte e limpo, mas lento: célula cheia ou limite do plano.</li></ul>`},
{t:"Ninguém bate à sua porta",html:`<p>Muitas operadoras dividem um IPv4 público entre vários clientes: é o <b>CGNAT</b>. O roteador da filial recebe algo como 100.64.x.x.</p>
<p>Você sai, mas <b>ninguém de fora consegue entrar</b>. Câmera, servidor e VPN que esperam conexão não funcionam. A saída é inverter: <b>a filial inicia</b> a VPN até a matriz.</p>
<p>Com IPv6, a conversa muda: o aparelho pode ter endereço global, e então quem protege é o firewall.</p>
<p>Algumas redes entregam <b>só IPv6</b> e criam no aparelho um IPv4 de faz de conta, para aplicativos antigos. A técnica se chama 464XLAT.</p>`},
{t:"O reserva que ninguém testou",html:`<p>O 4G de contingência tem uma virtude: não depende do mesmo cabo que a retroescavadeira cortou. E um vício: falha em silêncio.</p>
<ul><li><b>Teste todo mês</b>, derrubando o enlace principal em horário combinado;</li>
<li><b>confira a franquia.</b> Uma filial a 10 Mbit/s gasta 100 GB em menos de um dia;</li>
<li><b>escolha o que passa:</b> vendas e voz, sim; atualização e backup, não;</li>
<li><b>olhe a variação da latência</b>, e não só a média. É ela que estraga a voz;</li>
<li><b>não reprove pelo primeiro ping:</b> o aparelho estava dormindo e precisou acordar.</li></ul>
<p>Use outra operadora, se puder. Reserva na mesma fibra da torre não é reserva.</p>`}
];
