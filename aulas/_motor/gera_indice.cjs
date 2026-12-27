// Gera ../index.html a partir das pastas aula-X.Y que já têm experiencia.html. Uso: node gera_indice.cjs
const fs=require('fs'),path=require('path');
const raiz=path.join(__dirname,'..'),v2=path.join(raiz,'..','v2');
const mods={};for(let m=1;m<=13;m++){const f=path.join(v2,`modulo-${String(m).padStart(2,'0')}.md`);if(!fs.existsSync(f))continue;
 const t=fs.readFileSync(f,'utf8');const h=t.match(/^# (.+)$/m);mods[m]={nome:h?h[1].trim():'Módulo '+m,aulas:[...t.matchAll(/^## Aula (\d+)\.(\d+) — (.+)$/gm)].map(x=>({n:+x[2],id:x[1]+'.'+x[2],tit:x[3].trim()}))}}
let feitas=0,total=0,html='';
for(const m of Object.keys(mods).map(Number).sort((a,b)=>a-b)){const M=mods[m];let li='';
 for(const a of M.aulas){total++;const ok=fs.existsSync(path.join(raiz,'aula-'+a.id,'experiencia.html'));if(ok)feitas++;
  li+=ok?`<li><a href="aula-${a.id}/experiencia.html">Aula ${a.id} — ${a.tit}</a></li>`:`<li class="muted">Aula ${a.id} — ${a.tit} (em preparação)</li>`}
 html+=`<div class="card"><h2>${M.nome}</h2><ul>${li}</ul></div>`}
fs.writeFileSync(path.join(raiz,'index.html'),`<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Experiências multimídia · Curso de Redes</title>
<link rel="stylesheet" href="_motor/motor.css"></head>
<body>
<header><h1>Experiências multimídia de estudo</h1><p>Curso de Redes v2 · material de estudo, fora do curso oficial · ${feitas} de ${total} aulas prontas</p></header>
<main style="display:block">
<div class="card"><p>Cada aula tem slides, mapa mental, animações, infográfico, simulação, questionário, flashcards e prática. Abaixo de cada recurso há a <b>aula completa do professor</b>, para estudar o assunto do zero.</p></div>
${html}
</main>
</body>
</html>
`);console.log(`índice: ${feitas}/${total}`);
