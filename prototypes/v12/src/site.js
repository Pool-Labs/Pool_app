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
    /* colour: pink, navy, pink and navy blocks, white, off-white, and three after apps people know */
    const pls=[...document.querySelectorAll('#rbar [data-pal]')],pk='pool-v12-pal';
    const FLOW=['aurora','fade','dots','grid','shapes','glass'],ALT=['blocks','cashapp','robinhood','instagram'];  /* background designs where the page is one continuous ground */
    let pv='pink',bg='blend';
    const mode=()=>{const flow=FLOW.includes(bg);D.toggleAttribute('data-flow',flow);D.toggleAttribute('data-every',ALT.includes(pv)&&!flow);D.toggleAttribute('data-navyalt',ALT.includes(pv)&&!flow);if(bg==='shapes')shapes()};
    const setP=v=>{pv=v;if(v==='pink')delete D.dataset.pal;else D.dataset.pal=v;mode();pls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pal===v)));put(pk,v)};
    const bs=[...document.querySelectorAll('#rbar [data-bgopt]')],bk='pool-v12-bg';
    const setBg=v=>{bg=v;if(v==='drips')delete D.dataset.bg;else D.dataset.bg=v;mode();bs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bgopt===v)));put(bk,v)};
    /* shapes: soft stickers down both margins of the whole page, drawn once in the palette's accents */
    let shaped=false;function shapes(){if(shaped)return;shaped=true;const pb=document.getElementById('pagebg'),H=document.body.scrollHeight,mob=innerWidth<760,
      SH=['<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="currentColor"/></svg>','<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
        '<svg viewBox="0 0 20 10"><rect width="20" height="10" rx="5" fill="currentColor"/></svg>','<svg viewBox="0 0 10 10"><path d="M5 0l1.5 3.3L10 3.8 7.4 6.1 8.1 9.6 5 7.8 1.9 9.6l.7-3.5L0 3.8l3.5-.5z" fill="currentColor"/></svg>',
        '<svg viewBox="0 0 24 10"><path d="M1 5c2.5-4 5-4 7.3 0s4.8 4 7.4 0 4.8-4 7.3 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>','<svg viewBox="0 0 10 10"><rect x="1" y="1" width="8" height="8" rx="2.6" fill="currentColor"/></svg>'],
      C=['var(--strong)','var(--c3)','var(--c4)','var(--field)'];let h='';
      for(let y=180,i=0;y<H-120;y+=mob?170:150,i++){const left=i%2===0,x=left?(mob?-2+Math.random()*10:1+Math.random()*9):(mob?84+Math.random()*12:88+Math.random()*9),s=(mob?26:40)+Math.random()*(mob?26:52);
        h+=`<i class="shp" style="left:${x.toFixed(1)}%;top:${Math.round(y+Math.random()*90)}px;--s:${Math.round(s)}px;--c:${C[i%4]};--r:${Math.round(Math.random()*90-45)}deg;--t:${(4+Math.random()*4).toFixed(1)}s;--l:-${(Math.random()*6).toFixed(1)}s">${SH[(i*7+Math.floor(Math.random()*3))%SH.length]}</i>`}
      pb.insertAdjacentHTML('beforeend',h)}
    let p0=get(pk);if(!pls.some(b=>b.dataset.pal===p0))p0='pink';let b0=get(bk);if(!bs.some(b=>b.dataset.bgopt===b0))b0='blend';
    bg=b0;setP(p0);setBg(b0);pls.forEach(b=>b.addEventListener('click',()=>setP(b.dataset.pal)));bs.forEach(b=>b.addEventListener('click',()=>setBg(b.dataset.bgopt)));
    const dp=document.getElementById('dpick'),dk='pool-v12-drippy',R=window.DRIPPY;
    dp.innerHTML=R.list.map(c=>`<button type="button" data-dk="${c.k}" aria-label="${c.name}" title="${c.name}">${R.svg(c.k)}</button>`).join('');
    const setD=k=>{D.dataset.drippy=k;document.querySelectorAll('.dchar').forEach(el=>{el.innerHTML=R.svg(k,el.dataset.label||'')});dp.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dk===k)));put(dk,k)};
    let d=get(dk);if(!R.list.some(c=>c.k===d))d='A';setD(d);dp.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setD(b.dataset.dk)});
    /* hero headline: the approved line, plus three from the research to compare in place */
    const hb=[...document.querySelectorAll('#rbar [data-head]')],h1=document.getElementById('hero-h'),hk='pool-v12-head',H=hb.map(b=>b.textContent);
    const setH=i=>{h1.innerHTML=H[i].replace(/\. (?=\S)/,'.<br>');h1.classList.toggle('long',H[i].length>20);hb.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));put(hk,String(i))};
    let hi=parseInt(get(hk),10);if(!(hi>=0&&hi<H.length))hi=0;setH(hi);hb.forEach((b,j)=>b.addEventListener('click',()=>setH(j)));
  }

  /* ---------- prototype font: Fraunces for the headline with Titan One elsewhere (the founder's pick), or one face throughout ---------- */
  {
    const fb=[...document.querySelectorAll('#rbar [data-font]')],fk='pool-v12-font';let f0='mix';try{f0=localStorage.getItem(fk)||'mix'}catch(e){}
    const setF=v=>{if(v==='mix')delete D.dataset.font;else D.dataset.font=v;fb.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.font===v)));try{localStorage.setItem(fk,v)}catch(e){}};
    if(!fb.some(b=>b.dataset.font===f0))f0='mix';setF(f0);fb.forEach(b=>b.addEventListener('click',()=>setF(b.dataset.font)));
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
    else{const figs=[...fo.querySelectorAll('figure')],dots=[...fo.querySelectorAll('.fdots i')],tw=stg.querySelector('.twrap'),cc=document.getElementById('ccore');let fk=-2;
      /* scrolling moves smoothly from the headline to the first hangout: the headline lifts and fades, the tunnel blurs back,
         and Apt 4B's grocery run fades up, all following the scroll (a: 0 to 1), before the hangouts take turns */
      const A0=.1,A1=.34,ease=t=>t*t*(3-2*t);
      upd=s=>{const a=ease(clamp((s-A0)/(A1-A0))),f0=ease(clamp((a-.45)/.55));
        cc.style.opacity=(1-ease(clamp(a*2.1))).toFixed(3);cc.style.transform=`translateZ(1px) translateY(${(-a*28).toFixed(1)}px)`;cc.style.visibility=a>.98?'hidden':'';
        tw.style.filter=a>0?`blur(${(a*16).toFixed(1)}px)`:'';tw.style.opacity=(1-.88*a).toFixed(3);
        const k=s<A1?(a>.45?0:-1):Math.min(3,Math.floor((s-A1)/(1-A1)*4));sec.classList.toggle("focusing",a>.45);
        figs[0].style.opacity=s<A1?f0.toFixed(3):'';figs[0].style.transform=s<A1?`scale(${(.94+.06*f0).toFixed(3)})`:'';figs[0].classList.toggle('glide',s<A1);
        if(k!==fk){figs.forEach((f,j)=>f.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k));fk=k}}}
    const core=[...document.querySelectorAll('#ccore>*')];
    document.getElementById('ccore').addEventListener('focusin',()=>{if(sec.classList.contains('focusing'))scrollTo({top:sec.getBoundingClientRect().top+scrollY-TOP,behavior:'auto'})});
    tick.push(now=>{
      if(!vis(sec))return;
      /* phones: the ring fills the top of the screen like a tunnel you look into, and the copy sits below it */
      const W=innerWidth,H=innerHeight,mob=W<760,tab=!mob&&W<1100,cw=mob?Math.min(124,W*.31):tab?W*.22:Math.min(280,W*.19),ch=cw*.66,R=mob?Math.max(250,W*.68):tab?W*.8:Math.max(880,W*.7),gap=mob?ch*1.3:tab?Math.max(ch*1.3,H*.19):ch*1.22,s=progress(sec);upd(s);
      /* the headline, line and form stay clear: any tile whose last drawn box touches them is hidden */
      let cb=null;core.forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;cb=cb?{l:Math.min(cb.l,r.left),r:Math.max(cb.r,r.right),t:Math.min(cb.t,r.top),b:Math.max(cb.b,r.bottom)}:{l:r.left,r:r.right,t:r.top,b:r.bottom}});
      const hit=tc.map(c=>{if(!cb)return false;const r=c.el.getBoundingClientRect();return r.right>cb.l-14&&r.left<cb.r+14&&r.bottom>cb.t-14&&r.top<cb.b+14});
      ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');
      /* each photo carries its own perspective, so iPhone Safari can't flatten the tunnel. The vanishing point stays at the
         middle of the stage: oy moves it there from the ring's centre (the ring sits higher on phones). */
      const P=mob?440:720,oy=ring.parentNode.clientHeight/2-ring.offsetTop,pv=`translateY(${oy}px) perspective(${P}px) translateY(${-oy}px)`;
      const th=s*160+(reduce?0:now/1000*2);
      tc.forEach((c,i)=>{const a=(c.a+th)%360,y=(c.r-2)*gap,da=Math.abs(((a+540)%360)-180),o=(!mob&&!tab&&Math.abs(c.r-2)<=1&&da<(c.r===2?60:34))||(tab&&c.r===2&&da<60)||hit[i]?.04:1;  /* tablets spread the rows taller, so only real overlaps hide */
        c.da=da;c.o=o;if(da>(mob?28:70)&&c.el.classList.contains('lit'))c.el.classList.remove('lit');c.el.style.transform=`${pv} translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;c.el.style.opacity=o;c.el.style.pointerEvents=o<.5?'none':'auto';c.el.style.visibility=o<.5?'hidden':'visible'});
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
    const box=document.getElementById('spin'),cards=[...box.querySelectorAll('.sc')],cap=document.getElementById('spincap');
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

  /* ===================== moving grounds: the liquid edges and the ripples only move where you're looking ===================== */
  {
    const fxs=[...document.querySelectorAll('.fx,.dedge')],on=new Set();
    if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)on.add(e.target);else on.delete(e.target);e.target.classList.toggle('run',e.isIntersecting)}),{rootMargin:'80px 0px'});fxs.forEach(f=>io.observe(f))}
    else fxs.forEach(f=>f.classList.add('run'));
    function ripple(fx){const r=document.createElement('i');r.className='wrip';r.style.left=(6+Math.random()*88)+'%';r.style.top=(12+Math.random()*76)+'%';fx.appendChild(r);r.addEventListener('animationend',()=>r.remove())}
    let last=0;
    tick.push(now=>{if(reduce||now-last<650)return;last=now;if(D.dataset.bg!=='ripples')return;
      on.forEach(fx=>{if(fx.classList.contains('fx')&&Math.random()<.75)ripple(fx)})});
  }

  /* ===================== live drips: each section edge is a small canvas drawn every frame. As the edge comes up the screen
     (a swipe or a scroll), its drips stretch, swell at the tip and thin at the neck, right to the point of falling, then
     settle there and stay. A quick swipe stretches them a little further for a moment, like liquid with weight. Nothing
     falls. The SVG edge stays as the no-script picture. ===================== */
  {
    const edges=[...document.querySelectorAll('.dedge')];
    if(edges.length&&'IntersectionObserver' in window){
      D.classList.add('livedrips');
      const R=(a,b)=>a+Math.random()*(b-a);let sv=0,sp=0,ly=scrollY;
      addEventListener('scroll',()=>{const y=scrollY;sv=Math.min(80,sv*.55+Math.abs(y-ly)*.45);sp+=y-ly;ly=y},{passive:true});
      const E=edges.map(dg=>{const host=dg.parentNode,cv=document.createElement('canvas');cv.className='dcan';cv.setAttribute('aria-hidden','true');dg.after(cv);
        return{dg,host,cv,cx:cv.getContext('2d'),on:false,w:0,h:0,dpr:1,fill:'#FFC9E3',shown:false,f:0,hold:reduce?1:0,drips:[]}});
      const BASE=16;
      const seed=e=>{const mob=innerWidth<760,n=Math.max(4,Math.round(e.w/(mob?74:112)));e.drips=[];
        for(let i=0;i<n;i++){const long=Math.random()<.3;e.drips.push({x:(i+R(.22,.78))/n*e.w,w:mob?R(6.5,10):R(9,14),L0:R(9,16),Lm:(mob?R(30,58):R(44,84))*(long?1.35:1),L:12,v:0,ph:R(0,6.3),k:R(.85,1.15)})}};
      const size=e=>{const mob=innerWidth<760,W=e.host.clientWidth,H=D.dataset.bg==='waves'?(mob?80:110):(mob?118:156),dpr=Math.min(2,devicePixelRatio||1);if(W===e.w&&H===e.h)return;
        e.w=W;e.h=H;e.dpr=dpr;e.cv.width=Math.round(W*dpr);e.cv.height=Math.round(H*dpr);e.cv.style.height=H+'px';seed(e)};
      const io=new IntersectionObserver(es=>es.forEach(x=>{const e=E.find(q=>q.host===x.target);if(e)e.on=x.isIntersecting}),{rootMargin:'80px 0px'});E.forEach(e=>io.observe(e.host));
      addEventListener('resize',()=>E.forEach(e=>{e.w=0}));
      function drip(c,x,w,L,k){  /* one smooth outline: an inward fillet off the edge, a slim neck that thins as it gets heavy, a teardrop bead at the tip */
        const rb=w*(1.15+.42*k),neck=w*(.72-.28*k*k),fl=w*2.5,cy=Math.max(BASE+1,L-rb),N=18;
        const hw=y=>{const d=y-BASE,a=neck+(fl-neck)*Math.exp(-Math.max(-9,d)/(w*.8)),q=(cy-y)/(rb*1.9),bb=q<1?rb*Math.sqrt(1-q*q):0;return Math.pow(a*a*a*a+bb*bb*bb*bb,.25)};
        const Y0=BASE-7;c.beginPath();c.moveTo(x-hw(Y0),Y0-6);
        for(let i=0;i<=N;i++){const y=Y0+(cy-Y0)*i/N;c.lineTo(x-hw(y),y)}
        c.arc(x,cy,hw(cy),Math.PI,0,true);
        for(let i=N;i>=0;i--){const y=Y0+(cy-Y0)*i/N;c.lineTo(x+hw(y),y)}
        c.lineTo(x+hw(Y0),Y0-6);c.closePath();c.fill()}
      let lt=performance.now();
      tick.push(now=>{const dt=Math.min(.05,(now-lt)/1000);lt=now;const t=now/1000,H0=innerHeight,swipe=reduce?0:Math.min(1,sv/40);sv*=.9;
        E.forEach(e=>{if(!e.on)return;
          if(e.f++%30===0){const ds=getComputedStyle(e.dg);e.shown=ds.display!=='none';e.fill=getComputedStyle(e.host).getPropertyValue('--prev').trim()||e.fill;e.cv.style.display=e.shown?'block':'none'}
          if(!e.shown)return;size(e);
          /* how far this edge has come up the screen; the drips keep the furthest they have reached */
          const top=e.host.getBoundingClientRect().top;e.hold=Math.max(e.hold,clamp((H0-top)/(H0*.7)));
          const c=e.cx,W=e.w;c.setTransform(e.dpr,0,0,e.dpr,0,0);c.clearRect(0,0,W,e.h);c.fillStyle=e.fill;
          if(D.dataset.bg!=='waves'){c.beginPath();c.moveTo(0,-4);for(let x=0;x<=W+24;x+=24)c.lineTo(x,BASE+(reduce?0:Math.sin(x*.008+t*.6)*2+Math.sin(x*.021-t*.4)*1.2));c.lineTo(W+24,-4);c.closePath();c.fill()}  /* the drips' base band; the waves draw their own edge */
          else{  /* waves: long, even swells with rounded crests and flat troughs (a Stokes wave), drawn as smooth curves.
               Three layers, fainter with distance, roll at different speeds; they roll on with the scroll and swell on a quick swipe */
            const mob=W<760,A=(mob?8:12)*(1+swipe*.8),y0=mob?20:28,ph=(reduce?0:t*.7)+sp*.004;
            const lay=(lam,amp,base,sp2,off,al)=>{const k=2*Math.PI/lam,pts=[];
              for(let x=-24;x<=W+48;x+=24){const th=x*k+ph*sp2+off,g=1+.18*Math.sin(x*.0021+off);pts.push([x,base+amp*g*(Math.cos(th)+.07*Math.cos(2*th))])}
              c.globalAlpha=al;c.beginPath();c.moveTo(-24,-4);c.lineTo(pts[0][0],pts[0][1]);
              for(let i=1;i<pts.length-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;c.quadraticCurveTo(pts[i][0],pts[i][1],mx,my)}
              c.lineTo(W+48,-4);c.closePath();c.fill()};
            lay(mob?300:440,A*.8,y0+A*1.5,.6,2.4,.18);lay(mob?250:360,A*.9,y0+A*.8,.85,1.1,.28);lay(mob?330:500,A,y0,1,0,1);c.globalAlpha=1;return}
          const hk=e.hold*e.hold*(3-2*e.hold);
          e.drips.forEach(d=>{
            /* target: the held length, a breath of movement, and a short extra stretch while a swipe is moving */
            const T=d.L0+(d.Lm-d.L0)*hk*d.k+(reduce?0:Math.sin(t*1.1+d.ph)*1.1*hk+swipe*12*hk);
            if(reduce){d.L=T}else{d.v+=((T-d.L)*26-d.v*6.2)*dt;d.L+=d.v*dt}
            drip(c,d.x,d.w,d.L,clamp((d.L-d.L0)/(d.Lm*1.15-d.L0)))});
        });
      });
    }
  }

  /* ===================== the nav takes the ink of the section under it, so it reads on every hero and colourway ===================== */
  {
    const nav=document.getElementById('nav'),secs=[...document.querySelectorAll('main>section')];let f=0,tops=[],inks=[],cur='';
    tick.push(()=>{if(f++%30===0){tops=secs.map(x=>x.getBoundingClientRect().top+scrollY);inks=secs.map(x=>{const cs=getComputedStyle(x);return[cs.getPropertyValue('--ink').trim(),cs.getPropertyValue('--on-ink').trim()]})}
      const y=scrollY+40;let k=-1;for(let i=0;i<tops.length;i++)if(tops[i]<=y)k=i;const open=nav.classList.contains('open')||nav.classList.contains('copen'),v=k<0||open?'':inks[k].join('|');
      if(v!==cur){cur=v;if(v){nav.style.setProperty('--ink',inks[k][0]);nav.style.setProperty('--on-ink',inks[k][1])}else{nav.style.removeProperty('--ink');nav.style.removeProperty('--on-ink')}}});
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
