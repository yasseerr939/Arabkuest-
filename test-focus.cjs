const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements=new Map(),storage=new Map(),classes=new Set();
function node(selector){
 if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',value:'',open:false,disabled:false,checked:false,dataset:{},style:{},classList:{add(){},remove(){},toggle(){}},querySelector:()=>node('_inner'),insertAdjacentHTML(){},focus(){},contains(){return false},setAttribute(){},removeAttribute(){}});
 return elements.get(selector);
}
const context=vm.createContext({console,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{querySelector:node,querySelectorAll:()=>[],body:{dataset:{},classList:{add:x=>classes.add(x),remove:x=>classes.delete(x)}},addEventListener(){}},location:{hash:'#inicio',protocol:'file:'},window:{scrollTo(){},addEventListener(){}},navigator:{},setTimeout:()=>1,clearTimeout(){},Date,Math,URL,Blob});
const run=code=>vm.runInContext(code,context);
run(['base.js','content.js','academy.js','app.js'].map(x=>fs.readFileSync(__dirname+'/'+x,'utf8')).join('\n'));
assert(node('#app').innerHTML.includes('skill-link'));
function play(){
 while(run('quiz!==null')){
  const q=run('quiz.qs[quiz.index]');
  if(q.type!=='flash'){
   run('answer(quiz.qs[quiz.index].answer,quiz.qs[quiz.index].options?.indexOf(quiz.qs[quiz.index].answer))');
   assert(run('quiz.correct'),q.prompt);
  }
  run('advance()');
 }
}
const allLessons=run('LESSONS.map(l=>l.id)');
for(const id of allLessons){
 run('start("lesson",{target:'+JSON.stringify(id)+'})');
 assert(classes.has('session-mode'));
 play();
 assert(run('state.completed.includes('+JSON.stringify(id)+')'),id);
 assert(node('#app').innerHTML.includes('Práctica completada'));
}
assert.equal(run('state.completed.filter(x=>lessons.has(x)).length'),allLessons.length);
console.log('PASS all '+allLessons.length+' guided lessons, accounting and question types');
run('state.studyLevel="beginner";start("lesson",{target:"b1"})');play();
assert(node('#app').innerHTML.includes('Siguiente lección')&&node('#app').innerHTML.includes('data-id="b2"'));
assert.equal(run('nextGuided("b4")'),undefined);
assert.equal(run('nextGuided("i1").id'),'i2'); // handles a lesson opened outside the chosen path
run('render()');assert(!classes.has('session-mode'));
run('start("lesson",{target:"b2"})');
while(run('quiz!==null')){if(run('quiz.qs[quiz.index].type!=="flash"'))run('answer("incorrecta")');run('advance()')}
assert(node('#app').innerHTML.includes('Repetir etapa'));
assert(!node('#app').innerHTML.includes('Siguiente lección'));
run('start("grammarOne",{target:"g16"})');
let visual=node('#app').innerHTML;
assert(visual.includes('Imperfectivo')&&visual.includes('1.ª singular · yo')&&visual.includes('escribir'));
assert(visual.includes('dir="rtl"'));
run('answer(quiz.qs[quiz.index].answer)');
assert(node('#app').innerHTML.includes('Ver resultado →'));run('advance()');
for(const id of run('GRAMMAR.map(g=>g[0])')){
 run('start("grammarOne",{target:'+JSON.stringify(id)+'})');
 assert(node('#app').innerHTML.includes('questionTitle'));
 play();
}
run('start("lesson",{target:"b1",route:"atlas"})');play();
assert(node('#app').innerHTML.includes('Siguiente etapa'));
assert(node('#app').innerHTML.includes('data-id="atlas|b2"'));
run('start("readingOne",{target:"r1",route:"atlas"})');play();
assert(node('#app').innerHTML.includes('Ver expedición →'));
run('start("type",{rounds:"1"})');
assert(node('#app').innerHTML.includes('lang="ar" dir="rtl"')&&node('#app').innerHTML.includes('data-act="typed"'));
play();
run('start("daily")');
assert(run('quiz.qs.length===10'));
let before=run('quiz.index');
if(run('quiz.qs[quiz.index].type!=="flash"'))run('answer(quiz.qs[quiz.index].answer)');
assert(node('#app').innerHTML.includes('Siguiente ejercicio →'));run('advance()');assert.equal(run('quiz.index'),before+1);
play();
const coins=run('state.coins');run('start("daily")');play();assert.equal(run('state.coins'),coins);
console.log('PASS grammar visual layout, next exercise/lesson/stage, RTL input, retry gate, daily reward');
