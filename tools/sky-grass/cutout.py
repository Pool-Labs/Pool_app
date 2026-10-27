import sys,time
from rembg import remove,new_session
from PIL import Image
S='/tmp/claude-0/-home-user-Pool-app/e81408fd-b2e1-5f49-ba51-871c5a949fdf/scratchpad/v7/'
model=sys.argv[1]; names=sys.argv[2:]
sess=new_session(model)
for n in names:
    t=time.time(); im=Image.open(S+'st2/'+n+'.jpg')
    out=remove(im,session=sess,post_process_mask=True)
    out.save(S+f'cut/{n}-{model}.png'); print(n,model,round(time.time()-t,1),'s',flush=True)
