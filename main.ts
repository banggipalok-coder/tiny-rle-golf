import f from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env,[n]=f.readdirSync(I)
f.writeFileSync(O+"/"+n.slice(0,-2)+"out",(f.readFileSync(I+"/"+n)+"").replace(/\d+\n|(.)\1*|\n$/g,(m,c)=>c?m.length+c:"")+`
`)