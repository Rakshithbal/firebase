"""Cut a speaker out of a clip filmed with a still camera. No model and no credits needed: it rebuilds the empty room and subtracts it.
  python3 cutout.py clip.mp4 --face 551 945 330 --test 20 300 700      look at person_test.jpg first
  python3 cutout.py clip.mp4 --face 551 945 330                        all frames -> person/cut person/stk person/raw
--face CX CY HEIGHT   middle of the face and its height (chin to hairline), in pixels of the clip made 1080x1920
--dark                dark clothes or hair in front of light walls (makes the edge much safer there)
--captions Y0 Y1      white words burned in between these rows: they are replaced with cloth borrowed from nearby moments
--ignore X0 Y0 X1 Y1  a dark thing in the room near him (can be given more than once)
--grade 0             keep the clip's own light. Default 1 lifts a dim clip a little. Never used to change a face.
If ~/.rembg/models/u2net_human_seg is on this computer, --model uses it instead. Ask before downloading it."""
import argparse,os,shutil,subprocess,sys,warnings
import cv2,numpy as np
from PIL import Image
warnings.simplefilter('ignore'); HERE=os.path.dirname(os.path.abspath(__file__)); W,H,CH=1080,1920,1280
a=argparse.ArgumentParser(formatter_class=argparse.RawDescriptionHelpFormatter,description=__doc__); a.add_argument('clip'); a.add_argument('--face',nargs=3,type=float,default=[540,900,330]); a.add_argument('--test',nargs='*',type=int); a.add_argument('--dark',action='store_true'); a.add_argument('--captions',nargs=2,type=int); a.add_argument('--ignore',nargs=4,type=int,action='append',default=[]); a.add_argument('--grade',type=int,default=1); a.add_argument('--model',action='store_true'); a.add_argument('--out',default=os.path.join(HERE,'person')); a.add_argument('--start',type=float,default=0); a.add_argument('--length',type=float); a.add_argument('--jobs',type=int,default=max(1,(os.cpu_count() or 2)))
A=a.parse_args(); CX,CYF,FS=A.face; TOP=int(CYF-345*FS/330); CY=CYF-TOP           # the picture is moved so the hair starts 150 px from the top
w,h=360,427; k3=3.0; cx,cy,s=CX/k3,CY/k3,FS/k3; TMP=os.path.join(HERE,'_frames.npy')
def read():
    c=['ffmpeg','-v','error']+(['-ss',str(A.start)] if A.start else [])+(['-t',str(A.length)] if A.length else [])+['-i',A.clip,'-vf',f'fps=30,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}','-f','rawvideo','-pix_fmt','bgr24','-']
    p=subprocess.Popen(c,stdout=subprocess.PIPE); L=[]; n=0; f=open(TMP,'wb')
    while len(b:=p.stdout.read(W*H*3))==W*H*3:
        g=np.frombuffer(b,np.uint8).reshape(H,W,3); o=np.zeros((CH,W,3),np.uint8); y0,y1=max(0,TOP),min(H,TOP+CH); o[y0-TOP:y1-TOP]=g[y0:y1]; f.write(o.tobytes()); n+=1
    f.close(); return n
def frames(): n=os.path.getsize(TMP)//(CH*W*3); return np.memmap(TMP,np.uint8,'r',shape=(n,CH,W,3))
poly=lambda P:np.array([[cx+x*s,cy+y*s] for x,y in P],np.int32)
MAYBE=poly([(-.3,.45),(.29,.45),(.97,.91),(1.25,2.84),(-1.12,2.84),(-.89,.91)]); SURE=poly([(-.3,.68),(.29,.68),(.72,1.14),(.81,2.6),(-.71,2.6),(-.66,1.14)])
R,C=np.arange(h)[:,None],np.arange(w)[None]; E=lambda c,r:(tuple(int(v) for v in c),tuple(int(v) for v in r))
def seeds(small,P=None,K=None):
    m=np.full((h,w),cv2.GC_PR_BGD,np.uint8); c,r=E((cx,cy),(.56*s,.77*s)); cv2.ellipse(m,c,r,0,0,360,cv2.GC_PR_FGD,-1); cv2.fillPoly(m,[MAYBE],cv2.GC_PR_FGD); side=R>cy+.32*s
    if P is not None:
        d=np.abs(small.astype(np.float32)-P).max(-1); m[K&(d>38)&side]=cv2.GC_PR_FGD; m[K&(d<11)]=cv2.GC_BGD
    c,r=E((cx,cy),(.3*s,.5*s)); cv2.ellipse(m,c,r,0,0,360,cv2.GC_FGD,-1); cv2.fillPoly(m,[SURE],cv2.GC_FGD)
    m[np.broadcast_to(R<cy-.64*s,m.shape)]=cv2.GC_BGD; m[(R<cy+.05*s)&(C<cx-.75*s)]=cv2.GC_BGD; m[(R<cy+.59*s)&(C>cx+.84*s)]=cv2.GC_BGD
    if P is not None:
        if A.dark: m[(small.max(-1)<78)&(R>=cy+.19*s)&(R<cy+1.9*s)&(C>=24)]=cv2.GC_FGD
        m[K&(d>58)&side&(C>=20)&((C<cx-.87*s)|(R>cy+1.33*s))]=cv2.GC_FGD
    for x0,y0,x1,y1 in A.ignore: z=(slice(max(0,(y0-TOP)//3),(y1-TOP)//3),slice(x0//3,x1//3)); q=m[z]; q[small[z].max(-1)<70]=cv2.GC_BGD
    return m
def cut(small,m,it=4):
    b,f=np.zeros((1,65)),np.zeros((1,65)); cv2.grabCut(small,m,None,b,f,it,cv2.GC_INIT_WITH_MASK); return ((m==1)|(m==3)).astype(np.uint8)
def tidy(o):
    o=cv2.morphologyEx(o,cv2.MORPH_OPEN,np.ones((3,3))); nl,lab,st,_=cv2.connectedComponentsWithStats(o,connectivity=4); keep=1+np.argmax(st[1:,4])
    for i in range(1,nl):
        if i!=keep and not(st[i,4]>500 and st[i,1]>cy): o[lab==i]=0
    nl,lab,st,_=cv2.connectedComponentsWithStats((1-o).astype(np.uint8),connectivity=4)
    for i in range(1,nl):
        if st[i,4]<170: o[lab==i]=1
    return o
def room(F):
    """the empty room: the middle value of every pixel over the moments when he is not in front of it"""
    ks=range(0,len(F),max(1,len(F)//40)); X=np.array([F[k] for k in ks],np.float32); V=np.array([cv2.resize(cv2.dilate(cut(t:=cv2.resize(F[k],(w,h),interpolation=cv2.INTER_AREA),seeds(t),5),np.ones((9,9))),(W,CH),interpolation=cv2.INTER_NEAREST) for k in ks]).astype(bool)
    X[V]=np.nan; P=np.nanmedian(X,0); K=(~V).sum(0)>=2; y=np.arange(CH)[:,None]
    if A.dark: K&=~((np.nan_to_num(P).mean(-1)<112)&(y>CY+.05*FS)&(np.arange(W)[None]>62))
    return np.nan_to_num(P),K
# ---- burned-in captions
def capmask(f):
    y0,y1=[v-TOP for v in A.captions]; b=f[y0:y1]; m=((b.min(-1)>200)&(b.max(-1).astype(int)-b.min(-1)<30)).astype(np.uint8); nl,lab,st,_=cv2.connectedComponentsWithStats(m,connectivity=8)
    for i in range(1,nl):
        if st[i,2]>420 or st[i,3]>95: m[lab==i]=0
    m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))); z=cv2.warpAffine(m,np.float32([[1,0,6],[0,1,6]]),(m.shape[1],m.shape[0])); return cv2.dilate(m|z,np.ones((3,3)))
def changes(F):
    y0,y1=[v-TOP for v in A.captions]; L=None; o=[0]
    for k in range(len(F)):
        m=F[k][y0:y1,60:1020].min(-1)>222
        if L is not None and (m^L).sum()>2500 and k-o[-1]>4: o.append(k)
        L=m
    return o+[len(F)]
def uncaption(F,k,CHG,dis):
    g=F[k].copy(); m=capmask(g)
    if m.sum()<300: return g
    y0,y1=[v-TOP for v in A.captions]; B0,B1=max(0,y0-90),min(CH,y1+110); q0,q1=y0-B0,y1-B0; cur=g[B0:B1].copy(); cur[q0:q1]=cv2.inpaint(g[y0:y1],m,4,cv2.INPAINT_TELEA); M=np.zeros((B1-B0,W),np.float32); M[q0:q1]=m; keep=1-M; gc=cv2.cvtColor(cur,cv2.COLOR_BGR2GRAY); j=max(i for i in range(len(CHG)) if CHG[i]<=k); near=[]
    for u in range(1,7):
        for q in ((CHG[j-u+1]-3) if j-u+1>0 else -1,(CHG[j+u]+4) if j+u<len(CHG)-1 else -1):
            if 0<=q<len(F) and len(near)<7: near.append(q)
    yy,xx=np.mgrid[0:B1-B0,0:W].astype(np.float32); G=lambda x,r:cv2.GaussianBlur(x,(0,0),r); wk,wd=G(keep,9)+1e-3,G(keep,14)+1e-3; best=np.full(M.shape,1e9,np.float32); out=cur.astype(np.float32).copy(); ST=[]
    for q in near:
        src=F[q]; cm=np.zeros_like(M); cm[q0:q1]=capmask(src); c=src[B0:B1]; cf=c.copy(); cf[q0:q1]=cv2.inpaint(c[q0:q1],cm[q0:q1].astype(np.uint8),3,cv2.INPAINT_TELEA); fl=dis.calc(gc,cv2.cvtColor(cf,cv2.COLOR_BGR2GRAY),None); fl=np.dstack([G(fl[...,i]*keep,9)/wk for i in(0,1)]); rm=lambda x:cv2.remap(x,xx+fl[...,0],yy+fl[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        wp=rm(c).astype(np.float32); bad=rm(cv2.dilate(cm,np.ones((3,3))))>.02; z=wp+np.clip(G((cur-wp)*keep[...,None],14)/wd[...,None],-25,25); e=G(np.abs(z-cur).mean(-1)*keep,9)/wk; e[bad]=1e6; t=e<best; out[t]=z[t]; best=np.where(t,e,best); z[bad|(e>14)]=np.nan; ST.append(z[q0:q1])
    if ST: ST=np.array(ST); nv=(~np.isnan(ST[...,0])).sum(0)>=3; out[q0:q1][nv]=np.nanmedian(ST,0)[nv]
    tw=np.clip((best-20)/10,0,1)[...,None]; z=np.maximum(G(M,1.5),M)[...,None]; g[B0:B1]=np.clip(cur*(1-z)+(out*(1-tw)+cur*tw)*z,0,255).astype(np.uint8); return g
# ---- soft edge, wall colour taken out of the hair, light
def matte(g,o,P,K):
    bx=lambda x:cv2.boxFilter(x,-1,(21,21)); G=g.astype(np.float32); I=cv2.cvtColor(g,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; p=cv2.GaussianBlur(cv2.resize(o.astype(np.float32),(W,CH)),(0,0),2); mI,mp=bx(I),bx(p); q=(bx(I*p)-mI*mp)/(bx(I*I)-mI*mI+4e-4); al=np.clip((bx(q)*I+bx(mp-q*mI)-.3)/.5,0,1); hard=(p>.5).astype(np.uint8); al=np.maximum(al,cv2.erode(hard,np.ones((25,25))))*cv2.dilate(hard,np.ones((31,31))); e=al[...,None]
    return np.clip(np.where(K[...,None]&(e>.05)&(e<.98),(G-(1-e)*P)/np.maximum(e,.25),G),0,255) if P is not None else G,al
def light(x):
    x=x/255.
    if A.grade: x=x*1.30; x=x/(1+np.maximum(x-.62,0)*.55); l=x.mean(-1,keepdims=True); x=np.clip((l+(x-l)*1.16)*np.float32([.97,1,1.04]),0,1); x=x+.4*(x-.5)*x*(1-x)
    return (np.clip(x,0,1)*255).astype(np.uint8)
def sticker(c,al):
    b=cv2.morphologyEx((al>.5).astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9))); v=np.maximum(np.clip((cv2.GaussianBlur(cv2.dilate(b,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25))).astype(np.float32),(0,0),2.2)-.3)/.4,0,1),al); q=np.where(v[...,None]>.01,(c*al[...,None]+255*(v-al)[...,None].clip(0))/np.maximum(v,.01)[...,None],255); return np.dstack([np.clip(q,0,255).astype(np.uint8),(v*255).astype(np.uint8)])
S={}
def init():
    cv2.setNumThreads(1); S['F']=frames(); S['dis']=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); z=np.load(TMP+'.room.npz'); S['P'],S['K'],S['chg']=z['P'],z['K'],list(z['chg'])
    if A.model:
        from rembg import new_session; S['m']=new_session('u2net_human_seg')
    S['p3'],S['k3']=cv2.resize(S['P'],(w,h),interpolation=cv2.INTER_AREA),cv2.resize(S['K'].astype(np.uint8),(w,h),interpolation=cv2.INTER_NEAREST)>0
def one(k,save=True):
    g=uncaption(S['F'],k,S['chg'],S['dis']) if A.captions else S['F'][k].copy(); t=cv2.resize(g,(w,h),interpolation=cv2.INTER_AREA)
    if A.model:
        from rembg import remove; al=np.asarray(remove(Image.fromarray(g[...,::-1]),session=S['m'],only_mask=True).resize((W,CH)),np.float32)/255; fg=g.astype(np.float32); al=np.clip((cv2.GaussianBlur(al,(0,0),1.2)-.5)/.35,0,1)
    else: fg,al=matte(g,tidy(cut(t,seeds(t,S['p3'],S['k3']))),S['P'],S['K'])
    c=light(fg)[...,::-1]
    if not save: return c*al[...,None]+np.float32([255,90,30])*(1-al[...,None])
    Image.fromarray(np.dstack([c,(al*255).astype(np.uint8)])).save(f'{A.out}/cut/{k:04d}.webp',quality=88,method=0); Image.fromarray(sticker(c,al)).save(f'{A.out}/stk/{k:04d}.webp',quality=88,method=0); cv2.imwrite(f'{A.out}/raw/{k:04d}.jpg',g,[1,90])
if __name__=='__main__':
    if A.model and not os.path.exists(os.path.expanduser('~/.rembg/models/u2net_human_seg/u2net_human_seg.onnx')): sys.exit('The cut-out model is not on this computer. Nothing was downloaded: ask first, or leave out --model.')
    n=read(); F=frames(); cv2.setNumThreads(A.jobs); P,K=room(F); np.savez(TMP+'.room.npz',P=P,K=K,chg=changes(F) if A.captions else [0,n])
    if A.test is not None:
        init(); ks=[k for k in (A.test or [0,n//4,n//2,3*n//4]) if k<n]; cv2.imwrite(os.path.join(HERE,'person_test.jpg'),np.hstack([cv2.resize(one(k,False)[...,::-1].astype(np.uint8),(540,640),interpolation=cv2.INTER_AREA) for k in ks])); print('look at person_test.jpg:',ks)
    else:
        from multiprocessing import get_context                    # fresh helpers: copied ones hang after OpenCV has used its own threads
        for d in('cut','stk','raw'): os.makedirs(f'{A.out}/{d}',exist_ok=True)
        with get_context('spawn').Pool(A.jobs,init) as p:
            for i,_ in enumerate(p.imap_unordered(one,range(n),4)):
                if i%100==0: print(i,'of',n,flush=True)
        print('done. In story.js set frames:',n)
    os.remove(TMP); os.remove(TMP+'.room.npz')
