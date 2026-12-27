/* Explicação do professor própria de cada recurso — Aula 1.6. A teoria está em aula.js (abaixo dos slides); aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>Leia o mapa como um funil, do geral para o específico.</p>
<ul><li><b>O que proteger:</b> <i>CIA</i>. As três propriedades são a régua com que se mede qualquer ameaça.</li>
<li><b>Como pensar o risco:</b> <i>Conceitos</i>. Vulnerabilidade, ameaça e ataque formam uma sequência: sem a primeira, a segunda não tem o que explorar.</li>
<li><b>Onde o risco aparece:</b> <i>Usuário</i> e <i>Rede</i> dividem as ameaças pelo alvo. As do usuário dependem de enganar uma pessoa; as da rede, de explorar como os protocolos funcionam.</li>
<li><b>Dois casos aprofundados:</b> <i>DDoS</i> e <i>Spoofing</i> saem do ramo “Rede”. Estão ligados entre si: a origem falsificada é o que torna alguns ataques de negação de serviço ainda mais difíceis de rastrear.</li>
<li><b>Como reagir:</b> <i>Diagnóstico</i> e <i>Erros comuns</i> trazem tudo para o NOC: distinguir falha de ataque e evitar conclusões apressadas.</li></ul>`,
anim:`<p><b>O que cada ameaça atinge.</b> Clique em cada ameaça e observe quais propriedades acendem. Uma propriedade só acende quando a aula faz essa ligação; se nenhuma acender, a ameaça age por outro caminho, como enganar o usuário.</p>
<p><b>DoS, DDoS e origem falsificada.</b> Os pontos verdes são tráfego legítimo; os vermelhos, ataque; o contorno amarelo marca origem falsa. Escolha um cenário e ligue uma defesa de cada vez. Acompanhe dois indicadores: o uso do enlace e o placar do que chega ao servidor. A pergunta em cada combinação é: a defesa atua antes ou depois do ponto que satura? Na animação, todas as bordas aplicam a BCP 38; na prática, ela só reduz esses ataques onde os provedores a aplicam.</p>
<p><b>Painel do Exemplo 1.6.1.</b> Leia os três indicadores antes de escolher. Um enlace folgado com o servidor sobrecarregado aponta para um tipo de problema; o contrário apontaria para outro.</p>
<p><b>Exercício.</b> Os seis itens foram montados a partir das definições da aula. Para classificar, pergunte: é uma fraqueza, quem pode explorá-la, ou a ação em si?</p>`,
info:`<p><b>A tríade CIA.</b> Cada cartão tem a propriedade, uma definição curta e o ataque típico. Use o ataque típico como exemplo para lembrar a propriedade.</p>
<p><b>Da fraqueza à ação.</b> As setas indicam dependência: o ataque precisa de uma ameaça, que precisa de uma vulnerabilidade. Corrigir a vulnerabilidade quebra a cadeia.</p>
<p><b>Ameaças comuns.</b> A coluna “onde age” diz qual defesa faz sentido: ameaças que agem no usuário pedem treinamento; as que agem na rede, controles técnicos.</p>
<p><b>DDoS: onde se defende.</b> Leia de dentro para fora: do firewall da vítima até as bordas das origens. Quanto mais perto das origens, mais eficaz a defesa contra volume.</p>`,
sim:`<p>Cada chamado traz o que o NOC observou. Escolha a leitura ou a ação mais adequada, sem presumir que todo problema é ataque. Depois de responder, a correção indica de qual parte da aula vem o caso.</p>`,
pratica:`<p>Esta atividade é só de observação, e assim deve continuar: não abra links nem anexos suspeitos e não faça nenhum teste de ataque. O objetivo é treinar o olhar para reconhecer as ameaças da aula no seu dia a dia.</p>
<p>A última parte, a linha de base, liga esta aula às anteriores: sem saber como a sua rede se comporta normalmente, não há como dizer se um pico é ataque ou uso legítimo. Guarde os números junto com os da Aula 1.5.</p>
<p>Não registre senhas, nem de forma parcial; responda só “sim” ou “não” onde a atividade pedir.</p>`};
