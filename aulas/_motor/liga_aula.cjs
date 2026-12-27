// Liga o arquivo aula.js (aula do professor) a páginas já existentes. Uso: node liga_aula.cjs 1.1 1.3 ...
const fs=require('fs'),path=require('path');
for(const a of process.argv.slice(2)){
 const f=path.join(__dirname,'..','aula-'+a,'experiencia.html');let s=fs.readFileSync(f,'utf8');
 if(s.includes('aula.js')){console.log(a,'já ligada');continue}
 s=s.replace('<script src="../_motor/motor.js"></script>','<script src="../_motor/motor.js"></script>\n<script src="aula.js"></script>');
 s=s.replace(/\nExperiencia\(\{\r?\n/,'\nExperiencia({\naula:window.AULA,\n');
 fs.writeFileSync(f,s);console.log(a,s.includes('aula:window.AULA')&&s.includes('src="aula.js"')?'ok':'FALHOU');
}
