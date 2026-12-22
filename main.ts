import*as f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],a=(''+f.readFileSync(i+'/'+n)).split('\n')
a.pop()
let k=s=>s.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
a.sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',a.join('\n')+'\n')
