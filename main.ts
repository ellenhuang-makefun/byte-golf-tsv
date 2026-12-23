import F from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,f=F.readdirSync(i)[0],k=r=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0)),a=(F.readFileSync(i+'/'+f)+'').split('\n')
a.pop()
a.sort((x,y)=>(x=k(x))<(y=k(y))?-1:x>y)
F.writeFileSync(o+'/'+f.slice(0,-2)+'out',a.join('\n')+'\n')
