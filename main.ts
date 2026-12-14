import fs from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
let[n]=fs.readdirSync(I)
let o=(fs.readFileSync(I+"/"+n)+"").replace(/\d+\n|(.)\1*|\s+$/g,(m,c)=>c?m.length+c:"")+"\n"
fs.writeFileSync(O+"/"+n.slice(0,-2)+"out",o)
