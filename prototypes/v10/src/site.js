(()=>{
  const D=document.documentElement,V=D.dataset.v;D.classList.remove('no-js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P=n=>`assets/photos/${n}.webp`;
  const face=n=>`<img class="av" src="assets/faces/${n}.jpg" alt="">`;
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const card=o=>`<div class="pc${o.v?' v':''}${o.c?' '+o.c:''}"><span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt=""><span class="who"><b>${o.n}</b><small>Virtual •••• ${o.no||'4417'}</small></span>${o.f?`<span class="stack">${o.f.map(face).join('')}</span>`:''}</div>`;

  /* pinned stages sit under the review bar and the site nav */
  let TOP=108;const measure=()=>{const cs=getComputedStyle(D);TOP=parseFloat(cs.getPropertyValue('--barh'))+parseFloat(cs.getPropertyValue('--navh'))};measure();addEventListener('resize',measure);
  const progress=el=>{const r=el.getBoundingClientRect(),span=el.offsetHeight-(innerHeight-TOP);return span>0?clamp((TOP-r.top)/span):0};
  const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const tick=[];let mx=0,my=0,tx=0,ty=0,vel=0,fv=0,lastY=scrollY;
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  addEventListener('scroll',()=>{vel+=Math.abs(scrollY-lastY);lastY=scrollY},{passive:true});

  /* ---------- review bar: font switch (kept per version, per viewer) ---------- */
  {
    const fk='pool-v10-font-'+V;
    try{const f=localStorage.getItem(fk);if(f&&/^(bubble|modak|titan|seventies|bagel)$/.test(f))D.dataset.font=f}catch(e){}
    const fb=[...document.querySelectorAll('.rbar [data-font]')],fsel=document.querySelector('.rbar .fsel');
    const mark=()=>{fb.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.font===D.dataset.font)));fsel.value=D.dataset.font};mark();
    const set=f=>{D.dataset.font=f;mark();try{localStorage.setItem(fk,f)}catch(e){}};
    fb.forEach(b=>b.addEventListener('click',()=>set(b.dataset.font)));fsel.addEventListener('change',()=>set(fsel.value));
  }

  /* ---------- the hangout cards that come forward one at a time (kept from version B) ---------- */
  const FOC=[['groceries',"Apt 4B's Sunday grocery run, paid from the pool"],['jeep-snow','Tahoe weekend. Everyone chipped in before the drive'],['birthday-hats',"Nia's 21st. The cake came out of the pool"],['pickleball-crew','Sunday pickleball. Courts covered by the club pool']];
  function focus(sec,start){
    const fo=sec.querySelector('.focus');
    fo.innerHTML=FOC.map(([p,c])=>`<figure><figcaption>${c}</figcaption><img src="${P(p)}" alt="" loading="lazy"></figure>`).join('');
    if(reduce){fo.classList.add('static');fo.setAttribute('aria-label','Hangouts paid from a pool');sec.after(fo);return()=>{}}
    const figs=[...fo.children];let fk=-1;
    return s=>{const on=s>start,k=on?Math.min(FOC.length-1,Math.floor((s-start)/(1-start)*FOC.length)):-1;sec.classList.toggle('focusing',on);if(k!==fk){figs.forEach((f,j)=>f.classList.toggle('on',j===k));fk=k}};
  }

//#A
  /* ===================== A · Spiral (Grail): hangouts and Pool cards on a turning helix ===================== */
  {
    const sec=document.getElementById('hero'),stage=document.getElementById('astage'),helix=document.getElementById('helix');
    const photos=['friends-couch','cafe-pizza','road-trip','pickleball-crew','game-day','jeep-snow','birthday-hats','concert-heart','campus-selfie','beach-cheer','cooking-crew','board-game','surf-trip','movie-couch'];
    const cards=[{n:'Apt 4B',f:['jordan','ari','lena']},{n:"Nia's 21st",c:'pink',f:['nia','mia','liv']},{n:'Tahoe trip',c:'yellow',f:['dev','kai','theo']},{n:'Pickleball',c:'green',f:['rin','dev','leo']},{n:'Dorm 3C',c:'white',f:['ari','jordan','lena']},{n:'Spring break',c:'pink',f:['mia','leo','jaylen']},{n:'Game day',c:'yellow',f:['rin','dev','lena']}];
    const items=[];let pi=0,ci=0;for(let i=0;i<40;i++)items.push(i%3===2?{c:cards[ci++%cards.length]}:{p:photos[pi++%photos.length]});
    helix.innerHTML=items.map(it=>it.p?`<div class="hx"><div class="f"><img src="${P(it.p)}" alt=""></div><div class="k"><img src="${P(it.p)}" alt=""></div></div>`:`<div class="hx card"><div class="f">${card({...it.c,v:1})}</div><div class="k">${card({...it.c,v:1})}</div></div>`).join('');
    const els=[...helix.children];els.forEach(el=>el._f=[...el.children]);
    const N=els.length,step=360/8,upd=focus(sec,.26);let rot=0,boost=0;
    tick.push((now,dt)=>{
      if(!vis(sec))return;
      const p=progress(sec),W=stage.clientWidth,H=stage.clientHeight,mob=W<760;upd(p);
      const cw=mob?clamp(W*.21,72,96):clamp(W*.09,120,160),ch=cw*1.333,R=mob?W*.36:clamp(W*.37,280,580),dy=ch*.165;
      helix.style.setProperty('--cw',cw+'px');
      boost=boost*.9+Math.min(fv,120)*.004;rot+=reduce?0:dt*.009+boost;
      const rise=Math.min(p,.26)/.26*H*.3,oy=(mob?.2:.14)*H,ceil=-H*(mob?.02:.06);
      helix.style.transform=`rotateX(${-7-my*4}deg) rotateY(${mx*7}deg)`;
      els.forEach((el,i)=>{
        const a=i*step+rot,y=(i-N/2)*dy+oy-rise,n=((a%360)+540)%360-180,away=Math.abs(n)>90;
        const off=y<-H*.75||y>H*.75;el.style.visibility=off?'hidden':'visible';if(off)return;
        el._f[0].classList.toggle('hid',away);el._f[1].classList.toggle('hid',!away);
        const fade=clamp((y-ceil)/(H*.12));el._f.forEach(x=>x.style.opacity=fade);
        el.style.transform=`rotateY(${a}deg) translateZ(${R}px) translateY(${y}px)`;
      });
    });
  }
//#/A

//#C
  /* ===================== C · Tunnel: you stand inside a tunnel of hangouts ===================== */
  {
    const ph=[['groceries','Apt 4B'],['cafe-pizza','Pizza Friday'],['jeep-snow','Tahoe trip'],['concert-heart','Front row'],['friends-couch','The group chat'],['pickleball-crew','Pickleball club'],['campus-selfie','Study group'],['birthday-hats',"Nia's 21st"],['cooking-crew','Pasta night'],['surf-trip','Surf trip'],['frat-house','Sigma house'],['game-day','Game day'],['movie-couch','Movie night'],['board-game','Game night'],['tailgate','Tailgate'],['party-lights','House party'],['car-friends','Late night'],['road-trip','Road trip'],['campus-jump','Snow day'],['birthday-couch','Surprise party'],['picnic-selfie','Picnic'],['concert-crowd','Festival'],['seawall','Coast run'],['cooking-duo','Roomie dinner']];
    const rows=5,per=13,ring=document.getElementById('ring'),stg=document.getElementById('tstage'),sec=document.getElementById('hero'),tc=[];
    for(let r=0;r<rows;r++)for(let k=0;k<per;k++){const [p,l]=ph[(r*7+k*5)%ph.length],el=document.createElement('div');el.className='tc';el.innerHTML=`<img src="${P(p)}" alt="" loading="lazy"><span>${l} · pooled with Pool</span>`;ring.appendChild(el);tc.push({el,r,a:k*360/per+(r%2?360/per/2:0)})}
    let lit=0;setInterval(()=>{if(reduce||!vis(sec))return;tc[lit].el.classList.remove('lit');const ok=tc.map((c,i)=>i).filter(i=>tc[i].da<(innerWidth<760?20:55)&&tc[i].o===1);if(!ok.length)return;lit=ok[Math.floor(Math.random()*ok.length)];tc[lit].el.classList.add('lit')},1800);
    const upd=focus(sec,.26);
    tick.push(now=>{
      if(!vis(sec))return;
      const W=innerWidth,mob=W<760,cw=mob?150:Math.min(280,W*.19),ch=cw*.66,R=mob?460:Math.max(880,W*.7),gap=ch*1.22,s=progress(sec);upd(s);
      stg.style.setProperty('--persp',(mob?380:720)+'px');ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');
      const th=s*160+(reduce?0:now/1000*2);
      tc.forEach(c=>{const a=(c.a+th)%360,y=(c.r-2)*gap,da=Math.abs(((a+540)%360)-180),o=(Math.abs(c.r-2)<=1&&da<(c.r===2?(mob?80:60):(mob?60:34)))?.04:1;
        c.da=da;c.o=o;c.el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;c.el.style.opacity=o;c.el.style.pointerEvents=o<.5?'none':'auto';c.el.style.visibility=o<.5?'hidden':'visible'});
    });
  }
//#/C

  /* ===================== the logo journey (Hungry Tiger) =====================
     The scroll position picks a pose for the 3D pool (place, size, turn); gl.js renders it with three.js.
     If WebGL can't start, the flat logo image takes the same path instead. */
  {
    const sec=document.getElementById('journey'),stage=document.getElementById('jstage'),fb=document.getElementById('jfb');
    const beats=[...stage.querySelectorAll('.beat')];
    beats.forEach(b=>{const h=b.querySelector('h2'),t=h.textContent;h.setAttribute('aria-label',t);
      h.innerHTML=t.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');b._ch=[...h.querySelectorAll('.ch')]});
    const KD=[[0,{x:.27,y:-.04,s:.86,rx:.35,ry:-.9,rz:-.22}],[.1,{x:.25,y:.05,s:1,rx:.22,ry:.2,rz:-.08}],[.33,{x:.25,y:.04,s:1,rx:.12,ry:1.1,rz:-.04}],[.43,{x:-.24,y:.06,s:1,rx:-.28,ry:3.7,rz:.2}],[.64,{x:-.25,y:.04,s:1,rx:.1,ry:4.6,rz:.08}],[.73,{x:0,y:.21,s:.84,rx:.55,ry:6.6,rz:0}],[.9,{x:0,y:.2,s:.86,rx:.45,ry:7.4,rz:-.04}],[1,{x:.06,y:1.2,s:.55,rx:1.4,ry:9.4,rz:.6}]];
    const KM=[[0,{x:.1,y:.12,s:.86,rx:.35,ry:-.9,rz:-.2}],[.1,{x:.1,y:.22,s:1,rx:.22,ry:.2,rz:-.08}],[.33,{x:.1,y:.21,s:1,rx:.12,ry:1.1,rz:-.04}],[.43,{x:-.1,y:.23,s:1,rx:-.28,ry:3.7,rz:.2}],[.64,{x:-.1,y:.22,s:1,rx:.1,ry:4.6,rz:.08}],[.73,{x:0,y:.24,s:.94,rx:.55,ry:6.6,rz:0}],[.9,{x:0,y:.23,s:.94,rx:.45,ry:7.4,rz:-.04}],[1,{x:.05,y:1.2,s:.55,rx:1.4,ry:9.4,rz:.6}]];
    const WIN=[[0,.36],[.38,.67],[.69,1]],shown=beats.map(()=>-1);
    tick.push((now,dt)=>{
      if(!vis(sec))return;
      const q=progress(sec),W=stage.clientWidth,H=stage.clientHeight,mob=W<760,K=mob?KM:KD;
      let a=K[0],b=K[K.length-1],t=0;
      for(let i=0;i<K.length-1;i++){if(q<=K[i+1][0]){a=K[i];b=K[i+1];t=(q-a[0])/((b[0]-a[0])||1);break}}
      t=reduce?(t<.5?0:1):eio(clamp(t));
      const pose={};for(const k in a[1])pose[k]=lerp(a[1][k],b[1][k],t);
      if(!reduce){pose.y+=Math.sin(now/900)*.006;pose.rz+=Math.sin(now/1300)*.03;pose.ry+=mx*.5}
      if(window.POOL3D)window.POOL3D.frame(pose,q,now,mob,W,H,fv);
      else{const lw=mob?Math.min(W*.64,H*.36):Math.min(H*.52,W*.32);fb.style.setProperty('--lw',lw+'px');
        fb.style.transform=`translate(${pose.x*W}px,${pose.y*H}px) rotate(${pose.rz*57}deg) rotateY(${Math.sin(pose.ry)*22}deg) scale(${pose.s})`}
      beats.forEach((el,i)=>{const [s0,s1]=WIN[i],u=(q-s0)/(s1-s0),inn=i===0?1:clamp(u/.14),out=i===beats.length-1?1:clamp((1-u)/.12),o=Math.min(inn,out);
        el.style.opacity=o;el.style.transform=`translateY(${(1-ease(inn))*34-(1-out)*24}px)`;el.style.visibility=o<=0?'hidden':'visible';
        const n=el._ch.length,lit=reduce?n:Math.round(clamp((u-.06)/.42)*n);
        if(lit!==shown[i]){shown[i]=lit;el._ch.forEach((c,j)=>c.classList.toggle('on',j<lit))}});
    });
  }

  /* ===================== features (Klarna "everyday money app") ===================== */
  {
    const F=[
      ['One card per crew','Every crew gets its own virtual card, ready the moment you make the pool.','cafe-pizza',''],
      ['Everyone chips in','Shares go in before the plan, so nobody fronts it and nobody chases anyone after.','beach-cheer','<div class="ov" data-ui><p class="gr"><span>Mia chipped in</span><b>+$140</b></p><p class="gr"><span>Leo chipped in</span><b>+$140</b></p><p class="gr sel"><span>8 of 8 in</span><b>$1,120</b></p></div>'],
      ['Pick who can tap','The host decides who can spend from the pool, and can change it anytime.','cooking-crew','<div class="ov" data-ui><p class="gr sel"><span>Maya can tap</span><i></i></p><p class="gr sel"><span>Rin can tap</span><i></i></p><p class="gr"><span>Liv, view only</span><i></i></p></div>'],
      ['See every dollar','Every chip-in and every spend shows up for the whole crew, live.','surf-trip','<div class="ov" data-ui><p class="gr"><span>Gas · Leo</span><b>−$48.20</b></p><p class="gr"><span>Board rental · Mia</span><b>−$120.00</b></p><p class="gr sel"><span>Left in the pool</span><b>$511.80</b></p></div>'],
      ['Droplets for your crew','Chip in on time and keep streaks to collect droplets and climb the campus board. Droplets have no cash value.','campus-selfie','<div class="ov" data-ui><p class="gr"><span>6-week streak</span><b>+25</b></p><p class="gr sel"><span>Crew droplets</span><b>2,960</b></p></div>'],
    ];
    const imgs=document.getElementById('imgs'),feat=document.getElementById('feat');
    imgs.innerHTML=F.map((f,i)=>`<div class="im${i?'':' on'}"><img src="${P(f[2])}" alt="" loading="lazy">${f[3]}</div>`).join('');
    feat.innerHTML=F.map((f,i)=>`<button type="button" aria-pressed="${i===0}">${f[0]}</button><p class="desc"${i?' hidden':''}>${f[1]}</p>`).join('');
    const ims=[...imgs.children],bs=[...feat.querySelectorAll('button')],ds=[...feat.querySelectorAll('.desc')];let fi=0,ft=null;
    const setF=i=>{if(i===fi)return;ims.forEach((m,j)=>{m.classList.toggle('on',j===i);m.classList.toggle('was',j===fi)});fi=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));ds.forEach((d,j)=>d.hidden=j!==i);setTimeout(()=>ims.forEach((m,j)=>{if(j!==fi)m.classList.remove('was')}),820)};
    bs.forEach((b,i)=>b.addEventListener('click',()=>{setF(i);clearInterval(ft);ft=null}));
    if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{clearInterval(ft);ft=null;if(e.isIntersecting)ft=setInterval(()=>setF((fi+1)%F.length),3600)}),{threshold:.4}).observe(document.getElementById('features'));
  }

  /* ===================== Drippy: tap an ask, watch the reply come in ===================== */
  {
    const S=[
      [['me','Drippy, cabin in Tahoe for 6, Jan 12 to 14, under $900 total'],['dr','Here are three that fit:<span class="opt">Pine Hollow cabin · sleeps 6<b>$840</b></span><span class="opt">Lakeview A-frame · sleeps 6<b>$890</b></span><span class="opt">Ridge loft · sleeps 5<b>$760</b></span>'],['me','Book Pine Hollow'],['dr ok','Booked and paid $840 from Ski crew. Kai and Theo haven\'t chipped in yet, so I\'ll remind them tonight.']],
      [['me','Dinner for 8 on Friday, around $40 each'],['dr','Two places have a table for 8 at 7:30:<span class="opt">Nori House · sushi<b>about $38</b></span><span class="opt">Casa Verde · tacos<b>about $42</b></span>'],['me','Nori House'],['dr ok','Booked for 7:30. Everyone\'s share is already in the pool, so the bill is covered.']],
      [['me','How are we doing for rent?'],['dr','Apt 4B has $1,800 of $2,400. Lena and Ari still need to chip in $300 each, and rent is due in 4 days.'],['me','Remind them'],['dr ok','Sent. I\'ll tell you the moment it\'s all in.']],
    ];
    const log=document.getElementById('log'),bs=[...document.querySelectorAll('.asks button')],sec=document.getElementById('drippy');let run=0,started=false;
    const play=k=>{const id=++run;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));log.innerHTML='';
      if(reduce){log.innerHTML=S[k].map(([w,t])=>`<div class="msg ${w}">${t}</div>`).join('');return}
      let i=0;const next=()=>{if(id!==run||i>=S[k].length)return;const [w,t]=S[k][i++];
        if(w.startsWith('dr')){const ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';log.appendChild(ty);setTimeout(()=>{if(id!==run)return;ty.remove();log.insertAdjacentHTML('beforeend',`<div class="msg ${w}">${t}</div>`);setTimeout(next,900)},900)}
        else{log.insertAdjacentHTML('beforeend',`<div class="msg ${w}">${t}</div>`);setTimeout(next,600)}};next()};
    bs.forEach((b,k)=>b.addEventListener('click',()=>play(k)));
    if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;play(0)}}),{threshold:.35}).observe(sec);else play(0);
  }

  /* ===================== crew rails (Klarna "brands you love") ===================== */
  {
    const crews=[['groceries','Apt 4B','Roommates · 4','$1,240 pooled',['jordan','ari','lena']],['cafe-pizza','Pizza Friday','The group chat · 6','$310 pooled',['maya','liv','nia']],['jeep-snow','Tahoe trip','Ski weekend · 5','$1,860 pooled',['dev','kai','theo']],['concert-heart','Front row','Club crew · 5','$640 pooled',['nia','liv','rin']],['pickleball-crew','Pickleball club','Sundays · 6','$96 pooled',['rin','dev','leo']],['birthday-hats',"Nia's 21st",'The group chat · 7','$420 pooled',['nia','mia','liv']],['board-game','Game night','Dorm 3C · 4','$58 pooled',['ari','jordan','lena']],
                 ['movie-couch','Movie night','Roommates · 2','$40 pooled',['maya','rin']],['surf-trip','Surf trip','Road trip · 4','$880 pooled',['leo','jaylen','mia']],['frat-house','Sigma house','Chapter · 24','$3,100 pooled',['theo','kai','dev']],['cooking-crew','Pasta night','Roommates · 3','$64 pooled',['maya','rin','liv']],['game-day','Game day','Intramural team · 12','$360 pooled',['rin','dev','lena']],['road-trip','Road trip','The group chat · 4','$520 pooled',['jaylen','leo','kai']],['friends-couch','House 12','Roommates · 8','$2,960 pooled',['mia','leo','nia']]];
    const rc=c=>`<div class="rc"><img src="${P(c[0])}" alt="" loading="lazy"><span class="badge">${c[3]}</span><div class="info"><span><b>${c[1]}</b><small>${c[2]}</small></span><span class="stack">${c[4].map(face).join('')}</span></div></div>`;
    const A=crews.slice(0,7).map(rc).join(''),B=crews.slice(7).map(rc).join('');
    document.getElementById('r1').innerHTML=A+A;document.getElementById('r2').innerHTML=B+B;document.getElementById('r2').style.setProperty('--dur','80s');
  }

  /* ===================== droplets: restyle the crew card (the live thing) ===================== */
  {
    const mk=document.getElementById('mk'),c=mk.querySelector('.pc'),name=document.getElementById('mk-name'),BAL=1240;
    const draw=()=>{const r=document.querySelector('input[name="mkc"]:checked'),col=r.value,cost=+r.dataset.cost;
      c.className='pc'+(col?' '+col:'');c.querySelector('.who b').textContent=name.value.trim()||'Your crew';
      let lk=c.querySelector('.lock');if(cost>BAL){if(!lk){lk=document.createElement('span');lk.className='lock';c.appendChild(lk)}lk.textContent=`Unlocks at ${cost.toLocaleString('en-US')} droplets`}else if(lk)lk.remove();
      c.querySelector('.stack').hidden=cost>BAL};
    mk.closest('section').addEventListener('input',draw);draw();
    if(!reduce)mk.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*16}deg) rotateX(${-y*12}deg)`});
    mk.addEventListener('pointerleave',()=>{c.style.transform=''});
  }

  /* ===================== waitlist ===================== */
  {
    const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    document.querySelectorAll('form[data-hero]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=f.querySelector('input').value.trim(),n=f.nextElementSibling;
      if(!okEmail(v)){n.textContent='That email looks off. Check it and try again.';f.querySelector('input').focus();return}
      n.textContent='';document.getElementById('wl-email').value=v;document.getElementById('join').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(()=>document.getElementById('wl-name').focus({preventScroll:true}),reduce?0:700)}));
    const wl=document.getElementById('wl'),note=document.getElementById('wl-note'),box=document.getElementById('wl-link'),out=document.getElementById('wl-out');
    wl.addEventListener('submit',e=>{e.preventDefault();const nm=document.getElementById('wl-name'),em=document.getElementById('wl-email');
      [nm,em].forEach(x=>x.removeAttribute('aria-invalid'));
      if(!nm.value.trim()){nm.setAttribute('aria-invalid','true');note.textContent='Add your name so your crew knows it\'s you.';nm.focus();return}
      if(!okEmail(em.value.trim())){em.setAttribute('aria-invalid','true');note.textContent='That email looks off. Check it and try again.';em.focus();return}
      const crew=document.getElementById('wl-crew').value.trim()||nm.value.trim().split(' ')[0]+"'s crew";
      const slug=crew.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,28)||'my-crew';
      out.textContent='poolapp.co/c/'+slug;box.hidden=false;
      note.textContent=`You're on the list. Send your crew this link so you get in together. (Prototype: nothing was sent.)`});
    document.getElementById('wl-copy').addEventListener('click',e=>{const t='https://'+out.textContent,b=e.currentTarget;
      const done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1600)};
      if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>{getSelection().selectAllChildren(out)});else getSelection().selectAllChildren(out)});
  }

  /* ===================== entrances ===================== */
  {
    const rv=[...document.querySelectorAll('.rv')];
    if(reduce||!('IntersectionObserver' in window))rv.forEach(el=>el.classList.add('in'));
    else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));el.style.transitionDelay=Math.min(4,sib.indexOf(el))*80+'ms';el.classList.add('in');io.unobserve(el)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(el=>io.observe(el))}
    document.querySelectorAll('.how .bar i').forEach(bar=>{if(reduce)return;bar.style.setProperty('--w','0%');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){bar.style.setProperty('--w','100%');o.disconnect()}}),{threshold:.5}).observe(bar)});
  }

  /* ===================== photo credits (Unsplash) ===================== */
  document.getElementById('credits').innerHTML='Photos from <a href="https://unsplash.com/?utm_source=pool_website&utm_medium=referral">Unsplash</a> by '+(window.CREDITS||[]).map(c=>`<a href="${c[1]}">${c[0]}</a>`).join(', ')+'.';

  /* ---------- frame loop ---------- */
  let last=performance.now();
  function frame(now){const dt=clamp(now-last,0,64);last=now;fv=vel;vel=0;mx=lerp(mx,tx,.06);my=lerp(my,ty,.06);tick.forEach(f=>f(now,dt));requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();
