/* Aula 1.8: "Ache o defeito". As saídas são simuladas, escritas à mão e resumidas. */
(function(){
const SRV="198.51.100.10",DNS="198.51.100.53",NOME="www.loja.example",GW="10.1.1.1";
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
/* ---- defeitos: o que muda no estado, quais testes bastam e por quê ---- */
const DEF=[
{nome:"Cabo do PC1 solto",muda:{cabo:false},basta:["ipconfig /all"],porque:"O ipconfig mostra mídia desconectada: o PC1 nem chega à rede. O PC2, no mesmo switch, funciona, o que livra o R1 e o servidor.",sinal:"o ipconfig mostraria mídia desconectada",acao:"Encaixar ou trocar o cabo do PC1 e repetir o teste do serviço."},
{nome:"Gateway errado no PC1",muda:{gw:"10.1.1.254"},basta:["ipconfig /all"],porque:"O ipconfig mostra o gateway 10.1.1.254, e o plano da rede diz 10.1.1.1. O PC1 fala com a rede local, mas não sai dela.",sinal:"o ipconfig mostraria um gateway diferente de 10.1.1.1",acao:"Corrigir o gateway do PC1 (ou a configuração que o entrega) e repetir o teste."},
{nome:"Interface G0/1 do R1 desligada",muda:{wan:false},basta:["show ip interface brief"],porque:"A G0/1, que leva ao provedor, está administratively down. Um ping para fora confirma o efeito: o próprio R1 responde que o destino é inacessível.",sinal:"o show ip interface brief do R1 mostraria a G0/1 como administratively down",acao:"Com autorização, dar no shutdown na G0/1, conferir up/up, testar e só então salvar."},
{nome:"DNS errado no PC1",muda:{dns:"198.51.100.35"},basta:["ipconfig /all",`nslookup ${NOME}`],porque:"O ipconfig mostra o DNS 198.51.100.35, e o plano diz 198.51.100.53. O nslookup confirma que ninguém responde nesse endereço. Pelo endereço IP, o serviço continua funcionando.",sinal:"o nslookup falharia e o teste pelo endereço IP funcionaria",acao:"Corrigir o DNS do PC1 (ou a configuração que o entrega) e repetir o nslookup."},
{nome:"Serviço parado no servidor",muda:{servico:false},basta:[`ping ${SRV}`,`Test-NetConnection ${SRV} -Port 443`],porque:"O servidor responde ao ping, mas a porta 443 não. O caminho está bom; quem falta é o serviço. O PC2 vê o mesmo.",sinal:"o ping ao servidor responderia e o teste da porta 443 falharia",acao:"Avisar quem cuida do servidor, com as duas saídas como prova."},
{nome:"Firewall bloqueia o ping; o serviço está bom",muda:{fw:true},basta:[`ping ${SRV}`,`Test-NetConnection ${SRV} -Port 443`],porque:"O ping falha, mas a porta 443 responde. Um ping sem resposta não prova que o destino caiu: um firewall (equipamento ou programa que filtra o tráfego) barra só o ping.",sinal:"o ping ao servidor falharia e a porta 443 responderia",acao:"Nada a consertar na rede nem no serviço. A queixa do usuário ainda está sem causa: pergunte o erro exato que aparece e repita com ele, no PC1. Registre que o ping é bloqueado, para ninguém se enganar depois."}];
const BOM={cabo:true,gw:GW,dns:DNS,wan:true,servico:true,fw:false};

/* ---- modelo da rede ---- */
function alcance(E,pc,ip){
 if(pc===1&&!E.cabo)return"semcabo";
 if(ip.startsWith("10.1.1."))return ip===GW||ip==="10.1.1.11"||ip==="10.1.1.10"&&(pc===1||E.cabo)?"ok":"semhost";
 if(pc===1&&E.gw!==GW)return"semgw";
 if(!E.wan)return"inacessivel";
 if(ip===SRV)return E.fw?"filtrado":"ok";
 return ["203.0.113.1","203.0.113.2",DNS].includes(ip)?"ok":"tempo"}
const euIP=pc=>pc===1?"10.1.1.10":"10.1.1.11";
const dnsDe=(E,pc)=>pc===1?E.dns:DNS;
const resolve=(E,pc)=>dnsDe(E,pc)===DNS&&alcance(E,pc,DNS)==="ok";
const ttl=ip=>ip===GW?255:ip.startsWith("10.1.1.")?128:ip==="203.0.113.2"?255:ip==="203.0.113.1"?254:126;
function ping(E,pc,alvo){let ip=alvo,cab=`Disparando ${alvo} com 32 bytes de dados:`;
 if(alvo===NOME){if(!resolve(E,pc))return"A solicitação ping não pôde encontrar o host "+NOME+".";ip=SRV;cab=`Disparando ${NOME} [${SRV}] com 32 bytes de dados:`}
 const r=alcance(E,pc,ip),q=s=>[cab,s,s,s,s].join("\n");
 if(r==="semcabo")return q("PING: falha na transmissão. Falha geral.");
 if(r==="ok")return q(`Resposta de ${ip}: bytes=32 tempo${ip.startsWith("10.")?"<1ms":"=12ms"} TTL=${ttl(ip)}`)+`\n\nPacotes: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% de perda)`;
 if(r==="semgw"||r==="semhost")return q(`Resposta de ${euIP(pc)}: Host de destino inacessível.`);
 if(r==="inacessivel")return q(`Resposta de ${GW}: Host de destino inacessível.`);
 return q("Esgotado o tempo limite do pedido.")+`\n\nPacotes: Enviados = 4, Recebidos = 0, Perdidos = 4 (100% de perda)`}
function tracert(E,pc,alvo){let ip=alvo;if(alvo===NOME){if(!resolve(E,pc))return"Não é possível resolver o nome do sistema de destino "+NOME+".";ip=SRV}
 const r=alcance(E,pc,ip),cab=`Rastreando a rota para ${alvo} com no máximo 30 saltos:\n\n`,fim="\n\nRastreamento concluído.",l=(n,h)=>`  ${n}     1 ms     1 ms     1 ms  ${h}`,t=n=>`  ${n}     *        *        *     Esgotado o tempo limite do pedido.`;
 if(r==="semcabo")return"Não foi possível rastrear: falha geral na transmissão.";
 if(r==="semgw"||r==="semhost")return cab+`  1  ${euIP(pc)}  relata: Host de destino inacessível.`+fim;
 if(r==="inacessivel")return cab+l(1,GW)+`\n  2  ${GW}  relata: Host de destino inacessível.`+fim;
 if(ip.startsWith("10.1.1.")||ip==="203.0.113.2")return cab+l(1,ip)+fim;
 if(ip==="203.0.113.1")return cab+l(1,GW)+"\n"+l(2,ip)+fim;
 if(r==="ok")return cab+[l(1,GW),l(2,"203.0.113.1"),l(3,ip)].join("\n")+fim;
 return cab+[l(1,GW),l(2,"203.0.113.1"),t(3),t(4),t(5)].join("\n")+"\n  ... (continua assim até o salto 30)"}
function nslookup(E,pc,nome,srv){srv=srv||dnsDe(E,pc);
 if(srv!==DNS||alcance(E,pc,srv)!=="ok")return`DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  ${srv}\n\n*** Request to UnKnown timed-out`;
 const cab=`Server:  UnKnown\nAddress:  ${srv}\n\n`;return nome===NOME?cab+`Name:    ${NOME}\nAddress:  ${SRV}`:cab+`*** UnKnown can't find ${nome}: Non-existent domain`}
function porta(E,pc,alvo){let ip=alvo;if(alvo===NOME){if(!resolve(E,pc))return`WARNING: Name resolution of ${NOME} failed\n\nComputerName     : ${NOME}\nPingSucceeded    : False`;ip=SRV}
 const chega=alcance(E,pc,ip),abre=ip===SRV&&E.servico&&(chega==="ok"||chega==="filtrado");
 if(abre)return`ComputerName     : ${alvo}\nRemoteAddress    : ${ip}\nRemotePort       : 443\nSourceAddress    : ${euIP(pc)}\nTcpTestSucceeded : True`;
 return`WARNING: TCP connect to (${ip} : 443) failed\n\nComputerName     : ${alvo}\nRemoteAddress    : ${ip}\nRemotePort       : 443\nPingSucceeded    : ${chega==="ok"?"True":"False"}\nTcpTestSucceeded : False`}
function ipconfig(E){if(!E.cabo)return"Adaptador Ethernet Ethernet:\n\n   Estado da mídia. . . . . . . . . . . . . : mídia desconectada";
 return`Adaptador Ethernet Ethernet:\n\n   Endereço IPv4. . . . . . . . . . . . . . : 10.1.1.10\n   Máscara de Sub-rede. . . . . . . . . . . : 255.255.255.0\n   Gateway Padrão . . . . . . . . . . . . . : ${E.gw}\n   Servidores DNS . . . . . . . . . . . . . : ${E.dns}`}
const brief=E=>["Interface              IP-Address      OK? Method Status                Protocol","GigabitEthernet0/0     10.1.1.1        YES manual up                    up",`GigabitEthernet0/1     203.0.113.2     YES manual ${(E.wan?"up":"administratively down").padEnd(22)}${E.wan?"up":"down"}`].join("\n");

/* ---- interpreta o que foi digitado; devolve {chave,onde,saida} ou {erro} ---- */
const IPS=[GW,"10.1.1.10","10.1.1.11","203.0.113.1","203.0.113.2",DNS,SRV];
function interpreta(E,linha){const p=linha.trim().split(/\s+/),c=p[0].toLowerCase(),destino=d=>{d=(d||"").toLowerCase();return d===NOME||IPS.includes(d)?d:null};
 const semDest={erro:"Este treino simula estes destinos: "+IPS.join(", ")+" e "+NOME+"."};
 if(c==="ipconfig"){if(p.length===2&&p[1].toLowerCase()==="/all")return{chave:"ipconfig /all",onde:"PC1",saida:ipconfig(E)};return{erro:"Neste treino, use ipconfig /all."}}
 if(c==="ping"||c==="tracert"){if(p.length<2)return{erro:`Falta o destino. Exemplo: ${c} ${SRV}`};const d=destino(p[1]);if(!d||p.length>2)return semDest;return{chave:`${c} ${d}`,onde:"PC1",saida:(c==="ping"?ping:tracert)(E,1,d)}}
 if(c==="nslookup"){const nome=(p[1]||"").toLowerCase(),srv=p[2];if(!nome||p.length>3||!/^[a-z0-9.-]+$/.test(nome)||/^[\d.]+$/.test(nome))return{erro:`Use: nslookup ${NOME}`};if(srv&&!IPS.includes(srv))return semDest;return{chave:`nslookup ${nome}${srv?" "+srv:""}`,onde:"PC1",saida:nslookup(E,1,nome,srv)}}
 if(c==="test-netconnection"){const m=linha.trim().match(/^\S+\s+(\S+)\s+-port\s+(\d+)$/i);if(!m)return{erro:`Use: Test-NetConnection ${SRV} -Port 443`};if(m[2]!=="443")return{erro:"Este treino simula só a porta 443, a do HTTPS (a navegação cifrada)."};const d=destino(m[1]);if(!d)return semDest;return{chave:`Test-NetConnection ${d} -Port 443`,onde:"PC1",saida:porta(E,1,d)}}
 const casa=(w,alvo)=>alvo.startsWith(w.toLowerCase());
 if(p.length===4&&p[0].length>1&&casa(p[0],"show")&&casa(p[1],"ip")&&casa(p[2],"interface")&&casa(p[3],"brief"))return{chave:"show ip interface brief",onde:"R1",saida:brief(E)};
 return{erro:"Comando não incluído neste treino. Use ipconfig /all, ping, tracert, nslookup, Test-NetConnection ou show ip interface brief."}}

const BOT=[["ipconfig /all"],[`ping ${GW}`],[`ping ${SRV}`],[`tracert ${SRV}`],[`nslookup ${NOME}`],[`Test-NetConnection ${SRV} -Port 443`],[`Test-NetConnection ${NOME} -Port 443`],["show ip interface brief","No R1: "]];
function desenho(){const i=window.M1_ICONE,ic=(t,x,y)=>i?i(t,x,y,.7):`<rect x="${x-24}" y="${y-18}" width="48" height="36" fill="#1c7293"/>`;
 const tx=(x,y,l)=>l.map((s,k)=>`<text x="${x}" y="${y+k*14}" text-anchor="middle" style="font-size:11.5px">${s}</text>`).join("");
 return`<div class="m1fig" tabindex="0"><svg viewBox="0 0 760 270" role="img" aria-label="PC1 e PC2 ligados ao switch SW1, que se liga ao roteador R1. O R1 se liga ao provedor, onde estão o servidor DNS e o servidor web."><g stroke="#475569" stroke-width="2" fill="none"><path d="M70 60L200 120M70 190L200 120H330H470L640 60M470 120L640 190"/></g>
 ${ic("pc",70,60)}${ic("pc",70,190)}${ic("switch2",200,120)}${ic("roteador",330,120)}${ic("nuvem",470,120)}${ic("servidor",640,60)}${ic("servidor",640,190)}
 ${tx(70,98,["PC1","10.1.1.10/24"])}${tx(70,228,["PC2","10.1.1.11/24"])}${tx(200,160,["SW1"])}${tx(330,160,["R1","G0/0 10.1.1.1","G0/1 203.0.113.2"])}${tx(470,160,["Provedor","203.0.113.1"])}${tx(640,106,["Servidor DNS",DNS])}${tx(640,236,[NOME,SRV])}</svg></div>`}

const CSS=`.smz :focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.smz select,.smz input[type=text]{font:inherit;padding:8px;border-radius:8px;border:1px solid var(--tx2);background:var(--card);color:var(--tx);max-width:100%}
.smz .smcmd{display:flex;gap:8px;margin:8px 0}.smz .smcmd input{flex:1;min-width:0;font-family:ui-monospace,Consolas,monospace}
.smz pre{white-space:pre;font-size:12.5px;margin:4px 0}.smz .sms{border-top:1px solid var(--bd);padding:8px 0;min-width:0;overflow-wrap:anywhere}
.smz #sm8-saidas{max-height:420px;overflow:auto}.smz fieldset{border:1px solid var(--bd);border-radius:10px;margin:12px 0;min-width:0}.smz legend{font-weight:700}.smz label.smo{display:block;padding:6px 4px;cursor:pointer}
.smz .chip{overflow-wrap:anywhere;text-align:left;max-width:100%}`;
const CH="curso-m1-sim18";

window.M1_SIM={nome:"Ache o defeito",monta(el){
 let pl={n:0,ok:0,testes:0};try{const x=JSON.parse(sessionStorage.getItem(CH));if(x&&["n","ok","testes"].every(k=>Number.isFinite(x[k])))pl=x}catch(e){}
 let J,ultimo=-1;
 el.classList.add("smz");
 el.innerHTML=`<style>${CSS}</style><h2>Ache o defeito</h2>
 <p class="aviso"><b>Saídas simuladas</b>, escritas para este treino e resumidas. Num equipamento real, o texto muda com a versão e o idioma.</p>
 <p><b>Chamado:</b> “Não consigo usar a loja ${NOME}.” Quem relata usa o PC1. O serviço é HTTPS (navegação cifrada), na porta 443.</p>
 ${desenho()}
 <p class="muted"><b>Plano da rede (como deveria estar):</b> PC1 e PC2 usam gateway ${GW} (o roteador por onde saem da rede local) e DNS ${DNS} (Domain Name System, o serviço que troca nomes por endereços). As interfaces do R1 ficam ligadas. A sigla IP é de Internet Protocol, o protocolo dos endereços.</p>
 <div class="row"><label for="sm8-num">Defeito</label><select id="sm8-num"><option value="">sortear</option>${DEF.map((d,i)=>`<option value="${i}">número ${i+1}</option>`).join("")}</select><button type="button" class="btn sec" id="sm8-nova">Nova partida</button></div>
 <p class="muted" id="sm8-partida" role="status"></p>
 <h3 id="sm8-h1" tabindex="-1">1. Teste</h3><div class="row" role="group" aria-label="Testes prontos">${BOT.map(([c,r])=>`<button type="button" class="chip" data-c="${c}">${r||""}${c}</button>`).join("")}<button type="button" class="chip" id="sm8-pc2">No PC2: Test-NetConnection ${NOME} -Port 443</button></div>
 <form class="smcmd" id="sm8-form"><input type="text" id="sm8-cmd" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Digite um comando de teste" placeholder="ou digite um comando"><button class="btn">Executar</button></form>
 <p class="muted" id="sm8-aviso" role="status"></p><div id="sm8-saidas" role="log" aria-live="polite" aria-label="Saídas simuladas, a mais recente primeiro" tabindex="0"></div>
 <h3>2. Conclua</h3><fieldset><legend>Qual é o defeito?</legend>${DEF.map((d,i)=>`<label class="smo"><input type="radio" name="sm8-d" value="${i}"> ${d.nome}</label>`).join("")}</fieldset>
 <button type="button" class="btn" id="sm8-ok">Concluir</button><div id="sm8-res" aria-live="polite"></div><p id="sm8-placar" role="status"></p><button type="button" class="btn sec" id="sm8-zera">Zerar o placar</button>`;
 const $=id=>el.querySelector("#"+id),radios=()=>[...el.querySelectorAll("[name=sm8-d]")];
 const placar=()=>{$("sm8-placar").textContent=`Placar desta sessão: ${pl.ok} de ${pl.n} ${pl.n===1?"partida":"partidas"} com o defeito certo${pl.n?`, média de ${(pl.testes/pl.n).toLocaleString("pt-BR",{maximumFractionDigits:1})} testes por partida`:""}.`};
 const grava=()=>{try{sessionStorage.setItem(CH,JSON.stringify(pl))}catch(e){}};
 function nova(){const v=$("sm8-num").value;let d;if(v!=="")d=+v;else do d=Math.floor(Math.random()*DEF.length);while(d===ultimo);ultimo=d;
  J={d,E:Object.assign({},BOM,DEF[d].muda),usados:[],fim:false};$("sm8-partida").textContent=v===""?"Partida nova, com defeito sorteado.":`Partida nova, com o defeito número ${d+1}.`;
  $("sm8-saidas").innerHTML="";$("sm8-res").innerHTML="";$("sm8-aviso").textContent="";$("sm8-cmd").value="";radios().forEach(r=>{r.checked=false;r.disabled=false});$("sm8-ok").disabled=false}
 function registra(chave,onde,saida){const id=onde==="PC2"?"PC2: "+chave:chave;if(!J.fim&&!J.usados.includes(id))J.usados.push(id);$("sm8-aviso").textContent="";
  const d=document.createElement("div");d.className="sms";d.innerHTML=`<b>${onde}&gt; ${esc(chave)}</b> <span class="muted">(saída simulada)</span><pre tabindex="0"></pre>`;d.querySelector("pre").textContent=saida;$("sm8-saidas").prepend(d);$("sm8-saidas").scrollTop=0}
 function roda(linha){if(!linha.trim())return;const r=interpreta(J.E,linha);if(r.erro){$("sm8-aviso").textContent=r.erro;return}registra(r.chave,r.onde,r.saida)}
 el.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>roda(b.dataset.c));
 $("sm8-pc2").onclick=()=>registra(`Test-NetConnection ${NOME} -Port 443`,"PC2",porta(J.E,2,NOME));
 $("sm8-form").onsubmit=e=>{e.preventDefault();roda($("sm8-cmd").value);$("sm8-cmd").select()};
 $("sm8-nova").onclick=()=>{nova();$("sm8-h1").focus()};
 $("sm8-zera").onclick=()=>{pl={n:0,ok:0,testes:0};grava();placar()};
 $("sm8-ok").onclick=()=>{if(J.fim)return;const sel=radios().find(r=>r.checked),diz=(ok,h)=>$("sm8-res").innerHTML=`<div class="fb ${ok?"ok":"no"}">${h}</div>`;
  if(!J.usados.length)return diz(false,"Faça pelo menos um teste antes de concluir. Sem teste, a resposta é chute.");
  if(!sel)return diz(false,"Escolha um defeito.");
  const k=+sel.value,D=DEF[J.d],ok=k===J.d;J.fim=true;pl.n++;pl.testes+=J.usados.length;if(ok)pl.ok++;grava();placar();radios().forEach(r=>r.disabled=true);$("sm8-ok").disabled=true;
  const feitos=D.basta.filter(t=>J.usados.includes(t)).length;
  diz(ok,`<b>${ok?"✓ Certo":"✗ Não"}. Era o defeito ${J.d+1}: ${D.nome}.</b>${ok?"":`<br>Se fosse “${DEF[k].nome}”, ${DEF[k].sinal}. Não é o que esta rede mostra, e o conserto escolhido não resolveria o defeito.`}
  <br><br><b>Testes que bastavam:</b><ul>${D.basta.map(t=>`<li><code>${t}</code>${J.usados.includes(t)?" (você fez)":" (você não fez)"}</li>`).join("")}</ul><b>Por quê:</b> ${D.porque}<br><b>O que fazer:</b> ${D.acao}<br><br>Você fez ${J.usados.length} ${J.usados.length===1?"teste diferente":"testes diferentes"}, ${feitos} dos ${D.basta.length} indicados.${ok&&feitos<D.basta.length?" Você acertou sem os testes indicados: confira se as suas saídas descartavam os outros defeitos.":""} Ainda pode testar para comparar.`)};
 nova();placar()}};
})();
