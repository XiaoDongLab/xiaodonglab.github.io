const params=new URLSearchParams(location.search), fields=[...document.querySelectorAll('select')];
let since=Number(params.get('since'))||0;
function update(){
 const {year,author,topic,status}=Object.fromEntries(fields.map(x=>[x.id,x.value]));
 let count=0,pre=0;
 document.querySelectorAll('article').forEach(el=>{
  const d=el.dataset;
  el.hidden=!!((since&&Number(d.year)<since)||(year&&year!==d.year)||(status&&status!==d.type)||(author&&!d.names.includes('|'+author+'|'))||(topic&&(topic==='Other'?d.tags!=='||':!d.tags.includes('|'+topic+'|'))));
  if(!el.hidden){count++;if(d.type==='Preprint')pre++}
  el.querySelectorAll('strong').forEach(a=>a.classList.toggle('highlight',a.dataset.who===author))
 });
 document.querySelectorAll('.year').forEach(s=>s.hidden=!s.querySelector('article:not([hidden])'));
 document.querySelector('#result').textContent=(since?'From '+since+' onward · ':'')+(count?(count-pre)+' published · '+pre+' preprint'+(pre===1?'':'s'):'No matching works. Try resetting the filters.');
}
function apply(){
 const q=new URLSearchParams();if(since)q.set("since",since);fields.forEach(f=>{if(f.value)q.set(f.id,f.value)});
 history.replaceState(null,'',location.pathname+(q.size?'?'+q:''));update()
}
fields.forEach(f=>{f.value=params.get(f.id)||'';if(f.selectedIndex<0)f.selectedIndex=0;f.onchange=()=>{if(f.id==="author")since=0;apply()}});
document.querySelector('#reset').onclick=()=>{since=0;fields.forEach(f=>f.selectedIndex=0);apply()};update();
