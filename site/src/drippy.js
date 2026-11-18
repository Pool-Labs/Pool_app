/* Meet Drippy: one chat window. Tap an idea and Drippy shows its work, asks for a yes, books and keeps the receipt.
   The big 3D Drippy changes face with the chat: Waiting, Reminder, Needs attention, Plan booked, Marked paid.
   Test page only: ?r5 shows a layout switcher (M0 to M3). */
(function () {
  const sec = document.getElementById('drippy'); if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ql = /[?&]lay=(\d)/.exec(location.search); if (ql) sec.dataset.lay = ql[1];
  /* moods: stacked frames, one shown */
  const fr = {}; sec.querySelectorAll('.drm img').forEach(i => { fr[i.dataset.m] = i; });
  let cur = 'smug', mt = 0, mt2 = 0;
  const show = k => { if (!fr[k]) return; for (const n in fr) fr[n].classList.toggle('on', n === k); };
  function mood(k, ms, next) {
    clearTimeout(mt); clearTimeout(mt2); cur = k; show(k);
    if (ms) mt = setTimeout(() => { if (next) { cur = next; show(next); mt2 = setTimeout(() => { cur = 'smug'; show('smug'); }, 2200); } else { cur = 'smug'; show('smug'); } }, ms);
  }
  /* idle: blink now and then, and glance sideways once in a while, only while on screen */
  let vis = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { threshold: .15 }).observe(sec);
  if (!reduce) (function idle() {
    setTimeout(() => {
      if (vis && cur === 'smug' && !document.hidden) {
        if (Math.random() < .2) { show('look'); setTimeout(() => { if (cur === 'smug') show('smug'); }, 1400); }
        else { show('blink'); setTimeout(() => { if (cur === 'smug') show('smug'); }, 130); }
      }
      idle();
    }, 2600 + Math.random() * 2400);
  })();
  const usd = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const HUE = { dev: 205, theo: 150, kai: 28, mia: 330, maya: 265, liv: 12, nia: 175, rin: 48, jordan: 225 };
  const face = n => `<span class="drav" style="--h:${HUE[n] || 200}" aria-hidden="true">${n[0].toUpperCase()}</span>`;
  const av = () => '<img class="drav drme" src="assets/drippy-av.webp" alt="" width="96" height="95">';
  const card = (n, c) => `<span class="drcd ${c || ''}" aria-hidden="true"><b>Pool</b><i>••${(n.length * 977 % 9000 + 1000)}</i></span>`;
  const D = { dataset: {} }, R = { svg: () => '' };
  {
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
    const log=sec.querySelector('.drlog'),bs=[...sec.querySelectorAll('.drasks button')],poolName=sec.querySelector('.drpool');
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
      mood('alert');
      if(r.preview)add(`<div class="nprev">${av()}<div><b>Drippy to Kai</b><p>${r.preview}</p></div></div>`);
      const cf=add(`<div class="cfm"><p>${r.ask}</p>${r.ok1?`<p class="apr">${face(r.ok1[0])}${r.ok1[1]} said yes. ${r.apr||'Your yes books it.'}</p>`:''}<div class="cbtns" role="group" aria-label="${r.label||'Book it?'}"><button type="button" class="yes">${r.yes}</button><button type="button" class="no">Not yet</button></div></div>`);
      cf.addEventListener('click',async ev=>{const btn=ev.target.closest('button');if(!btn||cf.classList.contains('done'))return;cf.classList.add('done');cf.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x===btn)x.classList.add('picked')});
        if(btn.classList.contains('no')){add('<div class="msg me">Not yet</div>');mood('smug');if(!await typing(id,700))return;add(`<div class="msg dr">${r.hold||'No problem. I’ll hold it for 24 hours and check back with everyone.'}</div>`);return}
        add(`<div class="msg me">${r.yes.replace(/^Yes, |^Go ahead, /,'Go ahead and ')}</div>`);
        mood('look');if(!await wait(300,id)||!await work(id,r.work))return;
        if(r.rc)add(rcpt(r.rc));mood(r.rc?'happy':'paid',2600,r.rc?'paid':'');
        if(!await wait(450,id))return;add(`<div class="msg dr">${r.after}</div>`)});
    }
    async function play(k){
      const id=++run,s=S[k];bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));poolName.textContent='for '+s.pool;log.innerHTML='';mood('look');
      if(first)add('<div class="msg dr">Hey, I’m Drippy. I plan, book and pay from your pool, and I can tell you where the money went. Try an idea below.</div>');
      add(`<div class="msg me">${s.ask}</div>`);
      if(!await wait(300,id)||!await work(id,s.look))return;
      add(`<div class="msg dr">${s.intro}</div>`);mood(s.ins?'look':'smug');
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
    const fm=sec.querySelector('.drin'),q=fm.querySelector('input');
    fm.addEventListener('submit',async e=>{e.preventDefault();const t=q.value.trim();if(!t)return;q.value='';const id=++run;
      add(`<div class="msg me">${t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</div>`);
      mood('look');if(!await typing(id,800))return;mood('smug');add('<div class="msg dr">I’ll answer anything about your pool once Pool is live. For now, tap one of the ideas below.</div>')});
    fast=true;play(0);
  }
})();

(function () {
  if (!/[?&]r5\b/.test(location.search)) return;
  const sec = document.getElementById('drippy'); if (!sec) return;
  const names = ['M0 Stacked', 'M1 Side by side', 'M2 Perched', 'M3 Loose'];
  const bar = document.createElement('div'); bar.className = 'drsw';
  bar.innerHTML = names.map((n, i) => `<button type="button" data-l="${i}">${n}</button>`).join('');
  document.body.appendChild(bar);
  const set = l => { sec.dataset.lay = l; bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === String(l))); };
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { set(b.dataset.l); sec.scrollIntoView({ block: 'start' }); } });
  set(sec.dataset.lay || '0');
})();
