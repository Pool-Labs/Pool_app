(()=>{
  const D=document.documentElement;D.classList.add('js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P=n=>`assets/photos/${n}.webp`;
  const face=n=>`<img class="av" src="assets/faces/${n}.jpg" alt="">`;
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const usd=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
  let TOP=104;const measure=()=>{const cs=getComputedStyle(D);TOP=parseFloat(cs.getPropertyValue('--barh'))+parseFloat(cs.getPropertyValue('--navh'))};measure();addEventListener('resize',measure);
  const progress=el=>{const r=el.getBoundingClientRect(),span=el.offsetHeight-(innerHeight-TOP);return span>0?clamp((TOP-r.top)/span):0};
  const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const tick=[];

  /* ---------- review bar: accent colour (prototype only, remembered per viewer) ---------- */
  {
    const bs=[...document.querySelectorAll('.rbar [data-accent]')],key='pool-v11-accent';
    let a='pink';try{const s=localStorage.getItem(key);if(/^(pink|lime|rainbow)$/.test(s||''))a=s}catch(e){}
    const set=v=>{a=v;if(v==='pink')delete D.dataset.accent;else D.dataset.accent=v;bs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.accent===v)));try{localStorage.setItem(key,v)}catch(e){}};
    set(a);bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.accent)));
  }

  /* ===================== hero: the tunnel, then the hangout cards ===================== */
  {
    const ph=[['groceries','Apt 4B'],['campus-walk','Coffee run'],['jeep-snow','Tahoe trip'],['park-hoops','Pickup hoops'],['lawn-laugh','Study break'],['pickleball-crew','Pickleball club'],['lecture-selfie','Econ 101 crew'],['birthday-hats','Theo’s 21st'],['couch-pizza','Movie night'],['soccer-match','IM soccer'],['park-walk','Floor 2'],['group-hike','Hike club'],['burger-night','Burger night'],['study-crew','Study group'],['pizza-duo','Pizza run'],['four-friends','The group chat'],['dorm-hall','Dorm 3C'],['hill-crew','Road trip'],['campus-jump','Snow day'],['pizza-table','Pizza Friday'],['trail-selfie','Weekend hike'],['campus-crowd','Orientation crew'],['arches-pose','Dance team'],['hike-selfie','Spring break']];
    const rows=5,per=13,ring=document.getElementById('ring'),stg=document.getElementById('tstage'),sec=document.getElementById('hero'),tc=[];
    for(let r=0;r<rows;r++)for(let k=0;k<per;k++){const [p,l]=ph[(r*7+k*5)%ph.length],el=document.createElement('div');el.className='tc';el.innerHTML=`<img src="${P(p)}" alt="" loading="lazy"><span>${l}</span>`;ring.appendChild(el);tc.push({el,r,a:k*360/per+(r%2?360/per/2:0)})}
    let lit=0;setInterval(()=>{if(reduce||!vis(sec))return;tc[lit].el.classList.remove('lit');const ok=tc.map((c,i)=>i).filter(i=>tc[i].da<(innerWidth<760?20:55)&&tc[i].o===1);if(!ok.length)return;lit=ok[Math.floor(Math.random()*ok.length)];tc[lit].el.classList.add('lit')},1800);
    const FOC=[['groceries','Apt 4B’s Sunday grocery run, paid from the pool'],['jeep-snow','Tahoe weekend. Everyone chipped in before the drive'],['birthday-hats','Theo’s 21st. The cake came out of the pool'],['pickleball-crew','Sunday pickleball, courts paid by the club pool']];
    const fo=document.getElementById('focus');
    fo.innerHTML=FOC.map(([p,c])=>`<figure><figcaption>${c}</figcaption><img src="${P(p)}" alt="" loading="lazy"></figure>`).join('')+'<p class="fdots" aria-hidden="true">'+FOC.map(()=>'<i></i>').join('')+'</p>';
    let upd=()=>{};
    if(reduce){fo.classList.add('static');fo.setAttribute('aria-label','Hangouts paid from a pool');sec.after(fo)}
    else{const figs=[...fo.querySelectorAll('figure')],dots=[...fo.querySelectorAll('.fdots i')];let fk=-1;upd=s=>{const on=s>.3,k=on?Math.min(3,Math.floor((s-.3)/.7*4)):-1;sec.classList.toggle('focusing',on);if(k!==fk){figs.forEach((f,j)=>f.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k));fk=k}}}
    const core=[...document.querySelectorAll('#ccore>*')];
    tick.push(now=>{
      if(!vis(sec))return;
      const W=innerWidth,mob=W<760,cw=mob?132:Math.min(280,W*.19),ch=cw*.66,R=mob?360:Math.max(880,W*.7),gap=ch*(mob?2.1:1.22),s=progress(sec);upd(s);
      /* the headline, line and form stay clear: any tile whose last drawn box touches them is hidden */
      let cb=null;core.forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;cb=cb?{l:Math.min(cb.l,r.left),r:Math.max(cb.r,r.right),t:Math.min(cb.t,r.top),b:Math.max(cb.b,r.bottom)}:{l:r.left,r:r.right,t:r.top,b:r.bottom}});
      const hit=tc.map(c=>{if(!cb)return false;const r=c.el.getBoundingClientRect();return r.right>cb.l-14&&r.left<cb.r+14&&r.bottom>cb.t-14&&r.top<cb.b+14});
      stg.style.setProperty('--persp',(mob?520:720)+'px');ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');
      const th=s*160+(reduce?0:now/1000*2);
      tc.forEach((c,i)=>{const a=(c.a+th)%360,y=(c.r-2)*gap,da=Math.abs(((a+540)%360)-180),o=(Math.abs(c.r-2)<=1&&da<(c.r===2?(mob?70:60):(mob?40:34)))||hit[i]?.04:1;
        c.da=da;c.o=o;if(da>(mob?28:70)&&c.el.classList.contains('lit'))c.el.classList.remove('lit');c.el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;c.el.style.opacity=o;c.el.style.pointerEvents=o<.5?'none':'auto';c.el.style.visibility=o<.5?'hidden':'visible'});
    });
  }

  /* ===================== your crew's money app (Klarna) ===================== */
  {
    const F=[
      ['One card per crew','Every crew gets its own virtual card, ready the moment you make the pool.','four-friends',''],
      ['Everyone chips in','Shares go in before the plan, so nobody fronts it and nobody chases anyone after.','park-hoops','<div class="ov" data-ui><p class="gr"><span>Leo chipped in</span><b class="tab">+$8</b></p><p class="gr"><span>Kai chipped in</span><b class="tab">+$8</b></p><p class="gr sel"><span>10 of 10 in for the court</span><b class="tab">$80</b></p></div>'],
      ['Pick who can tap','The host decides who can spend from the pool, and can change it anytime.','dorm-hall','<div class="ov" data-ui><p class="gr sel"><span>Maya can tap</span><i></i></p><p class="gr sel"><span>Rin can tap</span><i></i></p><p class="gr"><span>Liv, view only</span><i></i></p></div>'],
      ['See every dollar','Every chip-in and every spend shows up for the whole crew, live.','hike-selfie','<div class="ov" data-ui><p class="gr"><span>Trail permits, Leo</span><b class="tab">−$36.00</b></p><p class="gr"><span>Snacks, Mia</span><b class="tab">−$42.50</b></p><p class="gr sel"><span>Left of $200</span><b class="tab">$121.50</b></p></div>'],
      ['Droplets for your crew','Chip in on time and keep streaks to collect droplets. Droplets have no cash value.','soccer-match','<div class="ov" data-ui><p class="gr"><span>6-week streak</span><b class="tab">+25</b></p><p class="gr sel"><span>Crew droplets</span><b class="tab">2,960</b></p></div>'],
    ];
    const imgs=document.getElementById('imgs'),feat=document.getElementById('feat');
    imgs.innerHTML=F.map((f,i)=>`<div class="im${i?'':' on'}"><img src="${P(f[2])}" alt="" loading="lazy">${f[3]}</div>`).join('');
    feat.innerHTML=F.map((f,i)=>`<button type="button" aria-pressed="${i===0}">${f[0]}</button><p class="desc"${i?' hidden':''}>${f[1]}</p>`).join('');
    const ims=[...imgs.children],bs=[...feat.querySelectorAll('button')],ds=[...feat.querySelectorAll('.desc')];let fi=0,ft=null;
    const setF=i=>{if(i===fi)return;ims.forEach((m,j)=>{m.classList.toggle('on',j===i);m.classList.toggle('was',j===fi)});fi=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));ds.forEach((d,j)=>d.hidden=j!==i);setTimeout(()=>ims.forEach((m,j)=>{if(j!==fi)m.classList.remove('was')}),820)};
    bs.forEach((b,i)=>b.addEventListener('click',()=>{setF(i);clearInterval(ft);ft=null}));
    if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{clearInterval(ft);ft=null;if(e.isIntersecting)ft=setInterval(()=>setF((fi+1)%F.length),3600)}),{threshold:.4}).observe(document.getElementById('features'));
  }

  /* ===================== Drippy: ask, pick an option, see it booked ===================== */
  {
    const ok='<em class="ok">Chipped in</em>';
    const S=[
      {crew:'Ski crew',ask:'Cabin in Tahoe for 6, Jan 15 to 17, under $900 total',intro:'Three cabins fit your $900. The pool has $960 in it.',
       opts:[['Pine Hollow cabin','Sleeps 6, hot tub',840],['Lakeview A-frame','Sleeps 6, on the lake',890],['Ridge loft','Sleeps 6, near the lifts',760]],
       pick:o=>({me:`Book ${o[0]}`,title:`Booked ${o[0]}`,sub:`Paid ${usd(o[2])} from the Ski crew pool`,card:['Ski crew','navy'],rows:[['dev','Dev',ok],['theo','Theo',ok],['kai','Kai',ok],['mia','Mia',ok]],after:`${usd(960-o[2])} left in the pool for gas and lift snacks.`})},
      {crew:'Dinner club',ask:'Table for 8 on Friday, around $40 each',intro:'Two places have a table for 8 at 7:30. Everyone has chipped in $40, so the pool has $320.',
       opts:[['Nori House','Sushi, about $38 each',304],['Casa Verde','Tacos, about $39 each',312]],
       pick:o=>({me:`${o[0]}, please`,title:`Table for 8 at ${o[0]}`,sub:`Friday 7:30. The bill comes out of the pool on the night`,card:['Dinner club',''],rows:[['maya','Maya',ok],['liv','Liv',ok],['nia','Nia',ok],['rin','Rin',ok]],after:`Everyone’s share is already in, so the bill is covered. It should come to about ${usd(o[2])}.`})},
      {crew:'Pickleball club',ask:'A court for 6 on Sunday morning, under $60',intro:'Three courts are open. The pool has $60 in it.',
       opts:[['Campus rec center','10:00 to 12:00',24],['Riverside courts','9:00 to 11:00',40],['The Dink Club','9:30 to 11:30, indoor',56]],
       pick:o=>({me:`Book ${o[0]}`,title:`Court booked at ${o[0]}`,sub:`Sunday ${o[1].split(' ')[0]}. Paid ${usd(o[2])} from the Pickleball club pool`,card:['Pickleball club','lime'],rows:[['rin','Rin',ok],['dev','Dev',ok],['leo','Leo',ok],['jaylen','Jaylen',ok]],after:`${usd(60-o[2])} left in the pool for next week.`})},
      {crew:'Apt 4B',ask:'How are we doing for rent?',intro:'Apt 4B has $1,800 of $2,400. Lena and Ari each have $300 left to chip in, and rent is due in 4 days.',
       opts:[['Remind Lena and Ari','Send a nudge now',0],['Remind them tomorrow','Wait one more day',0]],
       pick:o=>({me:o[0],title:o[0].includes('tomorrow')?'Reminder set for tomorrow':'Reminders sent to Lena and Ari',sub:'Rent is due in 4 days',card:['Apt 4B',''],rows:[['jordan','Jordan',ok],['lena','Lena','<em>$300 to go</em>'],['ari','Ari','<em>$300 to go</em>'],['you','You',ok]],after:'I’ll tell you the moment it’s all in.'})},
    ];
    const card=(n,c)=>`<div class="pc ${c}" aria-hidden="true"><span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt=""></div>`;
    const log=document.getElementById('log'),bs=[...document.querySelectorAll('.asks button')],crew=document.getElementById('dr-crew'),sec=document.getElementById('drippy');let run=0,started=false;
    const wait=(ms,id)=>new Promise(r=>setTimeout(()=>r(id===run),reduce?0:ms));
    const add=html=>{log.insertAdjacentHTML('beforeend',html);return log.lastElementChild};
    const typing=async(id,ms=900)=>{if(reduce)return id===run;const t=add('<div class="typing" aria-label="Drippy is typing"><i></i><i></i><i></i></div>');const ok=await wait(ms,id);t.remove();return ok};
    async function play(k){
      const id=++run,s=S[k];bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));crew.textContent='for '+s.crew;log.innerHTML='';
      add(`<div class="msg me">${s.ask}</div>`);
      if(!await typing(id))return;
      add(`<div class="msg dr">${s.intro}</div>`);
      if(!await wait(350,id))return;
      const box=add(`<div class="opts" role="group" aria-label="Pick an option">${s.opts.map((o,i)=>`<button type="button" class="opt" data-i="${i}"><b>${o[0]}</b><span>${o[1]}</span>${o[2]?`<strong class="tab">${usd(o[2])}</strong>`:''}</button>`).join('')}</div>`);
      box.addEventListener('click',async e=>{const b=e.target.closest('.opt');if(!b||box.classList.contains('done'))return;
        const o=s.opts[+b.dataset.i],r=s.pick(o);b.classList.add('picked');box.classList.add('done');
        add(`<div class="msg me">${r.me}</div>`);if(!await typing(id,1000))return;
        add(`<div class="rcpt"><div class="top">${card(...r.card)}<div><b>${r.title}</b><span>${r.sub}</span></div></div><ul>${r.rows.map(([f,n,st])=>`<li>${f==='you'?'<span class="av you" aria-hidden="true">You</span>':face(f)}${n}${st}</li>`).join('')}</ul></div>`);
        if(!await wait(500,id))return;add(`<div class="msg dr">${r.after}</div>`);
      });
    }
    bs.forEach((b,k)=>b.addEventListener('click',()=>play(k)));
    if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;play(0)}}),{threshold:.3}).observe(sec);else play(0);
  }

  /* ===================== crew rails ===================== */
  {
    const crews=[['groceries','Apt 4B','4 roommates','$1,800 pooled',['jordan','ari','lena']],['couch-pizza','Movie night','Dorm 3C, 3 friends','$42 pooled',['maya','liv','nia']],['jeep-snow','Tahoe trip','6 friends, ski weekend','$960 pooled',['dev','kai','theo']],['park-hoops','Pickup hoops','10 players, Sundays','$80 pooled',['leo','jaylen','kai']],['birthday-hats','Theo’s 21st','The group chat, 7','$420 pooled',['theo','mia','liv']],['study-crew','Study group','Econ 101, 5','$65 pooled',['leo','mia','kai']],['burger-night','Burger night','Dinner crew, 6','$90 pooled',['rin','maya','leo']],
                 ['soccer-match','IM soccer','Intramural team, 11','$220 pooled',['mia','liv','rin']],['group-hike','Hike club','Outdoor club, 12','$300 pooled',['leo','mia','jaylen']],['campus-crowd','Chapter house','Chapter, 24','$3,120 pooled',['theo','kai','dev']],['pickleball-crew','Pickleball club','6 players, Sundays','$60 pooled',['rin','dev','leo']],['park-walk','Floor 2','Dorm floor, 14','$210 pooled',['ari','jordan','lena']],['hill-crew','Road trip','4 friends, summer','$520 pooled',['jaylen','leo','kai']],['arches-pose','Dance team','Club, 6','$150 pooled',['mia','nia','liv']]];
    const rc=c=>`<div class="rc"><img src="${P(c[0])}" alt="" loading="lazy"><span class="badge tab">${c[3]}</span><div class="info"><span><b>${c[1]}</b><small>${c[2]}</small></span><span class="stack">${c[4].map(face).join('')}</span></div></div>`;
    const A=crews.slice(0,7).map(rc).join(''),B=crews.slice(7).map(rc).join('');
    document.getElementById('r1').innerHTML=A+A;document.getElementById('r2').innerHTML=B+B;document.getElementById('r2').style.setProperty('--dur','80s');
  }

  /* ===================== droplets: tap or swipe through the card styles ===================== */
  {
    const deck=document.getElementById('deck'),cards=[...deck.querySelectorAll('.pc')],cap=document.getElementById('dcap'),dots=document.getElementById('dots');
    const n=cards.length;let order=cards.map((c,i)=>i),busy=false;
    dots.innerHTML=cards.map(()=>'<i></i>').join('');const di=[...dots.children];
    const draw=()=>{order.forEach((ci,pos)=>cards[ci].dataset.d=String(Math.min(pos,4)));cards.forEach((c,i)=>c.setAttribute('aria-hidden',String(order[0]!==i)));
      const f=cards[order[0]];cap.innerHTML=`${f.dataset.name}<small>${f.dataset.cost}</small>`;di.forEach((d,i)=>d.classList.toggle('on',i===order[0]))};
    const next=()=>{if(busy)return;busy=true;const f=cards[order[0]];f.classList.add('fly');setTimeout(()=>{f.classList.remove('fly');order.push(order.shift());draw();busy=false},reduce?0:360)};
    const prev=()=>{if(busy)return;order.unshift(order.pop());draw()};
    draw();
    document.getElementById('dnext').addEventListener('click',next);document.getElementById('dprev').addEventListener('click',prev);
    deck.tabIndex=0;deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}});
    let x0=null,moved=0;
    deck.addEventListener('pointerdown',e=>{x0=e.clientX;moved=0;deck.setPointerCapture(e.pointerId)});
    deck.addEventListener('pointermove',e=>{if(x0===null)return;moved=e.clientX-x0;if(!reduce)cards[order[0]].style.transform=`translateX(${moved}px) rotate(${moved/30}deg)`});
    const up=()=>{if(x0===null)return;cards[order[0]].style.transform='';const m=moved;x0=null;if(m<-40)next();else if(m>40)prev();else if(Math.abs(m)<6)next()};
    deck.addEventListener('pointerup',up);deck.addEventListener('pointercancel',()=>{x0=null;cards[order[0]].style.transform=''});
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
      if(!nm.value.trim()){nm.setAttribute('aria-invalid','true');note.textContent='Add your name so your crew knows it’s you.';nm.focus();return}
      if(!okEmail(em.value.trim())){em.setAttribute('aria-invalid','true');note.textContent='That email looks off. Check it and try again.';em.focus();return}
      const crewN=document.getElementById('wl-crew').value.trim()||nm.value.trim().split(' ')[0]+"'s crew";
      const slug=crewN.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,28)||'my-crew';
      out.textContent='poolapp.co/c/'+slug;box.hidden=false;
      note.textContent='You’re on the list. Send your crew this link so you get in together. (Prototype: nothing was sent.)'});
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

  document.getElementById('credits').innerHTML='Photos from <a href="https://unsplash.com/?utm_source=pool_website&utm_medium=referral">Unsplash</a> by '+(window.CREDITS||[]).map(c=>`<a href="${c[1]}">${c[0]}</a>`).join(', ')+'.';

  function frame(now){tick.forEach(f=>f(now));requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();
