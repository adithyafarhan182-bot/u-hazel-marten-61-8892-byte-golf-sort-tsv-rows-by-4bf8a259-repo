import f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,[n]=f.readdirSync(i)
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').match(/.+/g).map((r,j)=>[r.split`	`[1].replace(/\d+/g,d=>d.padStart(99,0))+`
`+(j+1e4),r+`
`]).sort().map(x=>x[1]).join``)