"""Round 4: "Money that moves like your group" (the features section), four options on the live site.
Each option is the live page with the new section placed between "How a pool works" and the waitlist.
Writes r4-u0..u3.html and r4.html into the pool-website checkout given as argv[1]."""
import re, sys, shutil, pathlib
from PIL import Image

OUT = pathlib.Path(sys.argv[1])
SRC = pathlib.Path('/home/claude/pool_app/site/dist/index.html').read_text()
RAW = pathlib.Path('/home/claude/r3c/raw')
(OUT / 'assets' / 'r4').mkdir(parents=True, exist_ok=True)
for u in ['5AylXcpJn1I', 'Y5F1JAbo6IU', 'hYrnz92-bpY', 'CcPvsElwxX0']:
    im = Image.open(RAW / f'{u}.jpg').convert('RGB')
    im.resize((1000, round(1000 * im.size[1] / im.size[0])), Image.LANCZOS).save(OUT / 'assets' / 'r4' / f'{u}.webp', 'WEBP', quality=80, method=6)

FACE = ['6738eff053', '4d55660b2c', '7f87d6fa43', '5060878c07', '75dfbc8993', '17b5b9362c']
def face(i): return f'<img src="assets/{FACE[i]}.webp" alt="">'
OK = '<i class="r4ok"><svg viewBox="0 0 12 12"><path d="M3 6.2l2 2 4-4.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'
DROP = '<svg class="r4dp" viewBox="0 0 12 16"><path d="M6 1C6 1 1.5 7 1.5 10a4.5 4.5 0 0 0 9 0C10.5 7 6 1 6 1z" fill="#3BA9E0"/></svg>'
def mc(name, last, cls=''): return f'<span class="r4mc{cls}"><i>Pool</i><em>{name}</em><small>•• {last}</small></span>'

F = [  # key, title, line, photo, focus, overlay
 ('card', 'One card per pool', 'Every pool gets its own virtual card.', '5AylXcpJn1I', '50% 50%',
  mc('Ski trip', '7302', ' r4mc2') + mc('Friday dinners', '4821')),
 ('tap', 'Pick who can tap', 'The host decides who can spend, and can change it anytime.', 'Y5F1JAbo6IU', '62% 50%',
  f'<span class="r4c">{face(0)}Maya can tap{OK}</span><span class="r4c">{face(2)}Rin can tap{OK}</span><span class="r4c r4dim">{face(3)}Liv, view only</span>'),
 ('see', 'See every dollar', 'Every chip-in and every spend shows up for everyone.', 'hYrnz92-bpY', '50% 40%',
  f'<span class="r4c">{face(1)}Leo chipped in<b>+$22</b></span><span class="r4c">{face(4)}Pizza, Maya<b>−$42.80</b></span>'),
 ('drop', 'Droplets for your pool', 'Chip in on time and keep streaks to collect droplets for perks, like a custom Pool card.', 'CcPvsElwxX0', '50% 60%',
  f'<span class="r4c">{DROP}6-week streak<b>+25</b></span><span class="r4c">{DROP}Pool droplets<b>2,960</b></span>'),
]
def img(f, cls='r4im'): return f'<img class="{cls}" src="assets/r4/{f[3]}.webp" alt="" loading="lazy" style="object-position:{f[4]}">'

def u0():  # the list: photo with loose chips, and a tappable list beside it
    frames = ''.join(f'<div class="r4fr{" on" if i == 0 else ""}">{img(f)}<div class="r4ov">{f[5]}</div></div>' for i, f in enumerate(F))
    rows = ''.join(f'<li class="{"on" if i == 0 else ""}"><button type="button" data-i="{i}" aria-pressed="{str(i == 0).lower()}"><b>{f[1]}</b><span class="r4pm" aria-hidden="true"></span></button><p>{f[2]}</p></li>' for i, f in enumerate(F))
    return f'<div class="r4l" data-r4cyc="4800"><div class="r4ph" aria-hidden="true">{frames}</div><ul class="r4ls">{rows}</ul></div>'

def u1():  # four tiles: a row you swipe on a phone, four columns on a computer
    tiles = ''.join(f'<li class="r4t"><div class="r4tp">{img(f)}<div class="r4ov">{f[5]}</div></div><b>{f[1]}</b><p>{f[2]}</p></li>' for f in F)
    return f'<ul class="r4ts">{tiles}</ul>'

def u2():  # a stack of photo cards: tap or swipe and the top one goes to the back
    cards = ''.join(f'<div class="r4sc" data-k="{i}">{img(f)}<div class="r4ov">{f[5]}</div></div>' for i, f in enumerate(F))
    dots = ''.join(f'<i class="{"on" if i == 0 else ""}"></i>' for i in range(4))
    texts = ''.join(f'<div class="r4st{" on" if i == 0 else ""}"><b>{f[1]}</b><p>{f[2]}</p></div>' for i, f in enumerate(F))
    return (f'<div class="r4s" data-r4stack="4800"><button type="button" class="r4sk" aria-label="Next">{cards}</button>'
            f'<div class="r4sx">{texts}</div><div class="r4dots" aria-hidden="true">{dots}</div></div>')

def u3():  # bubbles: four round photo bubbles that float; tap one to read it
    bub = ''.join(f'<button type="button" class="r4b{" on" if i == 0 else ""}" data-i="{i}" aria-pressed="{str(i == 0).lower()}" style="--d:{i * -1.7:.1f}s"><span class="r4bp">{img(f)}</span><b>{f[1]}</b></button>' for i, f in enumerate(F))
    texts = ''.join(f'<div class="r4bt{" on" if i == 0 else ""}"><p>{f[2]}</p><div class="r4bo">{f[5]}</div></div>' for i, f in enumerate(F))
    return f'<div class="r4bs" data-r4cyc="4200"><div class="r4bg">{bub}</div><div class="r4bx">{texts}</div></div>'

CSS = r'''
.r4 .epc{padding-bottom:calc(5*var(--u))}
.r4fine{margin:calc(2.2*var(--u)) 0 0;font-size:calc(.95*var(--u));color:color-mix(in srgb,var(--ink) 60%,transparent)}
.r4c{display:inline-flex;align-items:center;gap:calc(.55*var(--u));height:calc(2.9*var(--u));padding:0 calc(1*var(--u)) 0 calc(.35*var(--u));border-radius:999px;background:#fff;color:#172B47;font-weight:600;font-size:calc(1*var(--u));white-space:nowrap;box-shadow:0 calc(.5*var(--u)) calc(1.4*var(--u)) rgba(23,43,71,.22)}
.r4c img{width:calc(2.2*var(--u));height:calc(2.2*var(--u));border-radius:50%;object-fit:cover}
.r4c b{margin-left:calc(.5*var(--u));font-family:inherit;font-size:1em;font-variant-numeric:tabular-nums;font-weight:800;letter-spacing:0}
.r4c .r4dp{width:calc(1.3*var(--u));height:calc(1.7*var(--u));margin-left:calc(.5*var(--u))}
.r4dim{opacity:.78}
.r4ok{display:grid;place-items:center;width:calc(1.5*var(--u));height:calc(1.5*var(--u));margin-left:calc(.3*var(--u));border-radius:50%;background:var(--btnbg)}
.r4ok svg{width:72%;height:72%}
.r4mc{position:relative;display:grid;align-content:space-between;width:calc(13*var(--u));aspect-ratio:1.586;padding:calc(.9*var(--u)) calc(1.1*var(--u));border-radius:calc(1*var(--u));background:var(--popbg);color:#fff;box-shadow:var(--gloss),0 calc(.8*var(--u)) calc(2*var(--u)) rgba(80,0,12,.35);text-align:left;overflow:hidden}
.r4mc::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.3) 0%,rgba(255,255,255,0) 40%)}
.r4mc i{font-style:normal;font-family:"Titan One",system-ui,sans-serif;font-size:calc(1.35*var(--u));line-height:1}
.r4mc em{font-style:normal;font-weight:700;font-size:calc(1*var(--u));line-height:1.1}
.r4mc small{font-size:calc(.8*var(--u));opacity:.85;letter-spacing:.06em}
.r4mc2{position:absolute;translate:calc(3.4*var(--u)) calc(-3.4*var(--u));rotate:7deg;scale:.92;opacity:.95}
.r4ov{position:absolute;left:calc(1.2*var(--u));bottom:calc(1.2*var(--u));display:flex;flex-direction:column;align-items:flex-start;gap:calc(.6*var(--u));z-index:2}
.r4im{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* U0 the list */
.r4l{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:calc(4*var(--u));align-items:center;width:100%;max-width:calc(78*var(--u));margin-top:calc(3.2*var(--u));text-align:left}
.r4ph{position:relative;aspect-ratio:4/5;border-radius:calc(2*var(--u));overflow:hidden;background:var(--wallbg);box-shadow:0 calc(1.4*var(--u)) calc(3.4*var(--u)) rgba(23,43,71,.22)}
.r4fr{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}
.r4fr.on{opacity:1}
.r4fr .r4ov>*{opacity:0;transform:translateY(calc(.8*var(--u)));transition:opacity .45s ease,transform .45s ease}
.r4fr.on .r4ov>*{opacity:1;transform:none}
.r4fr.on .r4ov>*:nth-child(2){transition-delay:.12s}.r4fr.on .r4ov>*:nth-child(3){transition-delay:.24s}
.r4ls{list-style:none;margin:0;padding:0}
.r4ls li{border-top:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.r4ls li:last-child{border-bottom:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.r4ls button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:calc(1.4*var(--u)) 0;border:0;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.r4ls b{font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:calc(2.2*var(--u));line-height:1.1;opacity:.45;transition:opacity .3s}
.r4ls li.on b{opacity:1}
.r4pm{position:relative;width:calc(1.2*var(--u));height:calc(1.2*var(--u));flex:none}
.r4pm::before,.r4pm::after{content:"";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:var(--ink);border-radius:2px;transition:transform .3s}
.r4pm::after{transform:rotate(90deg)}
.r4ls li.on .r4pm::after{transform:rotate(0)}
.r4ls p{margin:0;overflow:hidden;font-size:calc(1.35*var(--u));line-height:1.45;color:color-mix(in srgb,var(--ink) 80%,transparent);max-height:0;opacity:0;transition:max-height .4s ease,opacity .3s,padding .4s}
.r4ls li.on p{max-height:calc(8*var(--u));opacity:1;padding-bottom:calc(1.4*var(--u))}

/* U1 four tiles */
.r4ts{list-style:none;margin:calc(3.2*var(--u)) 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(1.6*var(--u));width:100%;max-width:calc(88*var(--u));text-align:left}
.r4tp{position:relative;aspect-ratio:3/4;border-radius:calc(1.8*var(--u));overflow:hidden;background:var(--wallbg);box-shadow:0 calc(1*var(--u)) calc(2.6*var(--u)) rgba(23,43,71,.2)}
.r4tp .r4ov{left:calc(.9*var(--u));bottom:calc(.9*var(--u))}
.r4t b{display:block;margin-top:calc(1.2*var(--u));font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:calc(1.6*var(--u));line-height:1.1}
.r4t p{margin:calc(.4*var(--u)) 0 0;font-size:calc(1.1*var(--u));line-height:1.45;color:color-mix(in srgb,var(--ink) 80%,transparent)}
.r4ts .r4mc{width:calc(10*var(--u))}

/* U2 the stack */
.r4s{display:grid;justify-items:center;margin-top:calc(3.4*var(--u));width:100%}
.r4sk{position:relative;width:calc(32*var(--u));aspect-ratio:4/5;border:0;padding:0;background:none;cursor:pointer;touch-action:pan-y}
.r4sc{position:absolute;inset:0;border-radius:calc(2*var(--u));overflow:hidden;background:var(--wallbg);box-shadow:0 calc(1.2*var(--u)) calc(3*var(--u)) rgba(23,43,71,.25);transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .5s;transform:translate(calc(var(--x,0)*1px),0) rotate(var(--r,0deg)) scale(var(--s,1));z-index:var(--z,1)}
.r4sc .r4ov>*{opacity:0;transition:opacity .4s}
.r4sc.top .r4ov>*{opacity:1}
.r4sc.out{transform:translate(120%,-6%) rotate(18deg);opacity:0;transition:transform .5s ease-in,opacity .5s ease-in}
.r4sx{position:relative;width:100%;max-width:calc(40*var(--u));min-height:calc(7.6*var(--u));margin-top:calc(2.4*var(--u))}
.r4st{position:absolute;inset:0;opacity:0;transform:translateY(calc(.6*var(--u)));transition:opacity .45s,transform .45s}
.r4st.on{opacity:1;transform:none}
.r4st b{display:block;font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:calc(2*var(--u));line-height:1.1}
.r4st p{margin:calc(.5*var(--u)) 0 0;font-size:calc(1.25*var(--u));line-height:1.45;color:color-mix(in srgb,var(--ink) 80%,transparent)}
.r4dots{display:flex;gap:calc(.6*var(--u));margin-top:calc(1*var(--u))}
.r4dots i{width:calc(.7*var(--u));height:calc(.7*var(--u));border-radius:50%;background:color-mix(in srgb,var(--ink) 25%,transparent);transition:background .3s,transform .3s}
.r4dots i.on{background:var(--ink);transform:scale(1.25)}

/* U3 bubbles */
.r4bs{display:grid;justify-items:center;width:100%;margin-top:calc(3*var(--u))}
.r4bg{display:grid;grid-template-columns:repeat(4,auto);gap:calc(3*var(--u));align-items:start}
.r4b{display:grid;justify-items:center;gap:calc(1*var(--u));border:0;background:none;padding:0;color:var(--ink);font:inherit;cursor:pointer;animation:r4bob 6s ease-in-out infinite alternate;animation-delay:var(--d)}
.r4b:nth-child(even){margin-top:calc(4*var(--u))}
.r4bp{position:relative;display:block;width:calc(15*var(--u));aspect-ratio:1;border-radius:50%;overflow:hidden;background:var(--wallbg);box-shadow:inset 0 0 0 calc(.35*var(--u)) rgba(255,255,255,.75),0 calc(1.2*var(--u)) calc(3*var(--u)) rgba(23,43,71,.22);transform:scale(.88);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.r4bp::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.55) 0,rgba(255,255,255,0) 32%),radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 62%,rgba(255,255,255,.35) 100%)}
.r4b.on .r4bp{transform:scale(1.04)}
.r4b b{font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:calc(1.35*var(--u));line-height:1.1;opacity:.5;transition:opacity .3s;max-width:calc(15*var(--u))}
.r4b.on b{opacity:1}
.r4bx{position:relative;width:100%;max-width:calc(46*var(--u));min-height:calc(9*var(--u));margin-top:calc(2.2*var(--u))}
.r4bt{position:absolute;inset:0;display:grid;justify-items:center;align-content:start;gap:calc(1*var(--u));opacity:0;transform:translateY(calc(.6*var(--u)));transition:opacity .45s,transform .45s;pointer-events:none}
.r4bt.on{opacity:1;transform:none}
.r4bt p{margin:0;font-size:calc(1.25*var(--u));line-height:1.45;color:color-mix(in srgb,var(--ink) 80%,transparent)}
.r4bo{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:calc(.6*var(--u))}
.r4bo .r4mc{width:calc(10*var(--u))}
.r4bo .r4mc2{position:relative;translate:none;rotate:-4deg;scale:1;opacity:1}
@keyframes r4bob{from{transform:translateY(calc(-.6*var(--u)))}to{transform:translateY(calc(.6*var(--u)))}}

@media (max-width:759.98px){
  .sc .r4fine{font-size:3.2cqw}
  .sc .r4c{height:8.6cqw;font-size:3.5cqw;padding:0 3cqw 0 1cqw;gap:1.6cqw}
  .sc .r4c img{width:6.6cqw;height:6.6cqw}
  .sc .r4mc{width:34cqw}.sc .r4mc i{font-size:4.2cqw}.sc .r4mc em{font-size:3.3cqw}.sc .r4mc small{font-size:2.6cqw}
  .sc .r4ov{left:3.4cqw;bottom:3.4cqw;gap:1.8cqw}
  .sc .r4l{grid-template-columns:minmax(0,1fr);gap:5cqw;max-width:none;margin-top:6cqw}
  .sc .r4ph{aspect-ratio:1/1;border-radius:5cqw}
  .sc .r4ls b{font-size:5.6cqw}.sc .r4ls button{padding:4cqw 0}.sc .r4pm{width:3.6cqw;height:3.6cqw}
  .sc .r4ls p{font-size:4cqw}.sc .r4ls li.on p{max-height:30cqw;padding-bottom:4cqw}
  .sc .r4ts{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:3.6cqw;margin:6cqw -2.4cqw 0;padding:0 8cqw 2cqw;max-width:none;width:calc(100% + 4.8cqw);scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .sc .r4ts::-webkit-scrollbar{display:none}
  .sc .r4t{flex:0 0 72cqw;scroll-snap-align:center}
  .sc .r4tp{border-radius:5cqw}.sc .r4t b{font-size:5.4cqw;margin-top:3.4cqw}.sc .r4t p{font-size:3.9cqw}
  .sc .r4ts .r4mc{width:30cqw}
  .sc .r4sk{width:76cqw}.sc .r4sc{border-radius:5cqw}
  .sc .r4sx{max-width:none;min-height:24cqw;margin-top:6cqw}.sc .r4st b{font-size:6cqw}.sc .r4st p{font-size:4cqw}
  .sc .r4dots{gap:2cqw;margin-top:3cqw}.sc .r4dots i{width:2cqw;height:2cqw}
  .sc .r4bg{grid-template-columns:repeat(2,auto);column-gap:8cqw;row-gap:4cqw}
  .sc .r4b:nth-child(even){margin-top:10cqw}
  .sc .r4bp{width:36cqw}.sc .r4b b{font-size:4.4cqw;max-width:36cqw}
  .sc .r4bx{max-width:none;min-height:34cqw;margin-top:4cqw}.sc .r4bt p{font-size:4cqw}.sc .r4bt{gap:3cqw}.sc .r4bo{gap:2cqw}
  .sc .r4bo .r4mc{width:30cqw}
}
@media (prefers-reduced-motion:reduce){.r4b{animation:none}.r4fr,.r4sc,.r4st,.r4bt,.r4bp{transition:none}}
'''

JS = r'''
(function(){
  function onScreen(el, fn){ if(!('IntersectionObserver' in window)){fn(true);return;} new IntersectionObserver(function(es){fn(es[0].isIntersecting);},{threshold:.25}).observe(el); }
  document.querySelectorAll('[data-r4cyc]').forEach(function(box){
    var btns=[].slice.call(box.querySelectorAll('button[data-i]')), n=btns.length, i=0, t=null, manual=false, ms=+box.getAttribute('data-r4cyc');
    var frames=box.querySelectorAll('.r4fr'), rows=box.querySelectorAll('.r4ls li'), texts=box.querySelectorAll('.r4bt');
    function set(k){ i=k;
      btns.forEach(function(b,j){ b.setAttribute('aria-pressed', j===k?'true':'false'); b.classList.toggle('on', j===k && b.classList.contains('r4b')); });
      [frames,rows,texts].forEach(function(L){ [].forEach.call(L,function(e,j){ e.classList.toggle('on', j===k); }); }); }
    btns.forEach(function(b,j){ b.addEventListener('click', function(){ manual=true; clearInterval(t); set(j); }); });
    onScreen(box, function(v){ clearInterval(t); if(v && !manual) t=setInterval(function(){ set((i+1)%n); }, ms); });
  });
  document.querySelectorAll('[data-r4stack]').forEach(function(box){
    var k=box.querySelector('.r4sk'), cards=[].slice.call(box.querySelectorAll('.r4sc')), texts=box.querySelectorAll('.r4st'), dots=box.querySelectorAll('.r4dots i');
    var order=cards.map(function(c,j){return j;}), t=null, manual=false, busy=false, ms=+box.getAttribute('data-r4stack');
    var pose=[[0,0,1],[14,4,.96],[-12,-5,.92],[6,8,.88]];
    function lay(){ order.forEach(function(ci,pos){ var c=cards[ci], p=pose[pos]; c.style.setProperty('--x',p[0]); c.style.setProperty('--r',p[1]+'deg'); c.style.setProperty('--s',p[2]); c.style.setProperty('--z',10-pos); c.classList.toggle('top',pos===0); });
      var top=order[0]; [].forEach.call(texts,function(e,j){e.classList.toggle('on',j===top);}); [].forEach.call(dots,function(e,j){e.classList.toggle('on',j===top);}); }
    function next(){ if(busy) return; busy=true; var c=cards[order[0]]; c.classList.add('out');
      setTimeout(function(){ order.push(order.shift()); c.style.transition='none'; c.classList.remove('out'); lay(); c.offsetWidth; c.style.transition=''; busy=false; }, 480); }
    lay();
    k.addEventListener('click', function(){ manual=true; clearInterval(t); next(); });
    var sx=null; k.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    k.addEventListener('touchend',function(e){ if(sx!==null && Math.abs(e.changedTouches[0].clientX-sx)>40){ manual=true; clearInterval(t); next(); e.preventDefault(); } sx=null; });
    onScreen(box, function(v){ clearInterval(t); if(v && !manual) t=setInterval(next, ms); });
  });
})();
'''

OPTS = {
 'U0': ('The list', u0, 'v12’s Klarna-style list, rebuilt in the new look: one photo with loose chips, and four lines beside it. Tap a line, or let it move on by itself.'),
 'U1': ('Four tiles', u1, 'Four photos side by side, each with its chips, a title and one line. On a phone it is one row you swipe. Nothing to tap.'),
 'U2': ('The stack', u2, 'A stack of four photos. Tap or swipe and the top one flies to the back, and the next feature shows under it.'),
 'U3': ('Bubbles', u3, 'The wildcard. Four round photo bubbles that float like they are in the pool. Tap one and its line and chips show underneath.'),
}

def page(oid, name, fn):
    sec = (f'<section class="eps eps3 r4" id="features" aria-labelledby="h-feat"><div class="epc">'
           f'<h2 class="bh" id="h-feat">Money that moves like your group</h2>{fn()}'
           f'<p class="r4fine">Example groups and amounts.</p></div></section>')
    s = SRC
    anchor = '<section class="eps eps3" id="join"'
    assert s.count(anchor) == 1
    s = s.replace(anchor, sec + anchor, 1)
    s = s.replace('</head>', f'<style>{CSS}</style></head>', 1)
    tag = (f'<div class="r3tag" aria-hidden="true"><b>{oid}</b> {name}</div>'
           '<style>.r3tag{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:99;pointer-events:none;'
           'font:600 12px/1 Figtree,system-ui,sans-serif;color:#172B47;background:rgba(255,255,255,.82);padding:7px 10px;border-radius:999px;'
           'box-shadow:0 2px 8px rgba(23,43,71,.18);animation:r3out .4s 2.6s ease forwards}.r3tag b{font-weight:800;margin-right:4px}'
           '@keyframes r3out{to{opacity:0;visibility:hidden}}</style>')
    s = s.replace('</body>', f'<script>{JS}</script>{tag}</body>', 1)
    s = re.sub(r'<title>[^<]*</title>', f'<title>Round 4 {oid}: {name}</title>', s, count=1)
    s = re.sub(r'<link rel="canonical"[^>]*>', '', s)
    s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">', 1)
    return s

items = []
for oid, (name, fn, idea) in OPTS.items():
    (OUT / f'r4-{oid.lower()}.html').write_text(page(oid, name, fn))
    items.append(f'<li><a class="go" href="r4-{oid.lower()}.html#features"><b>{oid}</b> {name}</a><span>{idea}</span></li>')
(OUT / 'r4.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Round 4: Money that moves like your group</title><style>body{margin:0;font:16px/1.45 system-ui,sans-serif;background:#A9E4FF;color:#172B47}
main{max-width:560px;margin:0 auto;padding:28px 20px 60px}h1{font-size:28px;margin:0 0 6px}p{margin:0 0 20px}ul{list-style:none;padding:0;margin:0;display:grid;gap:14px}
a.go{display:block;padding:16px 18px;border-radius:18px;background:#fff;color:#172B47;text-decoration:none;font-weight:700;font-size:18px;box-shadow:0 2px 10px rgba(23,43,71,.12)}
li span{display:block;margin:6px 4px 0;font-size:14px;color:#3A4E68}</style></head><body><main><h1>Round 4: Money that moves like your group</h1>
<p>The next section after “How a pool works”. Same four features in every option (one card per pool, pick who can tap, see every dollar, droplets); only the design changes. Each link opens the live site at this section.</p><ul>''' + ''.join(items) + '</ul></main></body></html>')
print('wrote', sorted(p.name for p in OUT.glob('r4*.html')))
