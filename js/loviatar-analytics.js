/* Loviatar — GA4 analytics v2, with opt-in diagnostics. */
(() => {
  'use strict';
  if (window.__loviatarAnalyticsInstalled) return;
  window.__loviatarAnalyticsInstalled = true;
  const ID = 'G-FKG8JBH5Y9';
  const KEY = 'loviatar-analytics-consent-v1';
  const DISABLE = 'ga-disable-' + ID;
  let choice = null, started = false, loaded = false, loadState = 'Not requested', testState = 'Not sent';
  const debug = new URLSearchParams(location.search).get('analytics_debug') === '1';
  function refreshStatus() {
    const el = document.getElementById('lovi-analytics-diagnostic');
    if (el) el.textContent = 'Measurement ID: '+ID+' | Consent: '+(choice || 'Not chosen')+' | Google script: '+loadState+' | Test: '+testState;
    const test = document.getElementById('lovi-analytics-test');
    if (test) test.disabled = choice !== 'allow' || !loaded;
  }
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  if (!['allow','deny'].includes(choice)) choice = null;
  window[DISABLE] = choice !== 'allow';
  const adDenied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
  function start() {
    if (choice !== 'allow' || started) return;
    started = true;
    window[DISABLE] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied', ...adDenied});
    window.gtag('consent','update',{analytics_storage:'granted', ...adDenied});
    window.gtag('js',new Date());
    window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false, page_location:location.origin+location.pathname, ...(debug ? {debug_mode:true} : {})});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id='+ID;
    loadState = 'Loading'; refreshStatus();
    tag.onload = () => { loaded = true; loadState = 'Loaded'; refreshStatus(); };
    tag.onerror = () => { loaded = false; loadState = 'Blocked or failed — check browser protection/network, then reload'; refreshStatus(); };
    setTimeout(() => { if (!loaded && loadState === 'Loading') {loadState = 'Still loading or blocked'; refreshStatus();} }, 12000);
    document.head.append(tag);
  }
  function event(name, params={}) {
    if (choice === 'allow' && started && typeof window.gtag === 'function') {
      window.gtag('event',name,{...params,send_to:ID});
    }
  }
  const style = document.createElement('style');
  style.textContent = `
    #lovi-analytics-panel,#lovi-analytics-settings{box-sizing:border-box;color:#f5e7d1;font:13px/1.6 Georgia,serif;z-index:2147483000;letter-spacing:normal;text-transform:none;}
    #lovi-analytics-panel{position:fixed;right:16px;bottom:16px;width:min(420px,calc(100% - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:20px;background:linear-gradient(140deg,#241b12,#100d0a);border:1px solid #a17c4b;box-shadow:0 10px 50px #000a;border-radius:12px;}
    #lovi-analytics-panel[hidden]{display:none!important;}#lovi-analytics-panel h2{font:400 23px/1.2 Georgia,serif;color:#eed3a7;margin:0 0 9px;}
    #lovi-analytics-panel p{margin:0 0 12px;color:#e0d0bb;}#lovi-analytics-panel a{color:#efd29e;text-decoration:underline;}
    #lovi-analytics-panel .lovi-analytics-actions{display:flex;gap:8px;flex-wrap:wrap;}#lovi-analytics-panel button{flex:1 1 130px;min-height:42px;padding:8px;border:1px solid #ba9660;border-radius:6px;color:#f5e7d1;background:#302418;font:600 13px/1.3 Georgia,serif;cursor:pointer;}
    #lovi-analytics-panel button:hover,#lovi-analytics-panel button:focus-visible{background:#49351f;outline:1px solid #f5d6a0;outline-offset:2px;}
    #lovi-analytics-settings{position:fixed;left:12px;bottom:12px;background:#17120eef;border:1px solid #9b7546;border-radius:20px;padding:5px 12px;cursor:pointer;font-size:11px;box-shadow:0 2px 12px #0006;}
    #lovi-analytics-settings:focus-visible{outline:2px solid #f5d6a0;outline-offset:2px;}@media(max-width:500px){#lovi-analytics-panel{padding:15px;bottom:10px;right:10px;width:calc(100% - 20px);}#lovi-analytics-settings{bottom:8px;left:8px;}}
  `;
  document.head.append(style);
  function mount() {
    if(document.getElementById('lovi-analytics-panel')) return;
    const panel = document.createElement('section');
    panel.id = 'lovi-analytics-panel';
    panel.setAttribute('aria-labelledby','lovi-analytics-title');
    panel.innerHTML = `<h2 id="lovi-analytics-title">A little privacy magic</h2><p>Optional Google Analytics helps Loviatar understand visits, page views, device types, referral sources and clicks on resources, copy and download buttons. If enabled, Google may use analytics cookies. Advertising features are disabled.</p><p>You can decline and still use the entire archive, or change your choice any time. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a></p><div class="lovi-analytics-actions"><button type="button" data-choice="allow">Allow analytics</button><button type="button" data-choice="deny">Decline analytics</button></div>`;
    const settings = document.createElement('button');
    settings.type = 'button'; settings.id = 'lovi-analytics-settings'; settings.textContent = 'Privacy settings';
    settings.setAttribute('aria-controls',panel.id);
    function sync() { panel.hidden = choice !== null && !debug; settings.hidden = choice === null; settings.setAttribute('aria-expanded',String(!panel.hidden)); refreshStatus(); }
    function select(next) {
      const previous = choice;
      choice = next;
      try { localStorage.setItem(KEY,next); } catch (_) {}
      if (next === 'allow') {
        window[DISABLE] = false;
        if (started) { window.gtag('consent','update',{analytics_storage:'granted',...adDenied}); if(loaded && previous !== 'allow') event('page_view',{page_location:location.origin+location.pathname}); }
        else start();
      } else {
        window[DISABLE] = true;
        if (started) window.gtag('consent','update',{analytics_storage:'denied',...adDenied});
        // Remove this site's accessible GA cookies, without touching other cookies.
        try { for (const cookie of document.cookie.split(';')) {
          const name = cookie.split('=')[0].trim();
          if (!/^_ga(?:_|$)/.test(name)) continue;
          for (const path of new Set(['/',location.pathname.replace(/[^/]*$/,'')])) {
            document.cookie = `${name}=; Max-Age=0; path=${path}`;
            document.cookie = `${name}=; Max-Age=0; path=${path}; domain=${location.hostname}`;
          }
        } } catch (_) {}
      }
      sync(); settings.focus({preventScroll:true});
    }
    panel.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.choice)));
    settings.addEventListener('click',()=>{panel.hidden=!panel.hidden;settings.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden) panel.querySelector('button').focus();});
    if (debug) {
      const status = document.createElement('p'); status.id = 'lovi-analytics-diagnostic'; status.setAttribute('role','status'); status.style.cssText = 'margin:15px 0 8px;overflow-wrap:anywhere;color:#f5d6a0';
      const test = document.createElement('button'); test.type='button'; test.id='lovi-analytics-test'; test.textContent='Send test event'; test.disabled=true;
      test.addEventListener('click',()=>{
        if(choice!=='allow'||!loaded)return;
        testState='Queued; verify in DebugView or Tag Assistant'; refreshStatus();
        event('loviatar_test',{debug_mode:true});
      });
      panel.append(status,test);
    }
    document.body.append(panel,settings); sync();
    if(choice==='allow') start();
  }
  // Only track deliberate UI clicks, not clipboard contents, search text, or pasted code.
  const clean = s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,100);
  document.addEventListener('click',e=>{
    if(choice!=='allow' || !started || !(e.target instanceof Element)) return;
    const control = e.target.closest('button,a,[role="button"]');
    if(!control || control.closest('#lovi-analytics-panel,#lovi-analytics-settings,.live-preview,.thumb-inner')) return;
    const label = clean(control.textContent);
    const page = location.pathname.split('/').pop() || 'index.html';
    const modal = control.closest('dialog');
    const resource = clean(modal?.querySelector('#detail-title')?.textContent || modal?.querySelector('.dialog-head h2')?.textContent);
    const variant = clean(modal?.querySelector('.variant[aria-pressed="true"]')?.textContent);
    const params = {archive_page:page};
    if(resource) params.resource_name=resource;
    if(variant) params.resource_variant=variant;
    if(/^copy\b/i.test(label) && !/^copyright/i.test(label)) event('copy_code_click',params);
    else if(/^download\b/i.test(label)) event('resource_download_click',params);
    else if(control.matches('.bot-visit')) event('bot_visit_click',params);
    else if(control.tagName==='A' && control.href){
      try { const url=new URL(control.href,location.href); if(/^https?:$/.test(url.protocol)&&url.origin!==location.origin) event('archive_outbound_click',{...params,destination_host:url.hostname,link_label:label}); } catch(_){}
    } else if(control.matches('.entry-action,.entry-button')) {
      const title=clean(control.closest('.entry')?.querySelector('h2,h3')?.textContent);
      if(title)event('resource_preview_click',{...params,resource_name:title});
    }
  },true);
  window.addEventListener('storage',e=>{if(e.key===KEY && e.newValue!==choice) location.reload();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
