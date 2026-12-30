"""Looks at every finished frame: missing, black, frozen, flashes, jumps, black holes in the picture. python check.py out/png"""
import cv2,numpy as np,sys,os
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1]; NF=1200; miss=[i for i in range(NF) if not os.path.exists(f'{D}/f{i:04d}.png')]; print('missing',len(miss),miss[:5])
def rd(i): x=cv2.imread(f'{D}/f{i:04d}.png'); return (x.shape,cv2.resize(x,(270,480),interpolation=cv2.INTER_AREA))
with ThreadPoolExecutor(5) as e: Q=list(e.map(rd,range(NF)))
print('sizes',{q[0] for q in Q}); F=[q[1].astype('f4') for q in Q]; g=[f.mean(2) for f in F]; m=np.array([a.mean() for a in g]); print('darkest mean',m[10:1172].min().round(1),'at',int(m[10:1172].argmin()+10))
d=np.array([np.abs(a-b).mean() for a,b in zip(g,g[1:])]); print('frozen',[i for i in range(NF-1) if d[i]<.12 and 5<i<1190][:10])
j=[i for i in range(2,NF-3) if d[i]>2.2*np.median(np.r_[d[max(0,i-5):i],d[i+1:i+6]])+.6]; print('jumps',j)
fl=[i for i in range(1,NF-1) if abs(m[i]-(m[i-1]+m[i+1])/2)>.8]; print('flashes',fl)
bk=[(i,int((F[i].max(2)<5).sum())) for i in range(15,1170)]; w=[b for b in bk if b[1]>250]; print('frames with pure black patches',len(w),w[:3],w[-1:] )
# one-frame blotches: a small area that differs from both neighbours, which agree with each other
bl=[]
for i in range(1,NF-1):
    a=np.abs(cv2.blur(g[i],(9,9))-cv2.blur((g[i-1]+g[i+1])/2,(9,9))); n=np.abs(cv2.blur(g[i-1]-g[i+1],(9,9))); s=a-n*.6
    if s.max()>14: bl.append((i,int(s.max())))
print('one-frame blotches',len(bl),sorted(bl,key=lambda b:-b[1])[:8])
