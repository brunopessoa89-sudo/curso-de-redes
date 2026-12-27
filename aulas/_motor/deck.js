/* Apresentação + videoaula sincronizada. Entrada: {titulo, telas:[{t,html}], roteiro:[[frases]], tempos:{voz,modelo,aulas:[{dur,ini}|null]}, audio:"audio/", pdf:"slides.pdf"}.
   Elementos com data-s="n" aparecem na frase n quando a videoaula está tocando; fora dela, o slide aparece completo.
   O estado mostrado (roteiro, slides, narração, videoaula) é calculado a partir dos recursos, nunca escrito à mão. */
(function(){
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"),mm=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const tela=(D,i)=>`<h2>${D.telas[i].t}</h2><div class="corpo">${D.telas[i].html}</div><div class="pe"><span>${esc(D.titulo)}</span><span>${i+1} de ${D.telas.length}</span></div>`;
window.DeckImprime=function(D){document.body.className="impressao";document.body.innerHTML=D.telas.map((_,i)=>`<div class="tela${D.telas[i].g?" g":""}">${tela(D,i)}</div>`).join("")};
window.DeckHTML=function(D){const A=D.tempos.aulas,n=D.telas.length,na=A.filter(Boolean).length,ro=D.roteiro.filter(r=>r&&r.length).length;
 const e=(ok,a,b)=>`<li class="${ok?"sim":""}">${ok?"✓ "+a:"○ "+b}</li>`;
 return `<div class="card"><ul class="estados" aria-label="Situação dos recursos">${e(ro===n,"Roteiro disponível",`Roteiro: ${ro} de ${n} slides`)}${e(n>0,`Slides gerados (${n})`,"Sem slides")}${e(na===n,"Narração gerada",`Narração: ${na} de ${n} slides`)}${e(na===n&&ro===n,"Videoaula finalizada","Videoaula ainda incompleta")}</ul>
 <div class="vp" id="vp"><div class="palco"><div class="tela" id="dkTela" aria-live="off"></div></div><div class="leg" id="dkLeg"></div><p class="aviso vmsg" id="dkMsg" role="status"></p>
 <div class="ctl"><button class="btn sec" id="dkAnt">◀ Anterior</button><button class="btn" id="dkPlay">▶ Assistir</button><button class="btn sec" id="dkProx">Próximo ▶</button><input type="range" id="dkPos" min="0" max="1" step="0.1" value="0" aria-label="Posição na narração deste slide"><span class="muted" id="dkTempo"></span>
 <label class="muted">Velocidade <select id="dkVel"><option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><button class="btn sec" id="dkCC" aria-pressed="true">Legenda</button><button class="btn sec" id="dkCheia">Tela cheia</button>${D.pdf?`<a class="btn sec" style="text-decoration:none;display:inline-flex;align-items:center" id="dkPdf" href="${D.pdf}" download="${D.arquivo||"Aula-4.3-slides"}.pdf" target="_blank" rel="noopener">Baixar PDF</a>`:""}</div></div>
 <p class="muted">Teclado: ← e → mudam de slide; espaço toca e pausa; F abre a tela cheia. ${na?`Narração com voz sintética, gerada na ElevenLabs (elevenlabs.io), voz “${esc(D.tempos.voz)}”.`:""}</p></div>`};
window.DeckLiga=function(D,sec){const $=id=>document.getElementById(id),A=D.tempos.aulas,n=D.telas.length,au=new Audio();au.preload="auto";let i=0,tocando=false,sess=false,k=-1,fim=0;
 const total=A.reduce((s,a)=>s+(a?a.dur:0),0),antes=j=>A.slice(0,j).reduce((s,a)=>s+(a?a.dur:0),0);
 const msg=t=>{$("dkMsg").textContent=t||""};
 const frase=()=>{const a=A[i];if(!sess||!a)return -1;let j=0;a.ini.forEach((x,q)=>{if(au.currentTime+.05>=x)j=q});return j};
 function pinta(){const j=frase();if(j!==k){k=j;$("dkTela").querySelectorAll("[data-s]").forEach(el=>el.classList.toggle("oculto",j>=0&&+el.dataset.s>j));$("dkLeg").textContent=j>=0?D.roteiro[i][j]:""}
  const a=A[i];$("dkPos").disabled=!a;$("dkPos").max=a?a.dur:1;$("dkPos").value=a&&sess?au.currentTime:0;$("dkTempo").textContent=a?`${mm(antes(i)+(sess?au.currentTime:0))} de ${mm(total)}`:"sem narração"}
 function botao(){$("dkPlay").textContent=tocando?"❚❚ Pausar":sess?"▶ Continuar":"▶ Assistir"}
 function para(){tocando=false;clearTimeout(fim);au.pause();botao()}
 const larga=()=>{const c=$("dkTela").querySelector(".corpo");if(c){c.classList.remove("larga");c.classList.toggle("larga",c.scrollWidth>c.clientWidth+1)}};addEventListener("resize",larga);
 function vai(j,seguir){clearTimeout(fim);i=Math.max(0,Math.min(n-1,j));k=-2;au.pause();$("dkTela").className="tela"+(D.telas[i].g?" g":"");$("dkTela").innerHTML=tela(D,i);$("dkAnt").disabled=i===0;$("dkProx").disabled=i===n-1;msg("");larga();const v=$("dkTela").querySelector(".ver");if(v)v.onclick=()=>{const ab=$("dkTela").classList.toggle("aberta");v.textContent=ab?"Esconder respostas":"Mostrar respostas"};
  if(A[i]){au.src=D.audio+String(i+1).padStart(2,"0")+".mp3";au.playbackRate=+$("dkVel").value}else au.removeAttribute("src");
  if(seguir)toca();else{sess=false;tocando=false;botao();pinta()}}
 function toca(){if(!A[i]){sess=false;para();pinta();msg("Este slide ainda não tem narração. Leia o slide e use Próximo para continuar.");return}
  sess=true;tocando=true;msg("");botao();au.playbackRate=+$("dkVel").value;const p=au.play();if(p)p.catch(e=>{if(e&&e.name==="AbortError")return;para();if(!au.error)msg("O navegador não iniciou o áudio. Clique em Continuar para tentar de novo.")});pinta()}
 au.ontimeupdate=()=>{if(sess)pinta()};au.onerror=()=>{if(!A[i]||!au.getAttribute("src"))return;sess=false;para();pinta();msg("O áudio deste slide não foi encontrado. Confira se a pasta “aulas” está junto do arquivo do aplicativo.")};
 au.onended=()=>{if(!tocando)return;if(i===n-1){para();msg("Fim da videoaula.");return}if(D.telas[i].pausa){para();msg("Pausa para o exercício. Quando terminar, clique em Próximo e em Assistir.");return}fim=setTimeout(()=>vai(i+1,true),700)};
 $("dkPlay").onclick=()=>{if(tocando)para();else if(sess&&au.ended)vai(i,true);else toca()};$("dkAnt").onclick=()=>vai(i-1,tocando);$("dkProx").onclick=()=>vai(i+1,tocando);
 $("dkPos").oninput=()=>{if(!A[i])return;sess=true;au.currentTime=+$("dkPos").value;k=-2;pinta();botao()};$("dkVel").onchange=()=>{au.playbackRate=+$("dkVel").value};
 $("dkCC").onclick=()=>{const off=$("dkLeg").classList.toggle("off");$("dkCC").setAttribute("aria-pressed",String(!off))};
 const vp=$("vp"),cheia=()=>document.fullscreenElement===vp||vp.classList.contains("cheia"),rot=()=>{$("dkCheia").textContent=cheia()?"Sair da tela cheia":"Tela cheia"};
 $("dkCheia").onclick=async()=>{if(cheia()){vp.classList.remove("cheia");if(document.fullscreenElement)await document.exitFullscreen()}else{try{if(!vp.requestFullscreen)throw 0;await vp.requestFullscreen()}catch(e){vp.classList.add("cheia")}}rot()};document.addEventListener("fullscreenchange",rot);
 addEventListener("keydown",e=>{if(!sec.classList.contains("on")||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;
  if(e.key==="ArrowRight"&&i<n-1)vai(i+1,tocando);else if(e.key==="ArrowLeft"&&i>0)vai(i-1,tocando);else if(e.key===" "&&!/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)){e.preventDefault();$("dkPlay").click()}else if((e.key==="f"||e.key==="F")&&!e.ctrlKey&&!e.metaKey)$("dkCheia").click();else if(e.key==="Escape"&&vp.classList.contains("cheia")){vp.classList.remove("cheia");rot()}});
 vai(0,false);return{para,estado:()=>({i,tocando,sess,frase:k,t:au.currentTime,erro:!!au.error})}};
})();
