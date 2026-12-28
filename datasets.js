'use strict';

// These two modes share no learner records. Related exercises only share a seed.
const datasets = (() => {
  const maxSeed = 999999999;
  const randomSeed = () => Math.floor(Math.random() * maxSeed) + 1;
  const validSeed = n => Number.isInteger(n) && n > 0 && n <= maxSeed;
  const seedInput = (id,value='') => `<input type="number" inputmode="numeric" id="${id}" min="1" max="${maxSeed}" value="${value}" required>`;
  const inMemory = new Map();
  const seedKey = file => 'dr-variant-v1:' + file;
  function getSeed(file) {
    if (inMemory.has(file)) return inMemory.get(file);
    try {return Number(localStorage.getItem(seedKey(file)))} catch {return 0}
  }
  function setSeed(file,seed) {
    inMemory.set(file,seed);
    try {
      if (seed) localStorage.setItem(seedKey(file),String(seed));
      else localStorage.removeItem(seedKey(file));
    } catch { /* Current page still works when browser storage is unavailable. */ }
  }
  let dispose = () => {}, releaseReader = () => {};
  function clear() {
    dispose();
    dispose = () => {};
  }
  function attach(t) {
    const wrap = $('challenge-data');
    const file = t.dataset.split('/').pop();
    const related = tasks.filter(x=>x.dataset===t.dataset).map(x=>number(x.id));
    const shared = related.length > 1 ? ' Shared by challenges '+related.join(', ')+'.' : '';
    let currentUrl = '', sourceText, loading = false, active = 0;
    const original = $('original-file');
    if (!window.makeVariant) return;
    wrap.insertAdjacentHTML('beforeend',`
      <a class="secondary" id="variant-file" download hidden>${icon('download')} <span></span></a>
      <button id="fresh" class="link">${icon('shuffle')} Fresh data</button>
      <button id="restore-data" class="link" hidden>Use original</button>
      <details class="variant-options">
        <summary id="seed-title">Use a seed</summary>
        <form id="variant-form">
          <label for="variant-seed">Seed</label>
          ${seedInput('variant-seed')}
          <button class="secondary">Apply</button>
        </form>
        <small>Use the same number to recreate a file.${shared}</small>
      </details>
      <p class="muted" id="data-note" role="status" hidden></p>
      <details class="variant-preview" hidden><summary>Preview file</summary><pre tabindex="0"></pre></details>
    `);
    function release() {
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl='';
    }
    releaseReader(); releaseReader=release;
    const variant = $('variant-file'), fresh = $('fresh'), restore = $('restore-data');
    const seed = $('variant-seed'), form = $('variant-form'), note = $('data-note');
    const peek = wrap.querySelector('.variant-preview');
    function message(value) {
      note.textContent=value;
      note.hidden=!value;
    }
    function present(n,output) {
      const checks=output ? output.checks[t.id] : t.checks;
      if (!Array.isArray(checks) || !checks.length) throw Error('No checks');
      release();
      active=n;
      if (output) {
        const filename=file.replace(/(\.[^.]+)$/, '-'+n+'$1');
        currentUrl=URL.createObjectURL(new Blob([output.text],{type:'application/octet-stream'}));
        variant.download=filename;
        variant.href=currentUrl;
        variant.querySelector('span').textContent=filename;
        peek.querySelector('pre').textContent=output.text.slice(0,1200).split('\n').slice(0,12).join('\n');
      }
      peek.hidden=variant.hidden=restore.hidden=!n;
      original.hidden=Boolean(n);
      seed.value=n||'';
      $('seed-title').textContent=n ? 'Seed '+n : 'Use a seed';
      $('checks-title').textContent=n ? 'Check your work · seed '+n : 'Check your work';
      $('checks').innerHTML=checks.map(c=>'<li>'+safe(c)+'</li>').join('');
      message(n?'Checks updated for this file.'+shared:'');
    }
    async function generate(n) {
      if (loading||!validSeed(n)) return;
      loading=fresh.disabled=restore.disabled=form.querySelector('button').disabled=true;
      message('Preparing your file…');
      try {
        if (sourceText===undefined) {
          const response=await fetch(t.dataset);
          if (!response.ok) throw Error('Could not read input');
          sourceText=await response.text();
        }
        if (!wrap.isConnected) return;
        present(n,window.makeVariant(file,n,sourceText));
        setSeed(file,n);
        if (form.parentElement.open) {
          form.parentElement.open=false;
          $('seed-title').focus({preventScroll:true});
        }
      } catch {
        message('Could not generate that file. The current data and checks are unchanged. Try reopening the local site.');
      } finally {
        loading=fresh.disabled=restore.disabled=form.querySelector('button').disabled=false;
      }
    }
    fresh.onclick=()=>{
      let n=randomSeed();
      if(n===active)n=n%maxSeed+1;
      generate(n);
    };
    form.onsubmit=e=>{e.preventDefault();generate(seed.valueAsNumber)};
    restore.onclick=()=>{
      present(0);
      setSeed(file,0);
      original.focus({preventScroll:true});
    };
    const prior=getSeed(file);
    if(validSeed(prior))generate(prior);
  }

  const formats = [
    [25,'25 · Beginner'], [1000,'1,000 · Intermediate'], [10000,'10,000 · Advanced'],
    [120000,'120,000 · Capstone'], ['custom','Custom size']
  ];
  function open() {
    const sources=window.telemetrySources;
    if(!sources?.length){
      show('Dataset generator','<p role="alert">Could not load the log formats. Reload the local site to try again.</p>');
      return;
    }
    show('Dataset generator',`
      <form id="generator">
        <p>Make a synthetic log for independent practice. For a challenge with matching checks, open the challenge and choose <b>Fresh data</b>.</p>
        <div class="generator-grid">
          <label>Log source<select id="log-source">${sources.map(s=>`<option value="${safe(s.id)}">${safe(s.title)}</option>`).join('')}</select></label>
          <label>Records<select id="log-size">${formats.map(([n,label])=>`<option value="${n}">${label}</option>`).join('')}</select></label>
        </div>
        <p id="source-info" class="muted"></p>
        <div class="generator-grid">
          <div>
            <label for="log-seed">Seed</label>
            <div class="seed-row">${seedInput('log-seed',randomSeed())}<button id="randomize" type="button" class="link">${icon('shuffle')} Randomize</button></div>
          </div>
          <label id="log-limit" hidden>Custom records<input id="log-count" type="number" min="10" max="150000" value="500" required inputmode="numeric"></label>
        </div>
        <p class="muted">Reuse the same seed and settings to recreate a file.</p>
        <label class="messy"><input id="log-messy" type="checkbox">Include duplicates, missing fields and late arrivals</label>
        <section class="generator-preview" aria-labelledby="preview-heading">
          <div class="between"><b id="preview-heading">First record</b><small>JSONL</small></div>
          <pre id="preview" tabindex="0"></pre>
        </section>
        <progress id="gen-progress" aria-label="Generation progress" max="100" value="0" hidden></progress>
        <div class="generator-result">
          <div role="status"><b id="gen-summary"></b><small id="gen-stats"></small></div>
          <button type="button" class="primary" id="gen-download" disabled>${icon('download')} Download JSONL</button>
        </div>
        <p class="muted">Generated locally using simplified source formats. Each line is one JSON record.</p>
      </form>`);
    const form=$('generator'), profile=$('log-source'), size=$('log-size'), count=$('log-count');
    const seed=$('log-seed'), messy=$('log-messy'), preview=$('preview');
    const summary=$('gen-summary'), stats=$('gen-stats'), progress=$('gen-progress'), download=$('gen-download');
    let worker, timer, url, file;
    function stop() {
      clearTimeout(timer);
      worker?.terminate();
      worker=null;
      if(url)URL.revokeObjectURL(url);
      url=null;
      download.disabled=true;
      progress.hidden=true;
    }
    dispose=stop;
    function fail(){
      stop();
      summary.textContent='Generation failed';
      stats.textContent='Try fewer records or reload the site.';
      preview.textContent='No preview available';
    }
    function generate(opts){
      try {
        const current=new Worker('dataset-worker.js');
        worker=current;
        current.onmessage=({data})=>{
          if(worker!==current)return;
          if(data.failed){fail();return}
          if(data.percent!==undefined){
            progress.value=data.percent;
            return;
          }
          current.terminate();
          worker=null;
          progress.hidden=true;
          preview.textContent=data.preview;
          preview.scrollTop=0;
          summary.textContent=opts.count.toLocaleString('en-US')+' records · '+(data.blob.size<1e6?(data.blob.size/1000).toFixed(1)+' kB':(data.blob.size/1e6).toFixed(1)+' MB');
          stats.textContent=data.stats;
          file=[opts.source,opts.count,opts.seed,opts.messy?'messy':'clean'].join('-')+'.jsonl';
          url=URL.createObjectURL(data.blob);
          download.disabled=false;
        };
        current.onerror=()=>{if(worker===current) fail()};
        current.postMessage(opts);
      } catch {fail()}
    }
    function schedule(delay=0) {
      stop();
      const custom=size.value==='custom';
      $('log-limit').hidden=count.disabled=!custom;
      const source=sources.find(s=>s.id===profile.value);
      $('source-info').textContent=source.description;
      stats.textContent='';
      if(!form.checkValidity()) {
        preview.textContent='Waiting for valid settings';
        summary.textContent=!seed.validity.valid?'Use a whole seed from 1 to 999,999,999.':'Choose 10 to 150,000 records.';
        return;
      }
      const opts={source:source.id,seed:seed.valueAsNumber,count:custom?count.valueAsNumber:Number(size.value),messy:messy.checked};
      summary.textContent='Generating '+opts.count.toLocaleString('en-US')+' records…';
      preview.textContent='Preparing a preview…';
      progress.value=0;
      progress.hidden=opts.count<10000;
      timer=setTimeout(()=>generate(opts),delay);
    }
    $('randomize').onclick=()=>{
      const old=seed.valueAsNumber;
      let n=randomSeed();
      seed.value=n===old?n%maxSeed+1:n;
      schedule();
    };
    form.onsubmit=e=>e.preventDefault();
    form.oninput=e=>schedule(e.target.type==='number'?300:0);
    download.onclick=()=>{
      if(!url)return;
      const a=document.createElement('a');
      a.href=url;
      a.download=file;
      a.click();
    };
    schedule();
  }
  function detach(){
    releaseReader();
    releaseReader=()=>{};
  }
  return {open,attach,clear,detach};
})();
