(()=>{
  const D=document.documentElement,V=D.dataset.v;D.classList.remove('no-js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P=n=>`assets/photos/${n}.webp`;
  const face=n=>`<img class="av" src="assets/faces/${n}.jpg" alt="">`;
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const card=o=>`<div class="pc ${o.c||''}"><span class="wm">pool</span><img class="mini" src="assets/logo/pool-160.webp" alt=""><span class="who"><b>${o.n}</b><small>Virtual •••• ${o.no||'4417'}</small></span>${o.f?`<span class="stack">${o.f.map(face).join('')}</span>`:''}</div>`;

  /* pinned stages sit under the review bar and the site nav */
  let TOP=108;const measure=()=>{const cs=getComputedStyle(D);TOP=parseFloat(cs.getPropertyValue('--barh'))+parseFloat(cs.getPropertyValue('--navh'))};measure();addEventListener('resize',measure);
  const progress=el=>{const r=el.getBoundingClientRect(),span=el.offsetHeight-(innerHeight-TOP);return span>0?clamp((TOP-r.top)/span):0};
  const vis=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
  const tick=[];let mx=0,my=0,tx=0,ty=0,vel=0,fv=0,lastY=scrollY;
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  addEventListener('scroll',()=>{vel+=Math.abs(scrollY-lastY);lastY=scrollY},{passive:true});

  /* ---------- review bar: font switch (kept per version, per viewer) ---------- */
  const fk='pool-v9-font-'+V;
  try{const f=localStorage.getItem(fk);if(f)D.dataset.font=f}catch(e){}
  const fb=[...document.querySelectorAll('.rbar [data-font]')];
  const markFont=()=>fb.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.font===D.dataset.font)));markFont();
  const fsel=document.querySelector('.rbar .fsel');
  const setFont=f=>{D.dataset.font=f;markFont();fsel.value=f;try{localStorage.setItem(fk,f)}catch(e){}};fsel.value=D.dataset.font;
  fb.forEach(b=>b.addEventListener('click',()=>setFont(b.dataset.font)));fsel.addEventListener('change',()=>setFont(fsel.value));

  /* ---------- the 3D logo: 45 cut-out frames of the founder's loop, drawn on canvas.
     It plays slowly on its own and runs faster while you scroll or swipe. ---------- */
  const LOGO={n:45,frames:[],f:0,cv:[]};
  for(let i=0;i<LOGO.n;i++){const im=new Image();im.decoding='async';im.src=`assets/logo/seq/${String(i).padStart(2,'0')}.webp`;LOGO.frames.push(im)}
  const addLogo=cv=>LOGO.cv.push({cv,ctx:cv.getContext('2d'),last:-1});
  tick.push((now,dt)=>{
    LOGO.f=(((LOGO.f+(reduce?0:dt/1000*7.5+Math.min(fv,160)*.05))%LOGO.n)+LOGO.n)%LOGO.n;
    let k=Math.floor(LOGO.f),im=LOGO.frames[k];
    if(!(im.complete&&im.naturalWidth)){const j=LOGO.frames.findIndex(x=>x.complete&&x.naturalWidth);if(j<0)return;k=j;im=LOGO.frames[j]}
    LOGO.cv.forEach(c=>{if(!vis(c.cv))return;const dpr=Math.min(2,devicePixelRatio||1),W=Math.round(c.cv.offsetWidth*dpr),H=Math.round(c.cv.offsetHeight*dpr);if(!W)return;
      if(c.cv.width!==W||c.cv.height!==H){c.cv.width=W;c.cv.height=H;c.last=-1}
      if(c.last===k)return;c.last=k;c.ctx.clearRect(0,0,W,H);c.ctx.drawImage(im,0,0,W,H)});
  });

  /* ---------- the logo journey (Hungry Tiger): the pool travels between three beats,
     tumbles and flips on the way, money falls past it, then it drops out of sight ---------- */
  const KD=[[0,{x:.27,y:-.16,s:.86,rz:-28,ry:-30,o:1}],[.1,{x:.24,y:.07,s:1,rz:-9,ry:16,o:1}],[.33,{x:.25,y:.05,s:1,rz:-5,ry:22,o:1}],[.43,{x:-.24,y:.06,s:1,rz:10,ry:-378,o:1}],[.64,{x:-.25,y:.04,s:1,rz:6,ry:-383,o:1}],[.73,{x:0,y:.21,s:.78,rz:0,ry:-360,o:1}],[.88,{x:0,y:.2,s:.8,rz:-3,ry:-360,o:1}],[1,{x:.06,y:1.05,s:.5,rz:38,ry:-360,o:0}]];
  const KM=[[0,{x:.14,y:.08,s:.86,rz:-24,ry:-24,o:1}],[.1,{x:.12,y:.2,s:1,rz:-8,ry:14,o:1}],[.33,{x:.13,y:.19,s:1,rz:-5,ry:18,o:1}],[.43,{x:-.12,y:.21,s:1,rz:8,ry:-375,o:1}],[.64,{x:-.13,y:.2,s:1,rz:6,ry:-378,o:1}],[.73,{x:0,y:.23,s:.92,rz:0,ry:-360,o:1}],[.88,{x:0,y:.22,s:.92,rz:-3,ry:-360,o:1}],[1,{x:.05,y:1.05,s:.5,rz:38,ry:-360,o:0}]];
  const WIN=[[0,.36],[.38,.67],[.69,1]];
  function journey({stage,logo,money,start}){
    addLogo(logo.querySelector('canvas'));
    const beats=[...stage.querySelectorAll('.beat')];
    beats.forEach(b=>{const h=b.querySelector('h2'),t=h.textContent;h.setAttribute('aria-label',t);
      h.innerHTML=t.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');b._ch=[...h.querySelectorAll('.ch')]});
    const kinds=['bill','coin','drop1','coin2','bill','drop2','coin','coin2','drop3','bill','coin','drop4','coin2','drop1'];
    let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647,(sd-1)/2147483646);
    const mon=kinds.map(n=>{const d=rnd(),r=rnd();return{n,x:d>.86?(r<.5?r*.2-.04:.84+r*.2):r*1.08-.04,d,sp:.7+rnd()*1.1,ph:rnd(),rs:(rnd()-.5)*300,r0:rnd()*360,sz:(n.startsWith('drop')?.5:1)*lerp(30,112,d)}});
    money.innerHTML=mon.map(m=>`<img src="assets/logo/${m.n}.webp" alt="" style="--s:${m.sz}px">`).join('');
    const mel=[...money.children];
    mon.forEach((m,i)=>{if(m.d<.18||m.d>.86)mel[i].style.filter=`blur(${m.d<.18?2.5:1.5}px)`});
    const shown=new Array(beats.length).fill(-1);
    return (q,now,W,H,mob,pre='')=>{
      const K=mob?KM:KD,keys=start?[[0,start],...K.slice(1)]:K;
      const lw=mob?Math.min(W*.64,H*.36/1.086):Math.min(H*.58/1.086,W*.32);logo.style.setProperty('--lw',lw+'px');
      let a=keys[0],b=keys[keys.length-1],t=0;
      for(let i=0;i<keys.length-1;i++){if(q<=keys[i+1][0]){a=keys[i];b=keys[i+1];t=(q-a[0])/((b[0]-a[0])||1);break}}
      t=reduce?(t<.5?0:1):eio(clamp(t));
      const A=a[1],B=b[1],g=k=>lerp(A[k],B[k],t);
      const bob=reduce?0:Math.sin(now/900)*7,sway=reduce?0:Math.sin(now/1300)*2.5;
      logo.style.transform=`translate3d(${g('x')*W}px,${g('y')*H+bob}px,0) ${pre} rotateY(${g('ry')+mx*16}deg) rotateZ(${g('rz')+sway}deg) scale(${g('s')})`;
      logo.style.opacity=g('o');
      beats.forEach((el,i)=>{const [s0,s1]=WIN[i],u=(q-s0)/(s1-s0),inn=i===0&&!start?1:clamp(u/.14),out=i===beats.length-1?1:clamp((1-u)/.12),o=Math.min(inn,out);
        el.style.opacity=o;el.style.transform=`translateY(${(1-ease(inn))*34-(1-out)*24}px)`;el.style.visibility=o<=0?'hidden':'visible';
        const n=el._ch.length,lit=reduce?n:Math.round(clamp((u-.06)/.42)*n);
        if(lit!==shown[i]){shown[i]=lit;el._ch.forEach((c,j)=>c.classList.toggle('on',j<lit))}});
      const fade=clamp(q/.05)*clamp((1-q)/.05),sc=mob?.62:1;
      mel.forEach((el,i)=>{const m=mon[i],yy=((q*m.sp*1.8+m.ph+(reduce?0:now/1000*.012*m.sp))%1.35)-.2,r=m.r0+q*m.rs*2.4+(reduce?0:now/1000*m.rs*.06);
        el.style.transform=`translate(${m.x*W}px,${yy*H}px) rotate(${r}deg) scale(${sc})`;el.style.opacity=fade;el.style.zIndex=!mob&&m.d>.86?5:2});
    };
  }

//#A
  /* ===================== A · Orbit ===================== */
  {
    const sec=document.getElementById('hero'),stage=document.getElementById('astage'),orbit=document.getElementById('orbit'),logo=document.getElementById('alogo'),top=document.getElementById('atop'),bot=document.getElementById('abot');
    const items=[{p:'friends-couch'},{p:'cafe-pizza'},{c:{n:'Apt 4B',f:['jordan','ari','lena']}},{p:'road-trip'},{p:'pickleball-crew'},{c:{n:"Nia's 21st",c:'pink',f:['nia','mia','liv']}},{p:'game-day'},{p:'jeep-snow'},{c:{n:'Tahoe trip',c:'yellow',f:['dev','kai','theo']}},{p:'birthday-hats'},{p:'concert-heart'},{c:{n:'Pickleball',c:'green',f:['rin','dev','leo']}}];
    if(reduce){const js=document.createElement('section');js.className='pin journey';js.setAttribute('aria-label','How a pool comes together');js.innerHTML='<div class="stage" id="jstage"><div class="logo3d" aria-hidden="true"><canvas></canvas></div></div>';
      stage.querySelectorAll('.beat').forEach(b=>js.firstChild.appendChild(b));sec.after(js);addLogo(js.querySelector('canvas'))}
    const N=items.length,step=360/N;
    orbit.insertAdjacentHTML('afterbegin',items.map(it=>`<div class="oi">${it.p?`<div class="f"><img src="${P(it.p)}" alt=""></div><div class="k"><img src="${P(it.p)}" alt=""></div>`:`<div class="f">${card(it.c)}</div><div class="k cb"><img src="assets/logo/pool-160.webp" alt=""></div>`}</div>`).join(''));
    const els=[...orbit.querySelectorAll('.oi')];els.forEach(el=>el._f=[...el.children]);
    const J=journey({stage,logo,money:document.getElementById('amoney'),start:{x:0,y:.075,s:.8,rz:0,ry:0,o:1}});
    let ang=0,boost=0;
    tick.push((now,dt)=>{
      if(!vis(sec))return;
      const p=progress(sec),W=stage.clientWidth,H=stage.clientHeight,mob=W<760;
      const o1=ease(clamp((p-.08)/.12));
      const cw=mob?Math.min(W*.31,124):clamp(W*.135,160,210),R=(mob?W*.62:Math.max(W*.4,(cw/2)/Math.tan(Math.PI/N)*1.2))*(1+o1*1.2);
      boost=boost*.9+Math.min(fv,120)*.003;ang+=reduce?0:(dt*.011+boost);
      orbit.style.setProperty('--cw',cw+'px');
      const tilt=(mob?-13:-9)*(1-o1);
      orbit.style.transform=`rotateX(${tilt-my*4}deg) rotateY(${mx*8}deg)`;
      const oy=(mob?.12:.1)*H;
      els.forEach((el,i)=>{const fa=Math.abs(((((i*step-ang)%360)+540)%360)-180)>90;el._f[0].classList.toggle('hid',fa);el._f[1].classList.toggle('hid',!fa);el.style.transform=`translateY(${oy}px) rotateY(${i*step-ang}deg) translateZ(${R}px) rotateZ(${(i%2?-1:1)*2}deg)`;el._f.forEach(x=>x.style.opacity=1-o1);el.style.visibility=o1>=1?'hidden':'visible'});
      [top,bot].forEach((el,i)=>{el.style.opacity=1-o1;el.style.transform=`translateY(${(i?1:.25)*o1*30}px) scale(${1-o1*.06})`;el.style.pointerEvents=o1>.5?'none':'';el.style.visibility=o1>=1?'hidden':'visible'});
      J((p-.2)/.8,now,W,H,mob,`rotateX(${-tilt}deg)`);
    });
  }
//#/A

//#B
  /* ===================== B · Cloud ===================== */
  {
    const items=[
      {p:'campus-selfie',x:-27,y:-27,w:11,d:.7},{p:'cafe-pizza',x:-13,y:-36,w:9,d:.3},{p:'concert-heart',x:16,y:-29,w:10,d:.85},{p:'beach-cheer',x:34,y:-19,w:12,d:.55},
      {p:'groceries',x:-43,y:-5,w:9,d:.9},{p:'cooking-crew',x:-19,y:7,w:12,d:.12},{p:'jeep-snow',x:22,y:5,w:13,d:.2},{p:'picnic-selfie',x:37,y:16,w:11,d:.95},
      {p:'birthday-hats',x:-28,y:24,w:12,d:.75},{p:'pickleball-crew',x:-6,y:32,w:12,d:.6},{p:'movie-couch',x:13,y:29,w:10,d:.4},{p:'road-trip',x:28,y:31,w:9,d:.5},
      {p:'frat-house',x:-40,y:15,w:8,d:.3,mob:0},{p:'surf-trip',x:42,y:-4,w:8,d:.3,mob:0},{p:'game-day',x:-14,y:-19,w:8,d:.15,mob:0},
      {chip:1,x:-33,y:17,d:1,m:[-8,28]}
    ];
    const cloud=document.getElementById('cloud');
    cloud.innerHTML=items.map(it=>it.chip?`<div class="cl chipc"><span class="c">${face('maya')}<span>Maya chipped in $30<small>Pizza Friday</small></span></span></div>`:`<div class="cl" style="--w:${it.w}vw"><img src="${P(it.p)}" alt="" loading="lazy"></div>`).join('');
    const foc=[['groceries',"Apt 4B's Sunday grocery run, paid from the pool"],['jeep-snow','Tahoe weekend. Everyone chipped in before the drive'],['birthday-hats',"Nia's 21st. The cake came out of the pool"],['pickleball-crew','Sunday pickleball. Courts covered by the club pool']];
    const fo=document.getElementById('focus');
    fo.innerHTML=foc.map(([p,c])=>`<figure><figcaption>${c}</figcaption><img src="${P(p)}" alt="" loading="lazy"></figure>`).join('');
    addLogo(document.querySelector('#blogo canvas'));
    if(reduce){fo.classList.add('static');fo.setAttribute('aria-label','Hangouts paid from a pool');document.getElementById('hero').after(fo)}
    const figs=[...fo.children],cls=[...cloud.children],sec=document.getElementById('hero');let t0=0,fk=-1;
    tick.push(now=>{
      if(!vis(sec))return;if(!t0)t0=now;
      const W=innerWidth,mob=W<760,s=progress(sec),e=ease(reduce?1:clamp((now-t0)/1300));
      const focusing=s>.2,k=focusing?Math.min(foc.length-1,Math.floor((s-.2)/.8*foc.length)):-1;
      sec.classList.toggle('focusing',focusing);
      if(k!==fk){figs.forEach((f,j)=>f.classList.toggle('on',j===k));fk=k}
      cls.forEach((el,i)=>{const it=items[i];
        const hide=mob&&(it.mob===0||(!it.chip&&Math.abs(it.y)<26&&Math.abs(it.x)<30));el.style.display=hide?'none':'';if(hide)return;
        const d=it.d,spread=1+Math.min(s,.2)*2.2;
        const [ix,iy]=mob&&it.m?it.m:[it.x*(mob?1.15:1),it.y*(mob?1.22:1)];
        const px=reduce?0:-mx*44*(d+.2),py=reduce?0:-my*32*(d+.2),drift=reduce?0:Math.sin(now/2400+i)*5*(1-d*.5);
        const sc=it.chip?(.5+.5*e)*(mob?.92:1.05):(.6+d*.5)*(.5+.5*e)*(mob?1.5:1);
        el.style.transform=`translate(-50%,-50%) translate(${ix*spread*e}vw,${iy*spread*e}vh) translate(${px}px,${py+drift}px) scale(${sc})`;
        const inCore=!it.chip&&Math.abs(ix)<36&&iy>-24&&iy<20;el.style.filter=d<.3||inCore?`blur(${Math.max(.3-d,.08)*12}px)`:'none';el.style.opacity=e*(inCore?.7:1);el.style.zIndex=inCore?1:d>.7?6:d<.35?1:3});
    });
  }
//#/B

//#C
  /* ===================== C · Tunnel ===================== */
  {
    const ph=[['groceries','Apt 4B'],['cafe-pizza','Pizza Friday'],['jeep-snow','Tahoe trip'],['concert-heart','Front row'],['friends-couch','The group chat'],['pickleball-crew','Pickleball club'],['campus-selfie','Study group'],['birthday-hats',"Nia's 21st"],['cooking-crew','Pasta night'],['surf-trip','Surf trip'],['frat-house','Sigma house'],['game-day','Game day'],['movie-couch','Movie night'],['board-game','Game night'],['tailgate','Tailgate'],['party-lights','House party'],['car-friends','Late night'],['road-trip','Road trip'],['campus-jump','Snow day'],['birthday-couch','Surprise party'],['picnic-selfie','Picnic'],['concert-crowd','Festival'],['seawall','Coast run'],['cooking-duo','Roomie dinner']];
    const rows=5,per=13,ring=document.getElementById('ring'),stg=document.getElementById('tstage'),sec=document.getElementById('hero'),tc=[];
    for(let r=0;r<rows;r++)for(let k=0;k<per;k++){const [p,l]=ph[(r*7+k*5)%ph.length],el=document.createElement('div');el.className='tc';el.innerHTML=`<img src="${P(p)}" alt="" loading="lazy"><span>${l} · pooled with Pool</span>`;ring.appendChild(el);tc.push({el,r,a:k*360/per+(r%2?360/per/2:0)})}
    let lit=0;setInterval(()=>{if(reduce||!vis(sec))return;tc[lit].el.classList.remove('lit');lit=(lit*7+11)%tc.length;tc[lit].el.classList.add('lit')},1800);
    addLogo(document.querySelector('#clogo canvas'));
    tick.push(now=>{
      if(!vis(sec))return;
      const W=innerWidth,mob=W<760,cw=mob?150:Math.min(280,W*.19),ch=cw*.66,R=mob?460:Math.max(880,W*.7),gap=ch*1.22;
      stg.style.setProperty('--persp',(mob?380:720)+'px');ring.style.setProperty('--cw',cw+'px');ring.style.setProperty('--ch',ch+'px');
      const th=progress(sec)*140+(reduce?0:now/1000*2);
      tc.forEach(c=>{const a=(c.a+th)%360,y=(c.r-2)*gap,da=Math.abs(((a+540)%360)-180),o=(Math.abs(c.r-2)<=1&&da<(c.r===2?(mob?80:60):(mob?60:34)))?.04:1;
        c.el.style.transform=`translateY(${y}px) rotateY(${a}deg) translateZ(${-R}px)`;c.el.style.opacity=o;c.el.style.pointerEvents=o<.5?'none':'auto';c.el.style.visibility=o<.5?'hidden':'visible'});
    });
  }
//#/C

//#BC
  /* ===================== the logo journey section (B and C) ===================== */
  {
    const sec=document.getElementById('journey'),stage=document.getElementById('jstage');
    const J=journey({stage,logo:document.getElementById('jlogo'),money:document.getElementById('jmoney')});
    tick.push(now=>{if(!vis(sec))return;const W=stage.clientWidth,H=stage.clientHeight;J(progress(sec),now,W,H,W<760)});
  }
//#/BC

  /* ===================== features (Klarna "everyday money app") ===================== */
  {
    const F=[
      ['One card per crew','Every crew gets its own virtual card, ready the moment you make the pool.','cafe-pizza',`<div class="ov" data-ui>${card({n:'Pizza Friday',c:'pink',f:['maya','liv','nia']})}</div>`],
      ['Everyone chips in','Shares go in before the plan, so nobody fronts it and nobody chases anyone after.','birthday-hats','<div class="ov" data-ui><p class="gr"><span>Liv chipped in</span><b>+$30</b></p><p class="gr"><span>Kai chipped in</span><b>+$30</b></p><p class="gr sel"><span>4 of 4 in</span><b>$120</b></p></div>'],
      ['Pick who can tap','The host decides who can spend from the pool, and can change it anytime.','groceries','<div class="ov" data-ui><p class="gr sel"><span>Jordan can tap</span><i></i></p><p class="gr sel"><span>Ari can tap</span><i></i></p><p class="gr"><span>Lena, view only</span><i></i></p></div>'],
      ['See every dollar','Every chip-in and every spend shows up for the whole crew, live.','jeep-snow','<div class="ov" data-ui><p class="gr"><span>Gas · Dev</span><b>−$48.20</b></p><p class="gr"><span>Cabin · Kai</span><b>−$640.00</b></p><p class="gr sel"><span>Left in the pool</span><b>$112.00</b></p></div>'],
      ['Points for your crew','Chip in on time and keep streaks to climb the campus board. Points have no cash value.','campus-selfie','<div class="ov" data-ui><p class="gr"><span>6-week streak</span><b>+25</b></p><p class="gr sel"><span>Crew points</span><b>2,960</b></p></div>'],
    ];
    const imgs=document.getElementById('imgs'),feat=document.getElementById('feat');
    imgs.innerHTML=F.map((f,i)=>`<div class="im${i?'':' on'}"><img src="${P(f[2])}" alt="" loading="lazy">${f[3]}</div>`).join('');
    feat.innerHTML=F.map((f,i)=>`<button type="button" aria-pressed="${i===0}">${f[0]}</button><p class="desc"${i?' hidden':''}>${f[1]}</p>`).join('');
    const ims=[...imgs.children],bs=[...feat.querySelectorAll('button')],ds=[...feat.querySelectorAll('.desc')];let fi=0,ft=null;
    const setF=i=>{if(i===fi)return;ims.forEach((m,j)=>{m.classList.toggle('on',j===i);m.classList.toggle('was',j===fi)});fi=i;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));ds.forEach((d,j)=>d.hidden=j!==i);setTimeout(()=>ims.forEach((m,j)=>{if(j!==fi)m.classList.remove('was')}),820)};
    bs.forEach((b,i)=>b.addEventListener('click',()=>{setF(i);clearInterval(ft);ft=null}));
    if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{clearInterval(ft);ft=null;if(e.isIntersecting)ft=setInterval(()=>setF((fi+1)%F.length),3600)}),{threshold:.4}).observe(document.getElementById('features'));
  }

  /* ===================== crew rails (Klarna "brands you love") ===================== */
  {
    const crews=[['groceries','Apt 4B','Roommates · 4','$1,240 pooled',['jordan','ari','lena']],['cafe-pizza','Pizza Friday','The group chat · 6','$310 pooled',['maya','liv','nia']],['jeep-snow','Tahoe trip','Ski weekend · 5','$1,860 pooled',['dev','kai','theo']],['concert-heart','Front row','Club crew · 5','$640 pooled',['nia','liv','rin']],['pickleball-crew','Pickleball club','Sundays · 6','$96 pooled',['rin','dev','leo']],['birthday-hats',"Nia's 21st",'The group chat · 7','$420 pooled',['nia','mia','liv']],['board-game','Game night','Dorm 3C · 4','$58 pooled',['ari','jordan','lena']],
                 ['movie-couch','Movie night','Roommates · 2','$40 pooled',['maya','rin']],['surf-trip','Surf trip','Road trip · 4','$880 pooled',['leo','jaylen','mia']],['frat-house','Sigma house','Chapter · 24','$3,100 pooled',['theo','kai','dev']],['cooking-crew','Pasta night','Roommates · 3','$64 pooled',['maya','rin','liv']],['game-day','Game day','Intramural team · 12','$360 pooled',['rin','dev','lena']],['road-trip','Road trip','The group chat · 4','$520 pooled',['jaylen','leo','kai']],['friends-couch','House 12','Roommates · 8','$2,960 pooled',['mia','leo','nia']]];
    const rc=c=>`<div class="rc"><img src="${P(c[0])}" alt="" loading="lazy"><span class="badge">${c[3]}</span><div class="info"><span><b>${c[1]}</b><small>${c[2]}</small></span><span class="stack">${c[4].map(face).join('')}</span></div></div>`;
    const A=crews.slice(0,7).map(rc).join(''),B=crews.slice(7).map(rc).join('');
    document.getElementById('r1').innerHTML=A+A;document.getElementById('r2').innerHTML=B+B;
    document.getElementById('r2').style.setProperty('--dur','80s');
  }

  /* ===================== card maker (the live thing) ===================== */
  {
    const mk=document.getElementById('mk'),c=mk.querySelector('.pc'),name=document.getElementById('mk-name');
    const facesBy={Roommates:['jordan','ari','lena'],'Group chat':['maya','liv','nia'],Club:['nia','liv','rin'],Team:['rin','dev','leo'],Chapter:['theo','kai','dev']};
    const draw=()=>{const t=document.querySelector('input[name="mkt"]:checked').value,col=document.querySelector('input[name="mkc"]:checked').value;
      c.className='pc'+(col?' '+col:'');c.querySelector('.who b').textContent=name.value.trim()||'Your crew';
      c.querySelector('.who small').textContent=`${t==='Chapter'?'Frat or sorority':t} · •••• 4417`;
      c.querySelector('.stack').innerHTML=facesBy[t].map(face).join('')};
    mk.closest('section').addEventListener('input',draw);draw();
    if(!reduce)mk.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*16}deg) rotateX(${-y*12}deg)`});
    mk.addEventListener('pointerleave',()=>{c.style.transform=''});
    document.getElementById('mk-go').addEventListener('click',()=>{document.getElementById('wl-crew').value=name.value.trim();document.getElementById('join').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(()=>document.getElementById('wl-name').focus({preventScroll:true}),reduce?0:700)});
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
    const bar=document.querySelector('.how .bar i');if(bar&&!reduce){bar.style.setProperty('--w','0%');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){bar.style.setProperty('--w','100%');o.disconnect()}}),{threshold:.5}).observe(bar)}
  }

  /* ===================== photo credits (Unsplash) ===================== */
  document.getElementById('credits').innerHTML='Photos from <a href="https://unsplash.com/?utm_source=pool_website&utm_medium=referral">Unsplash</a> by '+(window.CREDITS||[]).map(c=>`<a href="${c[1]}">${c[0]}</a>`).join(', ')+'.';

  /* ---------- frame loop ---------- */
  let last=performance.now();
  function frame(now){const dt=clamp(now-last,0,64);last=now;fv=vel;vel=0;mx=lerp(mx,tx,.06);my=lerp(my,ty,.06);tick.forEach(f=>f(now,dt));requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();
