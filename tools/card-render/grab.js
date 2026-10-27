const { chromium } = require('playwright');
(async()=>{
  const jobs = JSON.parse(process.argv[2]); // [[qs,out,w,h],...]
  const b = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  for (const [qs,out,w,h] of jobs){
    const p = await b.newPage({viewport:{width:w,height:h}});
    p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{ if(m.type()==='error'||m.type()==='warning') console.log('CONSOLE',m.text().slice(0,300)); });
    const t0=Date.now();
    await p.goto(`http://127.0.0.1:8765/render.html?${qs}&w=${w}&h=${h}`, {timeout:600000});
    await p.waitForFunction('window.DONE===true',null,{timeout:900000});
    const d = await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'));
    require('fs').writeFileSync(out, Buffer.from(d.split(',')[1],'base64'));
    console.log('ok',out,((Date.now()-t0)/1000).toFixed(1)+'s');
    await p.close();
  }
  await b.close();
})();
