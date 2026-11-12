// Test rapid al pluginului, fără Figma: un „figma” fals (Proxy) care acceptă orice apel.
// Folosire: node figma-plugin/tools/mock.js figma-plugin/code.js "await buildHome2(0,0);"
const fs=require('fs');
function mk(name){const fn=function(){};return new Proxy(fn,{
 get(t,p){ if(p===Symbol.iterator) return function*(){}; if(p===Symbol.toPrimitive) return ()=>0; if(p==='then') return undefined;
  if(p==='children') return [mk('child'),mk('child'),mk('child')]; if(p==='length') return 1; if(p==='name') return 'x'; if(['width','height','x','y'].includes(p)) return 100;
  if(p==='componentPropertyDefinitions') return {'Etichetă#1':1,'Text#2':1,'Ochi#3':1};
  if(p==='characters') return 'x'; if(p==='type') return 'FRAME';
  return mk(String(p)); }, set(){return true;}, apply(){return mk('ret');} });}
global.figma=new Proxy(mk('figma'),{get(t,p){ if(p==='root')return {children:[]}; if(p==='getLocalTextStylesAsync')return async()=>[]; if(p==='closePlugin')return ()=>{}; if(p==='getNodeByIdAsync')return async()=>mk('node');
 if(p==='variables')return {getVariableByIdAsync:async()=>mk('var'),getLocalVariablesAsync:async()=>[],setBoundVariableForPaint:(p)=>p,getVariableCollectionByIdAsync:async()=>mk('coll'),getLocalVariableCollectionsAsync:async()=>[],createVariable:()=>mk('v'),createVariableCollection:()=>mk('vc')}; return t[p];}});
let code=fs.readFileSync(process.argv[2],'utf8').replace(/main\(\)\.catch[^\n]*/,'');
code+=`;(async()=>{ [LOGO, BP, BS, IN, SET, SONG, MP]=[mk('a'),mk('b'),mk('c'),mk('d'),mk('e'),mk('f'),mk('g')]; K.bp='Etichetă#1';K.bs='Etichetă#1';K.iL='Etichetă#1';K.iT='Text#2';K.iE='Ochi#3';
 try{ ${process.argv[3]}; console.log('BUILDERS_OK') }catch(e){ console.log('BUILDER_ERR', e.stack.split('\\n').slice(0,3).join(' | ')) } })();`;
eval(code);
