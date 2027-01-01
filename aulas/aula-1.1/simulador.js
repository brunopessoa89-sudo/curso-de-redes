/* Aula 1.1 - "Derrube um cabo". O contato entre os aparelhos é calculado por alcance no grafo:
   o estado é a lista de elementos derrubados, então voltar mostra o mesmo que avançar mostrou. */
window.M1_SIM={nome:"Derrube um cabo",monta(el){
const TOPOS={
 estrela:{nome:"Estrela",pontas:["PC1","PC2","PC3","PC4"],
  nos:{S1:["switch2",320,175],PC1:["pc",110,75],PC2:["pc",530,75],PC3:["pc",110,275],PC4:["pc",530,275]},
  cabos:[["S1","PC1"],["S1","PC2"],["S1","PC3"],["S1","PC4"]]},
 estendida:{nome:"Estrela estendida",pontas:["PC1","PC2","PC3","PC4"],
  nos:{S0:["switch2",320,60],S1:["switch2",175,175],S2:["switch2",465,175],PC1:["pc",85,290],PC2:["pc",250,290],PC3:["pc",390,290],PC4:["pc",555,290]},
  cabos:[["S0","S1"],["S0","S2"],["S1","PC1"],["S1","PC2"],["S2","PC3"],["S2","PC4"]]},
 malha:{nome:"Malha com 4 roteadores",pontas:["R1","R2","R3","R4"],
  nos:{R1:["roteador",150,70],R2:["roteador",490,70],R3:["roteador",150,270],R4:["roteador",490,270]},
  cabos:[["R1","R2"],["R1","R3"],["R1","R4"],["R2","R3"],["R2","R4"],["R3","R4"]]},
 ponto:{nome:"Ponto a ponto",pontas:["R1","R2"],
  nos:{R1:["roteador",150,175],R2:["roteador",490,175]},cabos:[["R1","R2"]]}
};
const DESAFIOS=[
 {t:"estrela",n:"Desafio 1",meta:"Na estrela, derrube <b>um só elemento</b> e deixe todos os computadores isolados."},
 {t:"estendida",n:"Desafio 2",meta:"Na estrela estendida, derrube <b>um só cabo</b> e parta a rede em duas duplas: cada dupla conversa entre si, mas não com a outra."},
 {t:"malha",n:"Desafio 3",meta:"Na malha, derrube <b>três cabos</b> sem que nenhum roteador perca contato com outro."}
];
let topo="estrela",hist=[],pos=0,pend=null,des=null;
el.innerHTML=`<style>
.sm11 .alvo{cursor:pointer}.sm11 .alvo:hover .vis{stroke:#d97706}.sm11 fieldset{border:1px solid var(--bd);border-radius:10px;margin:10px 0;padding:10px 12px}
.sm11 label.opc{display:inline-block;margin:3px 14px 3px 0;cursor:pointer}.sm11 :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
.sm11 .dica{display:none}@media(max-width:640px){.sm11 .dica{display:block}}</style>
<div class="sm11">
<h2>Derrube um cabo</h2>
<p>Escolha uma topologia (o jeito como os aparelhos estão ligados) e derrube um cabo ou um equipamento. Antes de ver o resultado, você diz quem vai ficar isolado.</p>
<div class="row" role="group" aria-label="Topologia" data-topos>${Object.entries(TOPOS).map(([k,t])=>`<button type="button" class="chip" data-t="${k}" aria-pressed="false">${t.nome}</button>`).join("")}</div>
<div class="row" role="group" aria-label="Desafios" data-des>${DESAFIOS.map((d,i)=>`<button type="button" class="chip" data-d="${i}" aria-pressed="false">${d.n}</button>`).join("")}<button type="button" class="chip" data-d="-1" aria-pressed="true">Sem desafio</button></div>
<p data-meta class="aviso" hidden></p>
<p class="muted dica">Deslize o desenho para o lado para ver tudo.</p>
<div class="m1fig" tabindex="0" role="region" aria-label="Desenho da rede"><svg viewBox="0 0 640 350"></svg></div>
<p class="muted">Clique num cabo ou num equipamento do desenho, ou use os botões abaixo. S é um switch, R é um roteador e PC é um computador.</p>
<div class="row" role="group" aria-label="Derrubar cabo ou equipamento" data-bts></div>
<div data-prev></div>
<div class="row" role="group" aria-label="Passos" style="margin-top:10px"><button type="button" class="btn sec" data-a>◀ Anterior</button><button type="button" class="btn sec" data-p>Próximo ▶</button><button type="button" class="btn sec" data-z>Reiniciar</button><b data-n></b></div>
<div data-res aria-live="polite" tabindex="-1"></div>
</div>`;
const Q=s=>el.querySelector(s),svg=Q("svg");
const T=()=>TOPOS[topo];
const idCabo=c=>c[0]+"-"+c[1];
const ehCabo=id=>id.includes("-");
const nome=id=>ehCabo(id)?"cabo "+id.replace("-","–"):id;
const lista=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];

function vizinhos(fora){const v={};Object.keys(T().nos).forEach(n=>{if(!fora.has(n))v[n]=[]});
 T().cabos.forEach(c=>{const[a,b]=c;if(!fora.has(idCabo(c))&&v[a]&&v[b]){v[a].push(b);v[b].push(a)}});return v}
function caminho(fora,a,b){const v=vizinhos(fora);if(!v[a]||!v[b])return null;const de={[a]:null},fila=[a];
 while(fila.length){const x=fila.shift();if(x===b){const r=[];for(let y=b;y!==null;y=de[y])r.unshift(y);return r}v[x].forEach(y=>{if(!(y in de)){de[y]=x;fila.push(y)}})}return null}
function grupos(fora){const G=[],visto=new Set();T().pontas.forEach(p=>{if(visto.has(p))return;const g=T().pontas.filter(q=>q===p||caminho(fora,p,q));g.forEach(x=>visto.add(x));G.push(g)});return G}
const isolados=fora=>grupos(fora).filter(g=>g.length===1).map(g=>g[0]);
const derrubados=(k=pos)=>new Set(hist.slice(0,k));

function desenha(){const fora=derrubados(),N=T().nos;let h="";
 const xis=(x,y)=>`<path d="M${x-9} ${y-9}L${x+9} ${y+9}M${x+9} ${y-9}L${x-9} ${y+9}" stroke="#b42318" stroke-width="4"/>`;
 T().cabos.forEach(c=>{const id=idCabo(c),a=N[c[0]],b=N[c[1]],off=fora.has(id),sel=pend===id,morto=!off&&(fora.has(c[0])||fora.has(c[1]));
  h+=`<g class="alvo" data-id="${id}"><title>${nome(id)}</title><line x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}" stroke="transparent" stroke-width="22"/><line class="vis" x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}" stroke="${off?"#b42318":sel?"#d97706":morto?"#94a3b8":"#1d7a46"}" stroke-width="${sel?8:4}" ${off?'stroke-dasharray="9 7"':""}/></g>`});
 /* o X fica a 35% do cabo para as duas diagonais da malha não se cobrirem */
 T().cabos.forEach(c=>{if(fora.has(idCabo(c))){const a=N[c[0]],b=N[c[1]];h+=xis(a[1]+(b[1]-a[1])*.35,a[2]+(b[2]-a[2])*.35)}});
 const iso=isolados(fora);
 Object.entries(N).forEach(([n,[tipo,x,y]])=>{const off=fora.has(n),so=!off&&iso.includes(n);
  h+=`<g class="alvo" data-id="${n}"><title>${n}</title><rect class="vis" x="${x-48}" y="${y-36}" width="96" height="84" rx="10" fill="${pend===n?"#fef3c7":"#fff"}" fill-opacity="${pend===n?1:0}" stroke="${pend===n?"#d97706":so?"#b42318":"none"}" stroke-width="2.5" ${pend===n?"":'stroke-dasharray="5 4"'}/><g opacity="${off?.3:1}">${window.M1_ICONE(tipo,x,y-3,.8)}</g><text x="${x}" y="${y+44}" text-anchor="middle" style="font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px">${n}${off?" (parado)":so?" (isolado)":""}</text></g>`;
  if(off)h+=xis(x,y)});
 svg.innerHTML=h;
 svg.setAttribute("role","img");
 svg.setAttribute("aria-label",`${T().nome}. ${fora.size?"Derrubados: "+[...fora].map(nome).join(", ")+".":"Nada derrubado."} Grupos que conversam: ${grupos(fora).map(g=>g.join(" e ")).join("; ")}.`);}

function botoes(){Q("[data-bts]").innerHTML=[...T().cabos.map(idCabo),...Object.keys(T().nos)].map(id=>`<button type="button" class="chip" data-id="${id}" aria-pressed="false">Derrubar ${nome(id)}</button>`).join("")}
function marcaBotoes(){const fora=derrubados();Q("[data-bts]").querySelectorAll("button").forEach(b=>{b.disabled=fora.has(b.dataset.id);b.style.opacity=b.disabled?.45:1;b.setAttribute("aria-pressed",b.dataset.id===pend)})}

function explica(){const G=grupos(derrubados());
 const resumo=`<p><b>Quem ainda conversa:</b> ${G.map(g=>g.length>1?"["+g.join(", ")+"]":g[0]+" sozinho").join(" · ")}</p>`;
 if(!pos)return`<div class="fb ok"><b>Rede inteira.</b> Todos se alcançam. Escolha o que derrubar.</div>`;
 const id=hist[pos-1],antes=derrubados(pos-1),agora=derrubados(),P=T().pontas,perd={};
 P.forEach(a=>P.forEach(b=>{if(a!==b&&caminho(antes,a,b)&&!caminho(agora,a,b))(perd[a]=perd[a]||[]).push(b)}));
 let h=`<p><b>Caiu:</b> ${nome(id)}.</p>`;
 if(!Object.keys(perd).length){let porque="Esse elemento não era o único caminho entre nenhum par que ainda conversava.";
  if(ehCabo(id)){const[a,b]=id.split("-"),c=caminho(agora,a,b);
   if(c)porque=`Há outro caminho: ${a} chega a ${b} por ${c.join(" → ")}. ${topo==="malha"?"Na prática, os roteadores precisam estar configurados para usar esse outro caminho (Módulos 5 e 7).":""}`;
   else if(antes.has(a)||antes.has(b))porque="Esse cabo já não levava dados, porque uma das pontas estava parada."}
  h+=`<div class="fb ok"><b>Ninguém perdeu contato.</b> ${porque}</div>`}
 else{const porque=ehCabo(id)?"Esse cabo era o único caminho que restava entre os dois lados dele.":/^S/.test(id)?"Um switch parado corta, de uma vez, todos os cabos ligados nele.":/^R/.test(id)?"O roteador parado deixa de falar com todos e não serve de passagem para ninguém.":"O computador parado deixa de falar com todos.";
  h+=`<div class="fb no"><b>Perderam contato:</b><ul>${P.filter(p=>perd[p]).map(p=>`<li>${p} não fala mais com ${lista(perd[p])}</li>`).join("")}</ul>${porque}</div>`}
 return h+resumo}

function julga(){if(des===null||!pos)return"";const fora=derrubados(),ids=[...fora],G=grupos(fora),fim=(ok,t)=>`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ Desafio cumprido.":"✗ Não foi desta vez."}</b> ${t}${ok?"":" Use Reiniciar ou Anterior e tente de novo."}</div>`;
 if(des===0){if(pos>1)return fim(false,"A meta permite um só elemento.");const n=isolados(fora).length;return n===4?fim(true,"O switch central é o ponto único de falha da estrela."):fim(false,`Computadores isolados: ${n} de 4. Qual peça é usada por todos?`)}
 if(des===1){if(pos>1)return fim(false,"A meta permite um só cabo.");if(!ehCabo(ids[0]))return fim(false,"A meta pede um cabo, e você derrubou um equipamento.");return G.length===2&&G.every(g=>g.length===2)?fim(true,"Sem o cabo até o switch central, os dois computadores daquele switch ainda falam entre si."):fim(false,"A rede não se partiu em duas duplas. Procure um cabo que leva o tráfego de dois computadores juntos.")}
 if(ids.some(i=>!ehCabo(i)))return fim(false,"A meta pede só cabos, e um roteador foi derrubado.");
 if(G.length>1)return fim(false,"Alguém perdeu contato: os cabos escolhidos eram o único caminho entre dois lados.");
 if(pos>3)return fim(false,"A meta é de três cabos.");
 return pos===3?fim(true,"Sobraram três cabos, o mínimo para ligar quatro roteadores. A queda de mais um cabo separa a rede. Com só dois cabos caídos, esta malha completa nunca se parte."):`<p class="muted">Desafio em andamento: ${pos} de 3 cabos.</p>`}

function pinta(){desenha();marcaBotoes();
 Q("[data-n]").textContent=`Passo ${pos} de ${hist.length}`;
 Q("[data-a]").disabled=!pos;Q("[data-p]").disabled=pos>=hist.length;Q("[data-z]").disabled=!hist.length&&!pend;
 if(!pend){Q("[data-prev]").innerHTML="";Q("[data-res]").innerHTML=julga()+explica()}}

function escolhe(id){if(derrubados().has(id))return;pend=id;desenha();marcaBotoes();Q("[data-z]").disabled=false;
 Q("[data-res]").innerHTML="";
 Q("[data-prev]").innerHTML=`<form><fieldset><legend tabindex="-1"><b>Sua previsão:</b> se cair o ${ehCabo(id)?nome(id):"equipamento "+id}, quem fica isolado, sem falar com ninguém?</legend>
 <p class="muted">Marque todos, contando quem já estava isolado.</p>${T().pontas.map(p=>`<label class="opc"><input type="checkbox" value="${p}"> ${p}</label>`).join("")}<label class="opc"><input type="checkbox" value=""> Ninguém fica isolado</label>
 <div class="row"><button type="submit" class="btn">Ver o resultado</button><button type="button" class="btn sec" data-c>Cancelar</button></div><div data-m aria-live="polite"></div></fieldset></form>`;
 const f=Q("[data-prev] form");f.querySelector("[data-c]").onclick=()=>{pend=null;pinta()};
 f.onsubmit=e=>{e.preventDefault();const m=[...f.querySelectorAll("input:checked")].map(i=>i.value),erro=t=>f.querySelector("[data-m]").innerHTML=`<div class="fb no">${t}</div>`;
  if(!m.length)return erro("Marque a sua previsão antes de ver o resultado.");
  if(m.includes("")&&m.length>1)return erro("Escolha os isolados ou marque só “Ninguém fica isolado”.");
  hist=hist.slice(0,pos);hist.push(id);pos++;pend=null;
  const real=isolados(derrubados()),palpite=m.filter(Boolean),ok=real.length===palpite.length&&real.every(x=>palpite.includes(x));
  pinta();
  Q("[data-res]").insertAdjacentHTML("afterbegin",`<div class="fb ${ok?"ok":"no"}">${ok?"✓ Previsão certa.":"✗ Previsão errada."} Você disse: ${palpite.length?lista(palpite):"ninguém"}. Ficaram isolados: <b>${real.length?lista(real):"ninguém"}</b>.</div>`);
  Q("[data-res]").focus()};
 f.querySelector("legend").focus()}

function zera(){hist=[];pos=0;pend=null}
function troca(t){topo=t;zera();el.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));botoes();pinta()}
function desafio(i){des=i<0?null:i;el.querySelectorAll("[data-d]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.d===i));
 const m=Q("[data-meta]");m.hidden=des===null;m.innerHTML=des===null?"":"<b>Meta:</b> "+DESAFIOS[i].meta;troca(des===null?topo:DESAFIOS[i].t)}
Q("[data-topos]").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;if(des!==null&&DESAFIOS[des].t!==b.dataset.t){topo=b.dataset.t;desafio(-1)}else troca(b.dataset.t)};
Q("[data-des]").onclick=e=>{const b=e.target.closest("[data-d]");if(b)desafio(+b.dataset.d)};
Q("[data-bts]").onclick=e=>{const b=e.target.closest("[data-id]");if(b)escolhe(b.dataset.id)};
svg.onclick=e=>{const g=e.target.closest("[data-id]");if(g)escolhe(g.dataset.id)};
Q("[data-a]").onclick=()=>{if(pos){pos--;pend=null;pinta()}};
Q("[data-p]").onclick=()=>{if(pos<hist.length){pos++;pend=null;pinta()}};
Q("[data-z]").onclick=()=>{zera();pinta()};
troca(topo);
}};
