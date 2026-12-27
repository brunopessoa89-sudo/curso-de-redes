/* Motor comum das experiências multimídia. Uso: Experiencia({titulo, sub, slides, mapa, anim, info, sim, quiz, flash, pratica}).
   Cada chave ausente simplesmente não gera aba. Nada é buscado na internet: funciona aberto direto do disco. */
(function(){
const $=id=>document.getElementById(id);
const cor=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
window.mmCor=cor;

function perguntas(el,Q,fim){let i=0,pts=0;const id=el.id;
 function q(){if(i>=Q.length){el.innerHTML=`<p style="font-size:18px"><b>${pts} de ${Q.length}</b> certas.</p>${fim(pts,Q.length)}<button class="btn" id="${id}R">Refazer</button>`;$(id+"R").onclick=()=>{i=0;pts=0;q()};return}
  /* embaralha as alternativas a cada exibição, para a resposta certa não ficar sempre no mesmo lugar */
  const ord=Q[i].o.map((_,k)=>k);for(let k=ord.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[ord[k],ord[r]]=[ord[r],ord[k]]}
  const x={p:Q[i].p,e:Q[i].e,o:ord.map(k=>Q[i].o[k]),c:ord.indexOf(Q[i].c)};el.innerHTML=`<p class="muted">${i+1} de ${Q.length}</p><p style="font-size:17px">${x.p}</p>${x.o.map((o,j)=>`<button class="op" data-j="${j}">${o}</button>`).join("")}<div id="${id}F"></div>`;
  el.querySelectorAll(".op").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;el.querySelectorAll(".op").forEach(o=>{o.disabled=true;if(+o.dataset.j===x.c)o.classList.add("certa")});if(j===x.c)pts++;else b.classList.add("errada");
   $(id+"F").innerHTML=`<div class="fb ${j===x.c?"ok":"no"}">${j===x.c?"✓ Certo. ":"✗ Não. "}${x.e}</div><p><button class="btn" id="${id}N">${i<Q.length-1?"Próxima ▶":"Ver resultado"}</button></p>`;$(id+"N").onclick=()=>{i++;q()}})}
 q()}

/* Centro do mapa: se o texto não cabe em uma linha, quebra; o círculo só cresce quando precisa. */
function centroMapa(cx,cy,C){const g=document.createElement("canvas").getContext("2d"),F=[["700 15px system-ui,sans-serif",15],["12px system-ui,sans-serif",12]];
 const larg=(t,k)=>{g.font=F[k][0];return g.measureText(t).width},quebra=(t,k)=>{const L=[];String(t||"").split(" ").forEach(p=>{const u=L[L.length-1];if(u!==undefined&&larg(u+" "+p,k)<=116)L[L.length-1]=u+" "+p;else if(p)L.push(p)});return L};
 const a=quebra(C[0],0),b=quebra(C[1],1),L=[];
 if(a.length<2&&b.length<2){if(a[0])L.push([a[0],0,-6]);if(b[0])L.push([b[0],1,14])}
 else{const tot=a.length*17+b.length*15;let y=-tot/2;a.forEach(t=>{L.push([t,0,y+13]);y+=17});b.forEach(t=>{L.push([t,1,y+11]);y+=15})}
 const r=Math.ceil(Math.max(66,...L.map(([t,k,y])=>Math.hypot(larg(t,k)/2,Math.max(Math.abs(y-F[k][1]*.8),Math.abs(y+3)))+5)));
 return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor("--pri")}"/>`+L.map(([t,k,y])=>`<text x="${cx}" y="${cy+y}" text-anchor="middle" style="fill:#fff;${k?"font-size:12px":"font-weight:700;font-size:15px"}">${esc(t)}</text>`).join("")}
function mapa(svg,M){const W=1100,H=600,cx=550,cy=300,pal=["--c7","--c6","--c5","--c4","--c3","--c2","--c1","--pri"],R=M.ramos;let h="";
 R.forEach((r,i)=>{const a=i/R.length*2*Math.PI-Math.PI/2,x=cx+Math.cos(a)*215,y=cy+Math.sin(a)*185,c=cor(pal[i%pal.length]),sp=R.length>6?.2:.3;
  h+=`<g class="ramo"><line class="ln" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
  r[1].forEach((f,j)=>{const b=a+(j-(r[1].length-1)/2)*sp,k=j%2?1:0,fx=cx+Math.cos(b)*(370+k*30),fy=cy+Math.sin(b)*(255+k*20);
   h+=`<line class="ln" x1="${x}" y1="${y}" x2="${fx}" y2="${fy}"/><text x="${fx}" y="${fy}" dy="4" text-anchor="${Math.cos(b)>.2?"start":Math.cos(b)<-.2?"end":"middle"}">${esc(f)}</text>`});
  h+=`<rect x="${x-82}" y="${y-17}" width="164" height="34" rx="17" fill="${c}"/><text x="${x}" y="${y}" dy="4" text-anchor="middle" style="fill:#fff;font-weight:600">${esc(r[0])}</text></g>`});
 h+=centroMapa(cx,cy,M.centro);
 svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.innerHTML=h;const gs=[...svg.querySelectorAll(".ramo")];
 gs.forEach(g=>{const f=()=>gs.forEach(o=>o.style.opacity=o===g?1:.25);g.addEventListener("mouseenter",f);g.addEventListener("click",f)});svg.addEventListener("mouseleave",()=>gs.forEach(o=>o.style.opacity=1))}

/* Aula do professor: D.aula = [{t:"título", html:"texto"}], uma seção por slide (a seção i explica o slide i).
   Aparece uma única vez, abaixo dos slides (a seção do slide atual). As outras abas mostram só window.AULA_ABAS. */
const CSS_AULA=`.aula{border-left:5px solid var(--pri)}.aula h2{margin-top:0}.aula h3{margin:22px 0 6px;color:var(--pri)}.aula p,.aula li{line-height:1.7;font-size:16.5px}
.aula .sec{padding-bottom:6px;border-bottom:1px dashed var(--bd)}.aula .sec:last-child{border-bottom:0}.aula .quadro{background:var(--pri2);border-radius:10px;padding:10px 14px;margin:10px 0}
.aula summary{cursor:pointer;font:600 18px system-ui;color:var(--pri)}.aula .etq{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--tx2)}`;
/* A aula aparece uma única vez: a teoria, parte por parte, abaixo dos slides; nas outras abas, só a explicação
   própria daquele recurso, vinda de window.AULA_ABAS = {mapa, anim, info, sim, pratica} (quiz e flashcards não têm). */
const ROT_ABA={mapa:"Como os conceitos se ligam",anim:"O que a animação mostra",info:"Como ler o infográfico",sim:"Como fazer a simulação",pratica:"Antes de começar a prática"};
function aulaAba(k){const A=window.AULA_ABAS;if(!A||!A[k])return"";return `<div class="card aula"><p class="etq">📖 Explicação do professor · ${ROT_ABA[k]}</p>${A[k]}</div>`}
/* Para páginas que não usam o motor (a Aula 1.2, piloto): põe a aula do professor nas seções existentes.
   Devolve uma função mostra(i) para chamar quando o slide i aparecer. */
window.AulaAvulsa=function(A){const st=document.createElement("style");st.textContent=CSS_AULA;document.head.appendChild(st);
 const MAP={"s-mapa":"mapa","s-anim":"anim","s-info":"info","s-sim":"sim","s-lab":"pratica","s-pratica":"pratica"};
 document.querySelectorAll("main section").forEach(s=>{
  if(s.id==="s-slides"){s.insertAdjacentHTML("beforeend",`<div class="card aula"><p class="etq">📖 Explicação do professor · parte <span id="aNum"></span></p><h2 id="aTit"></h2><div id="aTxt"></div><div class="row" style="margin-top:14px"><button class="btn sec" id="aAntP">◀ Parte anterior</button><button class="btn" id="aProxP">Próxima parte ▶</button></div></div>`);
   $("aAntP").onclick=()=>{$("sAnt").click();s.scrollIntoView()};$("aProxP").onclick=()=>{$("sProx").click();s.scrollIntoView()}}
  else if(MAP[s.id]){const k=MAP[s.id];s.insertAdjacentHTML(k==="sim"||k==="pratica"?"afterbegin":"beforeend",aulaAba(k))}});
 return i=>{const k=Math.min(i,A.length-1);$("aNum").textContent=(k+1)+" de "+A.length;$("aTit").textContent=A[k].t;$("aTxt").innerHTML=A[k].html;$("aAntP").disabled=i===0;$("aProxP").disabled=i>=A.length-1}};
window.Experiencia=function(D){
 document.title=D.titulo+" · Experiência multimídia";
 if(D.aula){const st=document.createElement("style");st.textContent=CSS_AULA;document.head.appendChild(st)}
 document.body.innerHTML=`<header><h1>${D.titulo}</h1><p>${D.sub}</p></header><nav><div role="tablist" id="abas"></div></nav><main id="conteudo"></main>`;
 const main=$("conteudo"),S=[];const sec=(id,nome,html)=>{const s=document.createElement("section");s.id=id;s.dataset.nome=nome;s.innerHTML=html;main.appendChild(s);S.push(s);return s};
 let n=0;const nm=t=>(++n)+" · "+t;
 const AI=aulaAba;
 let dk=null;if(D.deck)sec("s-deck",nm("Videoaula e slides"),DeckHTML(D.deck)+(D.aula?`<details class="card aula"><summary>Texto do professor (${D.aula.length} partes)</summary>${D.aula.map(a=>`<div class="sec"><h3>${a.t}</h3>${a.html}</div>`).join("")}</details>`:""));
 if(D.slides)sec("s-slides",nm("Slides"),`<div class="card"><div class="slide" id="slide"></div><div class="row" style="margin-top:12px"><button class="btn sec" id="sAnt">◀ Anterior</button><button class="btn" id="sProx">Próximo ▶</button><span class="muted" id="sNum"></span><div class="dots" id="sDots"></div></div></div><p class="muted">Dica: use as setas ← → do teclado.</p>`+(D.aula?`<div class="card aula"><p class="etq">📖 Explicação do professor · parte <span id="aNum"></span></p><h2 id="aTit"></h2><div id="aTxt"></div><div class="row" style="margin-top:14px"><button class="btn sec" id="aAnt">◀ Parte anterior</button><button class="btn" id="aProx">Próxima parte ▶</button></div></div>`+"":""));
 if(D.mapa)sec("s-mapa",nm("Mapa mental"),`<div class="card"><h2>Mapa mental da aula</h2><p class="muted">Passe o mouse ou toque em um ramo para destacar.</p><svg id="mapa" width="100%" role="img" aria-label="Mapa mental"></svg></div>`+AI("mapa"));
 if(D.anim)sec("s-anim",nm("Animação"),D.anim.html+AI("anim"));
 if(D.info)sec("s-info",nm("Infográfico"),D.info+AI("info"));
 if(D.sim)sec("s-sim",nm("Simulação"),AI("sim")+`<div class="card"><h2>${D.sim.titulo}</h2><p class="muted">${D.sim.intro}</p><div id="sim"></div></div>`);
 if(D.quiz)sec("s-quiz",nm("Questionário"),`<div class="card"><h2>Questionário</h2><div id="quiz"></div></div>`);
 if(D.flash)sec("s-flash",nm("Flashcards"),`<div class="card"><h2>Flashcards</h2><p class="muted">Clique no cartão (ou espaço) para virar. Os que você errar voltam para o fim da pilha.</p><div class="flash" id="flash" tabindex="0"><div><div class="face" id="fF"></div><div class="face v" id="fV"></div></div></div><div class="row"><button class="btn sec" id="fErr">✗ Errei</button><button class="btn" id="fOk">✓ Acertei</button><span class="muted" id="fNum"></span></div></div>`);
 if(D.pratica)sec("s-pratica",nm(D.pratica.aba||"Laboratório"),AI("pratica")+D.pratica.html);
 S.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.dataset.nome;b.setAttribute("role","tab");b.onclick=()=>abre(i);$("abas").appendChild(b)});
 function abre(i){S.forEach((s,j)=>s.classList.toggle("on",i===j));[...$("abas").children].forEach((b,j)=>b.setAttribute("aria-selected",i===j));scrollTo(0,0);if(dk&&S[i].id!=="s-deck")dk.para();history.replaceState(null,"","#"+S[i].id)}
 abre(Math.max(0,S.findIndex(s=>"#"+s.id===location.hash)));
 if(D.deck)dk=window.DECK_API=DeckLiga(D.deck,$("s-deck"));
 if(D.slides){let si=0;const L=D.slides,A=D.aula||[];const f=()=>{$("slide").innerHTML=L[si];$("sNum").textContent=(si+1)+" de "+L.length;$("sDots").innerHTML=L.map((_,i)=>`<i class="${i===si?"on":""}"></i>`).join("");$("sAnt").disabled=si===0;$("sProx").disabled=si===L.length-1;
   if(A.length){const a=A[Math.min(si,A.length-1)];$("aNum").textContent=(Math.min(si,A.length-1)+1)+" de "+A.length;$("aTit").textContent=a.t;$("aTxt").innerHTML=a.html;$("aAnt").disabled=si===0;$("aProx").disabled=si===L.length-1}};
  if(A.length){$("aAnt").onclick=()=>{$("sAnt").click();$("s-slides").scrollIntoView()};$("aProx").onclick=()=>{$("sProx").click();$("s-slides").scrollIntoView()}}
  $("sAnt").onclick=()=>{if(si>0){si--;f()}};$("sProx").onclick=()=>{if(si<L.length-1){si++;f()}};
  addEventListener("keydown",e=>{if(!$("s-slides").classList.contains("on"))return;if(e.key==="ArrowRight")$("sProx").click();if(e.key==="ArrowLeft")$("sAnt").click()});f()}
 if(D.mapa)mapa($("mapa"),D.mapa);
 if(D.anim&&D.anim.init)D.anim.init();
 if(D.sim)perguntas($("sim"),D.sim.casos,()=>`<p class="muted">${D.sim.fim}</p>`);
 if(D.quiz)perguntas($("quiz"),D.quiz,(p,t)=>`<p class="muted">${p>=t*.8?"Ótimo domínio da aula.":p>=t*.6?"Bom. Revise os flashcards dos itens que errou.":"Volte aos slides e à animação antes de refazer."}</p>`);
 if(D.flash){const FC=D.flash.slice();let fi=0;const f=()=>{$("flash").classList.remove("vira");$("fF").textContent=FC[fi][0];$("fV").textContent=FC[fi][1];$("fNum").textContent=`Cartão ${fi+1} de ${FC.length}`};
  $("flash").onclick=()=>$("flash").classList.toggle("vira");$("flash").onkeydown=e=>{if(e.key===" "){e.preventDefault();$("flash").click()}};
  $("fOk").onclick=()=>{fi=(fi+1)%FC.length;f()};$("fErr").onclick=()=>{FC.push(FC.splice(fi,1)[0]);if(fi>=FC.length)fi=0;f()};f()}
};
})();
