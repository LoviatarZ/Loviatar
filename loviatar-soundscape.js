/* Loviatar — Arcane Soundscape v1.0
   Original synthesized UI sounds. No audio files, analytics, or external requests.
   Install with <script defer src="loviatar-soundscape.js"></script>.
*/
(() => {
  'use strict';
  if (window.__loviatarSoundscape) return;
  window.__loviatarSoundscape = true;
  const Audio = window.AudioContext || window.webkitAudioContext;
  const KEY = 'loviatar-soundscape-v1';
  let prefs = {enabled:false, volume:15, hover:true};
  try { const p = JSON.parse(localStorage.getItem(KEY)); if(p && typeof p === 'object') prefs = {enabled:p.enabled===true, volume:Number.isFinite(p.volume)?Math.max(0,Math.min(100,p.volume)):15, hover:p.hover!==false}; } catch (_) {}
  let ctx, master, busyUntil=0, lastHover=0, lastHoverTarget=null;
  const voices = new Set();
  const lastSound = new Map();
  const save = () => {try {localStorage.setItem(KEY,JSON.stringify(prefs));} catch (_) {}};
  const syncGain = () => {if(master && ctx) master.gain.setTargetAtTime(prefs.enabled ? 0.30*Math.pow(prefs.volume/100,0.85) : 0,ctx.currentTime,.025);};
  function unlock() {
    if(!Audio || !prefs.enabled) return;
    try {
      if(!ctx) {ctx=new Audio();master=ctx.createGain();master.gain.value=0;const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-22;limiter.ratio.value=5;master.connect(limiter);limiter.connect(ctx.destination);syncGain();}
      if(ctx.state==='suspended') ctx.resume().catch(()=>{});
    } catch (_) {}
  }
  function tone(freq,offset,duration,amp,type='sine',endFreq=freq) {
    const t=ctx.currentTime+offset, end=t+duration;
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(endFreq,end);
    g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(amp,t+Math.min(.055,duration*.23));g.gain.exponentialRampToValueAtTime(.00001,end);
    o.connect(g);g.connect(master);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect();};o.start(t);o.stop(end+.015);
  }
  function bell(f,t,d,a) {tone(f,t,d,a);tone(f*2.01,t,d*.55,a*.13);tone(f*3.006,t,d*.32,a*.035);}
  function hush(t,d,a) {
    const count=Math.ceil(ctx.sampleRate*d), buffer=ctx.createBuffer(1,count,ctx.sampleRate), data=buffer.getChannelData(0);
    let low=0;for(let i=0;i<count;i++){low=.93*low+.07*(Math.random()*2-1);data[i]=low;}
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),start=ctx.currentTime+t;
    source.buffer=buffer;filter.type='bandpass';filter.frequency.setValueAtTime(750,start);filter.frequency.exponentialRampToValueAtTime(1500,start+d);filter.Q.value=.7;
    gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(a,start+d*.28);gain.gain.linearRampToValueAtTime(0,start+d);
    source.connect(filter);filter.connect(gain);gain.connect(master);voices.add(source);source.onended=()=>{voices.delete(source);source.disconnect();filter.disconnect();gain.disconnect();};source.start(start);
  }
  function mediaPlaying(){
    const active = d => Array.from(d.querySelectorAll('audio,video')).some(x=>!x.paused&&!x.ended&&!x.muted&&x.volume>0);
    if(active(document))return true;
    for(const f of document.querySelectorAll('iframe')){try{if(f.contentDocument&&active(f.contentDocument))return true;}catch(_){}}
    return false;
  }
  function play(kind,force=false){
    if(!prefs.enabled||!prefs.volume||!ctx||ctx.state!=='running'||document.hidden||(!force&&mediaPlaying()))return;
    const now=performance.now();if(now-(lastSound.get(kind)??-10000)<(kind==='orb'?850:kind==='hover'||kind==='hoverWarm'?500:240))return;
    if(!force&&now<busyUntil&&['hover','hoverWarm','variant','tap'].includes(kind))return;
    // Short envelopes, conservative gain, and no sustained ambient music.
    switch(kind){
      case 'hoverWarm':bell(587.33,0,.25,.085);break;
      case 'hover':bell(783.99,0,.25,.075);break;
      case 'tap':bell(523.25,0,.22,.13);bell(783.99,.035,.25,.05);break;
      case 'open':hush(0,.40,.13);bell(523.25,.015,.48,.11);bell(783.99,.095,.39,.065);break;
      case 'close':bell(587.33,0,.28,.09);bell(392,.055,.34,.08);break;
      case 'variant':bell(659.25,0,.22,.085);break;
      case 'copy':bell(659.25,0,.31,.13);bell(880,.105,.42,.10);break;
      case 'download':bell(523.25,0,.34,.12);bell(659.25,.08,.36,.09);bell(783.99,.16,.42,.075);break;
      case 'orb':hush(0,.65,.17);bell(261.63,0,.85,.13);bell(523.25,.035,.72,.13);bell(783.99,.14,.58,.08);bell(1046.5,.24,.46,.035);break;
      case 'welcome':hush(0,.47,.13);bell(392,0,.50,.11);bell(523.25,.10,.45,.105);bell(659.25,.20,.46,.075);break;
      default:return;
    }
    lastSound.set(kind,now);
    busyUntil=now+(['orb','welcome','open','copy','download'].includes(kind)?350:160);
  }
  function stop(){if(ctx){syncGain();for(const o of voices){try{o.stop(ctx.currentTime+.03);}catch(_){}}}}
  const controls=document.createElement('style');controls.textContent=`
    #lv-sound-button{font:inherit;font-size:10px;letter-spacing:.10em;text-transform:uppercase;color:var(--gold-light,#e4c38d);background:transparent;border:0;padding:8px 4px;cursor:pointer;white-space:nowrap;display:inline-flex;gap:6px;align-items:center}
    #lv-sound-button:hover,#lv-sound-button:focus-visible{color:#fff0c9;text-shadow:0 0 10px #d7a75e}
    #lv-sound-dialog{width:min(410px,calc(100% - 28px));max-height:85dvh;overflow:auto;box-sizing:border-box;padding:23px;background:linear-gradient(145deg,#21180f,#100c09 75%);border:1px solid #a68452;color:#f2e5d0;border-radius:3px;box-shadow:0 15px 80px #000b;display:none;font:14px/1.5 Arial,sans-serif}
    #lv-sound-dialog[open]{display:block}#lv-sound-dialog::backdrop{background:#080603a8;backdrop-filter:blur(4px)}
    #lv-sound-dialog *{box-sizing:border-box}#lv-sound-dialog h2{font:400 29px/1.2 Georgia,serif;margin:9px 0 7px;color:#f0d2a2}#lv-sound-dialog p{margin:0 0 13px;color:#c5b49b;font-size:13px}#lv-sound-dialog .lv-kicker{font:10px Arial,sans-serif;color:#cba36b;letter-spacing:.18em;text-transform:uppercase}#lv-sound-dialog .lv-line{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0}#lv-sound-dialog .lv-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}#lv-sound-dialog button{cursor:pointer;min-height:40px;background:#2a2015;border:1px solid #775c39;color:#f4dbb3;padding:8px 12px;font:inherit;border-radius:2px}#lv-sound-dialog button:hover{border-color:#e1b775}#lv-sound-dialog button:disabled{opacity:.45;cursor:default}#lv-sound-dialog .lv-toggle[aria-pressed=true]{background:#cba36b;color:#160f09}#lv-sound-dialog input{accent-color:#cba36b}#lv-sound-dialog input[type=range]{display:block;width:100%;margin:8px 0 16px}#lv-sound-dialog :focus-visible,#lv-sound-orb:focus-visible{outline:2px solid #f1c985;outline-offset:3px}
    #lv-sound-orb{position:absolute;z-index:1;transform:translate(-50%,-50%);padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;touch-action:manipulation}#lv-sound-orb[hidden]{display:none!important}#lv-sound-orb:focus-visible{box-shadow:0 0 20px #e9b46e66}#lv-sound-orb .lv-orb-wave{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#ffe0a94d,transparent 72%);animation:lv-orb-ripple .85s ease-out both}@keyframes lv-orb-ripple{from{transform:scale(.5);opacity:1}to{transform:scale(2.6);opacity:0}}@media(prefers-reduced-motion:reduce){#lv-sound-orb .lv-orb-wave{animation:none;opacity:0}}body.motion-off #lv-sound-orb .lv-orb-wave{animation:none;opacity:0}
  `;document.head.append(controls);
  const button=document.createElement('button');button.id='lv-sound-button';button.type='button';button.setAttribute('aria-haspopup','dialog');
  const footer=document.querySelector('.oracle-footer-actions')||document.querySelector('footer')||document.body;footer.append(button);
  const panel=document.createElement('dialog');panel.id='lv-sound-dialog';panel.setAttribute('aria-labelledby','lv-sound-title');panel.innerHTML=`<div class="lv-kicker">✧ Loviatar / Atmosphere</div><h2 id="lv-sound-title">Arcane sounds</h2><p>Soft crystal chimes and gentle magical echoes. No background music. Sound is optional and starts only when you enable it.</p><div class="lv-line"><span>Sound effects</span><button type="button" class="lv-toggle" aria-pressed="false">Disabled</button></div><div class="lv-line"><label for="lv-sound-volume">Volume</label><output id="lv-sound-value" for="lv-sound-volume">15%</output></div><input id="lv-sound-volume" type="range" min="0" max="100" step="1" value="15"><label class="lv-line"><span>Gentle hover chimes</span><input type="checkbox" id="lv-sound-hover" checked></label><p id="lv-sound-status" role="status">Your preferences are remembered on this browser.</p><div class="lv-actions"><button type="button" id="lv-sound-test">Preview chime</button><button type="button" id="lv-sound-done">Done</button></div>`;document.body.append(panel);
  const toggle=panel.querySelector('.lv-toggle'),slider=panel.querySelector('input[type=range]'),hover=panel.querySelector('#lv-sound-hover'),test=panel.querySelector('#lv-sound-test'),status=panel.querySelector('#lv-sound-status');
  function refresh(){button.textContent=prefs.enabled?'✧ Sound on':'✧ Sound off';button.setAttribute('aria-label','Arcane sound settings, sound '+(prefs.enabled?'on':'off'));toggle.textContent=prefs.enabled?'Enabled':'Disabled';toggle.setAttribute('aria-pressed',String(prefs.enabled));slider.value=prefs.volume;panel.querySelector('output').textContent=prefs.volume+'%';hover.checked=prefs.hover;slider.disabled=!prefs.enabled;hover.disabled=!prefs.enabled;test.disabled=!prefs.enabled; if(orb)orb.hidden=!prefs.enabled;}
  let orb=null;
  if(!Audio){toggle.disabled=true;status.textContent='This browser does not support synthesized audio.';}
  button.addEventListener('click',()=>{refresh();if(!panel.open)panel.showModal();});
  toggle.addEventListener('click',async()=>{prefs.enabled=!prefs.enabled;save();refresh();if(!prefs.enabled){stop();return;}unlock();syncGain();try{if(ctx&&ctx.state!=='running')await ctx.resume();}catch(_){}if(ctx?.state==='running'){status.textContent='Sound enabled. Try a preview chime.';play('welcome',true);}else status.textContent='Audio is unavailable. Try the preview button after enabling sound.';});
  slider.addEventListener('input',()=>{prefs.volume=Number(slider.value);save();syncGain();panel.querySelector('output').textContent=prefs.volume+'%';});
  hover.addEventListener('change',()=>{prefs.hover=hover.checked;save();});
  test.addEventListener('click',async()=>{unlock();try{if(ctx&&ctx.state!=='running')await ctx.resume();}catch(_){}play('copy',true);});
  panel.querySelector('#lv-sound-done').addEventListener('click',()=>panel.close());
  // Unlock only after a trusted user gesture. Never autoplay on page load.
  document.addEventListener('pointerdown',()=>unlock(),true);document.addEventListener('keydown',()=>unlock(),true);
  const hoverSelector='.portal,.entry-button,.entry-action,.resource-link,.topbar nav a,.variant';
  const isPreview=e=>!!e.closest('.live-preview,.thumb-inner,.frame-shell,.preview-stage,audio,video,iframe,#lv-sound-dialog');
  document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||!prefs.hover||!prefs.enabled||!(e.target instanceof Element))return;const el=e.target.closest(hoverSelector);if(!el||isPreview(el)||el.contains(e.relatedTarget))return;const now=performance.now();if(now-lastHover<550||el===lastHoverTarget&&now-lastHover<950)return;lastHover=now;lastHoverTarget=el;play(el.closest('.portal-group.left,.portal-group[data-side="left"]')?'hoverWarm':'hover');});
  // Delegate to page-level controls; leave actual bot bio preview controls untouched.
  document.addEventListener('click',e=>{if(!e.isTrusted||!(e.target instanceof Element))return;const el=e.target.closest('button,a,summary');if(!el||isPreview(el)||el===button||el===orb)return;const text=(el.textContent||'').trim().toLowerCase();if(el.closest('#archive-rules')){if(/agree.*enter/.test(text)&&!el.disabled)play('welcome');return;}
    if(el.matches('.close,.info-close,[data-info],.entry-button,.entry-action,#open-credits,[data-rules]'))return; // dialog changes handled once below
    if(/\bcopy\b/.test(text)&&el.matches('button')){return;} // confirmation observed below, not guessed from click
    if(/download/.test(text)||el.hasAttribute('download')){play('download');return;}
    if(el.matches('.variant,.device,.mode,.chip,.quiet')||el.getAttribute('aria-pressed')!==null){play('variant');return;}
    if(el.matches('a,button,summary'))play('tap');
  },true);
  // Dialog open/close and confirmed copy feedback; ignore our own and privacy dialogs.
  const watched=new Set(['oracle-info','detail']);
  const states=new WeakMap();
  const observeDialog=()=>{for(const d of document.querySelectorAll('dialog')){if(!watched.has(d.id))continue;if(!states.has(d))states.set(d,false);const before=states.get(d);if(before!==d.open){states.set(d,d.open);play(d.open?'open':'close');}}};
  const copies=new WeakMap();
  function copyStatus(node){if(!(node instanceof Element))return;const el=node.closest('#copy-status,#toast,.copy-status');if(!el||el.hidden)return;const text=el.textContent.trim();const now=performance.now();if(/^(copied\b|code copied\b|html copied\b|css copied\b)/i.test(text)&&now-(copies.get(el)||-10000)>400){copies.set(el,now);play('copy');}}
  const observer=new MutationObserver(records=>{let dialogs=false;for(const r of records){if(r.type==='attributes'&&r.attributeName==='open'&&r.target.tagName==='DIALOG')dialogs=true;const n=r.target.nodeType===1?r.target:r.target.parentElement;copyStatus(n);if(r.type==='childList')for(const a of r.addedNodes)if(a.nodeType===1){copyStatus(a);if(a.tagName==='DIALOG')dialogs=true;}}if(dialogs)observeDialog();});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open','hidden']});observeDialog();
  // Optional hidden-in-plain-sight hit target over the crystal on the current homepage.
  const scene=document.querySelector('.scene'),art=scene?.querySelector('.artwork');
  if(scene&&art){orb=document.createElement('button');orb.id='lv-sound-orb';orb.type='button';orb.title='Touch the crystal';orb.setAttribute('aria-label','Play the crystal orb resonance');scene.append(orb);
    function place(){const a=art.getBoundingClientRect(),s=scene.getBoundingClientRect();if(!a.width||!a.height)return;const scale=Math.max(a.width/1648,a.height/928);const x=a.left-s.left+(a.width-1648*scale)/2+828*scale;const y=a.top-s.top+(a.height-928*scale)/2+609*scale;orb.style.left=x+'px';orb.style.top=y+'px';orb.style.width=orb.style.height=Math.max(38,Math.min(200,172*scale))+'px';}
    place();window.addEventListener('resize',place,{passive:true});if(window.ResizeObserver)new ResizeObserver(place).observe(art);
    orb.addEventListener('click',async()=>{unlock();try{if(ctx&&ctx.state!=='running')await ctx.resume();}catch(_){}play('orb');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('motion-off')){const w=document.createElement('span');w.className='lv-orb-wave';orb.append(w);setTimeout(()=>w.remove(),900);}});
  }
  window.addEventListener('storage',e=>{if(e.key!==KEY)return;try{const p=JSON.parse(e.newValue);if(!p)return;prefs={enabled:p.enabled===true,volume:Math.max(0,Math.min(100,Number(p.volume)||0)),hover:p.hover!==false};refresh();syncGain();if(!prefs.enabled)stop();}catch(_){}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  refresh();
})();
