/* Aula 1.5 - "Encha o cano": vazão = mín(banda, janela ÷ RTT), produto banda-atraso e "a média esconde o pico".
   Contas ideais: sem perda, sem cabeçalhos e sem o tempo que o TCP leva para aumentar a janela. */
window.M1_SIM={nome:"Encha o cano",monta(el){
const num=s=>{s=String(s).trim().replace(/\s/g,"");if(!s)return NaN;if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");return /^-?\d*\.?\d+$/.test(s)?+s:NaN};
const br=(v,d=2)=>Number(v).toLocaleString("pt-BR",{maximumFractionDigits:d});
/* banda em Mb/s, rtt em ms, janela em bytes; vazão em Mb/s, BDP em bytes */
const calc=(b,rtt,j,n=1)=>{const porJanela=n*j*8/(rtt*1000),bdp=b*rtt*1000/8;return{v:Math.min(b,porJanela),porJanela,bdp,cheio:Math.min(1,n*j/bdp)}};
const campo=(r,id,v)=>`<label class="sm15c">${r}<input class="m1c" id="${id}" type="text" inputmode="decimal" autocomplete="off" size="10" value="${v}"></label>`;
const MUD=[["banda","Dobrar a banda contratada"],["janela","Dobrar a janela"],["rtt","Cortar o RTT pela metade (servidor mais perto)"],["conex","Usar 4 conexões ao mesmo tempo"]];
el.innerHTML=`<style>
.sm15 .sm15c{display:flex;flex-direction:column;gap:3px;font-size:14px}.sm15 .row{align-items:flex-end}
.sm15 fieldset{border:1px solid var(--bd);border-radius:10px;margin:10px 0;padding:10px 12px;min-width:0}.sm15 fieldset label{display:block;margin:4px 0}
.sm15 .barras{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.sm15 .barras label{font-size:14px}.sm15 input[type=range]{width:100%}
.sm15 :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}</style>
<div class="sm15">
<h2>Encha o cano</h2>
<div class="row" role="group" aria-label="Painéis"><button type="button" class="chip" data-s="1" aria-pressed="true">1. O cano</button><button type="button" class="chip" data-s="2" aria-pressed="false">2. A média esconde o pico</button></div>

<section data-sec="1"><h3>Banda, RTT e janela</h3>
<p>A <b>banda</b> é a largura do cano. O <b>RTT</b> (<i>Round-Trip Time</i>, tempo de ida e volta) é o comprimento. A <b>janela</b> é quanto o TCP (<i>Transmission Control Protocol</i>, protocolo de controle de transmissão) envia antes de receber a confirmação. Mb/s = milhões de bits por segundo; ms = milissegundo.</p>
<div class="row">${campo("Banda (Mb/s)","sm15b","100")}${campo("RTT (ms)","sm15t","100")}${campo("Janela (bytes)","sm15j","65535")}</div>
<div class="row" role="group" aria-label="Exemplos" style="margin-top:8px"><button type="button" class="chip" data-ex="100,100,65535">Servidor distante (exemplo da aula)</button><button type="button" class="chip" data-ex="100,100,1250000">Mesma rota, janela de 1,25 MB</button><button type="button" class="chip" data-ex="100,2,65535">Servidor perto</button></div>
<div data-cano>
<div class="m1fig" tabindex="0" role="region" aria-label="Desenho do cano" style="margin-top:8px"><svg data-s1 viewBox="0 0 640 190" role="img"></svg></div>
</div>
<div data-res aria-live="polite"></div>
<form data-q><fieldset><legend><b>O que fazer para melhorar a vazão?</b></legend><p class="muted">Vale para os números acima. Escolha e confira.</p>${MUD.map(m=>`<label><input type="radio" name="sm15m" value="${m[0]}"> ${m[1]}</label>`).join("")}<button type="submit" class="btn">Conferir</button><div data-c aria-live="polite"></div></fieldset></form></section>

<section data-sec="2" hidden><h3>A média esconde o pico</h3>
<p>Desenhe o uso de um enlace em cinco minutos: 10 barras de 30 segundos (s) cada. Mova os controles ou clique no gráfico.</p>
<div class="row" role="group" aria-label="Modelos de gráfico"><button type="button" class="chip" data-g="100,100,25,25,25,25,25,25,25,25">Exemplo da aula</button><button type="button" class="chip" data-g="40,40,40,40,40,40,40,40,40,40">Uso constante de 40%</button><button type="button" class="chip" data-g="0,0,0,0,0,0,0,0,0,0">Zerar</button></div>
<div class="m1fig" tabindex="0" role="region" aria-label="Gráfico de uso do enlace" style="margin-top:8px"><svg data-s2 viewBox="0 0 640 270" role="img" style="cursor:crosshair;touch-action:manipulation"></svg></div>
<div data-med aria-live="polite"></div>
<div class="barras" style="margin-top:8px">${Array.from({length:10},(_,i)=>`<label>Barra ${i+1} (${i*30} a ${i*30+30} s): <b data-v="${i}"></b><input type="range" min="0" max="100" step="1" data-b="${i}"></label>`).join("")}</div>
<p class="aviso"><b>Desafio:</b> faça um gráfico com média de no máximo 40% e pelo menos 90 segundos acima de 95%.</p>
<button type="button" class="btn" data-d>Conferir o desafio</button><div data-dr aria-live="polite"></div></section>
</div>`;
const Q=s=>el.querySelector(s),s1=Q("[data-s1]"),s2=Q("[data-s2]");
el.querySelectorAll("button[data-s]").forEach(b=>b.onclick=()=>{el.querySelectorAll("button[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b));el.querySelectorAll("[data-sec]").forEach(x=>x.hidden=x.dataset.sec!==b.dataset.s)});

/* painel 1 */
let V=null;
function cano(){const b=num(Q("#sm15b").value),t=num(Q("#sm15t").value),j=num(Q("#sm15j").value),erro=[];
 if(!(b>=.001&&b<=400000))erro.push("Banda: um número de 0,001 a 400.000 Mb/s.");
 if(!(t>=.01&&t<=5000))erro.push("RTT: um número de 0,01 a 5.000 ms.");
 if(!(Number.isInteger(j)&&j>=1&&j<=1e9))erro.push("Janela: um número inteiro de 1 a 1.000.000.000 bytes.");
 Q("[data-cano]").hidden=Q("[data-q]").hidden=!!erro.length;Q("[data-c]").innerHTML="";el.querySelectorAll("[name=sm15m]").forEach(i=>i.checked=false);
 if(erro.length){V=null;Q("[data-res]").innerHTML=`<div class="fb no">${erro.join("<br>")}</div>`;return}
 const c=calc(b,t,j);V={b,t,j,c};
 const w=560*c.cheio,pct=br(c.cheio*100,1);
 s1.innerHTML=`<text x="40" y="24">largura = banda: ${br(b,3)} Mb/s</text>
 <rect x="40" y="40" width="560" height="90" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>
 <rect x="40" y="42" width="${w}" height="86" fill="#1f5fbf"/>
 <text x="320" y="92" text-anchor="middle" style="font-size:20px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:6px">${pct}% do cano cheio</text>
 <path d="M40 150H600M40 143V157M600 143V157" stroke="#475569" stroke-width="2" fill="none"/>
 <text x="320" y="174" text-anchor="middle">comprimento = RTT: ${br(t)} ms · cabem ${br(c.bdp,0)} bytes (banda × RTT)</text>`;
 s1.setAttribute("aria-label",`Cano com ${pct}% cheio. A janela é de ${br(j)} bytes e cabem ${br(c.bdp,0)} bytes.`);
 const lim=c.porJanela<b*(1-1e-9);
 Q("[data-res]").innerHTML=`<p><b>Produto banda-atraso</b> (BDP, <i>Bandwidth-Delay Product</i>): ${br(b,3)} Mb/s × ${br(t)} ms = ${br(b*t*1000,0)} bits = <b>${br(c.bdp,0)} bytes</b>.<br>
 <b>Janela ÷ RTT:</b> ${br(j)} × 8 bits ÷ ${br(t/1000,5)} s = <b>${br(c.porJanela)} Mb/s</b>.<br>
 <b>Vazão = mín(banda; janela ÷ RTT)</b> = mín(${br(b,3)}; ${br(c.porJanela)}) = <b>${br(c.v)} Mb/s</b>.</p>
 <div class="fb ${lim?"no":"ok"}">${lim?"Quem limita é a <b>janela</b>: a origem envia, para e espera a confirmação, e parte do cano fica vazia.":c.porJanela>b*(1+1e-9)?"Quem limita é a <b>banda</b>: o cano está cheio. O que a janela tem a mais não passa mais depressa.":"O cano está cheio na medida: janela ÷ RTT é igual à banda."}</div>`}
["#sm15b","#sm15t","#sm15j"].forEach(s=>Q(s).oninput=cano);
el.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{b.dataset.ex.split(",").forEach((v,k)=>Q(["#sm15b","#sm15t","#sm15j"][k]).value=v);cano()});
const depois=m=>calc(m==="banda"?V.b*2:V.b,m==="rtt"?V.t/2:V.t,m==="janela"?V.j*2:V.j,m==="conex"?4:1).v;
Q("[data-q]").onsubmit=e=>{e.preventDefault();const s=el.querySelector("[name=sm15m]:checked"),r=Q("[data-c]");
 if(!V)return;if(!s){r.innerHTML=`<div class="fb no">Escolha uma ação antes de conferir.</div>`;return}
 const antes=V.c.v,ganha=m=>depois(m)>antes*(1+1e-9),ok=ganha(s.value),lim=V.c.porJanela<V.b*(1-1e-9);
 const porque={banda:ok?"o limite era a largura do cano":"o cano já não estava cheio; alargar não põe mais dados dentro dele",janela:ok?"a origem passa a enviar mais antes de parar para esperar":"o cano já está cheio",rtt:ok?"a confirmação volta antes, e a origem espera menos":"o limite é a banda, que continua igual",conex:ok?"cada conexão tem a sua janela, e juntas enchem mais o cano (o teste com iperf3 e a opção -P mostra isso)":"o cano já está cheio; as conexões só dividem a mesma banda"};
 r.innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ Melhora.":"✗ Não melhora."}</b> A vazão ${ok?`vai de ${br(antes)} para <b>${br(depois(s.value))} Mb/s</b>`:`continua em <b>${br(depois(s.value))} Mb/s</b>`}: ${porque[s.value]}.</div>
 <ul>${MUD.map(m=>`<li>${m[1]}: ${br(depois(m[0]))} Mb/s ${ganha(m[0])?"(melhora)":"(não muda)"}</li>`).join("")}</ul>
 <p class="muted">Conta ideal, sem perda nem cabeçalhos.${lim?" Na vida real, o sistema precisa usar a escala de janela (RFC 7323) para passar de 65.535 bytes; RFC é um documento de padrão da Internet.":""}</p>`};
Q("[data-q]").oninput=()=>{Q("[data-c]").innerHTML=""};
cano();

/* painel 2 */
let B=[100,100,25,25,25,25,25,25,25,25];
const medidas=()=>({media:B.reduce((a,b)=>a+b,0)/10,pico:Math.max(...B),seg:30*B.filter(v=>v>95).length});
function barras(){const m=medidas(),Y=v=>220-v*2;let h="";
 [0,25,50,75,100].forEach(v=>h+=`<line x1="50" y1="${Y(v)}" x2="630" y2="${Y(v)}" stroke="#e2e8f0"/><text x="44" y="${Y(v)+4}" text-anchor="end">${v}%</text>`);
 B.forEach((v,i)=>{const x=50+i*58;h+=`<rect x="${x+6}" y="${Y(v)}" width="46" height="${v*2}" fill="${v>95?"#b42318":"#1f5fbf"}"/><text x="${x+29}" y="240" text-anchor="middle">${i+1}</text>`});
 h+=`<line x1="50" y1="${Y(m.media)}" x2="630" y2="${Y(m.media)}" stroke="#d97706" stroke-width="3" stroke-dasharray="9 6"/><text x="626" y="${Y(m.media)-6}" text-anchor="end" style="font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:5px">média ${br(m.media,1)}%</text><text x="340" y="262" text-anchor="middle">barras de 30 s · vermelho: acima de 95%</text>`;
 s2.innerHTML=h;s2.setAttribute("aria-label",`Dez barras de uso: ${B.join(", ")} por cento. Média ${br(m.media,1)} por cento.`);
 B.forEach((v,i)=>{Q(`[data-b="${i}"]`).value=v;Q(`[data-v="${i}"]`).textContent=v+"%"});
 Q("[data-med]").innerHTML=`<p><b>Média:</b> ${br(m.media,1)}% · <b>Pico:</b> ${m.pico}% · <b>Tempo acima de 95%:</b> ${m.seg} s de 300 s</p>
 <div class="fb ${m.seg?"no":"ok"}">${m.seg?`Um gráfico com um só ponto a cada 5 minutos mostraria apenas ${br(m.media,1)}%. Durante ${m.seg} s o enlace esteve quase cheio, com risco de fila e perda.`:"Nenhuma barra passou de 95%."}</div>`;
 Q("[data-dr]").innerHTML=""}
el.querySelectorAll("[data-b]").forEach(r=>r.oninput=()=>{B[+r.dataset.b]=+r.value;barras()});
el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{B=b.dataset.g.split(",").map(Number);barras()});
s2.onclick=e=>{const M=s2.getScreenCTM();if(!M)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(M.inverse()),i=Math.floor((p.x-50)/58);
 if(i<0||i>9||p.y<5||p.y>232)return;B[i]=Math.max(0,Math.min(100,Math.round((220-p.y)/2)));barras()};
Q("[data-d]").onclick=()=>{const m=medidas(),ok=m.media<=40&&m.seg>=90;
 Q("[data-dr]").innerHTML=`<div class="fb ${ok?"ok":"no"}">${ok?`✓ Cumprido: média de ${br(m.media,1)}% e ${m.seg} s acima de 95%. A média parece folgada e não mostra o aperto.`:`✗ Ainda não. ${m.media>40?`A média está em ${br(m.media,1)}%: baixe as outras barras.`:""} ${m.seg<90?`Há ${m.seg} s acima de 95%. Barras acima de 95% que faltam: ${(90-m.seg)/30}.`:""}`}</div>`};
barras();
}};
