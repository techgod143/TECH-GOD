const fs=require('fs'),path=require('path');
const file=path.join(__dirname,'..','data','store.json');
let data={vars:{},sudo:[],filters:{},gfilter:{},pfilter:{},warns:{},afk:{},groups:{},budget:[],greet:{},schedule:[]};
try{data={...data,...JSON.parse(fs.readFileSync(file,'utf8'))}}catch(_){}
const save=()=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(data,null,2))};
module.exports={data,save};
