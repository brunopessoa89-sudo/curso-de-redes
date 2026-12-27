/* Aula do professor — Aula 8.1. Uma seção por slide. Base: Aula 8.1 da cópia de revisão (v2_revisao/modulo-08.md), com o lote L8a.
   Provedores, peering, IXP e IX.br (Módulo 1), IANA, RIRs, LACNIC e Registro.br (Módulo 4), anycast como tipo de endereço (Módulo 5) e OSPF (Módulo 7) já foram apresentados. */
window.AULA=[
{t:"Uma rede de redes",html:`<p>A Internet não tem dono nem roteador central. Ela é formada por dezenas de milhares de redes independentes, cada uma com a sua política, que combinam entre si quem carrega o tráfego de quem.</p>
<p>Cada uma dessas redes é um <b>sistema autônomo (AS)</b>: um conjunto de redes sob uma <b>mesma administração</b> e uma <b>mesma política de roteamento</b>, visto de fora como uma unidade (RFC 1930). São exemplos um provedor de acesso, um provedor de conteúdo, uma universidade ou uma empresa com mais de um provedor.</p>
<p>Dentro do AS, roda um protocolo interno, como o OSPF do Módulo 7. Entre ASs, roda o <b>BGP</b> (<i>Border Gateway Protocol</i>), visto na aula 8.2. Esta aula trata do que vem antes: como os ASs se identificam e se relacionam.</p>
<p class="muted">CCST 1.3 · além do CCNA.</p>`},
{t:"O número do AS",html:`<p>Cada AS tem um <b>ASN</b> (<i>AS number</i>). A IANA mantém o registro das faixas e entrega blocos aos RIRs, como o LACNIC, que os distribuem.</p>
<div class="tw"><table><tr><th>Faixa</th><th>Uso</th></tr>
<tr><td>0</td><td>Reservado (RFC 7607)</td></tr>
<tr><td>1 a 64495</td><td>Públicos de 16 bits (o 23456 é o AS_TRANS, reservado)</td></tr>
<tr><td><b>64496 a 64511</b></td><td>Documentação (RFC 5398)</td></tr>
<tr><td><b>64512 a 65534</b></td><td>Privados (RFC 6996)</td></tr>
<tr><td>65535</td><td>Reservado (RFC 7300)</td></tr>
<tr><td>65536 a 65551</td><td>Documentação, 32 bits (RFC 5398)</td></tr>
<tr><td>65552 a 131071</td><td>Reservados</td></tr>
<tr><td>131072 a 4199999999</td><td>Públicos de 32 bits</td></tr>
<tr><td><b>4200000000 a 4294967294</b></td><td>Privados, 32 bits (RFC 6996)</td></tr>
<tr><td>4294967295</td><td>Reservado (RFC 7300)</td></tr></table></div>
<p>Os ASNs de 32 bits (RFC 6793) também se escrevem como dois números de 16 bits separados por ponto, a notação <b>asdot</b>: 1.10 = 1 × 65.536 + 10 = 65.546.</p>
<p>O <b>AS_TRANS</b> (23456) é o número que um roteador com ASN de 32 bits usa ao falar com um vizinho antigo, que só entende 16 bits.</p>
<p class="muted">Registro da IANA consultado em 16/12/2026 (atualizado em 01/06/2026). O curso usa os ASNs de documentação.</p>`},
{t:"Quem paga a quem",html:`<p>Duas relações explicam quase toda a Internet:</p>
<div class="tw"><table><tr><th>Relação</th><th>Quem paga</th><th>O que se troca</th></tr>
<tr><td><b>Cliente → provedor</b> (trânsito)</td><td>O cliente</td><td>O provedor leva o tráfego do cliente a <b>toda</b> a Internet e anuncia as redes do cliente a todos</td></tr>
<tr><td><b>Par ↔ par</b> (<i>peering</i>)</td><td>Em geral, ninguém</td><td>Cada um entrega ao outro só o tráfego destinado à <b>rede do outro e aos clientes dele</b></td></tr></table></div>
<p>A mesma empresa pode ser cliente de um AS, par de outro e provedor de um terceiro. A relação é de cada par de ASs, não do AS como um todo.</p>`},
{t:"O caminho entre ASs",html:`<p>Entre dois ASs, o que importa não é cada roteador, mas cada AS atravessado. O BGP guarda, em cada rota, essa lista: o <b>AS_PATH</b> (aula 8.2).</p>
<p><b>Medido no Lab 8.1</b> (Packet Tracer): a borda da empresa (AS 64500) viu 203.0.113.0/24 por dois caminhos, <span class="mono">64501 64503</span> e <span class="mono">64502 64503</span>. Cada um tem o AS de um provedor e o do dono do prefixo. O próprio bloco da empresa aparece sem nenhum AS: ele nasceu ali.</p>
<p>Quais rotas cada AS repassa a quem decorre das relações: é a "regra de ouro" da aula 8.3.</p>`},
{t:"IXPs e o IX.br",html:`<p>Um <b>IXP</b> (ponto de troca de tráfego) é uma infraestrutura, em geral uma rede de camada 2 de alta capacidade, onde muitos ASs se ligam para fazer peering entre si. Assim, ninguém precisa de um enlace dedicado para cada par.</p>
<p>No Brasil, o <b>IX.br</b>, operado pelo NIC.br, tem pontos de troca em várias cidades.</p>
<p><b>Peering não é de graça.</b> Ele exige porta e transporte até o IXP e só cobre o tráfego trocado com os participantes. O restante continua indo pelo trânsito pago.</p>`},
{t:"Presença própria na Internet",html:`<ol><li><b>Um bloco de endereços.</b> Do provedor, ele não é portável: troca-se de provedor, trocam-se os endereços. Do registro regional, é portável; no Brasil, pelo Registro.br, sob o LACNIC.</li>
<li><b>Um ASN</b>, quando há mais de um provedor e se quer anunciar o mesmo bloco pelos dois.</li>
<li><b>Anunciar o prefixo por BGP</b> aos provedores (aula 8.2).</li>
<li><b>Registrar o domínio</b> e manter servidores DNS autoritativos (Módulo 10).</li></ol>
<p>Sem os passos 1 a 3, cada provedor só leva o tráfego dos endereços que ele mesmo forneceu.</p>`},
{t:"Hierarquia, na prática",html:`<p>Há três tipos de AS:</p>
<ul><li>provedores de <b>trânsito</b> de grande alcance;</li>
<li>provedores <b>regionais</b>, que compram trânsito deles e vendem aos clientes;</li>
<li>provedores de <b>conteúdo</b> com redes próprias, ligadas diretamente a muitos provedores e IXPs.</li></ul>
<p>A estrutura <b>não é uma árvore</b>: há ligações laterais (peering) em todos os níveis. É por isso que um mesmo destino costuma ter vários caminhos, e a escolha entre eles é política (aula 8.3).</p>`},
{t:"Anycast",html:`<ul><li>O <b>mesmo prefixo</b> é anunciado de vários lugares do mundo.</li>
<li>O roteamento leva cada usuário ao ponto "mais próximo" segundo a política e o caminho BGP, não necessariamente o mais próximo em quilômetros.</li>
<li>É usado por servidores DNS, inclusive os raiz, e por <b>CDNs</b> (<i>Content Delivery Networks</i>, redes de distribuição de conteúdo: servidores espalhados que entregam o conteúdo perto do usuário).</li></ul>
<p><b>Cuidado:</b> se a rota mudar no meio de uma conexão TCP, os pacotes passam a chegar a outro servidor, que não conhece a conexão, e ela pode cair. Por isso, o anycast é mais comum em transações curtas, como o DNS sobre UDP, ou em serviços com mecanismos próprios de continuidade (RFC 4786).</p>`},
{t:"Exemplo e erros comuns",html:`<p><b>Exemplo 8.1.1.</b> Uma usuária de um provedor regional (AS 64501) acessa um site num provedor de conteúdo (AS 64503).</p>
<ul><li>Pelo trânsito contratado, o caminho é 64501 → 64502 → 64503, e o regional paga pelo volume.</li>
<li>Se os dois estão no mesmo IXP, o caminho é 64501 → 64503 por peering, e o custo é só a porta.</li></ul>
<p>A política do regional prefere o peering: menos ASs no caminho e, em geral, menor latência.</p>
<p><b>"Ter dois provedores exige BGP."</b> Não. Dá para ter dois provedores com rotas padrão e NAT por provedor (Módulo 10). O preço:</p>
<ul><li>cada provedor só leva o tráfego dos próprios endereços;</li>
<li>uma falha muda os endereços públicos usados.</li></ul>
<p><b>"Peering é de graça, então é sempre melhor."</b> Ele exige porta e transporte, e só cobre os participantes.</p>`}];
