/* Aula 1.3 - "Projete o enlace". Usa só os dados da aula: categorias de cobre, OM3/OM4/monomodo a 10 Gb/s,
   PoE pelo cabo, interferência no cobre e a conta de perda com o SFP-10G-LR (Exemplo 1.3.3). */
window.M1_SIM={nome:"Projete o enlace",monta(el){
const num=s=>{s=String(s).trim().replace(/\s/g,"");if(!s)return NaN;if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");return /^-?\d*\.?\d+$/.test(s)?+s:NaN};
const br=(v,d=2)=>Number(v).toLocaleString("pt-BR",{maximumFractionDigits:d}).replace("-","−");
const um=v=>Number(v).toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:2}).replace("-","−");
const dist=m=>m>=1000?br(m/1000,3)+" km":br(m,1)+" m";
const MEIOS={c5:"Cobre Cat5e",c6:"Cobre Cat6",c6a:"Cobre Cat6A",om3:"Fibra multimodo OM3",om4:"Fibra multimodo OM4",smf:"Fibra monomodo OS2"};

/* st: ok = serve; res = serve com ressalva ou falta dado na aula; no = não serve */
function avalia(k,d,g,poe,motor){const no=[],res=[],ok=[];
 if(k[0]==="c"){
  if(d>100)no.push("o canal de cobre vai até 100 m, contando os cordões das duas pontas");
  if(k==="c5"&&g>2.5)no.push(`a Cat5e vai até 1 Gb/s, ou 2,5 Gb/s (2.5GBASE-T); não chega a ${br(g)} Gb/s`);
  if(k==="c6"&&g===10&&d>55)no.push("a Cat6 só faz 10 Gb/s até cerca de 55 m");
  if(motor)res.push("perto de motores o cabo sem blindagem (UTP) pode ter ruído e erros de CRC (verificação que detecta quadros com defeito); afaste o cabo ou use blindado (STP) bem aterrado");
  if(poe)ok.push("leva dados e energia (PoE) no mesmo cabo")}
 else{
  if(poe)no.push("a fibra não leva a energia do PoE até o aparelho");
  const max={om3:300,om4:400,smf:10000}[k];
  if(g===10){if(d>max){if(k==="smf")res.push("o 10GBASE-LR vai até 10 km; mais que isso pede outras ópticas, escolhidas pela ficha");else no.push(`a ${k.toUpperCase()} a 10 Gb/s alcança ${max} m (10GBASE-SR)`)}}
  else if(k!=="smf"&&d>400)no.push("a multimodo é para dentro de prédios e datacenters; nesta distância a aula indica monomodo");
  else res.push(g===1?"a aula só dá o alcance das fibras a 10 Gb/s; a 1 Gb/s, use transceptor SFP do mesmo tipo de fibra e confira a ficha":`a aula não traz norma de ${br(g)} Gb/s em fibra; confira a ficha do equipamento`);
  if(motor)ok.push("na fibra vai luz, e a interferência elétrica descrita na aula é do cobre");
  ok.push("precisa de porta e transceptor que combinem com a fibra")}
 return{st:no.length?"no":res.length?"res":"ok",txt:(no.length?no:res.concat(ok)).join("; ")||"atende distância e taxa"}}

function orc(km,c,s){const perda=km*.4+c*.75+s*.3,folga=Math.round((6.2-perda)*100)/100;
 return{perda,folga,chega:-8.2-perda,leitura:folga<0?"nao":folga<3?"pouca":"ok"}}
const LEITURA={nao:"não chega",pouca:"chega com pouca folga",ok:"chega com folga adequada"};

const PROJ=[
 {t:"Mesa nova",c:"Um posto de trabalho fica a 80 m do rack do andar. A rede pede 5 Gb/s. Não precisa de energia pelo cabo.",d:80,g:5},
 {t:"Ponto de acesso no teto",c:"Um ponto de acesso Wi-Fi fica a 40 m do switch, pede 2,5 Gb/s e recebe energia pelo próprio cabo.",d:40,g:2.5,poe:true},
 {t:"Galpão com motores",c:"O switch do galpão fica a 150 m do rack central, ao lado de motores grandes. A ligação é de 10 Gb/s.",d:150,g:10,motor:true},
 {t:"Prédio A ao prédio B",c:"São 7 km, 10 Gb/s, com 4 conexões e 2 emendas. O transceptor (módulo que envia e recebe a luz) comprado é o SFP-10G-LR.",d:7000,g:10,km:7,cx:4,em:2}];

const campo=(rot,id,val)=>`<label class="sm13c">${rot}<input class="m1c" id="${id}" type="text" inputmode="decimal" autocomplete="off" size="8" value="${val}"></label>`;
el.innerHTML=`<style>
.sm13 .sm13c{display:flex;flex-direction:column;gap:3px;font-size:14px}.sm13 .row{align-items:flex-end}.sm13 .tb{overflow-x:auto}.sm13 table{min-width:300px}
.sm13 .st-ok{background:var(--okb)}.sm13 .st-no{background:var(--erb)}.sm13 .st-res{background:var(--pri2)}
.sm13 fieldset{border:1px solid var(--bd);border-radius:10px;margin:10px 0;padding:10px 12px;min-width:0}.sm13 select{max-width:100%}.sm13 :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}</style>
<div class="sm13">
<h2>Projete o enlace</h2>
<p>Um <b>enlace</b> é a ligação entre dois equipamentos. Aqui você escolhe o meio, confere se a luz chega pela fibra e resolve quatro projetos.</p>
<div class="row" role="group" aria-label="Partes do simulador"><button type="button" class="chip" data-s="1" aria-pressed="true">1. Escolher o meio</button><button type="button" class="chip" data-s="2" aria-pressed="false">2. A luz chega?</button><button type="button" class="chip" data-s="3" aria-pressed="false">3. Quatro projetos</button></div>

<section data-sec="1"><h3>Escolher o meio</h3>
<div class="row">${campo("Distância","sm13d","70")}<label class="sm13c">Unidade<select class="m1c" id="sm13u"><option value="1">metros (m)</option><option value="1000">quilômetros (km)</option></select></label>
<label class="sm13c">Taxa<select class="m1c" id="sm13g"><option value="1">1 Gb/s</option><option value="2.5">2,5 Gb/s</option><option value="5">5 Gb/s</option><option value="10">10 Gb/s</option></select></label></div>
<p><label><input type="checkbox" id="sm13poe"> Precisa de energia no cabo (PoE, <i>Power over Ethernet</i>)</label><br><label><input type="checkbox" id="sm13mot"> Ambiente com motores elétricos</label></p>
<div data-r1 aria-live="polite"></div></section>

<section data-sec="2" hidden><h3>A luz chega?</h3>
<p>Transceptor (módulo que envia e recebe a luz) Cisco SFP-10G-LR, fibra monomodo em 1310 nm (nanômetros). Ele envia no mínimo −8,2 dBm e precisa receber pelo menos −14,4 dBm. <b>dBm</b> mede a potência da luz; <b>dB</b> (decibel) mede a perda.</p>
<p class="muted">Valores de planejamento: fibra 0,4 dB por km, conexão 0,75 dB, emenda 0,3 dB.</p>
<div class="row">${campo("Fibra (km, até 80)","sm13km","8")}${campo("Conexões (0 a 10)","sm13cx","2")}${campo("Emendas (0 a 20)","sm13em","1")}</div>
<div data-conta aria-live="polite"></div>
<div data-graf><div class="m1fig" tabindex="0" role="region" aria-label="Potência da luz ao longo do caminho" style="margin-top:8px"><svg viewBox="0 0 700 300" role="img"></svg></div>
<p class="muted">No desenho: T = transmissor, C = conexão, F = trecho de fibra, E = emenda. Verde: folga de 3 dB ou mais. Laranja: pouca folga. Vermelho: abaixo do que o receptor precisa. A posição das conexões e emendas é um exemplo; a perda total não depende dela.</p>
<div class="row" role="group" aria-label="Passos do caminho"><button type="button" class="btn sec" data-a>◀ Anterior</button><button type="button" class="btn sec" data-p>Próximo ▶</button><button type="button" class="btn sec" data-z>Reiniciar</button><button type="button" class="btn sec" data-f>Ver o caminho todo</button><b data-n></b></div>
<p data-passo aria-live="polite"></p></div></section>

<section data-sec="3" hidden><h3>Quatro projetos</h3><p class="muted">Escolha o meio e confira. Pode haver mais de uma resposta certa.</p>
${PROJ.map((p,i)=>`<form data-i="${i}"><fieldset><legend><b>Projeto ${i+1}: ${p.t}</b></legend><p>${p.c}</p><div class="row"><label class="sm13c">Meio do projeto ${i+1}<select class="m1c" data-m><option value="">escolha…</option>${Object.entries(MEIOS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
${p.cx?`<label class="sm13c">A luz no projeto ${i+1}<select class="m1c" data-l><option value="">escolha…</option><option value="nao">não chega</option><option value="pouca">chega, folga menor que 3 dB</option><option value="ok">chega, folga de 3 dB ou mais</option></select></label>`:""}<button type="submit" class="btn">Conferir</button></div><div data-c aria-live="polite"></div></fieldset></form>`).join("")}
<p data-placar aria-live="polite" class="muted"></p></section>
</div>`;
const Q=s=>el.querySelector(s);
el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{el.querySelectorAll("[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b));el.querySelectorAll("[data-sec]").forEach(x=>x.hidden=x.dataset.sec!==b.dataset.s)});

/* parte 1 */
const tabela=(d,g,poe,mot)=>`<div class="tb" tabindex="0"><table><tr><th>Meio</th><th>Resposta</th><th>Motivo</th></tr>${Object.keys(MEIOS).map(k=>{const a=avalia(k,d,g,poe,mot);return`<tr class="st-${a.st}"><td>${MEIOS[k]}</td><td><b>${{ok:"✓ Serve",res:"! Com ressalva",no:"✗ Não serve"}[a.st]}</b></td><td>${a.txt}.</td></tr>`}).join("")}</table></div>`;
function parte1(){const v=num(Q("#sm13d").value),d=v*+Q("#sm13u").value,g=+Q("#sm13g").value,poe=Q("#sm13poe").checked,mot=Q("#sm13mot").checked,r=Q("[data-r1]");
 if(!(d>0)){r.innerHTML=`<div class="fb no">Digite uma distância maior que zero, só o número. Exemplo: 70 ou 2,5.</div>`;return}
 if(d>100000){r.innerHTML=`<div class="fb no">Distância acima de 100 km: fora do que esta aula cobre. Confira a unidade escolhida.</div>`;return}
 const S=Object.keys(MEIOS).map(k=>[k,avalia(k,d,g,poe,mot).st]),ok=S.filter(x=>x[1]==="ok").map(x=>MEIOS[x[0]]),res=S.filter(x=>x[1]==="res").map(x=>MEIOS[x[0]]);
 let h=`<p><b>${dist(d)}, ${br(g)} Gb/s${poe?", com energia no cabo":""}${mot?", com motores":""}.</b></p>`;
 h+=ok.length?`<div class="fb ok">Servem: <b>${ok.join(", ")}</b>.${res.length?" Com ressalva: "+res.join(", ")+".":""}</div>`:res.length?`<div class="fb no">Nenhum meio serve sem ressalva. Com ressalva: <b>${res.join(", ")}</b>. Leia o motivo.</div>`:`<div class="fb no">Nenhum meio atende num cabo só.${poe&&d>100?" A energia vai pelo cobre, que para em 100 m: leve o switch (ou outra fonte de energia) para perto do aparelho.":""}</div>`;
 r.innerHTML=h+tabela(d,g,poe,mot)}
["#sm13d","#sm13u","#sm13g","#sm13poe","#sm13mot"].forEach(s=>Q(s).oninput=parte1);parte1();

/* parte 2: a lista de estados é o caminho da luz, elemento por elemento */
let E=[],pos=0;
function caminhoLuz(km,c,s){const L=[{sig:"T",t:"O transmissor envia",perda:0,p:-8.2}];let p=-8.2;const add=(sig,t,perda)=>{p-=perda;L.push({sig,t,perda,p})};
 const ini=Math.ceil(c/2);let n=0;const con=()=>add("C",`Conexão ${++n}`,.75);
 for(let i=0;i<ini;i++)con();
 for(let i=0;i<=s;i++){if(km>0)add("F",`${br(km/(s+1),3)} km de fibra`,km/(s+1)*.4);if(i<s)add("E",`Emenda ${i+1}`,.3)}
 for(let i=ini;i<c;i++)con();return L}
function grafico(){const svg=Q("[data-sec='2'] svg"),fim=E[E.length-1].p,topoY=-7.5,base=Math.min(-16,Math.floor(fim)-1),Y=v=>20+(topoY-v)/(topoY-base)*230,x0=70,larg=610/E.length;let h="";
 const passo=Math.ceil((topoY-base)/8);
 for(let v=-8;v>=base;v-=passo)h+=`<line x1="${x0}" y1="${Y(v)}" x2="690" y2="${Y(v)}" stroke="#e2e8f0"/><text x="${x0-6}" y="${Y(v)+4}" text-anchor="end">${br(v)}</text>`;
 E.slice(0,pos+1).forEach((e,i)=>{const cor=e.p>=-11.4-1e-9?"#1d7a46":e.p>=-14.4-1e-9?"#d97706":"#b42318",x=x0+i*larg;
  h+=`<rect x="${x+larg*.15}" y="${Y(e.p)}" width="${larg*.7}" height="${250-Y(e.p)}" fill="${cor}" ${i===pos?'stroke="#0f172a" stroke-width="2.5"':'opacity=".75"'}/>`});
 E.forEach((e,i)=>h+=`<text x="${x0+i*larg+larg/2}" y="266" text-anchor="middle" style="font-size:${larg<18?9:13}px">${e.sig}</text>`);
 [[-14.4,"#b42318","mínimo do receptor: −14,4 dBm"],[-11.4,"#b45309","folga de 3 dB: −11,4 dBm"]].forEach(([v,c,t])=>h+=`<line x1="${x0}" y1="${Y(v)}" x2="690" y2="${Y(v)}" stroke="${c}" stroke-width="2" stroke-dasharray="7 5"/><text x="688" y="${Y(v)-5}" text-anchor="end" style="fill:${c};font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px">${t}</text>`);
 h+=`<text x="8" y="14">dBm</text><text x="${x0}" y="290">Potência neste passo: ${um(E[pos].p)} dBm</text>`;
 svg.innerHTML=h;svg.setAttribute("aria-label",`Potência da luz no passo ${pos+1} de ${E.length}: ${um(E[pos].p)} dBm. O receptor precisa de −14,4 dBm ou mais.`)}
function pinta2(){const e=E[pos];grafico();Q("[data-n]").textContent=`Passo ${pos+1} de ${E.length}`;
 Q("[data-a]").disabled=Q("[data-z]").disabled=!pos;Q("[data-p]").disabled=Q("[data-f]").disabled=pos===E.length-1;
 Q("[data-passo]").innerHTML=pos?`<b>${e.t}:</b> perde ${br(e.perda,3)} dB. ${br(E[pos-1].p,3)} − ${br(e.perda,3)} = <b>${br(e.p,3)} dBm</b>.${pos===E.length-1?" Esta é a potência que chega ao receptor.":""}`:`<b>${e.t}</b> no mínimo ${um(e.p)} dBm. Nada foi perdido ainda.`}
function parte2(){const km=num(Q("#sm13km").value),c=num(Q("#sm13cx").value),s=num(Q("#sm13em").value),r=Q("[data-conta]"),erro=[];
 if(!(km>=0&&km<=80))erro.push("fibra: um número de 0 a 80 km");
 if(!(Number.isInteger(c)&&c>=0&&c<=10))erro.push("conexões: um número inteiro de 0 a 10");
 if(!(Number.isInteger(s)&&s>=0&&s<=20))erro.push("emendas: um número inteiro de 0 a 20");
 Q("[data-graf]").hidden=!!erro.length;
 if(erro.length){r.innerHTML=`<div class="fb no">Corrija ${erro.join("; ")}.</div>`;return}
 const o=orc(km,c,s);
 r.innerHTML=`<div class="tb" tabindex="0"><table><tr><th>Etapa</th><th>Conta</th><th>Resultado</th></tr>
 <tr><td>Orçamento (o que pode perder)</td><td>−8,2 − (−14,4)</td><td>6,2 dB</td></tr>
 <tr><td>Fibra</td><td>${br(km,3)} km × 0,4</td><td>${br(km*.4,3)} dB</td></tr><tr><td>Conexões</td><td>${c} × 0,75</td><td>${br(c*.75)} dB</td></tr><tr><td>Emendas</td><td>${s} × 0,3</td><td>${br(s*.3)} dB</td></tr>
 <tr><td><b>Perda total</b></td><td>soma</td><td><b>${br(o.perda,3)} dB</b></td></tr><tr><td><b>Folga</b></td><td>6,2 − ${br(o.perda,3)}</td><td><b>${br(o.folga)} dB</b></td></tr></table></div>
 <div class="fb ${o.leitura==="ok"?"ok":"no"}"><b>A luz ${LEITURA[o.leitura]}.</b> Chega com ${br(o.chega,3)} dBm. ${o.leitura==="nao"?`Faltam ${br(-o.folga)} dB: o link pode não subir ou ter erros.`:o.leitura==="pouca"?"A aula sugere folga de cerca de 3 dB ou mais, para sujeira, envelhecimento e reparos.":"Sobra margem para sujeira, envelhecimento e reparos."} No enlace pronto, quem decide é o medidor de potência óptica.</div>
 ${km>10?`<p class="aviso">Atenção: ${br(km,3)} km passam do limite de 10 km do 10GBASE-LR. A conta de perda não basta: é preciso outra óptica.</p>`:""}`;
 E=caminhoLuz(km,c,s);pos=E.length-1;pinta2()}
["#sm13km","#sm13cx","#sm13em"].forEach(s=>Q(s).oninput=parte2);
Q("[data-a]").onclick=()=>{if(pos){pos--;pinta2()}};Q("[data-p]").onclick=()=>{if(pos<E.length-1){pos++;pinta2()}};
Q("[data-z]").onclick=()=>{pos=0;pinta2()};Q("[data-f]").onclick=()=>{pos=E.length-1;pinta2()};parte2();

/* parte 3 */
const certos={};
function placar(){Q("[data-placar]").textContent=`Projetos certos: ${Object.keys(certos).length} de ${PROJ.length}.`}
el.querySelectorAll("form[data-i]").forEach(f=>{const i=+f.dataset.i,p=PROJ[i],r=f.querySelector("[data-c]");
 f.oninput=()=>{r.innerHTML="";delete certos[i];placar()};
 f.onsubmit=e=>{e.preventDefault();const k=f.querySelector("[data-m]").value,l=f.querySelector("[data-l]");
  if(!k||(l&&!l.value)){r.innerHTML=`<div class="fb no">Escolha ${l?"o meio e o que acontece com a luz":"um meio"} antes de conferir.</div>`;return}
  const a=avalia(k,p.d,p.g,p.poe,p.motor),o=p.cx?orc(p.km,p.cx,p.em):null,okM=a.st==="ok",okL=!o||l.value===o.leitura;
  let h=`<b>${okM&&okL?"✓ Projeto certo.":"✗ Revise."}</b> ${MEIOS[k]}: ${okM?"serve":a.st==="res"?"não é a melhor escolha":"não serve"}, porque ${a.txt}.`;
  if(!okM)h+=` Servem sem ressalva: <b>${Object.keys(MEIOS).filter(x=>avalia(x,p.d,p.g,p.poe,p.motor).st==="ok").map(x=>MEIOS[x]).join(", ")}</b>.`;
  if(o)h+=`<br>A luz ${okL?"":"na verdade "}<b>${LEITURA[o.leitura]}</b>: perda de ${br(p.km*.4)} + ${br(p.cx*.75)} + ${br(p.em*.3)} = ${br(o.perda)} dB, para um orçamento de 6,2 dB; folga de ${br(o.folga)} dB.${o.leitura==="nao"?" Os 7 km estão dentro dos 10 km do módulo, mas as conexões e emendas gastam o orçamento. É preciso reduzir perdas ou escolher outra óptica.":""}`;
  r.innerHTML=`<div class="fb ${okM&&okL?"ok":"no"}">${h}</div>`;if(okM&&okL)certos[i]=1;else delete certos[i];placar()}});
placar();
}};
