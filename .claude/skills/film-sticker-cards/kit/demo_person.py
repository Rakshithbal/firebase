"""A drawn stand-in, so the sample runs without anyone's footage: writes person/cut, person/stk and person/raw (60 pictures that loop)."""
import os,cv2,numpy as np
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'person'); W,H,Z=1080,1280,2
for d in('cut','stk','raw'): os.makedirs(f'{O}/{d}',exist_ok=True)
G=lambda m,r:cv2.GaussianBlur(m,(0,0),r)
for k in range(60):
    u=k/60*2*np.pi; dx,dy=np.sin(u)*8,np.cos(2*u)*4; c=np.zeros((H,W,3),np.float32); al=np.zeros((H,W),np.float32)
    def put(col,draw,top=1.18,bot=.72):
        m=np.zeros((H*Z,W*Z),np.uint8); draw(m); m=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255; ys=np.where(m.max(1)>.5)[0]; sh=np.interp(np.arange(H),[ys[0],ys[-1]],[top,bot])[:,None]*np.interp(np.arange(W),[250,830],[1.12,.84])[None]
        c[:]=c*(1-m[...,None])+np.clip(np.float32(col)*sh[...,None],0,255)*m[...,None]; al[:]=np.maximum(al,m)
    P=lambda *p:(np.array(p,np.float32)*Z).astype(np.int32); E=lambda m,x,y,a,b,v=255,ang=0:cv2.ellipse(m,tuple(P(x,y)),tuple(P(a,b)),ang,0,360,v,-1,cv2.LINE_AA); F=lambda m,pts:cv2.fillPoly(m,[P(*pts)],255,cv2.LINE_AA)
    put((52,74,120),lambda m:F(m,[(430,560),(650,560),(880,660),(1010,1280),(70,1280),(200,660)])); put((236,236,230),lambda m:F(m,[(450,560),(630,560),(540,800)])); x,y=540+dx,345+dy
    put((214,158,120),lambda m:F(m,[(470+dx,440),(610+dx,440),(625,600),(540,680),(455,600)]),.9,.75); put((44,30,26),lambda m:E(m,x,y-40,158,170)); put((226,172,134),lambda m:E(m,x,y+20,126,160)); put((44,30,26),lambda m:F(m,[(x-140,y-70),(x-60,y-175),(x+80,y-180),(x+145,y-60),(x+90,y-85),(x+20,y-70),(x-60,y-95)]))
    for s in(-1,1): put((250,250,250),lambda m:E(m,x+s*48,y+5,23,2 if k in(20,21,22) else 15)); put((30,22,20),lambda m:E(m,x+s*48+2,y+6,9,1 if k in(20,21,22) else 11)); put((44,30,26),lambda m:E(m,x+s*50,y-30,30,6,255,s*6))
    put((176,92,84),lambda m:E(m,x,y+98,34,6+12*abs(np.sin(u*3)))); put((188,128,98),lambda m:E(m,x+4,y+48,13,18))
    rgb=c.astype(np.uint8); Image.fromarray(np.dstack([rgb,(al*255).astype(np.uint8)])).save(f'{O}/cut/{k:04d}.webp',quality=88); v=np.clip((G(cv2.dilate((al>.5).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25))).astype(np.float32),2.2)-.3)/.4,0,1); v=np.maximum(v,al)
    q=np.where(v[...,None]>.01,(c*al[...,None]+255*(v-al)[...,None].clip(0))/np.maximum(v,.01)[...,None],255); Image.fromarray(np.dstack([np.clip(q,0,255).astype(np.uint8),(v*255).astype(np.uint8)])).save(f'{O}/stk/{k:04d}.webp',quality=88)
    room=np.zeros((H,W,3),np.float32)+np.float32([206,214,222])*np.linspace(1.05,.86,W)[None,:,None]; room[:,:200]*=np.float32([1.02,.98,.86]); cv2.imwrite(f'{O}/raw/{k:04d}.jpg',(rgb*al[...,None]+room*(1-al[...,None])).clip(0,255).astype(np.uint8)[...,::-1],[1,90])
print('60 pictures of the stand-in are ready')
