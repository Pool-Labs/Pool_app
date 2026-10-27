import random, math, colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
random.seed(11)
S='/tmp/claude-0/-home-user-Pool-app/e81408fd-b2e1-5f49-ba51-871c5a949fdf/scratchpad/v7/'
A='/home/user/Pool_app/prototypes/v7/assets/'
W,H=2400,520
tex=Image.open(S+'sky/lawn.jpg').convert('RGB'); print(tex.size)
tex=tex.crop((0,0,1920,560)).resize((W,int(560*W/1920)))
tex=tex.crop((0,0,W,H)) if tex.height>=H else tex.resize((W,H))
tex=ImageEnhance.Color(tex).enhance(1.35); tex=ImageEnhance.Brightness(tex).enhance(1.12); tex=ImageEnhance.Contrast(tex).enhance(1.1)
def blades(n,hmin,hmax,wmin,wmax,seed):
    random.seed(seed); m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
    for _ in range(n):
        x0=random.uniform(-20,W+20); h=random.uniform(hmin,hmax); w=random.uniform(wmin,wmax); bend=random.uniform(-.4,.4)*h
        L,R=[],[]
        for i in range(9):
            t=i/8; x=x0+bend*t*t; y=H+4-h*t; hw=(w/2)*(1-t)**.8; nx=-2*bend*t; nl=math.hypot(nx,h) or 1; px,py=h/nl,nx/nl
            L.append((x-px*hw,y-py*hw)); R.append((x+px*hw,y+py*hw))
        d.polygon(L+R[::-1],fill=255)
    return m
back=blades(4200,150,330,8,14,1); front=blades(3000,180,460,9,17,2)
base=Image.new('L',(W,H),0); ImageDraw.Draw(base).rectangle([0,int(H*.55),W,H],fill=255)
out=Image.new('RGBA',(W,H),(0,0,0,0))
dark=ImageEnhance.Brightness(tex).enhance(.78).convert('RGBA'); dark.putalpha(Image.composite(Image.new('L',(W,H),255),Image.new('L',(W,H),0),ImageChops:=None) if False else back.filter(ImageFilter.GaussianBlur(1.2)))
out.alpha_composite(dark)
lit=tex.convert('RGBA'); lit.putalpha(front.filter(ImageFilter.GaussianBlur(.5))); out.alpha_composite(lit)
# subtle highlight on blade tips from above (sun)
g=np.asarray(out).astype(np.float32); yy=np.linspace(1,0,H)[:,None]
g[...,:3]*= (0.78+0.32*yy[...,None]) ; g=np.clip(g,0,255).astype(np.uint8)
out=Image.fromarray(g,'RGBA')
out.save(A+'grass.webp','WEBP',quality=86,method=6)
prev=Image.new('RGBA',(W,H),(110,185,255,255)); prev.alpha_composite(out); prev.convert('RGB').resize((1200,260)).save(S+'grass2-prev.jpg')
print('ok')
