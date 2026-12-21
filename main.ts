import f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,[n]=f.readdirSync(i),c=1e4
f.writeFileSync(o+(n='/'+n).slice(0,-2)+'out',(f.readFileSync(i+n)+'').match(/.+/g).map(r=>[r.split`	`[1].replace(/\d+/g,d=>d.padStart(99,0))+`
`+c++,r+`
`]).sort().map(x=>x[1]).join``)