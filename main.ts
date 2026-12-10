const f=require('fs'),n=f.readdirSync('/input')[0],l=(f.readFileSync('/input/'+n)+'').split('\n'),o=[];
for(let i=1;i<=+l[0];i++)o.push(l[i].replace(/(.)\1*/g,(m,c)=>m.length+c));
f.mkdirSync('/output',{recursive:true});
f.writeFileSync('/output/'+n.replace(/\.\w+$/,'.out'),o.join('\n')+'\n');
