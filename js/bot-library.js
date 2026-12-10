(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const kind = document.body.dataset.page;
  const items = window.LOVIATAR_CATALOG?.[kind] || [];
  const allTags = [...new Set(items.flatMap(item => item.tags || []))].sort((a,b)=>a.localeCompare(b));
  const selected = new Set();
  let mode = 'all', active = null, device = 'desktop', observer = null, lastFocus = null, toastTimer;
  const search = $('search'), dialog = $('detail'), detailBody = $('detail-body');
  const el = (tag, cls, text) => {const e=document.createElement(tag); if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const button = (cls,text,fn) => {const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;};
  function safeUrl(value, external=false){if(!value)return '';try{const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)&&(!external||/^https?:\/\//i.test(value))?u.href:'';}catch{return '';}}
  function chip(tag){const b=button('chip'+(selected.has(tag)?' active':''),tag,()=>{selected.has(tag)?selected.delete(tag):selected.add(tag);render();});b.setAttribute('aria-pressed',String(selected.has(tag)));return b;}
  function cover(item, cls='') {
    const holder=el('div',cls); const empty=el('div','placeholder','◇');
    empty.append(el('span','cover-missing','Cover unavailable'));
    const candidates=[item.image,item.fallbackImage].map(v=>safeUrl(v)).filter(Boolean);
    if(!candidates.length){holder.append(empty);return holder;}
    const img=el('img');img.alt=item.title+' — main cover';img.loading=cls==='bot-modal-cover'?'eager':'lazy';img.referrerPolicy='no-referrer';
    let index=0;img.addEventListener('error',()=>{index++;if(index<candidates.length)img.src=candidates[index];else holder.replaceChildren(empty);});
    img.src=candidates[0];holder.append(img);return holder;
  }
  function makePreview(item){return cover(item,'preview');}
  function makeCard(item){const card=el('article','entry'+(kind==='bots'?' bot':''));const main=button('entry-button','',()=>open(item));main.setAttribute('aria-label','Open '+item.title);main.append(makePreview(item));const info=el('div','entry-info');info.append(el('h2','',item.title));if(item.description)info.append(el('p','',item.description));main.append(info);const tags=el('div','entry-tags');(item.tags||[]).forEach(tag=>tags.append(chip(tag)));card.append(main,tags,button('entry-action',kind==='bots'?'View character   ↗':'Open preview   ↗',()=>open(item)));return card;}
  function render(){const normalize=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const query=normalize(search.value.trim());const terms=query.split(/\s+/).filter(Boolean);const filtered=items.filter(item=>{const name=normalize(item.title+' '+(item.searchName||'')), tags=normalize((item.tags||[]).join(' '));const hay=mode==='name'?name:mode==='tags'?tags:kind==='bots'?name+' '+tags:name+' '+tags+' '+item.description.toLowerCase();return terms.every(term=>hay.includes(term))&&[...selected].every(tag=>(item.tags||[]).includes(tag));});$('tags').replaceChildren(...allTags.map(chip));$('cards').replaceChildren(...filtered.map(makeCard));$('count').textContent=`${filtered.length} of ${items.length} ${kind==='bots'?'bots':'resources'}`;$('empty').hidden=filtered.length>0;$('clear').hidden=!query&&!selected.size&&mode==='all';}
  search.addEventListener('input',render);document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});search.placeholder=mode==='name'?'Search bot names…':mode==='tags'?'Search bot tags…':'Search names or tags…';render();}));
  $('clear').addEventListener('click',()=>{search.value='';selected.clear();mode='all';document.querySelector('[data-mode="all"]')?.click();render();search.focus();});
  function notify(text){const t=$('toast');t.textContent=text;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2600);}
  async function copyCode(code,pre){try{await navigator.clipboard.writeText(code);notify('Code copied to clipboard.');}catch{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);notify('Code selected. Press Ctrl+C or Command+C to copy.');}}
  function codeSection(title,code){const section=el('section','dialog-section'), head=el('div','section-head'),pre=el('pre','codebox'), content=el('code','',code);pre.append(content);head.append(el('h3','',title),button('copy','Copy code',()=>copyCode(code,content)));section.append(head,pre);return section;}
  function previewDocument(item){const base='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}html,body{margin:0;min-width:0}body{padding:16px;background:#161218;color:#f0e7df;font:16px/1.5 Arial,sans-serif;overflow-wrap:anywhere}img{max-width:100%;height:auto}</style>';return '<!doctype html><html><head>'+base+(kind==='css'?'<style>'+item.code+'</style>':'')+'</head><body>'+(kind==='css'?item.demo||'':item.code)+'</body></html>';}
  function makeLivePreview(item){const section=el('section','dialog-section'),head=el('div','section-head'),controls=el('div','devices');controls.setAttribute('role','group');controls.setAttribute('aria-label','Preview viewport');const stage=el('div','preview-stage'),shell=el('div','frame-shell'),frame=el('iframe'),caption=el('p','viewport-caption');frame.title=item.title+' rendered preview';frame.setAttribute('sandbox','allow-same-origin');frame.setAttribute('referrerpolicy','no-referrer');frame.srcdoc=previewDocument(item);shell.append(frame);stage.append(shell);let width=900;let resizeFrame=()=>{if(!dialog.open)return;const available=Math.max(1,stage.clientWidth-parseFloat(getComputedStyle(stage).paddingLeft)-parseFloat(getComputedStyle(stage).paddingRight));const scale=Math.min(1,available/width);let height=180;try{const doc=frame.contentDocument;if(doc?.body)height=Math.max(180,doc.body.scrollHeight+2,doc.body.offsetHeight+2);}catch{}frame.style.width=width+'px';frame.style.height=height+'px';frame.style.transform=`scale(${scale})`;shell.style.width=width*scale+'px';shell.style.height=height*scale+'px';caption.textContent=`${width} px viewport${scale<.999?' · scaled to fit your screen':''} · scroll this window to see the full preview`;};
  const setDevice=(next)=>{device=next;width=device==='desktop'?900:375;frame.style.width=width+'px';frame.style.height='1px';controls.querySelectorAll('button').forEach(b=>{const on=b.dataset.device===device;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});requestAnimationFrame(resizeFrame);};
  for(const [key,label] of [['desktop','Desktop · 900px'],['mobile','Mobile · 375px']]){const b=button('device',label,()=>setDevice(key));b.dataset.device=key;controls.append(b);}
  head.append(el('h3','','Live preview'),controls);section.append(head,stage,caption);frame.addEventListener('load',()=>{resizeFrame();try{observer?.observe(frame.contentDocument.body);}catch{}});observer=new ResizeObserver(()=>resizeFrame());observer.observe(stage);requestAnimationFrame(()=>setDevice('desktop'));return section;}
  function open(item){
    lastFocus=document.activeElement;active=item;detailBody.replaceChildren();
    $('detail-title').textContent=item.title;$('detail-kicker').textContent='CHARACTER ARCHIVE / LOVIATAR';
    const layout=el('div','bot-modal-layout'), art=cover(item,'bot-modal-cover'), content=el('div','bot-modal-content');
    content.append(el('div','modal-label','THE PREMISE'),el('p','dialog-description',item.description||'Read the full premise on the original character page.'));
    const tags=el('div','modal-tags');for(const tag of item.tags||[])tags.append(el('span','chip',tag));
    content.append(el('div','modal-label','TAGS & THEMES'),tags);layout.append(art,content);
    const footer=el('div','bot-modal-footer'),link=safeUrl(item.url,true);
    if(link){const a=el('a','bot-visit','Open bot on JanitorAI  ↗');a.href=link;a.target='_blank';a.rel='noopener noreferrer';footer.append(a);}
    else footer.append(el('p','note','Original character URL unavailable.'));
    const src=safeUrl(item.source,true);if(src){const a=el('a','bot-source','View Datacat listing ↗');a.href=src;a.target='_blank';a.rel='noopener noreferrer';footer.append(a);}
    detailBody.append(layout,footer);dialog.showModal();document.body.style.overflow='hidden';detailBody.scrollTop=0;$('close').focus();
  }
  $('close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{observer?.disconnect();observer=null;active=null;detailBody.replaceChildren();document.body.style.overflow='';lastFocus?.focus();});render();
})();
