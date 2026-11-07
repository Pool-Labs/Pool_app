const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const vp of [{width:1440,height:900},{width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:2}]){
 const p=await (await b.newContext({viewport:{width:vp.width,height:vp.height},isMobile:!!vp.isMobile,hasTouch:!!vp.hasTouch,deviceScaleFactor:vp.deviceScaleFactor||1})).newPage();
 p.on('pageerror',e=>errs.push(vp.width+' '+e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
 await p.goto('http://localhost:8765/v14/standalone.html',{waitUntil:'networkidle'});await p.waitForTimeout(600);
 const o=[vp.width];
 await p.click(vp.width<860?'#mbtn':'#cbtn');await p.waitForTimeout(300);
 for(const a of ['waves','ripples','plain','aurora','fade','dots','grid','shapes','drips']){await p.click(`#rbar [data-bgopt="${a}"]`);o.push(a+':'+await p.evaluate(()=>document.documentElement.dataset.bg||'default'))}
 for(const v of ['lagoon','sunset','grape','matcha','citrus','cherry','drive','mango','y2k','afterdark','pink']){await p.click(`#rbar [data-pal="${v}"]`);o.push('pal-'+v+':'+await p.evaluate(()=>document.documentElement.dataset.pal||'pink'))}
 o.push('fonts='+await p.evaluate(()=>[getComputedStyle(document.getElementById('hero-h')).fontFamily.slice(1,9),getComputedStyle(document.querySelector('#what-h')).fontFamily.slice(1,10),getComputedStyle(document.querySelector('.brand span')).fontFamily.slice(1,10)].join('/')));o.push('edges='+await p.evaluate(()=>[...document.querySelectorAll('.dedge')].filter(e=>getComputedStyle(e).display!=='none').length));
 for(const f of ['titan','fraunces','mix']){await p.click(`#rbar [data-font="${f}"]`);o.push('type-'+f+':'+(await p.evaluate(()=>getComputedStyle(document.getElementById('hero-h')).fontFamily)).slice(1,9))}
 await p.click('#dpick button[data-dk="C"]');o.push('drippy='+await p.evaluate(()=>document.querySelectorAll('.dchar svg').length));await p.click('#dpick button[data-dk="A"]');
 o.push('rbarIn='+await p.evaluate(()=>document.getElementById('rbar').parentElement.id||document.getElementById('rbar').parentElement.className));
 await p.keyboard.press('Escape');await p.waitForTimeout(200);o.push('closedAfterColour='+await p.evaluate(()=>!document.getElementById('nav').classList.contains('open')&&!document.getElementById('nav').classList.contains('copen')));
 const hf=p.locator('form[data-hero]');await hf.locator('input').fill('x');await hf.locator('button').click();o.push('bad='+(await p.evaluate(()=>document.querySelector('form[data-hero]').nextElementSibling.textContent)).slice(0,10));
 await hf.locator('input').fill('sam@school.edu');await hf.locator('button').click();await p.waitForTimeout(900);o.push('prefill='+await p.inputValue('#wl-email'));
 // drippy: opens on the Kai nudge by itself, the nav turns to the deep chapter's ink, then every idea through to its answer
 await p.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';const d=document.getElementById('drippy');scrollTo(0,d.getBoundingClientRect().top+scrollY+200)});await p.waitForTimeout(1600);
 o.push('autoKai='+await p.evaluate(()=>(document.querySelector('#log .msg.me')||{}).textContent||'NONE').then(t=>t.slice(0,14)));o.push('navOnDark='+await p.evaluate(()=>document.getElementById('nav').classList.contains('ondark')));
 for(const k of [0,1,2,3,4,5]){await p.click(`.asks button[data-k="${k}"]`);await p.waitForTimeout(1900);if(k!==1){await p.click('#log .opt[data-i="0"]');await p.waitForTimeout(1400)}await p.click('#log .cfm .yes');await p.waitForTimeout(2200);
   o.push('d'+k+'='+await p.evaluate(()=>{const r=document.querySelector('.rcpt b');const m=[...document.querySelectorAll('#log .msg.dr')].pop();return (r?r.textContent:'NONE')+' | '+(m?m.textContent.slice(0,40):'')}))}
 // quick switch mid-conversation should not mix scenarios
 await p.click('.asks button[data-k="1"]');await p.waitForTimeout(300);await p.click('.asks button[data-k="2"]');await p.waitForTimeout(1700);o.push('switch='+await p.evaluate(()=>document.querySelectorAll('#log .opts').length+'/'+document.querySelector('#log .msg.me').textContent.slice(0,12)));
 // whirlpool: flows, pauses on hover, Pause button, caption
 await p.evaluate(()=>document.getElementById('what').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(300);
 const tf=()=>p.evaluate(()=>[...document.querySelectorAll('#spin .sc')].map(c=>c.style.transform).join('|'));
 const w0=await tf();await p.waitForTimeout(800);o.push('spinCards='+await p.evaluate(()=>document.querySelectorAll('#spin .sc').length)+' flows='+(w0!==await tf())+' cap='+(await p.textContent('#spincap')).slice(0,18));
 o.push('noPauseBtn='+(await p.$('#spause')===null));
 // rack: present, sways when the page scrolls, no logo image on any card
 await p.evaluate(()=>document.getElementById('card').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(300);
 o.push('cards='+await p.evaluate(()=>document.querySelectorAll('#rack .hc').length)+' minis='+await p.evaluate(()=>document.querySelectorAll('.pc img, .hc img').length));
 await p.mouse.wheel(0,600);await p.waitForTimeout(120);o.push('sway='+await p.evaluate(()=>getComputedStyle(document.getElementById('rack')).getPropertyValue('--sw')));
 await p.waitForTimeout(2500);o.push('settled='+await p.evaluate(()=>Math.abs(parseFloat(getComputedStyle(document.getElementById('rack')).getPropertyValue('--sw'))).toFixed(2)));
 // nav: phone menu opens, a link closes it, Escape closes it; desktop scrollspy lights the section
 if(vp.width<860){await p.click('#mbtn');o.push('menu='+await p.getAttribute('#mbtn','aria-expanded'));await p.click('#menu a[href="#faq"]');await p.waitForTimeout(900);o.push('closed='+await p.getAttribute('#mbtn','aria-expanded')+' faqTop='+await p.evaluate(()=>Math.round(document.getElementById('faq').getBoundingClientRect().top)));
   await p.click('#mbtn');await p.keyboard.press('Escape');o.push('esc='+await p.getAttribute('#mbtn','aria-expanded')+' focus='+await p.evaluate(()=>document.activeElement.id))}
 else{await p.click('.nav nav a[href="#groups"]');await p.waitForTimeout(1200);o.push('spy='+await p.evaluate(()=>[...document.querySelectorAll('#menu>a[aria-current]')].map(a=>a.textContent).join()));o.push('menuBtnVisible='+await p.isVisible('#mbtn'))}
 // waitlist
 await p.fill('#wl-name','');await p.click('#wl button[type=submit]');o.push('noName='+(await p.textContent('#wl-note')).slice(0,12));
 await p.fill('#wl-name','Sam Lee');await p.fill('#wl-group','Sigma Nu Soccer');await p.click('#wl button[type=submit]');await p.waitForTimeout(200);o.push('link='+await p.textContent('#wl-out'));
 await p.locator('.faq summary').nth(1).click();o.push('faq='+await p.evaluate(()=>document.querySelectorAll('.faq details')[1].open));
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=innerHeight*.7){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}});await p.waitForTimeout(1500);
 o.push('broken='+JSON.stringify(await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src.split('/').pop()))));
 o.push('sw='+await p.evaluate(()=>document.documentElement.scrollWidth+'/'+innerWidth));
 console.log(o.join('  '));await p.close()}
const r=await (await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'})).newPage();r.on('pageerror',e=>errs.push('reduced '+e.message));
await r.goto('http://localhost:8765/v14/standalone.html',{waitUntil:'networkidle'});await r.waitForTimeout(400);
const rw=await r.evaluate(()=>[...document.querySelectorAll('#spin .sc')].map(c=>c.style.transform).join('|'));await r.waitForTimeout(700);console.log('reduced whirl still',rw===await r.evaluate(()=>[...document.querySelectorAll('#spin .sc')].map(c=>c.style.transform).join('|')));
console.log('reduced focusStatic',await r.evaluate(()=>!!document.querySelector('.focus.static')),'rv visible',await r.evaluate(()=>getComputedStyle(document.querySelector('.rv')).opacity));
const n=await (await b.newContext({viewport:{width:1440,height:900},javaScriptEnabled:false})).newPage();await n.goto('http://localhost:8765/v14/standalone.html');
console.log('nojs whirl placed',await n.evaluate(()=>{const r=[...document.querySelectorAll('#spin .sc')].map(c=>c.getBoundingClientRect());return r.length+' cards, spread '+Math.round(Math.max(...r.map(x=>x.right))-Math.min(...r.map(x=>x.left)))+'px'}));
console.log('nojs h2 opacity',await n.evaluate(()=>getComputedStyle(document.querySelector('#what h2')).opacity));
console.log('errors',errs);await b.close()})();
