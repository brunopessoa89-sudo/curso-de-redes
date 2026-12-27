// Liga o abas.js (explicação própria de cada recurso) às páginas. Uso: node liga_abas.cjs 1.1 1.2 ...
const fs=require('fs'),path=require('path');
for(const a of process.argv.slice(2)){const f=path.join(__dirname,'..','aula-'+a,'experiencia.html');
 if(!fs.existsSync(path.join(path.dirname(f),'abas.js'))){console.log(a,'sem abas.js');continue}
 let t=fs.readFileSync(f,'utf8');if(t.includes('src="abas.js"')){console.log(a,'já ligado');continue}
 const k='<script src="aula.js"></script>';if(!t.includes(k)){console.log(a,'ERRO: sem aula.js');continue}
 t=t.replace(k,k+'\n<script src="abas.js"></script>');fs.writeFileSync(f,t);console.log(a,'ok')}
