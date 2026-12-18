const fs=require('fs'),vm=require('vm'),assert=require('assert');
const elements={}; const element=()=>({innerHTML:'',classList:{toggle(){},contains(){return false}},addEventListener(){},focus(){}});
const doc={body:element(),getElementById(id){return elements[id]??=element()},querySelector(){return element()},querySelectorAll(){return []},addEventListener(){}};
const ctx=vm.createContext({document:doc,localStorage:{getItem(){return null},setItem(){}},window:{scrollTo(){}},TextEncoder,Blob,Uint8Array,DataView,URL:{},setTimeout(){}});
for(const f of ['course.js','app.js','visual.js'])vm.runInContext(fs.readFileSync('dist/'+f,'utf8'),ctx,{filename:f});
vm.runInContext(`for (const x of all) {selected=x; if(!lesson().includes(x.l[0])) throw Error('Lição ausente '+x.id); simulator();} 
for (const [k,r] of Object.entries(visualRules)) for(const row of r.values) {const y=r.calc(row[0],r.one?0:row[1]);if(y!==row[row.length-1])throw Error('Tabela incorreta '+k)}
`,ctx);
console.log('40 lições e tabelas de verdade verificadas.');

