import*as f from'fs'
let e=process.env,
i=e.MAKEFUN_INPUT_DIR||'/input',
o=e.MAKEFUN_OUTPUT_DIR||'/output',
n=f.readdirSync(i)[0],
k=r=>r.split('\t')[1]
.replace(/0*(\d+)/g,(_,m)=>m.padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',
f.readFileSync(i+'/'+n,'utf8').split('\n')
.slice(0,-1).sort((a,b)=>
k(a)<k(b)?-1:k(a)>k(b)?1:0
).join('\n')+'\n')
