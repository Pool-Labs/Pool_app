const { chromium } = require('playwright');
(async()=>{
  const [,, qs, out, w, h] = process.argv;
  const b = await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p = await b.newPage({viewport:{width:+w,height:+h}});
  p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{ if(m.type()==='error') console.log('CONSOLE',m.text()); });
  await p.goto('http://127.0.0.1:8765/render.html?'+qs+'&w='+w+'&h='+h, {timeout:600000});
  await p.waitForFunction('window.DONE===true',null,{timeout:900000});
  const d = await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/png'),null); require('fs').writeFileSync(out, Buffer.from(d.split(',')[1],'base64'));
  await b.close();
})();
