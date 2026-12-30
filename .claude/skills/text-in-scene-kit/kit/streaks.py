"""One-frame streaks in a finished video: anything present in only one frame (min-of-differences against both neighbours). python streaks.py X9"""
import cv2,sys,numpy as np
c=cv2.VideoCapture(f'out/{sys.argv[1]}.mp4'); F=[]
while 1:
    ok,a=c.read()
    if not ok: break
    F.append(cv2.resize(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),(540,960),interpolation=3).astype(np.int16))
r=[]
for i in range(1,len(F)-1):
    d=np.minimum(F[i]-F[i-1],F[i]-F[i+1]); m=(d>9).astype(np.uint8); n,_,st,_=cv2.connectedComponentsWithStats(m)
    for s in st[1:]:
        if s[3]>40 and s[3]>5*s[2]: r.append((int(s[3]),i,int(s[0])*2,int(s[1])*2))
print('tall thin one-frame marks:',len(r),sorted(r,reverse=True)[:12]); print('by frame:',sorted({(i) for _,i,_,_ in r}))
