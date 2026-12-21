import f from 'fs'
let {MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env
let n=f.readdirSync(i)[0]
let rows=(f.readFileSync(i+'/'+n)+'').match(/[^\n]+/g)
rows.sort((a,b)=>{
let x=a.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,'0'))
let y=b.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,'0'))
return x<y?-1:x>y?1:0
})
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',rows.join('\n')+'\n')
