'use strict';
const $ = id => document.getElementById(id);
const tasks = window.CHALLENGES || [];
const guides = window.PRACTICE_GUIDES || {};
let guidedMode = true;
try { guidedMode = localStorage.getItem('dr-practice-mode') !== 'challenge'; } catch {}
const levels = ['Easy','Medium','Hard'];
const topics = [...new Set(tasks.map(t => t.topic))];
const icons = {
  list:'M3 6h1M8 6h13M3 12h1M8 12h13M3 18h1M8 18h13',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .4-1 1-1 2M12 17h.01',
  chart:'M4 4v16h16M9 15v-4m5 4V6m5 9V9',
  filters:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l5 5',
  sort:'M3 5h18M3 12h12M3 19h6',
  down:'M6 9l6 6 6-6',
  flag:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 15v2',
  close:'M5 5l14 14M5 19 19 5',
  shuffle:'M3 6h2c5 0 9 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 4-2 6-5m3-4c2-2 3-3 5-3h2m-3-3 3 3-3 3',
  download:'M3 16v4h18v-4M12 3v12m-5-5 5 5 5-5',
  'Event basics':'M4 5l7 7-7 7m8 0h8',
  'Data quality':'M5 3h14v18H5ZM8 9l2 2 5-5M8 16h8',
  'Time windows':'M3 6h18v14H3ZM7 3v6m10-6v6M3 12h18m-12 0v8',
  'API enrichment':'M7 6H4v12h3m10 0h3V6h-3M14 3l-4 18',
  'Risk analysis':'M12 3 2 21h20ZM12 10v4m0 3h.01',
  SQL:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  Engineering:'M6 6l-5 6 5 6m12-12 5 6-5 6M14 3l-4 18',
  'Mock interviews':'M3 4h18v13H9l-6 4ZM8 9h8m-8 4h4'
};
icons.pandas=icons['Risk analysis'];
icons['pandas & risk']=icons.pandas;
icons['Detection operations']='M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6';
Object.assign(icons,{
  'Event correlation':'M7 6h10M6 8l5 10m7-10-5 10M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M22 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M14.5 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  'Threat hunting':'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5M12 12h.01',
  'Detection as code':'M6 7v10m3 0c6 0 9-3 9-10M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  'Detection metrics':icons.chart,
  'Incident response':'M6 3h12v18H6ZM9 8h6m-6 4h6m-6 4h3',
  'AI triage':'M3 4h18v13H9l-6 4ZM8 10l3 3 5-6',
  'Response automation':'M3 5h6v6H3Zm12 8h6v6h-6ZM9 8h5a4 4 0 0 1 4 4v1M6 11v1a4 4 0 0 0 4 4h5'
});
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(icons[name]||icons.sort)+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const safe = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storageKey = 'dr-practice-v1';
const statuses = ['Not started','In progress','Completed','Completed with guidance','Independent','Retained'];
const find = id=>tasks.find(t=>t.id===Number(id));
const number = id=>String(id).padStart(2,'0');
let records = {};
function validate(content) {
  if(content?.version!==1 || !content.records || Array.isArray(content.records) || typeof content.records!=='object') throw Error('Unknown backup');
  for(const [k,v] of Object.entries(content.records)){
    if(!find(k)||k!==String(Number(k))||!v||!statuses.includes(v.status)||typeof v.review!=='boolean'||typeof v.notes!=='string'||v.notes.length>10000) throw Error('Invalid record');
    if(('last' in v&&!statuses.slice(2).includes(v.last))||('before' in v&&!statuses.slice(0,2).includes(v.before))) throw Error('Invalid saved level');
    if('guided' in v && (!Array.isArray(v.guided)||v.guided.length>100||v.guided.some(key=>typeof key!=='string'||!/^\d{1,2}\.\d{1,2}$/.test(key)))) throw Error('Invalid checklist');
    if('days' in v && (!Array.isArray(v.days)||v.days.some(d=>typeof d!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d)))) throw Error('Invalid practice date');
  }
  return content.records;
}
let readError=false;
try{
  const saved=localStorage.getItem(storageKey);
  if(saved) records=validate(JSON.parse(saved));
}catch{
  readError=true;
  warn('Saved progress could not be loaded. Changes are temporary until a backup is restored.');
}
function warn(message){
  $('privacy').textContent='Changes are temporary.';
  $('notice').hidden=false;
  $('notice').textContent=message;
}
const record=t=>records[t.id] || {status:statuses[0],review:false,notes:''};
const done=t=>statuses.indexOf(record(t).status)>=2;
function save(){
  if(readError)return;
  try{
    localStorage.setItem(storageKey,JSON.stringify({version:1,records}));
    $('privacy').textContent='Progress stays in this browser.';
    $('notice').hidden=true;
  }catch{warn('Browser storage is unavailable. Export your progress before closing this page.')}
}
function dayKey(d=new Date()){
  return [d.getFullYear(),number(d.getMonth()+1),number(d.getDate())].join('-');
}
function update(t,change,redraw=true) {
  if(('status' in change && change.status!=='Not started') || change.notes?.trim() || change.guided?.length > (record(t).guided?.length || 0)){
    change.days=[...new Set([...(record(t).days||[]),dayKey()])];
  }
  records[t.id]={...record(t),...change};
  save();
  if(redraw)render();
}
function backup(){
  const a=document.createElement('a');
  a.download='dr-practice-'+new Date().toISOString().slice(0,10)+'.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,records},null,2)],{type:'application/json'}));
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
const rules={
  Difficulty:levels,Topics:topics,Progress:['Not started','In progress','Completed','For review']
};
const selected = Object.fromEntries(Object.keys(rules).map(k=>[k,new Set()]));
const collapsed=new Set();
function match(t,key,value) {
  if(key==='Progress'){
    if(value==='For review')return record(t).review;
    if(value==='Completed')return done(t);
    return record(t).status===value;
  }
  return (key==='Topics'?t.topic:t.difficulty)===value;
}
const additions=tasks.filter(t=>t.id>=43);
const newOnly=()=>location.hash==='#new'||location.hash.startsWith('#new/');
function filters(){
  $('groups').innerHTML=Object.entries(rules).map(([key,values])=>`
    <div class="filter"><fieldset>
      <legend>${key}</legend>
      ${values.map(value=>`<label class="choice"><input type="checkbox" name="${key}" value="${safe(value)}">${safe(value)}<small></small></label>`).join('')}
    </fieldset></div>`).join('');
}
function reset(){
  $('query').value='';
  $('order').value='topic';
  $('groups').querySelectorAll('input').forEach(el=>el.checked=false);
  Object.values(selected).forEach(s=>s.clear());
  collapsed.clear();
  render();
}
function review(t) {
  const title=record(t).review?'Remove from review':'Save for review';
  return `<button class="flag" data-review="${t.id}" aria-label="${title} · ${safe(t.title)}" title="${title}" aria-pressed="${record(t).review}">${icon('flag')}</button>`;
}
let current, visible = [];
const narrow=matchMedia('(max-width:740px)');
function browse(open) {
  document.body.classList.toggle('browse',open);
  if(open) {
    const item=$('challenges').querySelector('[aria-current=page]');
    if(item?.getClientRects().length)item.focus({preventScroll:true});
    else $('query').focus();
  }
}
function adjacent(step) {
  const i=visible.indexOf(current);
  return i===-1 ? (step>0?visible[0]:undefined) : visible[i+step];
}
function highlight(scroll=false) {
  const id=current?.id;
  for(const row of $('rows').querySelectorAll('[data-open]')){
    if(+row.dataset.open===id) {
      row.setAttribute('aria-current','page');
      if(scroll){
        const box=row.closest('.group > div');
        if(box.hidden)box.previousElementSibling.querySelector('button').click();
        row.scrollIntoView({block:'nearest'});
      }
    } else row.removeAttribute('aria-current');
  }
  $('prev').disabled=!current;
  $('forward').disabled=!adjacent(1);
  if(current && $('stage'))$('stage').value=record(current).status;
}
function row(t){
  const checked=done(t),r=record(t);
  return `<div class="item ${checked?'completed':''} ${r.status==='In progress'?'started':''}">
    <label class="check" title="${checked?'Mark incomplete':'Mark complete'}"><input type="checkbox" data-check="${t.id}" aria-label="${safe(t.title)} completed" ${checked?'checked':''}><span>${number(t.id)}</span></label>
    <button class="open" data-open="${t.id}" aria-label="${number(t.id)} ${safe(t.title)} · ${safe(r.status)}">
      <span class="name">${safe(t.title)}</span>${r.review?icon('flag'):''}<small>${t.minutes}m</small>
    </button></div>`;
}
function render(){
  const scope=newOnly()?additions:tasks;

  $('scope').textContent=newOnly()?'View all '+tasks.length:'View '+additions.length+' new challenges';
  $('scope').href=newOnly()?'#all':'#new';
  $('groups').querySelectorAll('input').forEach(el=>{
    const count=scope.filter(t=>match(t,el.name,el.value)).length;
    el.nextElementSibling.textContent=count;
    el.closest('label').hidden=el.name==='Topics'&&!count;
  });
  const total=tasks.filter(done).length;
  $('total').textContent=total+' / '+tasks.length;

  $('bar').max=tasks.length;
  $('bar').value=total;
  const q=$('query').value.trim().toLowerCase();
  const filterActive=Object.values(selected).some(s=>s.size);
  $('show-filters').classList.toggle('on',filterActive);
  const results=scope.filter(t=>{
    if(q&&![t.title,t.topic,t.scenario,number(t.id),t.input,t.expected,...t.tasks,t.constraints,t.followup,t.dataset,...t.checks,...t.reading.map(r=>r.title)].join(' ').toLowerCase().includes(q))return false;
    return Object.entries(selected).every(([key,values])=>!values.size||[...values].some(v=>match(t,key,v)));
  });
  $('apply').textContent='Show '+results.length+' challenge'+(results.length===1?'':'s');
  const mode=$('order').value;
  if(mode==='minutes')results.sort((a,b)=>a.minutes-b.minutes);
  if(mode==='difficulty')results.sort((a,b)=>levels.indexOf(a.difficulty)-levels.indexOf(b.difficulty));
  visible=results;
  const labels=mode==='difficulty'?levels:mode==='topic'?topics:['Challenges'];
  const next=results.find(t=>record(t).status==='In progress')||results.find(t=>!done(t))||results[0];
  const text=next&&done(next)?'Review':next&&record(next).status==='In progress'?'Resume':total?'Continue':'Start practice';
  $('next').innerHTML=text+' '+icon('arrow');
  $('next').title=next?text+' · '+next.title:'No matching challenges';
  $('next').disabled=!next;
  $('next').onclick=()=>details(next);
  $('matches').hidden=!(q||filterActive);
  $('matches').innerHTML=(results.length?`Showing ${results.length} of ${tasks.length}`:'No matching challenges')+' <button class="link" id="clear">Clear filters</button>';
  $('clear').onclick=reset;
  $('rows').innerHTML=labels.map((label,i)=>{
    const list=results.filter(t=>labels.length===1||t[mode]===label);
    if(!list.length)return '';
    return `<section class="group"><h3><button data-section="${safe(label)}" class="group-title" aria-expanded="${!collapsed.has(label)}" aria-controls="group-${i}">
      <b>${safe(label)}</b><small>${list.filter(done).length} / ${list.length}</small>${icon('down')}
    </button></h3><div id="group-${i}" ${collapsed.has(label)?'hidden':''}>${list.map(row).join('')}</div></section>`;
  }).join('');
  highlight();
}
function show(title,html){
  datasets.clear();
  $('dialog-title').textContent=title;
  $('body').innerHTML=html;
  if(!$('panel').open)$('panel').showModal();
  $('panel').scrollTop=0;
  $('close').focus({preventScroll:true});
}
const emphasis=['login','failed','replayed','shared','failures','cost','CSV','Normalize','broken','nested','round trip','timeline','fixed','rolling','repeated','boundaries','lookup','responses','retries','safe','loop','DataFrame','findings','distinct','ownership','risk','audit','failure','shared','recovery','Isolate','regression','triage','mixed','quiet','never','quieter','release','unexpected','Brief','burst','offline','sign-ins','tree','Reconcile','manual','new','SQL','Lint','Replay','regression','time','coverage','affected','containment','evidence','Verify','automated','safe','partially'];
function heading(t){
  const word=emphasis[t.id-1],title=safe(t.title);
  return word?title.replace(word,'<em>'+word+'</em>'):title;
}
const prose = text => safe(text).replace(/`([^`]+)`/g,'<code>$1</code>');
function exerciseHash(t) {
  return (newOnly()?'#new/':'#')+number(t.id)+(guidedMode && guides[t.id]?'/guided':'');
}
function exampleMarkup(example){
  if(!example)return '';
  return `<details class="support example">
    <summary>Example · ${safe(example.title)}</summary>
    <pre>${safe(example.code)}</pre>
    <details class="support output">
      <summary>Show output and explanation</summary>
      <pre>${safe(example.out)}</pre>
      <p>${prose(example.why)}</p>
    </details>
  </details>`;
}
function referenceLink(d) {
  return `<a href="${safe(d.url)}" target="_blank" rel="noopener noreferrer">${safe(d.title.replace(/^Python · /,''))} ↗</a>`;
}
function renderGuide(t){
  const g=guides[t.id];
  if(!g)return;
  const refs=t.reading.concat(g.extra||[]);
  const checked=new Set(record(t).guided||[]);
  const key=(i,j)=>`${i+1}.${j+1}`;
  const resume=g.steps.findIndex((step,i)=>step.tasks.some((_,j)=>!checked.has(key(i,j))));
  $('guided').innerHTML=`<p class="goal">${prose(t.expected)}</p>`+g.steps.map((step,i)=>`
    <details class="step" ${i===resume?'open':''}>
      <summary><i>${i+1}.</i><span>${prose(step.title)}</span></summary>
      <div class="step-body">
        ${step.concept?`<p>${prose(step.concept)}</p>`:''}
        ${step.tasks.map((task,j)=>`<label><input type="checkbox" value="${key(i,j)}" ${checked.has(key(i,j))?'checked':''}><span>${prose(task)}</span></label>`).join('')}
        ${step.refs.length?`<div class="step-links">${step.refs.map(index=>referenceLink(refs[index])).join('')}</div>`:''}
        <details class="support"><summary>Hint</summary><p>${prose(step.hint)}</p></details>
        ${exampleMarkup(step.example)}
      </div>
    </details>`).join('');
  $('transfer').innerHTML=`<p><b>Explain it</b> ${prose(g.explain)}</p><p><b>Change the input</b> ${prose(g.retry)}</p>`;
  const boxes=[...$('guided').querySelectorAll('input')];
  function tally(){
    const marks=boxes.filter(box=>box.checked).map(box=>box.value);
    $('tally').textContent=`${marks.length} / ${boxes.length} tasks`;
    for(const step of $('guided').querySelectorAll('.step')){
      step.classList.toggle('finished',!step.querySelector('input:not(:checked)'));
    }
    return marks;
  }
  tally();
  $('guided').onchange=()=>update(t,{guided:tally()},false);
}
function applyMode(t){
  const active=guidedMode && !!guides[t.id];
  $('challenge').hidden=active;
  $('reading').hidden=active;
  $('reference-label').textContent=active?'Related lessons':'Python reference';
  $('guided').hidden=$('transfer').hidden=$('tally').hidden=!active;
  $('modes').hidden=!guides[t.id];
  for(const button of $('modes').querySelectorAll('button')){
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls')===(active?'guided':'challenge')));
  }
}
function details(t,initial=false){
  if(!t)return;
  if($('panel').open)$('panel').close();
  mobileFilter(false);
  browse(false);
  if(newOnly()&&t.id<43){
    history.replaceState(null,'','#all');
    reset();
  }
  $('help').removeAttribute('aria-current');
  const r=record(t);
  current=t;
  const key=exerciseHash(t);
  if(location.hash!=='#datasets')history.replaceState(null,'',key);
  document.title=number(t.id)+' · '+t.title+' — Detection & Response 60';
  $('page').innerHTML=`
    <div class="chapter"><span>${number(t.id)} &nbsp;/&nbsp; ${safe(t.topic)}</span><span>${safe(t.difficulty)} &nbsp;·&nbsp; ${t.minutes} min</span>${review(t)}</div>
    <h1 id="page-title" tabindex="-1">${heading(t)}</h1>
    <p class="intro">${safe(t.scenario)}</p>
    <div class="layout">
      <section class="input">
        <h2 class="label">Source file</h2>
        <div id="challenge-data"><a id="original-file" class="secondary" download href="${safe(t.dataset)}">${icon('download')} ${safe(t.dataset.split('/').pop())}</a></div>
        <p>${safe(t.input)}</p>
      </section>
      <section class="assignment">
        <div id="modes" role="group" aria-label="Practice mode">
          <button aria-controls="guided">Guided</button>
          <button aria-controls="challenge">Challenge</button>
          <small id="tally" aria-live="polite"></small>
        </div>
        <div id="challenge">
          <h2>Your tasks</h2>
          <ol class="task-steps">${t.tasks.map(step=>'<li>'+safe(step).replace(/\b[\w-]+\.(?:jsonl?|csv|txt)\b/g,'<code>$&</code>')+'</li>').join('')}</ol>
        </div>
        <div id="guided" hidden></div>
        ${t.example?'<figure><figcaption>Example output · made-up data</figcaption><pre>'+safe(t.example)+'</pre></figure>':''}
        ${t.tasksIncludeRules?'':'<h2>Rules</h2><p>'+safe(t.constraints)+'</p>'}
        <details class="answer"><summary id="checks-title">Check your work</summary><ul id="checks">${t.checks.map(c=>'<li>'+safe(c)+'</li>').join('')}</ul><div id="transfer" hidden></div></details>
        <p class="extra"><b>Optional follow-up</b> &nbsp; ${safe(t.followup)}</p>
      </section>
      <section class="references">
        ${t.id<=6?'<div><h2 class="label">Project connection</h2><p>Build a login evidence report from exercises 01–06. Combine login counts, failed attempts and shared addresses for an analyst to review.</p></div>':''}
        <div><h2 class="label" id="reference-label">Python reference</h2><div id="reading">${t.reading.map(referenceLink).join('')}</div>
        <p>PyPy · ${t.lesson.map(n=>'L'+number(n)).join(', ')}</p></div>
        ${t.prerequisites.length?`<div><h2 class="label">Prerequisites</h2>${t.prerequisites.map(id=>`<button class="link" data-open="${id}">${number(id)} · ${safe(find(id)?.title||'')}</button>`).join('')}</div>`:''}
      </section>
    </div>
    <div class="journal">
      <label class="between">Progress<select aria-label="Progress" id="stage">${statuses.map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select></label>
      <label>Notes and hints<textarea id="notes" maxlength="10000" placeholder="What did you need help with? What would you change next time?">${safe(r.notes)}</textarea></label>
    </div>`;
  renderGuide(t);
  applyMode(t);
  $('modes').onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    guidedMode=button.getAttribute('aria-controls')==='guided';
    try { localStorage.setItem('dr-practice-mode',guidedMode?'guided':'challenge'); } catch {}
    applyMode(t);
    history.replaceState(null,'',exerciseHash(t));
  };
  datasets.attach(t);
  $('stage').onchange=e=>update(t,{status:e.target.value,last:undefined,before:undefined});
  $('notes').oninput=e=>update(t,{notes:e.target.value},false);
  $('reader').scrollTop=0;
  highlight(true);
  if(!initial&&narrow.matches)$('page-title').focus({preventScroll:true});
}
$('prev').onclick=()=>adjacent(-1)?details(adjacent(-1)):guide();
$('forward').onclick=()=>details(adjacent(1));
$('back').onclick=()=>browse(true);
$('return').onclick=()=>browse(false);
$('rows').addEventListener('change',e=>{
  const t=find(e.target.dataset.check);
  if(!t)return;
  // Restore the previous completion level when toggling an exercise back on.
  const prev=record(t);
  if(e.target.checked)update(t,{status:prev.last||'Completed',before:prev.status});
  else update(t,{status:prev.before||'Not started',last:prev.status});
  $('rows').querySelector('[data-check="'+t.id+'"]')?.focus({preventScroll:true});
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.open)details(find(b.dataset.open));
  if(b.dataset.review){
    const t=find(b.dataset.review);
    update(t,{review:!record(t).review});
    b.outerHTML=review(t);
    $('page').querySelector('.flag').focus({preventScroll:true});
  }
  if(b.dataset.section){
    const name=b.dataset.section,folded=collapsed.has(name);
    if(folded)collapsed.delete(name);else collapsed.add(name);
    b.setAttribute('aria-expanded',String(folded));
    $(b.getAttribute('aria-controls')).hidden=!folded;
  }
});
$('groups').onchange=e=>{
  const el=e.target;
  if(el.checked)selected[el.name].add(el.value);else selected[el.name].delete(el.value);
  collapsed.clear();render();
};
$('order').onchange=$('query').oninput=()=>{collapsed.clear();render()};
$('reset').onclick=reset;
$('close').onclick=()=>$('panel').close();
$('panel').addEventListener('close',()=>{
  datasets.clear();
  if(location.hash==='#datasets')history.replaceState(null,'',current?exerciseHash(current):location.pathname+location.search);
});
function mobileFilter(open){
  $('filters').hidden=!open;
  $('show-filters').setAttribute('aria-expanded',String(open));
  if(open)$('reset').focus({preventScroll:true});
}
$('show-filters').onclick=()=>mobileFilter($('filters').hidden);
document.addEventListener('click',e=>{
  if(!e.target.closest('#filters,#show-filters'))mobileFilter(false);
});
$('apply').onclick=()=>{mobileFilter(false);$('show-filters').focus()};
narrow.addEventListener('change',()=>{mobileFilter(false);browse(false)});
document.addEventListener('keydown',e=>{
  if($('panel').open)return;
  if(e.key==='Escape'&&!$('filters').hidden){
    mobileFilter(false);$('show-filters').focus();return;
  }
  if(e.key==='Escape'&&document.body.classList.contains('browse')){browse(false);return}
  if(e.metaKey||e.altKey||e.ctrlKey||e.target.closest('input,select,textarea,[contenteditable]'))return;
  if(e.key==='/'){
    e.preventDefault();if(narrow.matches)browse(true);mobileFilter(false);$('query').focus();
  }
  if(e.target.closest('.open')&&['ArrowDown','ArrowUp'].includes(e.key)){
    const buttons=[...$('rows').querySelectorAll('.open')].filter(b=>b.getClientRects().length);
    const dest=buttons[buttons.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)];
    if(dest){e.preventDefault();dest.focus()}
  }
});
$('panel').onclick=e=>{
  if(e.target!==$('panel'))return;
  const r=$('panel').getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('panel').close();
};
document.querySelector('.skip').onclick=e=>{
  e.preventDefault();
  browse(false);
  $('page-title')?.focus();
};
function route(){
  if(location.hash==='#datasets'&&$('page-title')){datasets.open();return}
  const scope=newOnly()?additions:tasks;
  const requested=find(location.hash.replace(/^#(?:new\/)?/,'').replace(/\/guided$/,''));
  if(requested && location.hash.endsWith('/guided'))guidedMode=true;
  if(!current||location.hash==='#all'||location.hash==='#new')reset();else render();
  if(location.hash==='#guide'||(!location.hash&&!Object.keys(records).length))return guide();
  details(scope.includes(requested)?requested:scope.find(t=>record(t).status==='In progress')||scope.find(t=>!done(t))||scope[0],true);
}
if(tasks.length){
  filters();route();
  window.addEventListener('hashchange',route);
}else{
  $('rows').textContent='Challenge data unavailable. Check that challenges.js is in the site folder and reload.';
  $('next').disabled=true;
}
function guide(){
  browse(false);
  mobileFilter(false);
  if($('panel').open)$('panel').close();
  datasets.detach();
  current=null;
  if(newOnly()){
    history.replaceState(null,'','#all');
    reset();
  }
  history.replaceState(null,'','#guide');
  document.title='How it works — Detection & Response 60';
  $('help').setAttribute('aria-current','page');
  const start=tasks.find(t=>record(t).status==='In progress')||tasks.find(t=>!done(t))||tasks[0];
  $('page').innerHTML=`
    <div class="chapter">Introduction</div>
    <h1 id="page-title" tabindex="-1">How it <em>works</em></h1>
    <p class="intro">Practice Python on synthetic security logs. Start with a few sign-ins and work up to investigating an incident across multiple systems.</p>
    <div class="guide">
      <section class="assignment">
        <h2>Your first exercise</h2>
        <ol class="task-steps">
          <li>Pick a challenge and read the tasks. Predict the output for one or two records.</li>
          <li>Download the source file. Save it beside your Python script and write the solution in your editor.</li>
          <li>Run the script locally. Open <b>Check your work</b> to compare your results, then try the optional follow-up.</li>
        </ol>
        <button class="primary" data-open="${start.id}">${number(start.id)} · ${safe(start.title)} ${icon('arrow')}</button>
      </section>
      <h2>Choose how much help you want</h2>
      <p>Exercises open in <b>Guided</b> with smaller tasks and links to the docs. Try each step before opening its hint. Predict what a short example will print, then try the idea on your own data.</p>
      <p>Switch to <b>Challenge</b> to work from the brief alone. This browser remembers your choice.</p>
      <p>Guided reopens at the first unfinished step. Checking off tasks saves your place. Set your exercise level separately under <b>Progress</b>.</p>
      <h2>Try another dataset</h2>
      <p>Choose <b>Fresh data</b> for a new file and matching checks. A seed lets you reproduce the same file. <b>Use original</b> resets it for every exercise that shares that dataset.</p>
      <p>Open <b>Datasets</b> to generate larger logs for your own investigations.</p>
      <h2>Track your practice</h2>
      <p>Set your progress below each exercise. Choose <b>Completed with guidance</b> if you used hints, <b>Independent</b> if you solved it with documentation alone, or <b>Retained</b> after a successful retry on another day.</p>
      <p>Bookmark an exercise to review later. Your notes and progress stay in this browser. Use <b>My progress</b> to export a backup or import it on another device.</p>
      <h2>Build toward an investigation</h2>
      <p>Combine exercises 01–06 into a login report. Later, connect sign-ins to processes and cloud activity in 43–45. In 54–56, use the evidence to decide what to contain and explain your reasoning.</p>
    </div>`;
  $('reader').scrollTop=0;
  highlight();
  if(narrow.matches)$('page-title').focus({preventScroll:true});
}
$('help').onclick=guide;
function progressReport(){
  const flagged=tasks.filter(t=>record(t).review);
  const days=new Set(tasks.flatMap(t=>record(t).days||[]));
  const since=new Date();
  since.setDate(since.getDate()-29);
  const recent=[...days].filter(d=>d>=dayKey(since)&&d<=dayKey()).sort();
  show('My progress',`
    <p>${tasks.filter(done).length} of ${tasks.length} challenges completed</p>
    <p class="muted">${recent.length} practice ${recent.length===1?'day':'days'} in the last 30 days. Checking off a task, updating a level or writing a note counts once per day.</p>
    ${statuses.map((s,i)=>`<div class="collection"><span>${i===2?'Completed without a level':s}</span><b>${tasks.filter(t=>record(t).status===s).length}</b></div>`).join('')}
    <h3>For review (${flagged.length})</h3>
    ${flagged.length?flagged.map(t=>`<div class="collection"><button class="link" data-open="${t.id}">${number(t.id)} · ${safe(t.title)}</button></div>`).join(''):'<p>Use the bookmark on a challenge to add it here.</p>'}
    <h3>Private backup</h3>
    <p>${$('notice').hidden?'Your progress and notes stay in this browser on this device.':'Browser storage unavailable. Changes are temporary.'} Export a JSON backup before clearing site data. To move between devices, browsers or site addresses, import that file on the destination site. There is no account sync.</p>
    <div class="actions">
      <button class="primary" id="export">Export progress</button>
      <button class="secondary" id="load">Import backup</button>
      <input type="file" id="pick" accept=".json,application/json" aria-label="Backup" hidden>
    </div><div id="report" aria-live="polite"></div>`);
  $('export').onclick=backup;
  $('load').onclick=()=>$('pick').click();
  $('pick').onchange=async e=>{
    const file=e.target.files[0];
    const report=$('report');
    if(!file)return;
    e.target.value='';
    try{
      if(file.size>3000000)throw Error('Too large');
      const incoming=validate(JSON.parse(await file.text()));
      if(!report.isConnected)return;
      report.innerHTML=`<hr><p>Replace your progress and notes with this backup? It includes ${Object.keys(incoming).length} challenge records. Export first to keep a copy of your current progress.</p><div class="actions"><button id="replace" class="primary">Replace progress</button><button class="secondary" id="cancel">Cancel</button></div>`;
      $('cancel').onclick=()=>{report.innerHTML=''};
      $('replace').onclick=()=>{
        records=incoming;readError=false;save();render();
        if(current){
          renderGuide(current);
          $('notes').value=record(current).notes;
          $('page').querySelector('.flag').outerHTML=review(current);
        }
        progressReport();
        $('report').textContent=$('notice').hidden?'Backup restored.':'Restored for this session only.';
      };
    }catch{
      report.textContent='Invalid backup. Your progress has not changed.';
      report.className='problem';
    }
  };
}
$('account').onclick=progressReport;
$('datasets').onclick=datasets.open;
if(location.hash==='#datasets')datasets.open();
