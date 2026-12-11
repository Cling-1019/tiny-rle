F=require('fs'),[f]=F.readdirSync('/input'),s=F.readFileSync('/input/'+f)+''
s=s.replace(/(.)\1*/g,x=>x.length+x[0]).replace(/.*\n/,'')
F.writeFileSync('/output/'+f.replace(/..$/,'out'),s)