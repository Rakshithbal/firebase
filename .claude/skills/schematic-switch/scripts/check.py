# every rendered frame: black, frozen, one-frame flicker, sudden jumps (switches are expected to change fast), plus per-frame trend
import numpy as np, sys, json
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as P
g=lambda i:np.asarray(Image.open(f'out/frames/f{i:04d}.png').convert('RGB').reduce(6),np.float32); T=json.load(open("timing.json")); N=round(T["dur"]*T["fps"])
with P(8) as p:f=list(p.map(g,range(N)))
D=lambda a,b:float(abs(f[a]-f[b]).mean());m=np.array([0]+[D(i,i-1) for i in range(1,N)])
print('frames',N,'darkest mean',round(min(x.mean() for x in f),1),'black',[i for i in range(N) if f[i].mean()<4],'frozen',[i for i in range(1,N) if m[i]<.05])
print('flicker',[i for i in range(1,N-1) if min(m[i],m[i+1])>.8 and D(i-1,i+1)<.7*min(m[i],m[i+1])])
print('jumps',[(i,round(float(m[i]),1)) for i in range(2,N-1) if m[i]>1.8*max(m[i-1],m[i+1],.5)])
b=np.array([x.mean() for x in f]); print('brightness flicker',[i for i in range(1,N-1) if (b[i]-b[i-1])*(b[i+1]-b[i])<0 and min(abs(b[i]-b[i-1]),abs(b[i+1]-b[i]))>.35])
# local flicker: any small area that pops for one frame
L=[]; 
for i in range(1,N-1):
    a=np.abs(f[i]-(f[i-1]+f[i+1])/2).mean(2); h,w=a.shape; q=a[:h//10*10,:w//10*10].reshape(h//10,10,w//10,10).mean((1,3)); L.append((round(float(q.max()),1),i))
print('largest local pops',sorted(L,reverse=True)[:14]); print('change per 10 frames',np.round(m[:N//10*10].reshape(-1,10).mean(1),1).tolist())
