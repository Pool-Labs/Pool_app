// Scroll a section at a steady speed on a phone-sized page with a 4x slower CPU, and report frame times.
// usage: node perf.js <url> <sectionId> [<sectionId> ...]
const {chromium}=require('playwright');(async()=>{const [,,url,...ids]=process.argv;const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
for(const id of ids){
  const r=await p.evaluate(async id=>{document.documentElement.style.scrollBehavior='auto';const e=document.getElementById(id);const top=e.getBoundingClientRect().top+scrollY;scrollTo(0,Math.max(0,top-200));
    await new Promise(r=>setTimeout(r,600));const end=top+e.offsetHeight;const d=[];let last=performance.now();
    await new Promise(res=>{function f(now){d.push(now-last);last=now;scrollBy(0,14);if(scrollY<end-innerHeight&&d.length<400)requestAnimationFrame(f);else res()}requestAnimationFrame(f)});
    d.shift();d.sort((a,b)=>a-b);const avg=d.reduce((a,b)=>a+b,0)/d.length;return {frames:d.length,avg:+avg.toFixed(1),p95:+d[Math.floor(d.length*.95)].toFixed(1),over33:d.filter(x=>x>33).length}},id);
  console.log(id.padEnd(8),JSON.stringify(r))}
await b.close()})();
