import re
S='/home/claude/pool_app/site/'
css='\n'.join(open(S+'src/'+f).read() for f in ('site.css','site-extra.css')).replace('url(assets/','url(/assets/')
PH=[('dorm-candles','Dorm 3C'),('hotpot-table','Hotpot Sundays'),('blanket-laugh','Park day'),('boardgame-laugh','Game night'),('pizza-duo','Pizza run'),('dorm-floor','Hallway hangs')]
HEAD_TXT='<h2 class="bh">Money is social now</h2><p class="bs">The best parts of life happen with other people. With Pool, your group shares one pool of money, and everyone spends it with their own&nbsp;card.</p>'
def sec(label, desc, inner):
    return f'<div class="sv-lab"><b>{label}</b><span>{desc}</span></div><section class="eps eps1 sv-sec"><div class="epc">{HEAD_TXT}{inner}</div></section>'
A='<div class="sva">'+''.join(f'<span class="sva-c"><img src="/assets/soc-{k}-sq.webp" alt="" loading="lazy">{t}</span>' for k,t in PH)+'</div>'
B='<div class="svb">'+''.join(f'<figure class="svb-p" style="--r:{r}deg;--d:{i*0.35}s"><img src="/assets/soc-{k}-sq.webp" alt="" loading="lazy"><figcaption>{t}</figcaption></figure>' for i,((k,t),r) in enumerate(zip(PH,(-6,4,-3,5,-5,3))))+'</div>'
tiles=''.join(f'<li class="svc-t"><img src="/assets/soc-{k}-pt.webp" alt="" loading="lazy"><span>{t}</span></li>' for k,t in PH)
C=f'<div class="svc"><ul class="svc-r">{tiles}{tiles.replace("<li class=\"svc-t\">","<li class=\"svc-t\" aria-hidden=\"true\">")}</ul></div>'
RING=['#E01B33,#FF6A6A','#BDF23C,#ECFF7A','#5B3BE8,#8466FF','#E8318F,#FF6FB8','#FF7A2F,#FFB067','#2B54F0,#4E7BFF']
D='<div class="svd">'+''.join(f'<span class="svd-s" style="--g:linear-gradient(140deg,{g});--d:{i*0.08}s"><i><img src="/assets/soc-{k}-sq.webp" alt="" loading="lazy"></i>{t}</span>' for i,((k,t),g) in enumerate(zip(PH,RING)))+'</div>'
VCSS='''
.sc.sc.sv{height:auto;min-height:100vh;overflow:visible;overflow-x:clip;padding-bottom:6vw}
.sv-top{padding:calc(3*var(--u)) calc(5*var(--u)) 0;text-align:center}
.sv-top h1{margin:0;font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:clamp(26px,2.4*var(--u),40px);color:var(--ink)}
.sv-top p{margin:8px auto 0;max-width:640px;font-size:16px;color:color-mix(in srgb,var(--ink) 75%,transparent)}
.sv-lab{display:flex;align-items:baseline;justify-content:center;gap:10px;flex-wrap:wrap;margin:calc(5*var(--u)) auto 0;padding:10px 18px;width:max-content;max-width:92%;border-radius:999px;background:var(--ink);color:#fff;font-size:15px}
.sv-lab b{font-family:"Titan One",system-ui,sans-serif;font-weight:400;font-size:17px}
.sv-lab span{opacity:.8}
.sv-sec{padding:calc(3*var(--u)) 0 calc(1*var(--u))}
.sv-sec .epc{padding-top:0;padding-bottom:0}
/* A: photo chips */
.sva{display:grid;grid-template-columns:repeat(3,max-content);justify-content:center;gap:calc(.9*var(--u));margin:calc(2.6*var(--u)) auto 0}
.sva-c{display:flex;align-items:center;gap:calc(.9*var(--u));padding:calc(.45*var(--u)) calc(1.5*var(--u)) calc(.45*var(--u)) calc(.45*var(--u));border-radius:calc(1.6*var(--u));background:#fff;color:#172B47;font-weight:700;font-size:calc(1.2*var(--u));box-shadow:0 calc(.6*var(--u)) calc(1.6*var(--u)) calc(-.6*var(--u)) rgba(23,43,71,.3)}
.sva-c img{width:calc(5.4*var(--u));height:calc(5.4*var(--u));border-radius:calc(1.2*var(--u));object-fit:cover}
/* B: polaroids */
.svb{display:flex;justify-content:center;margin:calc(3.2*var(--u)) auto 0;padding:0 calc(2*var(--u))}
.svb-p{flex:none;margin:0 calc(-.6*var(--u));padding:calc(.7*var(--u)) calc(.7*var(--u)) 0;width:calc(12.5*var(--u));background:#fff;border-radius:calc(.5*var(--u));box-shadow:0 calc(1*var(--u)) calc(2.4*var(--u)) calc(-.8*var(--u)) rgba(23,43,71,.4);transform:rotate(var(--r));animation:svbob 5s ease-in-out var(--d) infinite;transition:transform .3s}
.svb-p:nth-child(even){z-index:2}
.svb-p img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:calc(.25*var(--u))}
.svb-p figcaption{padding:calc(.7*var(--u)) 0 calc(.9*var(--u));text-align:center;font-family:"Titan One",system-ui,sans-serif;font-size:calc(1.05*var(--u));color:#172B47}
@keyframes svbob{50%{transform:rotate(var(--r)) translateY(calc(-.7*var(--u)))}}
@media (hover:hover){.svb-p:hover{transform:rotate(0) scale(1.06);z-index:5;animation-play-state:paused}}
/* C: moving strip */
.svc{margin-top:calc(3*var(--u));overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.svc-r{display:flex;gap:calc(1.2*var(--u));width:max-content;margin:0;padding:calc(1*var(--u)) 0 calc(2*var(--u));list-style:none;animation:svmove 36s linear infinite}
.svc-t{position:relative;flex:none;width:calc(13*var(--u));aspect-ratio:4/5;border-radius:calc(1.6*var(--u));overflow:hidden;box-shadow:0 calc(1*var(--u)) calc(2.2*var(--u)) calc(-1*var(--u)) rgba(23,43,71,.45)}
.svc-t:nth-child(odd){transform:rotate(-2deg)}.svc-t:nth-child(even){transform:rotate(2deg) translateY(calc(.8*var(--u)))}
.svc-t img{width:100%;height:100%;object-fit:cover;display:block}
.svc-t span{position:absolute;left:calc(.8*var(--u));bottom:calc(.8*var(--u));padding:calc(.35*var(--u)) calc(.9*var(--u));border-radius:999px;background:rgba(255,255,255,.9);color:#172B47;font-weight:700;font-size:calc(1*var(--u))}
@keyframes svmove{to{transform:translateX(calc(-50% - .6*var(--u)))}}
/* D: story rings */
.svd{display:flex;justify-content:center;gap:calc(2.2*var(--u));margin-top:calc(3*var(--u))}
.svd-s{display:flex;flex-direction:column;align-items:center;gap:calc(.8*var(--u));color:#172B47;font-weight:700;font-size:calc(1.1*var(--u));animation:svpop .6s cubic-bezier(.3,1.5,.5,1) var(--d) both}
.svd-s i{display:block;width:calc(8.6*var(--u));height:calc(8.6*var(--u));padding:calc(.35*var(--u));border-radius:50%;background:var(--g)}
.svd-s img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;border:calc(.35*var(--u)) solid #A9E4FF}
.svd-s:first-child i{animation:svring 2.4s ease-in-out infinite}
@keyframes svpop{from{opacity:0;transform:scale(.6)}}
@keyframes svring{50%{box-shadow:0 0 0 calc(.6*var(--u)) rgba(224,27,51,.18)}}
@media (max-width:759.98px){
  .sv-top{padding:22cqw 5cqw 0}
  .sv-lab{margin-top:14cqw;font-size:13px}.sv-lab b{font-size:15px}
  .sva{grid-template-columns:repeat(2,minmax(0,1fr));gap:2.4cqw;width:100%;align-self:stretch;padding:0}
  .sva-c{gap:2.4cqw;padding:1.2cqw 3.4cqw 1.2cqw 1.2cqw;border-radius:4cqw;font-size:3.7cqw}
  .sva-c img{width:13cqw;height:13cqw;border-radius:3cqw}
  .svb{flex-wrap:wrap;gap:5cqw 0;padding:0;align-self:stretch}
  .svb-p{width:27cqw;margin:0 -.6cqw;padding:1.6cqw 1.6cqw 0;border-radius:1.4cqw}
  .svb-p figcaption{font-size:3.2cqw;padding:2cqw 0 2.4cqw}
  .svc{align-self:stretch;margin-left:-5cqw;margin-right:-5cqw}
  .svc-r{gap:3cqw}.svc-t{width:36cqw;border-radius:4.4cqw}.svc-t span{font-size:3.2cqw;left:2.4cqw;bottom:2.4cqw;padding:1cqw 2.6cqw}
  .svd{justify-content:flex-start;gap:4cqw;overflow-x:auto;padding:1cqw 5cqw 3cqw;scrollbar-width:none;align-self:stretch;width:auto;margin-left:-5cqw;margin-right:-5cqw}
  .svd::-webkit-scrollbar{display:none}
  .svd-s{flex:none;font-size:3.4cqw;gap:2cqw}.svd-s i{width:21cqw;height:21cqw;padding:.9cqw}.svd-s img{border-width:.9cqw}
}
@media (prefers-reduced-motion:reduce){.svb-p,.svc-r,.svd-s,.svd-s i{animation:none}}
'''
html=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex, nofollow"><title>Pool: Money is social now, 4 options</title>
<link rel="preload" href="/assets/bea03247c7.woff2" as="font" type="font/woff2" crossorigin><style>{css}{VCSS}</style></head><body>
<div class="sc pal-skyred ty0 sv">
<div class="sv-top"><h1>Money is social now: 4 options</h1><p>Same heading and copy in each. Only the bubbles change: real photos of friends together. Scroll through, then tell me A, B, C or D.</p></div>
{sec('A · Photo chips','The current bubbles, with a real photo instead of a face',A)}
{sec('B · Polaroids','Small tilted prints in a row, gently floating',B)}
{sec('C · Moving strip','A slow, endless strip of photo tiles',C)}
{sec('D · Story rings','Story-style circles in the Pool colours',D)}
</div></body></html>'''
import os
os.makedirs(S+'dist/social-options',exist_ok=True)
open(S+'dist/social-options/index.html','w').write(html)
print('written',len(html))
