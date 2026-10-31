(()=>{
  const D=document.documentElement;D.classList.add('js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P=n=>`assets/photos/${n}.webp`;
  const face=n=>`<img class="av" src="assets/faces/${n}.jpg" alt="">`;
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const usd=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
  const TOP=0; /* the nav floats over the page, so pinned stages start at the very top */
  const progress=el=>{const r=el.getBoundingClientRect(),span=el.offsetHeight-(innerHeight-TOP);return span>0?clamp((TOP-r.top)/span):0};
  const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const tick=[];

  /* ---------- nav: floating glass bar; on phones the links open as a glass menu ---------- */
  {
    const nav=document.getElementById('nav'),mb=document.getElementById('mbtn'),menu=document.getElementById('menu'),cb=document.getElementById('cbtn'),rb=document.getElementById('rbar');mb.hidden=false;cb.hidden=false;
    const set=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'Close menu':'Menu')};
    const setC=o=>{nav.classList.toggle('copen',o);cb.setAttribute('aria-expanded',String(o))};
    mb.addEventListener('click',()=>set(!nav.classList.contains('open')));
    cb.addEventListener('click',()=>setC(!nav.classList.contains('copen')));
    menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
    addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(nav.classList.contains('open')){set(false);mb.focus()}if(nav.classList.contains('copen')){setC(false);cb.focus()}});
    document.addEventListener('click',e=>{if(nav.contains(e.target))return;if(nav.classList.contains('open')){e.preventDefault();e.stopPropagation()}set(false);setC(false)},true);
    nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)){set(false);setC(false)}});
    /* the colour switch lives in the menu on phones and in its own popover on wider screens */
    /* on phones the menu follows its button, so Tab goes from the button into the menu */
    const mq=matchMedia('(max-width:860px)'),brand=nav.querySelector('.brand'),place=()=>{const had=rb.contains(document.activeElement);set(false);setC(false);
      if(mq.matches){mb.after(menu);menu.appendChild(rb)}else{brand.after(menu);cb.after(rb)}if(had)(mq.matches?mb:cb).focus()};place();mq.addEventListener('change',place);
    /* the link for the section on screen is lit */
    const ls=[...menu.querySelectorAll(':scope>a[href^="#"]:not(.btn)')],secs=ls.map(a=>document.querySelector(a.getAttribute('href')));
    let lit=-2;tick.push(()=>{const mid=innerHeight*.4;let k=-1;secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<mid&&r.bottom>mid)k=i});
      if(k!==lit){lit=k;ls.forEach((a,i)=>{if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}});
  }

  /* ---------- prototype options: the background layers and the Drippy character (remembered per viewer) ---------- */
  {
    const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
    /* colour: pastel grounds with the navy ink, the navy page with pink type, or pink and navy blocks */
    const pls=[...document.querySelectorAll('#rbar [data-pal]')],pk='pool-v12-pal';
    const setP=v=>{if(v==='pink')delete D.dataset.pal;else D.dataset.pal=v;pls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pal===v)));put(pk,v)};
    let pv=get(pk);if(!pls.some(b=>b.dataset.pal===pv))pv='pink';setP(pv);pls.forEach(b=>b.addEventListener('click',()=>setP(b.dataset.pal)));
    const bs=[...document.querySelectorAll('#rbar [data-bgopt]')],bk='pool-v12-bg';
    const setBg=v=>{if(v==='drips-light')delete D.dataset.bg;else D.dataset.bg=v;bs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bgopt===v)));put(bk,v)};
    let bg=get(bk);if(!bs.some(b=>b.dataset.bgopt===bg))bg='drips-light';setBg(bg);bs.forEach(b=>b.addEventListener('click',()=>setBg(b.dataset.bgopt)));
    const dp=document.getElementById('dpick'),dk='pool-v12-drippy',R=window.DRIPPY;
    dp.innerHTML=R.list.map(c=>`<button type="button" data-dk="${c.k}" aria-label="${c.name}" title="${c.name}">${R.svg(c.k)}</button>`).join('');
    const setD=k=>{D.dataset.drippy=k;document.querySelectorAll('.dchar').forEach(el=>{el.innerHTML=R.svg(k,el.dataset.label||'')});dp.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dk===k)));put(dk,k)};
    let d=get(dk);if(!R.list.some(c=>c.k===d))d='A';setD(d);dp.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setD(b.dataset.dk)});
    /* hero headline: the approved line, plus three from the research to compare in place */
    const hb=[...document.querySelectorAll('#rbar [data-head]')],h1=document.getElementById('hero-h'),hk='pool-v12-head',H=hb.map(b=>b.textContent);
    const setH=i=>{h1.innerHTML=H[i].replace(/\. (?=\S)/,'.<br>');h1.classList.toggle('long',H[i].length>20);hb.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));put(hk,String(i))};
    let hi=parseInt(get(hk),10);if(!(hi>=0&&hi<H.length))hi=0;setH(hi);hb.forEach((b,j)=>b.addEventListener('click',()=>setH(j)));
  }

  /* ---------- prototype font: the two finalists, Fraunces and Shrikhand (remembered per viewer) ---------- */
  {
    /* family stack, weight, variation axes, size factor, leading */
    const F=[['"Fraunces",Georgia,serif',900,'"SOFT" 100,"WONK" 1',1,.96],['"Shrikhand",Georgia,serif',400,'normal',.9,1.04]];
    const bs=[...document.querySelectorAll('#rbar [data-font]')],key='pool-v12-font';
    const set=i=>{const f=F[i];[['--fd',f[0]],['--fdw',f[1]],['--fdv',f[2]],['--fdz',f[3]],['--fdl',f[4]]].forEach(([k,v])=>D.style.setProperty(k,v));
      bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));try{localStorage.setItem(key,String(i))}catch(e){}};
    let i=0;try{const v=+localStorage.getItem(key);i=v===1||v===6?1:0}catch(e){}  /* 6 was Shrikhand on the old 12-font slider */
    set(i);bs.forEach((b,j)=>b.addEventListener('click',()=>set(j)));
  }

  /* ===================== hero: the tunnel, then the hangout cards ===================== */
  {
    const ph=[['groceries','Apt 4B'],['campus-walk','Coffee run'],['jeep-snow','Tahoe trip'],['park-hoops','Pickup hoops'],['hill-lawn','Study break'],['pickleball-crew','Pickleball club'],['campus-balcony','Econ 101 group'],['dorm-candles','Liv’s birthday'],['boardgame-laugh','Game night'],['soccer-match','IM soccer'],['dorm-floor','Floor 2'],['group-hike','Hike club'],['burger-night','Burger night'],['study-crew','Study group'],['icecream-table','Ice cream run'],['four-friends','The group chat'],['dorm-hall','Dorm 3C'],['hill-crew','Road trip'],['campus-jump','Snow day'],['hotpot-table','Hot pot night'],['sunset-hill','Weekend hike'],['campus-crowd','Orientation week'],['arches-pose','Dance team'],['hike-selfie','Spring break']];
    const rows=5,per=13,ring=document.getElementById('ring'),stg=document.getElementById('tstage'),sec=document.getElementById('hero'),tc=[];
    for(let r=0;r<rows;r++)for(let k=0;k<per;k++){const [p,l]=ph[(r*7+k*5)%ph.length],el=document.createElement('div');el.className='tc';el.innerHTML=`<img src="${P(p)}" alt="" decoding="async"><span>${l}</span>`;ring.appendChild(el);tc.push({el,r,a:k*360/per+(r%2?360/per/2:0)})}
    let lit=0;setInterval(()=>{if(reduce||!vis(sec))return;tc[lit].el.classList.remove('lit');const ok=tc.map((c,i)=>i).filter(i=>tc[i].da<(innerWidth<760?20:55)&&tc[i].o===1);if(!ok.length)return;lit=ok[Math.floor(Math.random()*ok.length)];tc[lit].el.classList.add('lit')},1800);
    const FOC=[['groceries','Apt 4B’s Sunday grocery run, paid from the pool'],['jeep-snow','Tahoe weekend. Everyone chipped in before the drive'],['dorm-candles','Liv’s birthday. The cake came out of the pool'],['pickleball-crew','Sunday pickleball, courts paid by the club pool']];
    const fo=document.getElementById('focus');
    fo.innerHTML=FOC.map(([p,c])=>`<figure><figcaption>${c}</figcaption><img src="${P(p)}" alt="" loading="lazy"></figure>`).join('')+'<p class="fdots" aria-hidden="true">'+FOC.map(()=>'<i></i>').join('')+'</p>';
    let upd=()=>{};
    if(reduce){fo.classList.add('static');fo.setAttribute('role','region');fo.setAttribute('aria-label','Hangouts paid from a pool');sec.after(fo)}
    else{const figs=[...fo.querySelectorAll('figure')],dots=[...fo.querySelectorAll('.fdots i')];let fk=-1;upd=s=>{const on=s>.3,k=on?Math.min(3,Math.floor((s-.3)/.7*4)):-1;sec.classList.toggle('focusing',on);if(k!==fk){figs.forEach((f,j)=>f.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k));fk=k}}}
    const core=[...document.querySelectorAll('#ccore>*')];
    document.getElementById('ccore').addEventListener('focusin',()=>{if(sec.classList.contains('focusing'))scrollTo({top:sec.getBoundingClientRect().top+scrollY-TOP,behavior:'auto'})});
    tick.push(now=>{
      if(!vis(sec))return;
      /* phones: the ring fills the top of the screen like a tunnel you look into, and the copy sits below it */
      const W=innerWidth,H=innerHeight,mob=W<760,tab=!mob&&W<1100,cw=mob?Math.min(124,W*.31):tab?W*.22:Math.min(280,W*.19),ch=cw*.66,R=mob?Math.max(250,W*.68):tab?W*.8:Math.max(880,W*.7),gap=mob?ch*1.3:tab?Math.max(ch*1.3,H*.19):ch*1.22,s=progress(sec);upd(s);
      /* the headline, line and form stay clear: any tile whose last drawn box touches them is hidden */
      let cb=null;core.forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;cb=cb?{l:Math.min(cb.l,r.left),r:Math.max(cb.r,r.right),t:Math.min(cb.t,r.top),b:Math.max(cb.b,r.bottom)}:{l:r.left,r:r.right,t:r.top,b:r.bottom}});
      const hit=tc.map(c=>{if(!cb)return false;const r=c.el.getBoundingClientRect();return r.right>cb.l-14&&r.left<cb.r+14&&r.bottom>cb.t-14&&r.top<cb.b+14});
      stg.style.setProperty('--persp',(mob?440:720)+'px');ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');
      const th=s*160+(reduce?0:now/1000*2);
      tc.forEach((c,i)=>{const a=(c.a+th)%360,y=(c.r-2)*gap,da=Math.abs(((a+540)%360)-180),o=(!mob&&!tab&&Math.abs(c.r-2)<=1&&da<(c.r===2?60:34))||(tab&&c.r===2&&da<60)||hit[i]?.04:1;  /* tablets spread the rows taller, so only real overlaps hide */
        c.da=da;c.o=o;if(da>(mob?28:70)&&c.el.classList.contains('lit'))c.el.classList.remove('lit');c.el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;c.el.style.opacity=o;c.el.style.pointerEvents=o<.5?'none':'auto';c.el.style.visibility=o<.5?'hidden':'visible'});
    });
  }

  /* ===================== hero: the live pool fills once, so the idea lands in the first seconds ===================== */
  {
    /* 3 of 6 in, 4, 5, 6, then "Booked": the ring is Pool's version of Uber's map */
    const n=document.getElementById('hp-n'),arc=document.getElementById('hp-arc'),box=document.getElementById('hpool'),
      set=k=>{const f=Math.min(k,6);n.textContent=k>6?'Booked':f+' of 6 in';arc.style.strokeDashoffset=(94.25*(1-f/6)).toFixed(2);box.classList.toggle('full',k>6)};
    if(!reduce){let k=3;set(k);setTimeout(function step(){k++;set(k);if(k<7)setTimeout(step,k===6?900:650)},1100)}else set(7);
  }

  /* ===================== money is social now: the whirlpool ===================== */
  /* Friends' plans flow slowly inward into the pool while the whole swirl turns. Scrolling stirs it,
     dragging spins it, pointing at (or tapping) a photo stops the flow and lifts it with its plan.
     Reduced motion keeps it still but draggable. The same spiral is in build.py for the no-script layout. */
  {
    const box=document.getElementById('spin'),cards=[...box.querySelectorAll('.sc')],cap=document.getElementById('spincap'),pb=document.getElementById('spause');
    const N=cards.length,T=1.8,SQ=.86,TAU=Math.PI*2,wrap=x=>((x%1)+1)%1;
    const rip=document.createElement('i');rip.className='rip';rip.setAttribute('aria-hidden','true');box.prepend(rip);
    const at=u=>{const a=base+u*TAU*T,r=.38*Math.pow(1-u,.8),g=Math.min(1,u/.035);
      return [r*Math.cos(a),r*Math.sin(a)*SQ,(.18+.82*Math.pow(1-u,1.35))*(.3+.7*g),(a-base)*180/Math.PI*.18-27.6,Math.min(1,u/.02,(1-u)/.12)]};
    let phase=0,base=-1.9,vel=0,paused=false,drag=null,hot=-1,B=box.offsetWidth,shown='',lastY=scrollY,last=performance.now(),prevU=null;
    const L=cards.map(()=>0),O=cards.map(()=>1);
    addEventListener('resize',()=>{B=box.offsetWidth});
    function draw(){
      let best=-1,bs=0;const us=[];
      cards.forEach((c,i)=>{const u=wrap((i+.5)/N+phase);us.push(u);const [x,y,s,rot,o]=at(u);O[i]=o;L[i]+=((i===hot?1:0)-L[i])*.2;
        const k=L[i],sc=s+(Math.max(s*1.16,.72)-s)*k;   /* a lifted photo comes up to a readable size */
        c.style.transform=`translate(-50%,-50%) translate(${(x*B).toFixed(1)}px,${(y*B).toFixed(1)}px) rotate(${(rot*(1-k)).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        c.style.opacity=Math.max(o,k).toFixed(3);c.style.zIndex=i===hot?200:Math.round((1-u)*100);c.style.setProperty('--k',Math.min(1.7,1/sc).toFixed(3));
        c.classList.toggle('hot',i===hot);c.classList.toggle('lab',s>.72&&o>.9);if(o>.9&&s>bs){bs=s;best=i}});
      const fi=hot>=0?hot:best;cards.forEach((c,i)=>c.classList.toggle('feat',i===fi&&hot<0));
      /* a ripple each time a plan drains into the pool */
      if(prevU&&!reduce)us.forEach((u,i)=>{if(prevU[i]<.96&&u>=.96){rip.classList.remove('go');void rip.offsetWidth;rip.classList.add('go')}});prevU=us;
      const f=cards[fi];if(!f)return;const html=`<b>${f.dataset.plan}</b> with the ${f.dataset.pool} pool, $${Number(f.dataset.amt).toLocaleString('en-US')} pooled so far`;
      if(html!==shown){shown=html;cap.innerHTML=html}
    }
    draw();
    if(!reduce){pb.hidden=false;pb.addEventListener('click',()=>{paused=!paused;vel=0;pb.textContent=paused?'Play':'Pause';pb.setAttribute('aria-label',(paused?'Play':'Pause')+' the whirlpool')})}
    const ang=e=>{const r=box.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
    const pick=e=>{const c=e.target.closest('.sc'),i=c?cards.indexOf(c):-1;return i>=0&&O[i]>.6?i:-1};  /* fading photos can't be picked */
    box.addEventListener('pointerdown',e=>{drag={a:ang(e),t:performance.now(),moved:0,i:pick(e),type:e.pointerType};vel=0;box.setPointerCapture(e.pointerId);box.classList.add('grab')});
    box.addEventListener('pointermove',e=>{
      if(drag){const a=ang(e),now=performance.now();let d=a-drag.a;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;
        const dp=d/(TAU*T);phase+=dp;vel=dp/Math.max(.008,(now-drag.t)/1000);drag.a=a;drag.t=now;drag.moved+=Math.abs(d);if(drag.moved>.05)hot=-1;return}
      if(e.pointerType==='mouse')hot=pick(e)});
    const up=()=>{if(!drag)return;if(drag.moved<.05&&drag.type!=='mouse'){const i=drag.i;hot=i<0||hot===i?-1:i}if(drag.moved<.05)vel=0;drag=null;box.classList.remove('grab')};
    box.addEventListener('pointerup',up);box.addEventListener('pointercancel',()=>{drag=null;vel=0;box.classList.remove('grab')});
    box.addEventListener('pointerleave',e=>{if(!drag&&e.pointerType==='mouse')hot=-1});
    document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))hot=-1});
    tick.push(now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const y=scrollY,dy=y-lastY;lastY=y;
      if(!vis(box)){hot=-1;return}
      if(!reduce&&!paused){if(hot<0&&!drag){phase+=dt*.012;base+=dt*.052}phase+=dy*.00006}
      if(!drag&&vel){phase+=vel*dt;vel*=Math.pow(.05,dt);if(Math.abs(vel)<.002)vel=0}
      draw()});
  }

  /* ===================== never wonder who's paid: the usual chat, or a pool you can watch fill ===================== */
  {
    const so=document.getElementById('seg-old'),sn=document.getElementById('seg-new'),co=document.getElementById('chat-old'),cn=document.getElementById('chat-new'),seg=so.parentElement;
    const rows=[...cn.querySelectorAll('.ch-rows li')],fill=document.getElementById('mt-fill'),amt=document.getElementById('mt-amt'),of=document.getElementById('mt-of'),done=document.getElementById('mt-done'),st=document.getElementById('mt-st');
    const msgs=[...co.querySelectorAll('.ch-log li')];let run=0;
    const sleep=(ms,id)=>new Promise(r=>setTimeout(()=>r(id===run),reduce?0:ms));
    const fillTo=n=>{const N=rows.length;fill.style.setProperty('--w',(n/N*100).toFixed(1)+'%');amt.textContent='$'+(n*160).toLocaleString('en-US');of.textContent=n+' of '+N+' in';
      st.textContent=n>=N?'Booked':n===N-1?'One more and Drippy books it':'Maya said yes. Drippy books it when all '+N+' are in';st.classList.toggle('ok',n>=N)};
    async function show(which){
      const id=++run,isNew=which==='new';so.setAttribute('aria-pressed',String(!isNew));sn.setAttribute('aria-pressed',String(isNew));co.classList.toggle('on',!isNew);cn.classList.toggle('on',isNew);seg.classList.remove('nudge');
      if(isNew){rows.forEach(r=>r.classList.add('wait'));done.classList.add('wait');fillTo(0);
        for(let i=0;i<rows.length;i++){if(!await sleep(i?520:300,id))return;rows[i].classList.remove('wait');fillTo(i+1)}
        if(!await sleep(500,id))return;done.classList.remove('wait')}
      else{msgs.forEach(m=>m.style.opacity=reduce?1:0);for(let i=0;i<msgs.length;i++){if(!await sleep(i?(msgs[i].classList.contains('t')?700:420):200,id))return;msgs[i].style.opacity=1}
        if(!await sleep(900,id))return;seg.classList.add('nudge')}
    }
    so.addEventListener('click',()=>show('old'));sn.addEventListener('click',()=>show('new'));
    co.classList.add('on');
    /* the chat plays once, the first time it comes into view */
    if('IntersectionObserver' in window)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();show('old')}}),{threshold:.35}).observe(co);
  }

  /* ===================== your group's money app (Klarna) ===================== */
  {
    const imgs=document.getElementById('imgs'),feat=document.getElementById('feat'),fg=feat.closest('.fgrid');
    const ims=[...imgs.children],bs=[...feat.querySelectorAll('button')],ds=[...feat.querySelectorAll('.desc')];let fi=0,ft=null;
    const setF=i=>{if(i===fi)return;ims.forEach((m,j)=>{m.classList.toggle('on',j===i);m.classList.toggle('was',j===fi)});fi=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));ds.forEach((d,j)=>d.hidden=j!==i);setTimeout(()=>ims.forEach((m,j)=>{if(j!==fi)m.classList.remove('was')}),820)};
    let hold=false;['mouseenter','focusin'].forEach(t=>fg.addEventListener(t,()=>hold=true));fg.addEventListener('mouseleave',()=>{hold=fg.contains(document.activeElement)});fg.addEventListener('focusout',e=>{if(!fg.contains(e.relatedTarget))hold=false});
    bs.forEach((b,i)=>b.addEventListener('click',()=>{setF(i);clearInterval(ft);ft=null}));
    if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{clearInterval(ft);ft=null;if(e.isIntersecting)ft=setInterval(()=>{if(!hold)setF((fi+1)%ims.length)},3600)}),{threshold:.4}).observe(document.getElementById('features'));
  }

  /* ===================== Drippy: one chat window. Tap an idea: Drippy shows its work, asks, books and keeps receipts ===================== */
  {
    const R=window.DRIPPY,av=()=>R.svg(D.dataset.drippy||'A','');
    const card=(n,c)=>`<div class="pc ${c}" aria-hidden="true"><span class="wm">Pool</span></div>`;
    const S=[
      {pool:'Ski club',ask:'Cabin in Tahoe for 6, Jan 15 to 17, under $900 total',look:['Searched 14 cabins near Tahoe for Jan 15 to 17','Kept the 3 that sleep 6 for under $900'],
       intro:'Three cabins fit your $900. The Ski club pool has $2,400 in it.',
       opts:[['Pine Hollow','Sleeps 6, hot tub',840],['Lakeview A-frame','On the lake',890],['Ridge loft','Near the lifts',760]],
       pick:o=>({me:`${o[0]} looks good`,ask:`${o[0]}, Jan 15 to 17, is ${usd(o[2])} all in. I can book it from the Ski club pool, which leaves ${usd(2400-o[2])} for the season.`,yes:'Go ahead, book it',ok1:['dev','Dev'],
         work:[`Held ${o[0]} for Jan 15 to 17`,`Paid ${usd(o[2])} from the Ski club pool`],
         rc:{card:['Ski club','navy'],title:`Booked: ${o[0]}`,sub:`${usd(o[2])} from the Ski club pool`,conf:'PH-4821',who:['dev','theo','kai','mia'],note:'Receipt sent to all 6'},
         after:`Done. ${usd(2400-o[2])} left in the pool for lift tickets and gas.`})},
      {pool:'Apt 4B',ask:'How much did we spend on food this year?',look:['Went through 214 payments from the Apt 4B pool','Sorted out groceries, takeout and dinners'],
       intro:'Here’s Apt 4B’s food so far this year.',
       ins:{title:'Food in 2026, Apt 4B',total:4800,rows:[['Groceries',3120],['Casa Verde, 11 Fridays',840],['Takeout',840]],foot:'About $100 each a month. Groceries are the big one.'},
       pick:()=>({ask:'Want a heads-up if groceries go over $70 in a week?',yes:'Yes, watch it',label:'Watch groceries?',hold:'No problem. Ask me anytime.',
         work:['Set a $70 weekly watch on groceries'],after:'Done. If a week goes over $70, the whole pool gets a heads-up.'})},
      {pool:'Friday dinners',ask:'Table for 6 on Friday, around $40 each',look:['Checked 9 places near campus for Friday at 7:30','Kept the 2 with a table for 6 around $40 each'],
       intro:'Two places have a table for 6 at 7:30. The Friday dinners pool has $640, so this one’s covered.',
       opts:[['Nori House','Sushi, about $38 each',228],['Casa Verde','Tacos, about $39 each',234]],
       pick:o=>({me:`${o[0]}, please`,ask:`I can reserve ${o[0]} for 6 at 7:30 and pay the bill from the pool on the night, about ${usd(o[2])} with tip.`,yes:'Go ahead, book it',ok1:['maya','Maya'],
         work:[`Reserved ${o[0]} for 6 at 7:30`,'Set the bill to come out of the pool on the night'],
         rc:{card:['Friday dinners',''],title:`Table for 6 at ${o[0]}`,sub:'Friday 7:30, paid from the pool on the night',conf:'NH-7730',who:['maya','liv','nia','rin'],note:'Receipt sent to all 6'},
         after:`Booked. After Friday you’ll still have about ${usd(640-o[2])} for next week.`})},
      {pool:'Ski club',ask:'Can you nudge Kai about Tahoe?',look:['Checked the Tahoe pool: 5 of 6 in'],
       intro:'Kai’s the last one in. How should I say it?',
       opts:[['Chill','No pressure',0],['Hype','All caps energy',0],['Spicy','A little roast',0]],
       pick:o=>({me:o[0],preview:{Chill:'Hey Kai, Tahoe’s just waiting on your $160. No rush, the cabin’s held till Friday.',Hype:'KAI. Tahoe is 5 of 6 and you’re the final boss. $160 and we’re booked.',Spicy:'Kai, the hot tub has your name on it. $160 and you’re in.'}[o[0]],
         ask:'Only Kai sees this. Send it?',yes:'Send it',label:'Send the nudge?',hold:'No problem. I’ll keep it for later.',
         work:['Sent to Kai, privately'],after:'Sent. I’ll tell you when Kai’s in. Nobody else sees a thing.'})},
      {pool:'Apt 4B',ask:'Are we good for rent?',look:['Checked the Apt 4B pool','Checked who’s chipped in for November'],
       intro:'Apt 4B has $1,800 of $2,400, and rent is due in 4 days. Two of you still have to chip in.',
       opts:[['Nudge them now','Privately, from me',0],['Nudge them tomorrow','Wait one more day',0]],
       pick:o=>({me:o[0],ask:`${o[0].includes('tomorrow')?'I’ll nudge them tomorrow, privately.':'Done. I nudged them privately.'} Want me to pay the $2,400 rent from the pool on the 1st, once it’s all in?`,yes:'Yes, pay it on the 1st',ok1:['jordan','Jordan'],apr:'Your yes schedules it.',label:'Approve this?',hold:'No problem. I’ll check back tomorrow.',
         work:['Scheduled $2,400 for Nov 1','Set it to go once everyone’s in'],
         rc:{card:['Apt 4B',''],title:'Rent scheduled for Nov 1',sub:'$2,400 from the Apt 4B pool, once everyone’s in',conf:'',who:['jordan','you'],note:'2 more nudged privately'},
         after:'I’ll pay it once the last $600 is in, and tell you when it’s done.'})},
      {pool:'Friday hangouts',ask:'What’s the plan this weekend? 6 of us, around $30 each',look:['Checked when all 6 of you are free','Found 11 ideas near campus','Kept the 3 that fit $30 each or less'],
       intro:'Three ideas that fit. The Friday hangouts pool has $640, and all 6 of you are free Saturday after 11.',
       opts:[['Pickleball and brunch','Court at 11, brunch at 1',168],['Taco night','Casa Verde, 7:30',180],['Movie night in','Dorm 3C, pizza and snacks',54]],
       pick:o=>({me:`Let’s do ${o[0].toLowerCase()}`,ask:`${o[0]} comes to ${usd(o[2])} for 6, about ${usd(o[2]/6)} each. I’ll book it and pay from the pool.`,yes:'Yes, book it',ok1:['liv','Liv'],
         work:[`Locked in ${o[0].toLowerCase()} for Saturday`,`Paid ${usd(o[2])} from the pool`,'Sent everyone the plan'],
         rc:{card:['Friday hangouts',''],title:`Saturday sorted: ${o[0].toLowerCase()}`,sub:`${usd(o[2])} from the Friday hangouts pool`,conf:'WK-2210',who:['liv','maya','dev','rin'],note:'Everyone has the plan'},
         after:`Booked. ${usd(640-o[2])} left in the pool for next weekend.`})},
    ];
    const log=document.getElementById('log'),bs=[...document.querySelectorAll('.asks button')],poolName=document.getElementById('dr-pool');
    let run=0,fast=false,first=true;
    const wait=(ms,id)=>fast?Promise.resolve(id===run):new Promise(r=>setTimeout(()=>r(id===run),reduce?0:ms));
    const add=html=>{log.insertAdjacentHTML('beforeend',html);const el=log.lastElementChild;log.scrollTop=log.scrollHeight;return el};  /* only the chat scrolls, never the page */
    const typing=async(id,ms=900)=>{if(reduce||fast)return id===run;const t=add('<div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>');const ok=await wait(ms,id);t.remove();return ok};
    /* Drippy narrates each step, so the group sees the work, not just the answer */
    const work=async(id,steps)=>{const ul=add(`<ul class="work" aria-label="What Drippy did">${steps.map(t=>`<li>${t}</li>`).join('')}</ul>`),li=[...ul.children];
      if(reduce||fast){li.forEach(l=>l.classList.add('on'));return id===run}
      for(const l of li){l.classList.add('run');log.scrollTop=log.scrollHeight;if(!await wait(560,id))return false;l.classList.remove('run');l.classList.add('on')}return id===run};
    const who=list=>list.map(f=>f==='you'?'<span class="av you" aria-hidden="true">You</span>':face(f)).join('');
    const rcpt=c=>`<div class="rcpt"><div class="top">${card(...c.card)}<div><b>${c.title}</b><span>${c.sub}</span>${c.conf?`<span class="conf">Confirmation ${c.conf}</span>`:''}</div></div><p class="rc-who"><span class="stack">${who(c.who)}</span>${c.note}</p></div>`;
    const ins=c=>{const max=Math.max(...c.rows.map(r=>r[1]));return `<div class="ins"><p class="ins-k">${c.title}</p><p class="ins-big disp tab">${usd(c.total)}</p><ul>${c.rows.map(([l,v])=>`<li><span>${l}</span><b class="tab">${usd(v)}</b><i style="--w:${Math.round(v/max*100)}%"></i></li>`).join('')}</ul><p class="ins-sm">${c.foot}</p></div>`};
    function ask(id,r){
      if(r.preview)add(`<div class="nprev"><span class="dchar dav" data-label="">${av()}</span><div><b>Drippy to Kai</b><p>${r.preview}</p></div></div>`);
      const cf=add(`<div class="cfm"><p>${r.ask}</p>${r.ok1?`<p class="apr">${face(r.ok1[0])}${r.ok1[1]} said yes. ${r.apr||'Your yes books it.'}</p>`:''}<div class="cbtns" role="group" aria-label="${r.label||'Book it?'}"><button type="button" class="yes">${r.yes}</button><button type="button" class="no">Not yet</button></div></div>`);
      cf.addEventListener('click',async ev=>{const btn=ev.target.closest('button');if(!btn||cf.classList.contains('done'))return;cf.classList.add('done');cf.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x===btn)x.classList.add('picked')});
        if(btn.classList.contains('no')){add('<div class="msg me">Not yet</div>');if(!await typing(id,700))return;add(`<div class="msg dr">${r.hold||'No problem. I’ll hold it for 24 hours and check back with everyone.'}</div>`);return}
        add(`<div class="msg me">${r.yes.replace(/^Yes, |^Go ahead, /,'Go ahead and ')}</div>`);
        if(!await wait(300,id)||!await work(id,r.work))return;
        if(r.rc)add(rcpt(r.rc));
        if(!await wait(450,id))return;add(`<div class="msg dr">${r.after}</div>`)});
    }
    async function play(k){
      const id=++run,s=S[k];bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));poolName.textContent='for '+s.pool;log.innerHTML='';
      if(first)add('<div class="msg dr">Hey, I’m Drippy. I plan, book and pay from your pool, and I can tell you where the money went. Try an idea below.</div>');
      add(`<div class="msg me">${s.ask}</div>`);
      if(!await wait(300,id)||!await work(id,s.look))return;
      add(`<div class="msg dr">${s.intro}</div>`);
      if(s.ins)add(ins(s.ins));
      if(!await wait(350,id))return;
      fast=false;
      if(!s.opts){if(!await wait(500,id))return;ask(id,s.pick());return}
      const box=add(`<div class="opts" role="group" aria-label="Pick an option">${s.opts.map((o,i)=>`<button type="button" class="opt" data-i="${i}" aria-pressed="false"><b>${o[0]}</b><span>${o[1]}</span>${o[2]?`<strong class="tab">${usd(o[2])}</strong>`:''}</button>`).join('')}</div>`);
      box.addEventListener('click',async e=>{const b=e.target.closest('.opt');if(!b||box.classList.contains('done'))return;
        const o=s.opts[+b.dataset.i],r=s.pick(o);b.classList.add('picked');b.setAttribute('aria-pressed','true');box.classList.add('done');box.querySelectorAll('.opt').forEach(x=>{if(x!==b)x.disabled=true});
        add(`<div class="msg me">${r.me}</div>`);if(!await typing(id,800))return;
        ask(id,r)});
    }
    bs.forEach((b,k)=>b.addEventListener('click',()=>{first=false;play(k)}));
    /* typing works too; the preview is honest about what it can answer today */
    const fm=document.getElementById('dc-in'),q=document.getElementById('dc-q');
    fm.addEventListener('submit',async e=>{e.preventDefault();const t=q.value.trim();if(!t)return;q.value='';const id=++run;
      add(`<div class="msg me">${t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</div>`);
      if(!await typing(id,800))return;add('<div class="msg dr">I’ll answer anything about your pool once Pool is live. For now, tap one of the ideas below.</div>')});
    fast=true;play(0);
  }

  /* ===================== moving grounds: drops fall from the drips and ripples spread, only where you're looking ===================== */
  {
    const fxs=[...document.querySelectorAll('.fx')],on=new Set(),first=document.querySelector('main>section');
    const TIPS=[[874,80.6],[744.6,47.5],[452.5,96.5],[452.5,96.5],[217.8,94.8],[217.8,94.8],[66.6,40.7]];  /* drip tips in the 960px tile; the long ones twice */
    if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)on.add(e.target);else on.delete(e.target);e.target.classList.toggle('run',e.isIntersecting)}),{rootMargin:'80px 0px'});fxs.forEach(f=>io.observe(f))}
    const drips=sec=>sec!==first&&(sec.hasAttribute('data-p')||D.dataset.pal==='blocks');
    function drop(fx){const tile=innerWidth<760?640:960,k=tile/960,t=TIPS[Math.floor(Math.random()*TIPS.length)],x=Math.floor(Math.random()*Math.ceil(fx.clientWidth/tile))*tile+t[0]*k;if(x>fx.clientWidth-8)return;
      const d=document.createElement('i');d.className='drop';d.style.left=x+'px';d.style.top=(t[1]*k*1.06-4)+'px';d.style.setProperty('--fy',(46+Math.random()*64)+'px');d.style.setProperty('--d',(2.4+Math.random()*1.4).toFixed(2)+'s');
      fx.appendChild(d);d.addEventListener('animationend',()=>d.remove())}
    function ripple(fx){const r=document.createElement('i');r.className='wrip';r.style.left=(6+Math.random()*88)+'%';r.style.top=(12+Math.random()*76)+'%';fx.appendChild(r);r.addEventListener('animationend',()=>r.remove())}
    let last=0;
    tick.push(now=>{if(reduce||now-last<650)return;last=now;const m=D.dataset.bg||'drips-light';
      on.forEach(fx=>{const sec=fx.closest('section');
        if((m==='drips-light'||m==='drips')&&sec&&drips(sec)&&Math.random()<.6)drop(fx);
        if(m==='ripples'&&Math.random()<.75)ripple(fx)})});
  }

  /* ===================== group rails: always moving; they stop under the pointer, or while a finger rests on them ===================== */
  {
    const rails=document.querySelector('.rails');let t=0;
    rails.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){clearTimeout(t);rails.classList.add('held')}});
    const up=e=>{if(e.pointerType!=='mouse'){clearTimeout(t);t=setTimeout(()=>rails.classList.remove('held'),1200)}};
    rails.addEventListener('pointerup',up);rails.addEventListener('pointercancel',up);
  }

  /* ===================== droplets: the card rack sways when the page moves ===================== */
  {
    const rack=document.getElementById('rack');let last=scrollY,ang=0,vel=0;
    if(!reduce)tick.push(()=>{const y=scrollY,d=y-last;last=y;if(!vis(rack)&&Math.abs(ang)<.01)return;
      vel+=clamp(d*.006,-.3,.3)-ang*.045;vel*=.9;ang=clamp(ang+vel,-2.5,2.5);if(Math.abs(ang)<.005&&Math.abs(vel)<.005)ang=vel=0;rack.style.setProperty('--sw',ang.toFixed(3))});
  }

  /* ===================== your year, pooled: tap through the story, it plays itself while in view ===================== */
  {
    const st=document.getElementById('story'),sl=[...st.querySelectorAll('.st')],bars=[...st.querySelectorAll('.st-bars i')],pb=document.getElementById('st-play'),N=sl.length,DUR=3600;
    let i=0,t0=performance.now(),paused=reduce,held=false;
    const go=k=>{i=(k+N)%N;t0=performance.now();sl.forEach((s,j)=>{s.classList.toggle('on',j===i);s.setAttribute('aria-hidden',String(j!==i))});bars.forEach((b,j)=>b.style.setProperty('--p',j<i?1:0))};
    go(0);
    st.querySelector('.prev').addEventListener('click',()=>go(i-1));st.querySelector('.next').addEventListener('click',()=>go(i+1));
    pb.hidden=false;const setP=v=>{paused=v;st.classList.toggle('paused',v);pb.setAttribute('aria-label',v?'Play the recap':'Pause the recap');t0=performance.now()-(parseFloat(bars[i].style.getPropertyValue('--p'))||0)*DUR};
    setP(paused);pb.addEventListener('click',()=>setP(!paused));
    st.addEventListener('pointerdown',()=>{held=true});addEventListener('pointerup',()=>{if(held){held=false;t0=performance.now()-(parseFloat(bars[i].style.getPropertyValue('--p'))||0)*DUR}});
    st.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))held=true});st.addEventListener('focusout',()=>{held=false});
    tick.push(now=>{if(!vis(st)||paused||held){if(!paused&&!held)t0=now-(parseFloat(bars[i].style.getPropertyValue('--p'))||0)*DUR;return}
      const f=Math.min(1,(now-t0)/DUR);bars[i].style.setProperty('--p',f.toFixed(3));if(f>=1)go(i+1)});
  }

  /* ===================== build your pool: pick it, see the year, save it into the waitlist ===================== */
  {
    const P={dinners:['Friday dinners',6,40,'week'],rent:['Apt 4B',4,600,'month'],team:['IM soccer',11,130,'once'],trip:['Summer trip',5,150,'once'],chapter:['Chapter house',24,100,'month'],lunch:['Lunch club',5,75,'week']};
    const $=id=>document.getElementById(id),card=$('bd-card'),amt=$('bd-amt'),amtO=$('bd-amt-o'),nO=$('bd-n');
    const fors=[...$('bd-for').querySelectorAll('button')],cads=[...$('bd-cad').querySelectorAll('button')],styles=[...$('bd-style').querySelectorAll('button')];
    const S={p:'dinners',name:'Friday dinners',n:6,a:40,c:'week',s:'pink'};
    const money=v=>'$'+Math.round(v).toLocaleString('en-US');
    styles.forEach(b=>{b.style.backgroundImage=`url(assets/cards/${b.dataset.s}.webp)`});
    const per={week:'every week',month:'every month',once:'all at once'},yearly={week:52,month:12,once:1};
    function draw(){
      fors.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===S.p)));cads.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===S.c)));styles.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===S.s)));
      nO.textContent=S.n;amt.value=S.a;amtO.textContent=money(S.a);$('bd-name').textContent=S.name;
      card.dataset.s=S.s;card.style.backgroundImage=`url(assets/cards/${S.s}.webp)`;
      const total=S.n*S.a,year=total*yearly[S.c],front=total-S.a;
      $('bd-total').textContent=money(total);$('bd-per').textContent=`${per[S.c]}, from ${S.n} of you`;
      $('bd-year').innerHTML=S.c==='once'?`One pool, one card, and <b class="tab">${money(total)}</b> ready before anyone books a thing.`:`That’s <b class="tab">${money(year)}</b> your group spends together in a year.`;
      $('bd-front').innerHTML=`Without a pool, one of you fronts <b class="tab">${money(front)}</b>${S.c==='once'?'':' '+per[S.c]} and waits to be paid back.`;
    }
    fors.forEach(b=>b.addEventListener('click',()=>{const d=P[b.dataset.p];Object.assign(S,{p:b.dataset.p,name:d[0],n:d[1],a:d[2],c:d[3]});draw()}));
    cads.forEach(b=>b.addEventListener('click',()=>{S.c=b.dataset.c;draw()}));
    styles.forEach(b=>b.addEventListener('click',()=>{S.s=b.dataset.s;draw()}));
    $('bd-minus').addEventListener('click',()=>{S.n=Math.max(2,S.n-1);draw()});$('bd-plus').addEventListener('click',()=>{S.n=Math.min(40,S.n+1);draw()});
    amt.addEventListener('input',()=>{S.a=+amt.value;draw()});
    /* saving carries the pool into the waitlist: its name fills the group field */
    $('bd-save').addEventListener('click',()=>{const g=$('wl-group');g.value=S.name;window.poolDraft={...S};$('join').scrollIntoView({behavior:reduce?'auto':'smooth'});$('wl-name').focus({preventScroll:true})});
    draw();
  }

  /* ===================== waitlist ===================== */
  {
    const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    document.querySelectorAll('form[data-hero]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=f.querySelector('input').value.trim(),n=f.nextElementSibling;
      if(!okEmail(v)){n.textContent='That email looks off. Check it and try again.';f.querySelector('input').focus();return}
      n.textContent='';document.getElementById('wl-email').value=v;document.getElementById('join').scrollIntoView({behavior:reduce?'auto':'smooth'})}));
    const wl=document.getElementById('wl'),note=document.getElementById('wl-note'),box=document.getElementById('wl-link'),out=document.getElementById('wl-out');
    wl.addEventListener('submit',e=>{e.preventDefault();box.hidden=true;const nm=document.getElementById('wl-name'),em=document.getElementById('wl-email');
      [nm,em].forEach(x=>x.removeAttribute('aria-invalid'));
      if(!nm.value.trim()){nm.setAttribute('aria-invalid','true');note.textContent='Add your name so your friends know it’s you.';nm.focus();return}
      if(!okEmail(em.value.trim())){em.setAttribute('aria-invalid','true');note.textContent='That email looks off. Check it and try again.';em.focus();return}
      const groupN=document.getElementById('wl-group').value.trim()||nm.value.trim().split(' ')[0]+' group';
      const slug=groupN.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+/,'').replace(/-+$/,'');const cut=slug.length>28?slug.slice(0,28).replace(/-[^-]*$/,''):slug,link=(cut||slug.slice(0,28))||'my-group';
      out.textContent='poolapp.co/g/'+link;document.getElementById('wl-gname').textContent=groupN;box.hidden=false;
      /* a pool built above sets how many seats the group card shows */
      const d=window.poolDraft,size=d?d.n:5,shown=Math.min(size,8),sl=box.querySelector('.gj-slots');
      sl.innerHTML='<li class="me"><span class="av you" aria-hidden="true">You</span></li>'+'<li></li>'.repeat(shown-1)+(size>shown?`<li class="more">+${size-shown}</li>`:'');
      document.getElementById('wl-count').textContent=`1 of ${size} here`;
      note.textContent='You’re on the list. Send your friends this link so you get in together. (Prototype: nothing was sent.)'});
    document.getElementById('wl-copy').addEventListener('click',e=>{const t='https://'+out.textContent,b=e.currentTarget;
      const done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy link',1600)};
      if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>getSelection().selectAllChildren(out));else getSelection().selectAllChildren(out)});
  }

  /* ===================== entrances (one per section part, once) ===================== */
  {
    const rv=[...document.querySelectorAll('.rv')];
    if(reduce||!('IntersectionObserver' in window))rv.forEach(el=>el.classList.add('in'));
    else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));el.style.transitionDelay=Math.min(4,sib.indexOf(el))*80+'ms';el.classList.add('in');io.unobserve(el)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(el=>io.observe(el))}
    document.querySelectorAll('.how .bar i').forEach(bar=>{if(reduce)return;bar.style.setProperty('--w','0%');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){bar.style.setProperty('--w','100%');o.disconnect()}}),{threshold:.5}).observe(bar)});
  }


  function frame(now){tick.forEach(f=>f(now));requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();
