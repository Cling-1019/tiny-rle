F=require('fs'),[f]=F.readdirSync('/input'),s=F.readFileSync('/input/'+f)+'',
F.writeFileSync('/output/'+f.slice(0,-2)+'out',s.replace(/(.)\1*/g,x=>x.length+x[0]).replace(/.*\n/,''))