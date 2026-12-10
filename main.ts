F=require('fs'),d=F.readdirSync('/input')+'';
F.writeFileSync('/output/'+d.slice(0,-2)+'out',(F.readFileSync('/input/'+d)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))