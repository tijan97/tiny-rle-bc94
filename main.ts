f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR??'/input',o=e.MAKEFUN_OUTPUT_DIR??'/output',d=f.readdirSync(i)[0],s=f.readFileSync(i+'/'+d,'utf8').split(/\r?\n/)
f.writeFileSync(o+'/'+d.slice(0,-2)+'out',s.slice(1,1+ +s[0]).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')
