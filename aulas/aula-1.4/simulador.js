/* Aula 1.4 - "Inteira ou em pacotes". Os tempos vêm de uma simulação pacote a pacote (armazenar e repassar),
   e a fórmula (N+P-1)·L/R só serve de conferência. Sem propagação, fila de outros tráfegos nem processamento. */
window.M1_SIM={nome:"Inteira ou em pacotes",monta(el){
const num=s=>{s=String(s).trim().replace(/\s/g,"");if(!s)return NaN;if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");return /^-?\d*\.?\d+$/.test(s)?+s:NaN};
const br=(v,d=3)=>Number(v).toLocaleString("pt-BR",{maximumFractionDigits:d});
const CAB=40,MAXP=200;

/* tam: bytes de cada pacote; devolve as transmissões {k: enlace, i: pacote, ini, fim} em ms */
function simula(tam,N,R){const T=[],livre=Array(N).fill(0);let total=0;
 tam.forEach((b,i)=>{let chegou=0;for(let k=0;k<N;k++){const ini=Math.max(chegou,livre[k]),fim=ini+b*8/(R*1000);T.push({k,i,ini,fim});livre[k]=chegou=fim}total=chegou});
 return{T,total}}
function calcula(msg,pac,N,R,cab){const h=cab?CAB:0,P=Math.ceil(msg/pac),tam=Array.from({length:P},(_,i)=>(i<P-1?pac:msg-pac*(P-1))+h);
 const inteira=simula([msg+h],N,R),div=simula(tam,N,R),L=(pac+h)*8/(R*1000),iguais=msg%pac===0;
 return{msg,pac,N,R,cab,P,tam,inteira,div,L,iguais,formula:(N+P-1)*L}}

const DES=[
 {t:"Desafio 1",msg:20000,pac:1000,N:3,R:10,p:"Mensagem de 20.000 bytes, pacotes de 1.000 bytes, 3 enlaces de 10 Mb/s. Sem cabeçalhos, em quantos milissegundos (ms) os pacotes chegam todos?",v:17.6,e:"São 20 pacotes de 0,8 ms. (3 + 20 − 1) × 0,8 = 17,6 ms. Inteira, levaria 48 ms."},
 {t:"Desafio 2",msg:10000,pac:1500,N:4,R:10,p:"Mensagem de 10.000 bytes, pacotes de 1.500 bytes, 4 enlaces de 10 Mb/s. O último pacote é menor. Sem cabeçalhos, em quantos ms tudo chega?",v:11.6,e:"São 6 pacotes de 1.500 bytes (1,2 ms) e 1 de 1.000 bytes (0,8 ms). Os seis primeiros terminam em (4 + 6 − 1) × 1,2 = 10,8 ms; o último sai do enlace final 0,8 ms depois: 11,6 ms. A fórmula com 7 pacotes cheios daria 12 ms."},
 {t:"Desafio 3",msg:12000,pac:1500,N:3,R:10,cab:true,p:"Mensagem de 12.000 bytes, 3 enlaces de 10 Mb/s, cada pacote com 40 bytes de cabeçalho. Qual chega antes?",o:["Pacotes com 100 bytes de dados","Pacotes com 1.500 bytes de dados","Empatam"],c:1,e:"Com 1.500 bytes: 8 pacotes de 1.540 bytes, (3 + 8 − 1) × 1,232 = 12,32 ms. Com 100 bytes: 120 pacotes de 140 bytes, (3 + 120 − 1) × 0,112 = 13,664 ms. Pacote pequeno demais gasta o enlace com cabeçalho."},
 {t:"Desafio 4",msg:15000,pac:1500,N:1,R:10,p:"Com um só enlace e sem cabeçalhos, dividir a mensagem de 15.000 bytes em pacotes de 1.500 bytes faz ela chegar antes?",o:["Sim, dez vezes antes","Não, o tempo é o mesmo","Não, fica mais lento"],c:1,e:"Nos dois casos o único enlace transmite 120.000 bits: 12 ms. O ganho aparece a partir de dois enlaces, porque eles trabalham ao mesmo tempo."}
];
const campo=(r,id,v)=>`<label class="sm14c">${r}<input class="m1c" id="${id}" type="text" inputmode="decimal" autocomplete="off" size="9" value="${v}"></label>`;
el.innerHTML=`<style>
.sm14 .sm14c{display:flex;flex-direction:column;gap:3px;font-size:14px}.sm14 .row{align-items:flex-end}.sm14 .tb{overflow-x:auto}
.sm14 fieldset{border:1px solid var(--bd);border-radius:10px;margin:10px 0;padding:10px 12px;min-width:0}.sm14 fieldset label{display:block;margin:4px 0}.sm14 :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}</style>
<div class="sm14">
<h2>Inteira ou em pacotes</h2>
<p>A mesma mensagem atravessa vários enlaces de duas formas: num bloco só, ou dividida em pacotes. Cada roteador só repassa um bloco depois de recebê-lo inteiro (armazenar e repassar).</p>
<div class="row">${campo("Mensagem (bytes)","sm14m","15000")}${campo("Dados por pacote (bytes)","sm14p","1500")}${campo("Número de enlaces (1 a 8)","sm14n","3")}${campo("Taxa (Mb/s)","sm14r","10")}</div>
<p><label><input type="checkbox" id="sm14h"> Contar cabeçalhos: 40 bytes de informação de controle em cada pacote (e 40 na mensagem inteira)</label></p>
<div data-res aria-live="polite"></div>
<div data-linha>
<h3>Linha do tempo</h3>
<p class="muted">Cada linha é um enlace; cada bloco, o tempo de transmissão (Mb/s = milhões de bits por segundo; ms = milissegundo; R = roteador). No telefone, deslize o desenho para o lado.</p>
<div class="m1fig" tabindex="0" role="region" aria-label="Linha do tempo"><svg role="img"></svg></div>
<div class="row" role="group" aria-label="Passos da linha do tempo" style="margin-top:8px"><button type="button" class="btn sec" data-a>◀ Anterior</button><button type="button" class="btn sec" data-p>Próximo ▶</button><button type="button" class="btn sec" data-z>Reiniciar</button><button type="button" class="btn" data-play>▶ Reproduzir</button><b data-n></b></div>
<p data-passo aria-live="polite"></p>
</div>
<h3>Desafios: preveja antes de ver</h3>
${DES.map((d,i)=>`<form data-i="${i}"><fieldset><legend><b>${d.t}</b></legend><p>${d.p}</p>${d.o?d.o.map((o,k)=>`<label><input type="radio" name="sm14q${i}" value="${k}"> ${o}</label>`).join(""):`<label class="sm14c" style="max-width:220px">Sua previsão, desafio ${i+1} (ms)<input class="m1c" type="text" inputmode="decimal" autocomplete="off" size="9"></label>`}<div class="row" style="margin-top:6px"><button type="submit" class="btn">Conferir</button><button type="button" class="btn sec" data-ver hidden>Ver na linha do tempo</button></div><div data-c aria-live="polite"></div></fieldset></form>`).join("")}
</div>`;
const Q=s=>el.querySelector(s),svg=Q("svg"),calmo=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
let S=null,E=[],pos=0,tm=null;
const para=()=>{clearInterval(tm);tm=null;Q("[data-play]").textContent="▶ Reproduzir";Q("[data-passo]").setAttribute("aria-live","polite")};

function desenha(){const t=E[pos],x0=96,W=580,fim=Math.max(S.inteira.total,S.div.total),X=v=>x0+v/fim*W,alt=S.N>5?18:24;let h="",y=18;
 const bloco=(titulo,sim,unico)=>{h+=`<text x="6" y="${y}" style="font-weight:700">${titulo}: ${br(sim.total)} ms</text>`;y+=8;const y0=y;
  for(let k=0;k<S.N;k++)h+=`<text x="${x0-8}" y="${y0+k*alt+alt/2+4}" text-anchor="end">enlace ${k+1}</text><rect x="${x0}" y="${y0+k*alt}" width="${W}" height="${alt-3}" fill="#f1f5f9"/>`;
  sim.T.forEach(b=>{const x=X(b.ini),w=X(b.fim)-x,yy=y0+b.k*alt,cor=unico?"#7c3aed":b.i%2?"#0891b2":"#1f5fbf";
   if(b.ini<t-1e-9)h+=`<rect x="${x}" y="${yy}" width="${X(Math.min(t,b.fim))-x}" height="${alt-3}" fill="${cor}"/>`;
   h+=`<rect x="${x}" y="${yy}" width="${w}" height="${alt-3}" fill="none" stroke="#475569" stroke-width="${w<4?.3:1}"/>`;
   if(w>18&&!unico)h+=`<text x="${x+w/2}" y="${yy+alt/2+2}" text-anchor="middle" style="font-size:11px;fill:${b.ini<t-1e-9&&t>=(b.ini+b.fim)/2?"#fff":"#0f172a"}">${b.i+1}</text>`});
  y+=S.N*alt+22};
 bloco("Inteira",S.inteira,true);bloco(`Em ${S.P} ${S.P===1?"pacote":"pacotes"}`,S.div,false);
 const base=y-14;h+=`<line x1="${X(t)}" y1="24" x2="${X(t)}" y2="${base}" stroke="#d97706" stroke-width="2.5"/>`;
 for(let i=0;i<=5;i++)h+=`<text x="${X(fim*i/5)}" y="${base+16}" text-anchor="${i===5?"end":"middle"}">${br(fim*i/5,1)} ms</text>`;
 svg.setAttribute("viewBox",`0 0 700 ${base+24}`);svg.innerHTML=h;
 svg.setAttribute("aria-label",`Linha do tempo no instante ${br(t)} ms. Mensagem inteira termina em ${br(S.inteira.total)} ms; em pacotes, em ${br(S.div.total)} ms.`)}

function narra(){const t=E[pos];if(!pos)return"Instante zero: a origem começa a transmitir no enlace 1. Os roteadores ainda não têm nada.";
 const acab=s=>s.T.filter(b=>Math.abs(b.fim-t)<1e-6),frases=[];
 acab(S.inteira).forEach(b=>frases.push(b.k===S.N-1?"<b>Inteira:</b> o destino recebeu a mensagem toda.":`<b>Inteira:</b> o roteador R${b.k+1} terminou de receber a mensagem e só agora a transmite no enlace ${b.k+2}.`));
 const D=acab(S.div);if(D.length){const chegou=D.filter(b=>b.k===S.N-1),meio=D.filter(b=>b.k<S.N-1);
  chegou.forEach(b=>frases.push(`<b>Pacotes:</b> o pacote ${b.i+1} chegou ao destino.`));
  if(meio.length)frases.push(`<b>Pacotes:</b> ${meio.map(b=>`R${b.k+1} recebeu o pacote ${b.i+1}`).join("; ")}. Só com o pacote inteiro o roteador pode repassá-lo.`)}
 const ocup=S.div.T.filter(b=>b.ini<=t+1e-9&&b.fim>t+1e-9).length;
 frases.push(pos<E.length-1?`Enlaces ocupados com pacotes a partir deste instante: ${ocup} de ${S.N}.`:"Fim da transmissão nas duas formas.");
 return frases.join(" ")}
function pinta(){desenha();Q("[data-n]").textContent=`Passo ${pos} de ${E.length-1} · ${br(E[pos])} ms`;
 Q("[data-a]").disabled=Q("[data-z]").disabled=!pos;Q("[data-p]").disabled=pos===E.length-1;
 Q("[data-passo]").innerHTML=narra()}

function atualiza(){para();
 const msg=num(Q("#sm14m").value),pac=num(Q("#sm14p").value),N=num(Q("#sm14n").value),R=num(Q("#sm14r").value),cab=Q("#sm14h").checked,erro=[],inteiro=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 if(!inteiro(msg,1,10000000))erro.push("Mensagem: um número inteiro de 1 a 10.000.000 bytes.");
 if(!inteiro(pac,1,65535))erro.push("Dados por pacote: um número inteiro de 1 a 65.535 bytes.");
 if(!inteiro(N,1,8))erro.push("Número de enlaces: um número inteiro de 1 a 8.");
 if(!(R>=.001&&R<=400000))erro.push("Taxa: um número de 0,001 a 400.000 Mb/s.");
 if(!erro.length&&Math.ceil(msg/pac)>MAXP)erro.push(`Seriam ${br(Math.ceil(msg/pac))} pacotes. O desenho aceita até ${MAXP}: use pacotes maiores ou uma mensagem menor.`);
 Q("[data-linha]").hidden=!!erro.length;
 if(erro.length){Q("[data-res]").innerHTML=`<div class="fb no">${erro.join("<br>")}</div>`;return}
 S=calcula(msg,pac,N,R,cab);
 const ult=S.tam[S.P-1],dif=S.formula-S.div.total,ganho=S.inteira.total-S.div.total;
 let h=`<div class="tb" tabindex="0"><table><tr><th></th><th>Mensagem inteira</th><th>Em ${S.P} ${S.P===1?"pacote":"pacotes"}</th></tr>
 <tr><td>Bytes transmitidos por enlace</td><td>${br(msg+(cab?CAB:0))}</td><td>${br(S.tam.reduce((a,b)=>a+b,0))}</td></tr>
 <tr><td><b>Tempo simulado</b></td><td><b>${br(S.inteira.total)} ms</b></td><td><b>${br(S.div.total)} ms</b></td></tr>
 <tr><td>Conta pela fórmula</td><td>N × L ÷ R = ${N} × ${br((msg+(cab?CAB:0))*8/(R*1000))} ms</td><td>(N + P − 1) × L ÷ R = (${N} + ${S.P} − 1) × ${br(S.L)} = ${br(S.formula)} ms</td></tr></table></div>
 <p class="muted">N = número de enlaces; P = número de pacotes; L = tamanho em bits; R = taxa.</p>`;
 h+=Math.abs(dif)<1e-6?`<div class="fb ok">A simulação e a fórmula dão o mesmo resultado${S.iguais?", como esperado com pacotes iguais":""}.</div>`
  :`<div class="fb no">O último pacote tem só ${br(ult)} bytes. A fórmula supõe todos cheios e passa ${br(dif)} ms do tempo real. Vale a simulação.</div>`;
 h+=`<p>${ganho>1e-6?`Em pacotes chega <b>${br(ganho)} ms antes</b>: enquanto um enlace envia um pacote, o seguinte já envia o anterior.`:ganho<-1e-6?`Em pacotes chega <b>${br(-ganho)} ms depois</b>: os cabeçalhos a mais custaram tempo e não houve ganho que compensasse.`:"Os dois tempos são iguais: não há enlaces trabalhando ao mesmo tempo para ganhar."}</p>`;
 if(cab){const s=calcula(msg,pac,N,R,false),extra=(S.P-1)*CAB;h+=`<p class="aviso">Efeito dos cabeçalhos: os pacotes levam ${br(S.P*CAB)} bytes de cabeçalho (${br(S.P*CAB/(msg+S.P*CAB)*100,1)}% do que passa no enlace), ${br(extra)} a mais que a mensagem inteira. Sem cabeçalhos, os pacotes levariam ${br(s.div.total)} ms.</p>`}
 Q("[data-res]").innerHTML=h;
 const todos=[0,...S.inteira.T.map(b=>b.fim),...S.div.T.map(b=>b.fim)].sort((a,b)=>a-b);E=todos.filter((v,i)=>!i||v-todos[i-1]>1e-6);pos=0;pinta()}

["#sm14m","#sm14p","#sm14n","#sm14r","#sm14h"].forEach(s=>Q(s).oninput=atualiza);
Q("[data-a]").onclick=()=>{para();if(pos){pos--;pinta()}};
Q("[data-p]").onclick=()=>{para();if(pos<E.length-1){pos++;pinta()}};
Q("[data-z]").onclick=()=>{para();pos=0;pinta()};
Q("[data-play]").hidden=!!calmo;
if(calmo)Q("[data-linha] .muted").append(" A reprodução automática está desligada porque o seu sistema pede menos movimento: use Próximo.");
Q("[data-play]").onclick=()=>{if(tm){para();return}if(pos===E.length-1)pos=0;pinta();Q("[data-play]").textContent="⏸ Pausar";
 Q("[data-passo]").setAttribute("aria-live","off");
 tm=setInterval(()=>{if(!el.isConnected||!el.getClientRects().length){para();return}pos++;pinta();if(pos>=E.length-1)para()},Math.max(70,Math.min(700,6000/E.length)))};

el.querySelectorAll("form[data-i]").forEach(f=>{const i=+f.dataset.i,d=DES[i],r=f.querySelector("[data-c]"),ver=f.querySelector("[data-ver]");
 f.oninput=()=>{r.innerHTML=""};
 f.onsubmit=e=>{e.preventDefault();let ok;
  if(d.o){const m=f.querySelector("input:checked");if(!m){r.innerHTML=`<div class="fb no">Escolha uma alternativa antes de conferir.</div>`;return}ok=+m.value===d.c}
  else{const v=num(f.querySelector("input").value);if(!(v>0)){r.innerHTML=`<div class="fb no">Digite um número maior que zero, por exemplo 12,5.</div>`;return}ok=Math.abs(v-d.v)<.005}
  r.innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ Certo.":"✗ Não."}</b> ${d.o?"Resposta: "+d.o[d.c]+".":"Resposta: "+br(d.v)+" ms."} ${d.e}</div>`;ver.hidden=false};
 ver.onclick=()=>{Q("#sm14m").value=d.msg;Q("#sm14p").value=d.pac;Q("#sm14n").value=d.N;Q("#sm14r").value=d.R;Q("#sm14h").checked=!!d.cab;atualiza();Q("[data-linha] h3").scrollIntoView();Q("[data-p]").focus({preventScroll:true})}});
atualiza();
}};
