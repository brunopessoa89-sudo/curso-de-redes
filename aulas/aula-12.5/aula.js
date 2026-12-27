/* Aula do professor — Aula 12.5. Uma seção por slide. Base: Aula 12.5 da cópia de revisão (v2_revisao/modulo-12.md), com o lote L12e.
   Comportamento em laboratório: ficha do Lab 12.2 (Packet Tracer 9.0.1 e EVE-NG). Fontes no LEIA-ME. */
window.AULA=[
{t:"O porteiro com uma lista",html:`<p>Uma <b>ACL</b> é um porteiro com uma lista na mão. Chega um pacote, e ele lê de cima para baixo. Na <b>primeira</b> linha que combina, decide: passa ou não passa. E para de ler.</p>
<p>Se chegar ao fim sem achar nada, o porteiro barra. Essa última regra não aparece escrita em lugar nenhum. É o <b>deny implícito</b>.</p>
<p>Daí nascem os dois erros mais comuns: a ordem trocada e a lista que só tem proibições. Uma lista só de "não" barra o mundo inteiro.</p>`},
{t:"A máscara ao contrário",html:`<p>A máscara curinga responde, bit a bit: <b>preciso conferir?</b> Zero: confira. Um: tanto faz.</p>
<p>Para uma rede comum, faça 255 menos cada número da máscara. Uma /24 vira 0.0.0.255. Uma /20 vira 0.0.15.255.</p>
<p>Dois apelidos poupam erros: <code>host</code>, para um só endereço, e <code>any</code>, para qualquer um.</p>
<p>Ao contrário da máscara de rede, a curinga pode ter buracos. <code>0.0.1.3</code> pega dois enlaces /30 vizinhos de uma vez. É elegante, mas quem lê depois sofre. Duas linhas claras costumam valer mais.</p>`},
{t:"Padrão ou estendida?",html:`<p>A ACL <b>padrão</b> é um porteiro que só olha de onde você vem. A <b>estendida</b> olha de onde, para onde e fazendo o quê.</p>
<p>Por isso, moram em lugares diferentes:</p>
<ul><li>a padrão, perto do <b>destino</b>. Se ficar perto da origem, barra você para tudo;</li><li>a estendida, perto da <b>origem</b>. Como ela é precisa, é melhor barrar cedo e não gastar a rede.</li></ul>
<p>No laboratório, a mesma ACL padrão, no lugar errado, tirou também a Internet do PC.</p>`},
{t:"Dentro ou fora? Do roteador",html:`<p>Os sentidos <code>in</code> e <code>out</code> confundem porque pensamos na rede. Pense no <b>roteador</b>. Imagine-se dentro dele.</p>
<p><code>in</code> é o que entra em você por aquela porta. <code>out</code> é o que sai de você por ela.</p>
<p>O PC manda um pacote: para o roteador, ele está <b>entrando</b>. Então, para controlar o que a LAN envia, use <code>in</code> na porta da LAN.</p>
<p>Cabe uma lista por porta, por sentido e por protocolo. Aplicar a segunda <b>substitui</b> a primeira, sem aviso.</p>`},
{t:"Escreva a política em português",html:`<p>Não comece pelo comando. Comece por uma tabela: quem, para onde, fazendo o quê, e <b>por quê</b>.</p>
<p>Depois, ordene: o específico primeiro, o geral no fim. "Só o PC-ADM acessa o servidor de gerência" vem antes de "a LAN não acessa a rede de servidores", que vem antes de "o resto pode".</p>
<p>E use <code>remark</code>. Daqui a um ano, alguém vai perguntar para que serve aquela linha. Provavelmente, você mesmo.</p>`},
{t:"O que derruba a rede sem querer",html:`<p>Uma ACL correta no papel pode parar a rede. Os suspeitos:</p>
<ul><li><b>DHCP:</b> quem ainda não tem IP sai como 0.0.0.0. "Permitir só a minha rede" barra o pedido;</li><li><b>ICMP:</b> barrar tudo quebra a descoberta do maior pacote possível, e algumas páginas travam pela metade;</li><li><b>o próprio roteador:</b> a lista de entrada também vale para o que é destinado a ele, como o OSPF;</li><li><b>você:</b> a sua sessão SSH também é tráfego.</li></ul>
<p>Antes de aplicar de longe, agende um <code>reload in 10</code>. Se cair, o roteador volta sozinho.</p>`},
{t:"Porteiro sem memória",html:`<p>A ACL não lembra de nada. Você fez uma pergunta ao DNS; a resposta volta; e o porteiro não sabe que você perguntou.</p>
<p>Para o TCP, há um truque: <code>established</code>. Ele deixa passar quem diz "estou respondendo", porque traz o sinal ACK ou RST. Mas qualquer um pode <b>dizer</b> isso.</p>
<p>Para o UDP, nem esse truque existe. No laboratório, a lista de borda deixou a web funcionar e parou o DNS.</p>
<p>Quem precisa de memória usa o <b>firewall com estado</b>. Vem na aula 12.8.</p>`},
{t:"Mexer sem quebrar",html:`<p>As linhas são numeradas de 10 em 10, justamente para caberem outras no meio. Quer entrar entre a 30 e a 40? Escreva <code>35</code> na frente.</p>
<p>Três cuidados:</p>
<ol><li>crie a lista <b>antes</b> de aplicá-la;</li><li>numa numerada, <code>no access-list 10</code> apaga tudo. Para mexer numa linha só, entre por <code>ip access-list standard 10</code>;</li><li>uma linha nova depois de outra mais ampla nunca será lida. Ela existe, mas está <b>morta</b>.</li></ol>`},
{t:"Os contadores contam a história",html:`<p>Cada linha tem um contador. Ele é a sua melhor testemunha.</p>
<p>Zere, faça <b>um</b> teste e olhe. O contador subiu na linha que você esperava? Ótimo. Subiu em outra? Achou o erro. Não subiu em nenhuma? O pacote nem passou por ali, ou caiu no deny que não aparece.</p>
<p>Por isso, muita gente escreve o último <code>deny ip any any</code>: o efeito é o mesmo, mas agora ele <b>conta</b>.</p>
<p>E teste sempre os dois lados: o que deve passar e o que não deve.</p>`}
];
