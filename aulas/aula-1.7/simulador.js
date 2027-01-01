/* Aula 1.7: "Conserte o roteador". É um treino desta página, escrito à mão. NÃO é o IOS. */
(function(){
const G0="GigabitEthernet0/0",G1="GigabitEthernet0/1";
const P={user:">",priv:"#",config:"(config)#",if:"(config-if)#",line:"(config-line)#"};
const copia=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const base=()=>({host:"R1",lookup:false,secret:false,banner:"",con:{pass:false,login:false,sync:true},
 ifs:{[G0]:{ip:"10.1.1.1",mask:"255.255.255.0",shut:false,desc:"LAN da sala 1"},[G1]:{ip:"10.1.2.1",mask:"255.255.255.0",shut:false,desc:"LAN da sala 2"}}});
const trabalhoColega=c=>c.ifs[G1].ip==="10.1.2.1"&&!c.ifs[G1].shut&&c.ifs[G1].desc==="LAN da sala 2";

/* ---- missões: estado inicial (run/start), objetivo e dica ---- */
const MIS=[
{rot:"Interface desligada",txt:"Os computadores da sala 1, ligados à G0/0, ficaram sem rede. O cabo foi conferido. Descubra o motivo, corrija e confira o resultado com um show.",
 ini(){const r=base();r.ifs[G0].shut=true;return{run:r,start:copia(r),modo:"user"}},
 ok:S=>!S.run.ifs[G0].shut&&S.vistos.has("g0up"),
 falta:S=>S.run.ifs[G0].shut?"A G0/0 continua desligada.":"A interface subiu. Falta conferir com show ip interface brief.",
 dica:"Entre no modo privilegiado e rode show ip interface brief. Status administratively down pede no shutdown, dentro da interface.",
 fim:"A G0/0 estava administratively down por causa do shutdown. Você ligou e conferiu. Em serviço real, faltaria salvar."},
{rot:"Nome errado",txt:"Este roteador deveria se chamar R1 (está assim na etiqueta e no desenho da rede), mas o prompt mostra outro nome. Corrija.",
 ini(){const r=base();r.host="R7";return{run:r,start:copia(r),modo:"user"}},
 ok:S=>S.run.host==="R1",falta:S=>`O nome ainda é ${S.run.host}. Ele precisa ser exatamente R1, com R maiúsculo.`,
 dica:"O nome se muda na configuração global, com hostname. Para chegar lá: enable e configure terminal.",
 fim:"O prompt mudou na hora, porque a running-config vale na hora. Sem salvar, o nome antigo voltaria no próximo reinício."},
{rot:"Não foi salva",txt:"Um colega configurou a G0/1 hoje e foi embora. Há risco de falta de energia. Garanta que o trabalho dele sobreviva e prove com o botão Reiniciar o roteador.",
 ini(){const r=base(),s=copia(r);s.ifs[G1]={ip:"",mask:"",shut:true,desc:""};return{run:r,start:s,modo:"user"}},
 ok:S=>S.provou,
 falta:S=>JSON.stringify(S.run)!==JSON.stringify(S.start)?"A running-config ainda é diferente da startup-config: falta salvar (ou o que se perdeu precisa ser refeito e salvo).":trabalhoColega(S.start)?"Está salvo. Falta provar: use o botão Reiniciar o roteador.":"O que está salvo não é o trabalho do colega. Use Recomeçar a missão.",
 dica:"Compare show running-config com show startup-config. No modo privilegiado, copy running-config startup-config grava a primeira na segunda.",
 fim:"A configuração foi para a NVRAM (memória que não se apaga sem energia) e voltou depois do reinício."},
{rot:"Modo errado",txt:"O colega tentou dar o endereço 10.1.1.1, máscara 255.255.255.0, à G0/0 e recebeu um erro (veja no terminal). Faça o endereço entrar.",
 ini(){const r=base();r.ifs[G0].ip="";r.ifs[G0].mask="";return{run:r,start:copia(r),modo:"config",antes:["R1(config)#ip address 10.1.1.1 255.255.255.0","              ^","% Invalid input detected at '^' marker."]}},
 ok:S=>S.run.ifs[G0].ip==="10.1.1.1"&&S.run.ifs[G0].mask==="255.255.255.0",falta:()=>"A G0/0 ainda não tem 10.1.1.1 255.255.255.0.",
 dica:"O comando está certo, mas o lugar não. ip address pertence à interface: entre com interface g0/0 e repita.",
 fim:"O mesmo comando foi aceito no modo de interface. Ao ver Invalid input num comando que existe, olhe o prompt."},
{rot:"Ache e registre",txt:"Os computadores da sala 2, na G0/1, não alcançam o gateway (o roteador por onde saem da rede deles). Pelo plano da rede, a G0/0 é 10.1.1.1 e a G0/1 é 10.1.2.1, as duas com máscara 255.255.255.0. Descubra com show o que está errado e registre no formulário abaixo do terminal.",
 ini(){const r=base();r.ifs[G1].ip="10.1.20.1";return{run:r,start:copia(r),modo:"user"}},
 ok:S=>S.registrado,falta:()=>"Falta preencher o registro com o que você viu no show.",
 dica:"show ip interface brief mostra o endereço de cada interface. Compare com o plano da rede.",
 fim:"Registro correto: interface, o que se viu, o que deveria ser e o comando que provou. Agora outra pessoa consegue continuar o chamado."}];

/* ---- árvore de comandos. <nome> é argumento; fora=true é comando do IOS real que este treino não faz ---- */
const C=(s,f,fora)=>({p:s.split(" "),f,fora});
const F=s=>C(s,null,true);
const SAIR=[C("exit","exit"),C("end","end")];
const USER=[C("enable","enable"),C("exit","exit"),C("show ip interface brief","brief"),C("show history","hist"),F("show version"),F("show interfaces"),F("show ip route"),F("ping"),F("traceroute"),F("telnet"),F("ssh"),F("terminal length")];
const PRIV=[C("enable","enable"),C("disable","disable"),C("exit","exit"),C("configure terminal","conf"),C("copy running-config startup-config","salvar"),C("write","wm"),C("write memory","wm"),C("reload","reload"),
 C("show ip interface brief","brief"),C("show running-config","shrun"),C("show startup-config","shstart"),C("show history","hist"),
 F("show version"),F("show interfaces"),F("show inventory"),F("show logging"),F("show ip route"),F("show cdp neighbors"),F("show mac address-table"),F("ping"),F("traceroute"),F("terminal length"),F("reload in"),F("reload cancel"),F("clear"),F("clock"),F("debug"),F("erase"),F("dir"),F("ssh"),F("telnet")];
const CONF=[C("hostname <nome>","host"),C("interface <interface>","if"),C("line console 0","line"),F("line vty"),C("enable secret <senha>","secret"),F("enable password"),C("banner motd <texto>","banner"),C("ip domain-lookup","lk"),C("no ip domain-lookup","nolk"),F("ip route"),F("router"),F("vlan"),F("username"),F("service password-encryption"),...SAIR];
const IF=[C("description <texto>","desc"),C("no description","nodesc"),C("ip address <ip> <máscara>","ip"),C("no ip address","noip"),C("shutdown","shut"),C("no shutdown","noshut"),F("speed"),F("duplex"),F("mtu"),F("switchport"),F("ipv6"),...SAIR];
const LINE=[C("password <senha>","pass"),C("login","login"),C("logging synchronous","sync"),F("exec-timeout"),F("transport input"),...SAIR];
const MODOS={user:USER,priv:PRIV,config:CONF,if:IF,line:LINE};
const SUB=["config","if","line"];

const toks=s=>{const r=[];s.replace(/\S+/g,(t,i)=>r.push({t,i}));return r};
const nomeIf=t=>{const m=t.toLowerCase().match(/^([a-z]+)\s*0\/([01])$/);return m&&"gigabitethernet".startsWith(m[1])?(m[2]==="0"?G0:G1):null};
/* casa as palavras com a lista. Devolve {cmd,args} ou {erro:"inv"|"amb"|"inc",pos} */
function casa(T,lista){let cands=lista,args=[],k=0,d=0;
 while(k<T.length){const w=T[k].t.toLowerCase();
  const lit=cands.filter(c=>c.p.length>d&&c.p[d][0]!=="<"&&c.p[d].startsWith(w));
  if(lit.length){let pal=[...new Set(lit.map(c=>c.p[d]))];if(pal.includes(w))pal=[w];if(pal.length>1)return{erro:"amb"};cands=lit.filter(c=>c.p[d]===pal[0]);k++;d++;continue}
  if(cands.some(c=>c.fora&&c.p.length<=d))break;
  const arg=cands.filter(c=>c.p.length>d&&c.p[d][0]==="<");
  if(!arg.length){/* como no Packet Tracer: o ^ fica na letra em que a palavra deixa de casar */const n=Math.max(0,...cands.filter(c=>c.p.length>d&&c.p[d][0]!=="<").map(c=>{let j=0;while(j<w.length&&w[j]===c.p[d][j])j++;return j}));return{erro:"inv",pos:T[k].i+Math.min(n,w.length-1)}}
  const tipo=arg[0].p[d];
  if(tipo==="<texto>"){args.push({t:T.slice(k).map(x=>x.t).join(" "),i:T[k].i});k=T.length}
  else if(tipo==="<interface>"){let t=T[k].t,n=1;if(/^[a-z]+$/i.test(t)&&T[k+1]){t+=T[k+1].t;n=2}const nome=nomeIf(t);if(!nome)return{erro:"inv",pos:T[k].i};args.push({t:nome,i:T[k].i});k+=n}
  else{args.push(T[k]);k++}
  cands=arg;d++}
 const fora=cands.find(c=>c.fora&&c.p.length<=d);if(fora)return{cmd:fora,args};
 const c=cands.find(c=>c.p.length===d);if(c)return{cmd:c,args};
 if(cands.every(c=>c.fora))return{cmd:cands[0],args};
 return{erro:"inc"}}
const ip2n=s=>{const m=s.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);return m&&m.slice(1).every(x=>+x<256)?m.slice(1).reduce((a,x)=>a*256+ +x,0):null};

const brief=r=>["Interface              IP-Address      OK? Method Status                Protocol",...Object.entries(r.ifs).map(([n,i])=>n.padEnd(23)+(i.ip||"unassigned").padEnd(16)+"YES "+(i.ip?"manual":"unset").padEnd(7)+(i.shut?"administratively down":"up").padEnd(22)+(i.shut?"down":"up"))];
function cfg(r){const s=["!",`hostname ${r.host}`];if(r.secret)s.push("enable secret (oculta neste treino)");if(!r.lookup)s.push("no ip domain-lookup");
 for(const[n,i]of Object.entries(r.ifs)){s.push("!","interface "+n);if(i.desc)s.push(" description "+i.desc);s.push(i.ip?` ip address ${i.ip} ${i.mask}`:" no ip address");if(i.shut)s.push(" shutdown")}
 if(r.banner)s.push("!","banner motd "+r.banner);
 s.push("!","line con 0");if(r.con.pass)s.push(" password (oculta neste treino)");if(r.con.sync)s.push(" logging synchronous");if(r.con.login)s.push(" login");s.push("!","end");return s}

const CSS=`.smy pre.smterm{height:320px;overflow:auto;margin:8px 0 0;border-radius:8px 8px 0 0;white-space:pre;font:12.5px/1.45 ui-monospace,Consolas,monospace}
.smy .smlin{display:flex;gap:6px;align-items:center;background:#0f172a;color:#e2e8f0;border-radius:0 0 8px 8px;padding:6px 12px;font:14px ui-monospace,Consolas,monospace}
.smy .smlin label{overflow-wrap:anywhere;max-width:60%}.smy .smlin input{flex:1;min-width:0;background:transparent;border:1px solid #475569;border-radius:6px;color:#e2e8f0;font:inherit;padding:6px}
.smy :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.smy select{font:inherit;padding:8px;border-radius:8px;border:1px solid var(--tx2);background:var(--card);color:var(--tx);max-width:100%}
.smy label.smr{display:block;margin:8px 0}.smy label.smr select{display:block;width:100%}.smy .smbar{margin-top:8px}.smy .smbar button{min-width:44px}`;

window.M1_SIM={nome:"Conserte o roteador",monta(el){
 let m=0,S,feitas=new Set();
 el.classList.add("smy");
 el.innerHTML=`<style>${CSS}</style><h2>Conserte o roteador</h2>
 <p class="aviso">Isto é um <b>treino desta página</b>, escrito à mão. Não é o IOS (Internetwork Operating System, o sistema dos equipamentos Cisco): só parte dos comandos da aula funciona, e as saídas são resumidas. Para o comportamento completo, use o Packet Tracer ou um equipamento.</p>
 <div class="row" id="sm7-nav" role="group" aria-label="Missões"></div><h3 id="sm7-tit" tabindex="-1"></h3><p id="sm7-txt"></p>
 <p class="muted" id="sm7-aj">No terminal: <b>Enter</b> executa, <b>?</b> mostra a ajuda, <b>Tab</b> completa, <b>seta para cima</b> repete. Como o Tab fica no terminal, use <b>Esc</b> para sair dele pelo teclado (ou Shift+Tab para voltar).</p>
 <pre class="smterm" id="sm7-out" role="log" aria-live="polite" aria-label="Saída do terminal de treino" tabindex="0"></pre>
 <div class="smlin"><label for="sm7-cmd" id="sm7-pr"></label><input id="sm7-cmd" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="sm7-aj"></div>
 <div class="row smbar"><button type="button" class="btn sec" id="sm7-q" aria-label="Ajuda, ponto de interrogação">?</button><button type="button" class="btn sec" id="sm7-tab">Tab</button><button type="button" class="btn sec" id="sm7-up" aria-label="Comando anterior">↑</button><button type="button" class="btn" id="sm7-en">Enter</button><button type="button" class="btn sec" id="sm7-boot">Reiniciar o roteador</button><button type="button" class="btn sec" id="sm7-zera">Recomeçar a missão</button></div>
 <div id="sm7-reg"></div><div class="row smbar"><button type="button" class="btn sec" id="sm7-conf">Conferir a missão</button><button type="button" class="btn sec" id="sm7-dica" hidden>Ver a dica</button></div><div id="sm7-res" aria-live="polite"></div>`;
 const $=id=>el.querySelector("#"+id),inp=$("sm7-cmd"),tela=$("sm7-out");
 const out=t=>{tela.appendChild(document.createTextNode(t+"\n"));tela.scrollTop=tela.scrollHeight};
 const prompt=()=>S.pend?"Destination filename [startup-config]?":S.run.host+P[S.modo];
 const pinta=()=>$("sm7-pr").textContent=prompt();
 const res=(ok,h)=>$("sm7-res").innerHTML=h?`<div class="fb ${ok?"ok":"no"}">${h}</div>`:"";
 const nav=()=>{$("sm7-nav").innerHTML=MIS.map((x,i)=>`<button type="button" class="chip" data-i="${i}" aria-pressed="${i===m}">${i+1}. ${x.rot}${feitas.has(i)?" ✓":""}</button>`).join("");$("sm7-nav").querySelectorAll("button").forEach(b=>b.onclick=()=>{m=+b.dataset.i;inicia();$("sm7-nav").children[m].focus()})};
 function inicia(){const x=MIS[m].ini();S={run:x.run,start:x.start,modo:x.modo,ifa:null,hist:[],h:0,erros:0,vistos:new Set(),pend:false,feito:false,registrado:false,provou:false};
  $("sm7-tit").textContent=`Missão ${m+1} de ${MIS.length}: ${MIS[m].rot}`;$("sm7-txt").textContent=MIS[m].txt;tela.textContent="";(x.antes||[]).forEach(out);inp.value="";$("sm7-dica").hidden=true;res();nav();pinta();registro()}
 function tentativa(){if(S.feito)return;S.erros++;if(S.erros>=2)$("sm7-dica").hidden=false}
 function confere(){if(S.feito||!MIS[m].ok(S))return;S.feito=true;$("sm7-dica").hidden=true;feitas.add(m);nav();res(true,`✓ Missão cumprida. ${MIS[m].fim}${feitas.size===MIS.length?" <br><b>Você concluiu as 5 missões.</b>":""}`)}
 function registro(){const r=$("sm7-reg");if(m!==4){r.innerHTML="";return}
  const sel=(id,t,o)=>`<label class="smr">${t}<select id="sm7-${id}"><option value="">escolha…</option>${o.map(v=>`<option>${v}</option>`).join("")}</select></label>`;
  r.innerHTML=`<h3>Registro do chamado</h3>${sel("ri","Interface com defeito",["G0/0","G0/1"])}${sel("rv","Endereço que o equipamento mostra nela",["10.1.1.1","10.1.2.1","10.1.20.1","nenhum (unassigned)"])}${sel("rc","Endereço que ela deveria ter",["10.1.1.1","10.1.2.1","10.1.20.1","10.1.2.0"])}${sel("rp","Comando que provou",["show ip interface brief","show history","ping","não rodei comando"])}<button type="button" class="btn" id="sm7-rok">Registrar</button>`;
  $("sm7-rok").onclick=()=>{const v=id=>$("sm7-"+id).value;if(!v("ri")||!v("rv")||!v("rc")||!v("rp")){res(false,"Preencha os quatro campos.");return}
   if(!S.vistos.has("prova")){tentativa();res(false,"Ainda não há prova: nenhum show deste terminal mostrou o endereço. Registro sem evidência pode mandar o próximo técnico procurar no lugar errado.");return}
   const E=[];if(v("ri")!=="G0/1")E.push("a interface: os usuários afetados estão na G0/1, e mexer na G0/0 derrubaria a sala 1");if(v("rv")!=="10.1.20.1")E.push("o endereço visto: confira a linha da interface no show");if(v("rc")!=="10.1.2.1")E.push("o endereço certo: veja o plano da rede no texto da missão");if(!/brief/.test(v("rp")))E.push("o comando que prova o endereço da interface");
   if(E.length){tentativa();res(false,"Revise "+E.join("; ")+".");return}S.registrado=true;confere()}}
 /* lista de comandos possíveis depois das palavras já digitadas */
 function contexto(t){let lista=MODOS[S.modo];if(t[0]==="do"&&SUB.includes(S.modo)){lista=PRIV;t.shift()}
  return{lista,cand:lista.filter(c=>c.p.length>=t.length&&t.every((w,i)=>c.p[i]&&(c.p[i][0]==="<"||c.p[i].startsWith(w))))}}
 function ajuda(linha){out(prompt()+linha+"?");if(S.pend)return;
  const T=toks(linha),fim=!linha||/\s$/.test(linha),parc=fim?"":T.pop().t.toLowerCase(),t=T.map(x=>x.t.toLowerCase()),{lista,cand}=contexto(t);
  const op=new Map();cand.forEach(c=>{const w=c.p[t.length];if(w&&w.startsWith(parc))op.set(w,(op.has(w)?op.get(w):true)&&!!c.fora)});
  if(SUB.includes(S.modo)&&!t.length&&lista!==PRIV&&"do".startsWith(parc))op.set("do",false);
  const cr=!parc&&t.length&&cand.some(c=>c.p.length===t.length);
  if(!op.size&&!cr){out("(treino: nada a sugerir aqui)");return}
  [...op].sort().forEach(([w,f])=>out("  "+w+(f?"   (fora deste treino)":"")));if(cr)out("  <cr>   (pode teclar Enter)")}
 function completa(){const v=inp.value,T=toks(v);if(!T.length||/\s$/.test(v))return;const parc=T.pop().t.toLowerCase(),t=T.map(x=>x.t.toLowerCase()),{cand}=contexto(t);
  const op=[...new Set(cand.filter(c=>c.p.length>t.length).map(c=>c.p[t.length]).filter(w=>w[0]!=="<"&&w.startsWith(parc)))];
  if(op.length===1)inp.value=v.slice(0,v.length-parc.length)+op[0]+" "}
 function erro(r,linha,larg){if(r.erro==="inv"){out(" ".repeat(larg+r.pos)+"^");out("% Invalid input detected at '^' marker.")}else if(r.erro==="amb")out(`% Ambiguous command:  "${linha}"`);else out("% Incomplete command.");tentativa()}
 function exec(linha){const larg=prompt().length;out(prompt()+linha);
  if(S.pend){const v=linha.trim();S.pend=false;if(v&&v!=="startup-config"){out("(treino: só o nome startup-config é aceito; nada foi salvo)");tentativa()}else salva();pinta();return confere()}
  const l=linha.trim();if(!l)return;S.hist.push(l);S.h=S.hist.length;
  const barra=linha.indexOf("|"),cmd=barra<0?linha:linha.slice(0,barra);let T=toks(cmd),lista=MODOS[S.modo],comDo=false;
  if(!T.length)return erro({erro:"inv",pos:barra},l,larg);
  if(T[0].t.toLowerCase()==="do"&&SUB.includes(S.modo)){T=T.slice(1);lista=PRIV;comDo=true;if(!T.length)return erro({erro:"inc"},l,larg)}
  let r=casa(T,lista);
  if(r.erro==="inv"&&!comDo&&(S.modo==="if"||S.modo==="line")){const g=casa(T,CONF.filter(c=>c.f!=="exit"&&c.f!=="end"));if(!g.erro){r=g;if(!g.cmd.fora&&!["if","line"].includes(g.cmd.f))S.modo="config"}}
  if(r.erro){erro(r,l,larg);pinta();return}
  if(r.cmd.fora){out("% Este treino não inclui esse comando. (Ele existe no IOS real.)");return}
  const f=r.cmd.f;let filtro=null;
  if(barra>=0){const resto=linha.slice(barra+1),F2=toks(resto);
   if(!["brief","shrun","shstart","hist"].includes(f))return erro({erro:"inv",pos:barra},l,larg);
   if(!F2.length)return erro({erro:"inc"},l,larg);const w=F2[0].t.toLowerCase();
   const tipo=["include","begin","section","exclude","count"].filter(x=>x.startsWith(w));
   if(!tipo.length)return erro({erro:"inv",pos:barra+1+F2[0].i},l,larg);if(tipo.length>1)return erro({erro:"amb"},l,larg);
   if(tipo[0]!=="include"&&tipo[0]!=="begin"){out("% Este treino não inclui esse comando. (Use | include ou | begin.)");return}
   const txt=resto.slice(F2[0].i+F2[0].t.length).trim();if(!txt)return erro({erro:"inc"},l,larg);filtro={t:tipo[0],txt}}
  roda(f,r.args,filtro);pinta();confere()}
 function mostra(linhas,filtro){if(filtro){if(filtro.t==="include")linhas=linhas.filter(x=>x.includes(filtro.txt));else{const i=linhas.findIndex(x=>x.includes(filtro.txt));linhas=i<0?[]:linhas.slice(i)}}
  linhas.forEach(out);if(!linhas.length)out("(treino: nenhuma linha contém esse texto; maiúsculas e minúsculas contam)");return linhas}
 function salva(){S.start=copia(S.run);out("Building configuration...\n[OK]")}
 function reinicia(){const perdeu=JSON.stringify(S.run)!==JSON.stringify(S.start);out("\n--- reiniciando (simulado): a RAM se apaga, a startup-config é carregada ---");
  if(perdeu){const a=cfg(S.start),sumiu=cfg(S.run).filter(x=>x!=="!"&&!a.includes(x));out("Perdido, porque não foi salvo:");(sumiu.length?sumiu:["(mudanças que apagavam linhas: as linhas antigas voltaram)"]).forEach(x=>out("  "+x.trim()));tentativa()}
  else out("Nada se perdeu: a running-config era igual à startup-config.");
  S.run=copia(S.start);S.modo="user";S.pend=false;S.vistos.clear();if(!perdeu&&trabalhoColega(S.start))S.provou=true;
  if(perdeu&&!S.feito)res(false,m===2?"O reinício apagou o trabalho do colega: a sala 2 ficou sem rede. Use Recomeçar a missão, ou refaça a configuração e salve.":"O reinício desfez o que não estava salvo. É o que uma queda de energia faria.");pinta();confere()}
 function roda(f,A,filtro){const i=S.run.ifs[S.ifa];
  switch(f){
  case"enable":S.modo="priv";break;case"disable":S.modo="user";break;
  case"exit":if(S.modo==="if"||S.modo==="line")S.modo="config";else if(S.modo==="config")S.modo="priv";else{S.modo="user";out("(treino: sessão encerrada; você volta ao modo de usuário)")}break;
  case"end":S.modo="priv";break;
  case"conf":S.modo="config";out("Enter configuration commands, one per line.  End with CNTL/Z.");break;
  case"salvar":S.pend=true;break;case"wm":salva();break;case"reload":out("(treino: o IOS real faz perguntas antes; aqui o reinício é direto, sem salvar)");reinicia();break;
  case"brief":{const v=mostra(brief(S.run),filtro);if(v.some(x=>x.startsWith(G1)))S.vistos.add("prova");if(!S.run.ifs[G0].shut&&v.some(x=>x.startsWith(G0)))S.vistos.add("g0up");break}
  case"shrun":{const v=mostra(["Building configuration...",...cfg(S.run)],filtro);if(v.some(x=>x.includes("ip address 10.1.20.1")))S.vistos.add("prova");break}
  case"shstart":mostra(cfg(S.start),filtro);break;
  case"hist":mostra(S.hist.map(x=>"  "+x),filtro);break;
  case"host":if(/^[A-Za-z][A-Za-z0-9-]{0,62}$/.test(A[0].t))S.run.host=A[0].t;else{out("(treino: o nome começa com letra e usa só letras, números e hífen)");tentativa()}break;
  case"if":S.ifa=A[0].t;S.modo="if";break;case"line":S.modo="line";break;
  case"secret":S.run.secret=true;break;case"banner":S.run.banner=A[0].t;break;case"lk":S.run.lookup=true;break;case"nolk":S.run.lookup=false;break;
  case"desc":i.desc=A[0].t;break;case"nodesc":i.desc="";break;
  case"ip":{const a=ip2n(A[0].t),k=ip2n(A[1].t);if(a===null||k===null){out("(treino: endereço ou máscara inválidos; cada número vai de 0 a 255)");tentativa();break}
   const h=4294967295-k;if(h<3||(h&(h+1))!==0||a%(h+1)===0||a%(h+1)===h){out("(treino: máscara inválida, ou endereço de rede ou de broadcast, que não serve para a interface)");tentativa();break}
   const o=S.run.ifs[S.ifa===G0?G1:G0];if(o.ip){const tam=Math.max(h,4294967295-ip2n(o.mask))+1;if(Math.floor(a/tam)===Math.floor(ip2n(o.ip)/tam)){out("(treino: essa rede já está na outra interface; o roteador recusa)");tentativa();break}}
   i.ip=A[0].t;i.mask=A[1].t;break}
  case"noip":i.ip="";i.mask="";break;
  case"shut":i.shut=true;out("(treino: interface desligada)");break;
  case"noshut":if(i.shut){i.shut=false;out(`%LINK-3-UPDOWN: Interface ${S.ifa}, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface ${S.ifa}, changed state to up`)}break;
  case"pass":S.run.con.pass=true;break;case"login":S.run.con.login=true;break;case"sync":S.run.con.sync=true;break}}
 const envia=()=>{const v=inp.value;inp.value="";exec(v)};
 const sobe=d=>{if(!S.hist.length)return;S.h=Math.max(0,Math.min(S.hist.length,S.h+d));inp.value=S.hist[S.h]||""};
 inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();envia()}else if(e.key==="Tab"&&!e.shiftKey&&inp.value){e.preventDefault();completa()}
  else if(e.key==="Escape"){e.preventDefault();$("sm7-q").focus()}else if(e.key==="ArrowUp"){e.preventDefault();sobe(-1)}else if(e.key==="ArrowDown"){e.preventDefault();sobe(1)}});
 inp.addEventListener("input",()=>{const k=inp.value.indexOf("?");if(k>=0){const l=inp.value.slice(0,k);inp.value=l;ajuda(l)}});
 $("sm7-q").onclick=()=>{ajuda(inp.value);inp.focus()};$("sm7-tab").onclick=()=>{completa();inp.focus()};$("sm7-up").onclick=()=>{sobe(-1);inp.focus()};$("sm7-en").onclick=()=>{envia();inp.focus()};
 $("sm7-boot").onclick=reinicia;$("sm7-zera").onclick=inicia;
 $("sm7-conf").onclick=()=>{if(S.feito)return;if(MIS[m].ok(S))return confere();tentativa();res(false,"Ainda não. "+esc(MIS[m].falta(S))+(S.erros<2?" A dica aparece depois de duas tentativas.":""))};
 $("sm7-dica").onclick=()=>res(false,"<b>Dica:</b> "+MIS[m].dica);
 inicia()}};
})();
