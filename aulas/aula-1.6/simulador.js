/* Aula 1.6: "Inspetor de mensagens" e "leia o registro de acessos". Mensagens, nomes e endereços são inventados. */
(function(){
/* cada trecho: [texto, é sinal de golpe?, explicação] */
const MSG=[
{tipo:"E-mail",rot:"Pagamento urgente",golpe:true,ctx:"Você trabalha no setor financeiro. Marta é a diretora da empresa.",
 t:[["De: Marta (Diretoria) &lt;marta@empresa-pagamentos.example&gt;",1,"O domínio da empresa é <code>empresa.example</code>. <code>empresa-pagamentos.example</code> é outro domínio, parecido de propósito. O nome que aparece antes do endereço pode ser escrito por qualquer um."],
  ["Assunto: Pagamento ainda hoje",0,"Pedidos com prazo existem no trabalho. Sozinho, o assunto não prova nada. Aqui ele pesa por causa do resto."],
  ["Estou em reunião e não posso atender ligação.",1,"Serve para impedir a conferência por telefone, que desmascararia o golpe."],
  ["Faça um pagamento para um fornecedor novo. A conta está no anexo.",1,"Dinheiro para uma conta nova, pedido só por mensagem, com um anexo que você não esperava. Não abra o anexo."],
  ["Não comente com ninguém por enquanto.",1,"O segredo impede que um colega perceba o golpe."],
  ["Obrigada, Marta",0,"Assinar com o nome não prova quem escreveu, e também não é sinal de golpe."]],
 acoes:[["Responder à mensagem perguntando se o pedido é verdadeiro","A resposta vai para quem mandou a mensagem, que vai confirmar o pedido."],
  ["Não pagar, confirmar com Marta por um canal que você já conhece e avisar a equipe de segurança","A confirmação fica fora do alcance de quem escreveu, e a equipe pode alertar os colegas."],
  ["Apagar a mensagem e não falar nada, para não criar alarme","Outras pessoas podem receber a mesma mensagem, e a prova se perde."]],c:1},
{tipo:"E-mail",rot:"Manutenção no sábado",golpe:false,ctx:"Você usa o servidor de arquivos da empresa todos os dias.",
 t:[["De: Equipe de TI &lt;ti@empresa.example&gt;",0,"O domínio é o da empresa. Isso ajuda, mas o remetente de um e-mail pode ser falsificado, então o domínio certo não basta para confiar em um pedido perigoso."],
  ["Assunto: Manutenção do servidor de arquivos no sábado",0,"Um aviso com data e assunto claros é rotina."],
  ["O servidor ficará parado sábado, das 8h às 12h.",0,"Há horário, mas ninguém pede para você agir com pressa nem ameaça."],
  ["Salve e feche seus arquivos antes de sair na sexta-feira.",0,"É um pedido com prazo. Um prazo sozinho não acusa: aqui a ação não entrega senha, dinheiro nem acesso."],
  ["Não é preciso informar senha nem instalar nada.",0,"A mensagem não pede nada que um golpista queira."],
  ["Dúvidas: abra um chamado no portal de sempre, https://portal.empresa.example",0,"Ter um link não é sinal por si só. O endereço está à vista, é do domínio da empresa e você pode chegar ao portal pelo seu próprio favorito."]],
 acoes:[["Salvar os arquivos na sexta e, se tiver dúvida, usar o portal pelo caminho que você já conhece","Você aproveita o aviso sem depender do link da mensagem."],
  ["Marcar como golpe, porque tem link e prazo, e ignorar","Você pode perder trabalho no sábado. E alarmes falsos fazem a equipe levar as denúncias menos a sério."],
  ["Responder enviando sua senha, para a TI conferir os seus arquivos","A mensagem nem pediu. Senha não se envia a ninguém, nem a um remetente verdadeiro."]],c:0},
{tipo:"SMS",rot:"Pacote retido",golpe:true,ctx:"Mensagem de um número que não está na sua agenda. SMS (Short Message Service) é a mensagem de texto do celular.",
 t:[["Entregas: seu pacote está retido.",0,"Muita gente espera uma encomenda, e o golpista conta com isso. Sozinha, a frase não prova golpe."],
  ["Pague a taxa de R$ 4,90 em até 2 horas ou ele será devolvido.",1,"Pressa e ameaça, com valor baixo para você pagar sem pensar."],
  ["http://entregas-liberar.example/taxa",1,"Endereço que não é o de nenhuma loja ou transportadora que você conhece. Começa com <code>http</code>, sem a cifra do HTTPS (a navegação cifrada)."],
  ["Informe na página os dados do seu cartão.",1,"Este é o objetivo: capturar o cartão. A taxa pequena é a isca."]],
 acoes:[["Pagar, porque o valor é pequeno e o risco é baixo","O valor cobrado não é o risco. Quem recebe os dados do cartão pode usá-lo depois, com outro valor."],
  ["Responder pedindo mais informações","A resposta confirma que o seu número está ativo, e você continua falando com o golpista."],
  ["Não tocar no link e conferir a encomenda no aplicativo ou no site da loja que você já usa","Se houver mesmo uma pendência, ela aparece no canal da loja."]],c:2},
{tipo:"SMS",rot:"Código de verificação",golpe:false,ctx:"Você acabou de tentar entrar no aplicativo do seu banco, e a tela está pedindo um código. A mensagem chega do número curto que o banco sempre usa.",
 t:[["Banco Exemplo: seu código de acesso é 482913.",0,"Você pediu o acesso agora, então o código é esperado. Um código sem você ter pedido seria motivo de alerta."],
  ["Ele vale por 5 minutos.",0,"Prazo curto protege a sua conta. A pressa pesa contra a mensagem quando empurra você a entregar algo ou a pagar."],
  ["Não informe este código a ninguém, nem a quem diga ser do banco.",0,"É uma orientação de proteção. A mensagem não pede resposta nem traz link."]],
 acoes:[["Ler o código em voz alta para quem ligar em nome do banco","Quem tem o código pode entrar na sua conta. É exatamente o que a mensagem avisa para não fazer."],
  ["Digitar o código só no aplicativo que você abriu","O código vai para quem você mesmo procurou, e para mais ninguém."],
  ["Apagar e bloquear o número, porque tem um código e um prazo","Você não consegue entrar na conta e deixa de receber os próximos avisos do banco."]],c:1},
{tipo:"Aviso de sistema",rot:"Vírus detectado",golpe:true,ctx:"Uma janela apareceu enquanto você navegava. Ela imita um aviso do sistema.",
 t:[["ALERTA DO SISTEMA: vírus detectado no seu computador!",1,"Letras de alarme dentro de uma página. Uma página aberta no navegador não faz o exame dos arquivos do computador que o antivírus instalado faz."],
  ["Endereço na barra do navegador: http://limpeza-rapida.example",1,"O aviso é uma página de um site desconhecido, e não o antivírus instalado."],
  ["Ligue agora para o suporte no número da tela.",1,"Suporte falso: quem atende é o golpista."],
  ["Instale o programa de acesso remoto para o técnico limpar.",1,"Daria a um desconhecido o controle do computador."],
  ["Aviso gerado às 14h32.",0,"Um horário é informação neutra. Ele não torna a janela verdadeira nem falsa."]],
 acoes:[["Ligar para o número e deixar o técnico olhar","Você entrega o controle do computador a quem criou o alerta."],
  ["Clicar em todos os botões da janela até ela sumir","Qualquer botão da página pode baixar um programa. O desenho de um botão Fechar não garante que ele feche."],
  ["Fechar a aba ou o navegador, não instalar nada e avisar a equipe de TI","Nada é entregue, e a equipe pode conferir o computador com as ferramentas dela."]],c:2}];

const h=(u,o,f,s)=>({u,o,ok:!!f,h:s});
const LOGS=[
{rot:"Registro A",c:0,L:[h("ana","10.1.1.21",1,"08:00:05"),h("marcos","203.0.113.50",0,"08:01:02"),h("marcos","203.0.113.50",0,"08:01:03"),h("marcos","203.0.113.50",0,"08:01:04"),h("lia","10.1.1.30",1,"08:01:04"),h("marcos","203.0.113.50",0,"08:01:05"),h("marcos","203.0.113.50",0,"08:01:06"),h("marcos","203.0.113.50",0,"08:01:07")],
 porque:"Uma conta (marcos) recebeu seis erros em seis segundos, todos da mesma origem. O ritmo é de programa, e não de pessoa digitando: é o desenho da força bruta.",
 passo:"Avisar a segurança, barrar a origem 203.0.113.50 e conferir se houve algum acesso com sucesso dela. A autenticação de múltiplos fatores (MFA) protege mesmo que a senha seja descoberta."},
{rot:"Registro B",c:1,L:[h("bia","198.51.100.23",0,"09:10:00"),h("caio","198.51.100.23",0,"09:10:30"),h("duda","10.1.1.44",1,"09:10:41"),h("davi","198.51.100.23",0,"09:11:00"),h("elis","198.51.100.23",0,"09:11:30"),h("fabio","198.51.100.23",0,"09:12:00"),h("gina","198.51.100.23",1,"09:12:30"),h("hugo","198.51.100.23",0,"09:13:00")],
 porque:"Uma origem errou uma vez em cada uma de várias contas e acertou uma (gina). Contando por usuário, cada um tem só um erro e nada chama atenção. Contando por origem, aparecem sete contas. O registro não mostra as senhas, então não separa com certeza uma senha comum de pares roubados de outro site.",
 passo:"Avisar a segurança, barrar a origem 198.51.100.23 e tratar a conta gina como invadida: encerrar a sessão, trocar a senha e ativar a autenticação de múltiplos fatores (MFA)."},
{rot:"Registro C",c:2,L:[h("nina","10.1.1.25",0,"13:02:10"),h("otto","10.1.1.26",1,"13:02:15"),h("nina","10.1.1.25",0,"13:02:40"),h("paula","10.1.1.27",1,"13:03:00"),h("nina","10.1.1.25",1,"13:04:20"),h("rui","10.1.1.28",1,"13:05:02")],
 porque:"Só nina errou: duas vezes, com intervalo de gente digitando, do mesmo computador da rede interna, e depois entrou. Os outros entraram cada um do seu computador. É o desenho de quem esqueceu a senha.",
 passo:"Nada a bloquear. Se quiser, confirmar com nina. Origem interna não prova que está tudo bem: o que pesa aqui é o conjunto de poucos erros, uma só conta e ritmo humano."}];
const CONC=[["Força bruta: muitas senhas contra uma conta","Força bruta mostraria muitos erros seguidos no mesmo usuário."],
 ["Uma origem tentando muitas contas (senha comum ou senha vazada)","Esse ataque mostraria a mesma origem em muitos usuários, com poucos erros em cada um."],
 ["Uso normal, com uma senha esquecida","Uso normal mostraria poucos erros, em uma conta, no ritmo de uma pessoa, e depois a entrada."]];
const CUSTO=["Tratar como força bruta o que não é leva a bloquear quem não precisa e a olhar para a conta errada.","Tratar como ataque a muitas contas o que não é leva a trocar senhas sem motivo e a desviar a equipe.","Chamar de normal um ataque deixa a origem continuar tentando, sem ninguém avisado."];

const CSS=`.smx .smt{display:block;width:100%;text-align:left;font:inherit;background:var(--card);color:var(--tx);border:1px dashed var(--tx2);border-radius:8px;padding:8px 10px;margin:4px 0;cursor:pointer;overflow-wrap:anywhere}
.smx .smt:disabled{cursor:default}.smx .smt[aria-pressed=true]{border:2px solid #d97706;background:rgba(217,119,6,.14)}.smx .smt[aria-pressed=true]::before{content:"Suspeito: ";font-weight:700}
.smx fieldset{border:1px solid var(--bd);border-radius:10px;margin:12px 0;min-width:0}.smx legend{font-weight:700}.smx label.smo{display:block;padding:7px 4px;cursor:pointer}
.smx :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.smx .smc{border-top:1px solid var(--bd);padding:8px 0;overflow-wrap:anywhere}
.smx .smw{overflow-x:auto}.smx .smw td,.smx .smw th{padding:6px}.smx pre{white-space:pre;font-size:12.5px}`;
const fb=(ok,t)=>`<div class="fb ${ok?"ok":"no"}">${t}</div>`;

window.M1_SIM={nome:"Inspetor de mensagens",monta(el){
 const novo=()=>({m:new Set(),v:null,a:null,fim:false});
 const est=MSG.map(novo);let n=0;const L=LOGS.map(()=>({g:"",r:null,fim:false}));let k=0;
 el.classList.add("smx");
 el.innerHTML=`<style>${CSS}</style><h2>Inspetor de mensagens</h2><p class="muted">Mensagens inventadas. A sua empresa usa o domínio <code>empresa.example</code>. TI quer dizer Tecnologia da Informação. Toque nos trechos que você acha suspeitos, decida se é golpe e diga o que fazer. Nada aqui abre link.</p>
 <div class="row" id="sm6-nav" role="group" aria-label="Mensagens"></div><div id="sm6-msg"></div><p class="muted" id="sm6-placar" role="status"></p>
 <hr><h2>Leia o registro de acessos</h2><p class="muted">Registro (log) é a lista do que aconteceu, com horário. Endereços e nomes ilustrativos. Agrupe e conclua.</p>
 <div class="row" id="sm6-logs" role="group" aria-label="Registros"></div><div id="sm6-log"></div>`;
 const $=id=>el.querySelector("#"+id);
 const placar=()=>{const f=est.map((e,i)=>({e,i})).filter(x=>x.e.fim);$("sm6-placar").textContent=`Mensagens conferidas: ${f.length} de ${MSG.length}. Vereditos certos: ${f.filter(x=>x.e.v===+MSG[x.i].golpe).length}. Ações certas: ${f.filter(x=>x.e.a===MSG[x.i].c).length}.`};
 const nav=()=>{$("sm6-nav").innerHTML=MSG.map((m,i)=>`<button type="button" class="chip" data-i="${i}" aria-pressed="${i===n}">${i+1}. ${m.rot}${est[i].fim?" ✓":""}</button>`).join("");$("sm6-nav").querySelectorAll("button").forEach(b=>b.onclick=()=>{n=+b.dataset.i;nav();msg();$("sm6-nav").children[n].focus()})};
 function msg(){const M=MSG[n],E=est[n],box=$("sm6-msg");
  box.innerHTML=`<h3 id="sm6-tit" tabindex="-1">Mensagem ${n+1}: ${M.tipo}</h3><p>${M.ctx}</p><div role="group" aria-label="Trechos da mensagem. Marque os suspeitos.">${M.t.map((t,i)=>`<button type="button" class="smt" data-i="${i}" aria-pressed="${E.m.has(i)}" ${E.fim?"disabled":""}>${t[0]}</button>`).join("")}</div>
  <fieldset><legend>É golpe ou legítima?</legend>${[["Legítima",0],["Golpe",1]].map(([r,v])=>`<label class="smo"><input type="radio" name="sm6-v" value="${v}" ${E.v===v?"checked":""} ${E.fim?"disabled":""}> ${r}</label>`).join("")}</fieldset>
  <fieldset><legend>O que você faz?</legend>${M.acoes.map((a,i)=>`<label class="smo"><input type="radio" name="sm6-a" value="${i}" ${E.a===i?"checked":""} ${E.fim?"disabled":""}> ${a[0]}</label>`).join("")}</fieldset>
  <div class="row"><button type="button" class="btn" id="sm6-ok" ${E.fim?"hidden":""}>Conferir</button><button type="button" class="btn sec" id="sm6-ref" ${E.fim?"":"hidden"}>Refazer esta mensagem</button>${n<MSG.length-1?`<button type="button" class="btn sec" id="sm6-prox">Próxima mensagem</button>`:""}</div><div id="sm6-res" aria-live="polite"></div>`;
  box.querySelectorAll(".smt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;E.m.has(i)?E.m.delete(i):E.m.add(i);b.setAttribute("aria-pressed",E.m.has(i))});
  box.querySelectorAll("[name=sm6-v]").forEach(r=>r.onchange=()=>E.v=+r.value);box.querySelectorAll("[name=sm6-a]").forEach(r=>r.onchange=()=>E.a=+r.value);
  $("sm6-ok").onclick=()=>{if(E.v===null||E.a===null){$("sm6-res").innerHTML=fb(false,"Falta dizer se é golpe ou legítima e o que fazer.");return}E.fim=true;nav();msg();placar();$("sm6-ref").focus()};
  $("sm6-ref").onclick=()=>{est[n]=novo();nav();msg();placar();$("sm6-tit").focus()};
  const p=$("sm6-prox");if(p)p.onclick=()=>{n++;nav();msg();$("sm6-tit").focus()};
  if(E.fim)correcao()}
 function correcao(){const M=MSG[n],E=est[n],okV=E.v===+M.golpe,okA=E.a===M.c;
  const cons=okV?"":M.golpe?" Ao tratar um golpe como legítimo, você faria o que a mensagem pede: é assim que dinheiro, senha ou acesso se perdem.":" Ao tratar uma mensagem legítima como golpe, um aviso verdadeiro é ignorado e a equipe de segurança gasta tempo à toa.";
  $("sm6-res").innerHTML=fb(okV,`${okV?"✓ Certo":"✗ Não"}: é <b>${M.golpe?"golpe":"legítima"}</b>.${cons}`)+fb(okA,`<b>${okA?"✓ Boa ação.":"✗ Essa ação não serve."}</b> ${M.acoes[E.a][1]}${okA?"":` <br><b>Melhor:</b> ${M.acoes[M.c][0]}. ${M.acoes[M.c][1]}`}`)+
  `<h3>Trecho por trecho</h3>${M.t.map((t,i)=>{const m=E.m.has(i);return`<div class="smc"><b>${t[1]?(m?"✓ Sinal que você marcou":"✗ Sinal que passou"):(m?"✗ Marcado, mas não é sinal":"✓ Não é sinal")}</b><br><i>${t[0]}</i><br>${t[2]}</div>`}).join("")}`+
  (M.golpe?"":`<p class="aviso">Esta é legítima, mas a aparência sozinha nunca garante. Se uma mensagem assim pedisse senha, código, dinheiro ou instalação, pare e confirme por um canal que você já conhece.</p>`)}
 const lnav=()=>{$("sm6-logs").innerHTML=LOGS.map((l,i)=>`<button type="button" class="chip" data-i="${i}" aria-pressed="${i===k}">${l.rot}${L[i].fim?" ✓":""}</button>`).join("");$("sm6-logs").querySelectorAll("button").forEach(b=>b.onclick=()=>{k=+b.dataset.i;lnav();log();$("sm6-logs").children[k].focus()})};
 function grupos(G,por){const outro=por==="u"?"o":"u",m=new Map();G.L.forEach(x=>{const g=m.get(x[por])||{f:0,s:0,o:new Set()};x.ok?g.s++:g.f++;g.o.add(x[outro]);m.set(x[por],g)});
  return`<div class="smw"><table><caption class="muted">Agrupado por ${por==="u"?"usuário":"origem"}</caption><tr><th>${por==="u"?"Usuário":"Origem"}</th><th>Falhas</th><th>Sucessos</th><th>${por==="u"?"Origens usadas":"Usuários tentados"}</th></tr>${[...m].sort((a,b)=>b[1].f-a[1].f||b[1].o.size-a[1].o.size).map(([nome,g])=>`<tr><td>${nome}</td><td>${g.f}</td><td>${g.s}</td><td>${g.o.size}: ${[...g.o].join(", ")}</td></tr>`).join("")}</table></div>`}
 function log(){const G=LOGS[k],S=L[k],box=$("sm6-log");
  box.innerHTML=`<pre tabindex="0" aria-label="${G.rot}, linhas do registro">${G.L.map(x=>`${x.h} ${x.ok?"sucesso":"falha  "} usuario=${x.u.padEnd(6)} origem=${x.o}`).join("\n")}</pre>
  <div class="row"><button type="button" class="chip" data-g="u" aria-pressed="${S.g==="u"}">Agrupar por usuário</button><button type="button" class="chip" data-g="o" aria-pressed="${S.g==="o"}">Agrupar por origem</button></div><div id="sm6-grp" aria-live="polite">${S.g?grupos(G,S.g):""}</div>
  <fieldset><legend>O que este registro mostra?</legend>${CONC.map((c,i)=>`<label class="smo"><input type="radio" name="sm6-c" value="${i}" ${S.r===i?"checked":""}> ${c[0]}</label>`).join("")}</fieldset><button type="button" class="btn" id="sm6-lok">Concluir</button><div id="sm6-lres" aria-live="polite"></div>`;
  box.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{S.g=b.dataset.g;box.querySelectorAll("[data-g]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("sm6-grp").innerHTML=grupos(G,S.g)});
  box.querySelectorAll("[name=sm6-c]").forEach(r=>r.onchange=()=>{S.r=+r.value;S.fim=false;lnav();$("sm6-lres").innerHTML=""});
  const res=()=>{$("sm6-lres").innerHTML=S.r===G.c?fb(true,`✓ Certo. ${G.porque}<br><b>Próximo passo:</b> ${G.passo}`):fb(false,`✗ Não. ${CONC[S.r][1]} Não é o que está aqui. ${CUSTO[S.r]} Agrupe das duas formas e compare.`)};
  $("sm6-lok").onclick=()=>{if(S.r===null){$("sm6-lres").innerHTML=fb(false,"Escolha uma das três conclusões.");return}if(S.r===G.c){S.fim=true;lnav()}res()};
  if(S.fim)res()}
 nav();msg();placar();lnav();log()}};
})();
