# Checks every rendered frame: python check.py [frames folder]
import json
import numpy as np,sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as P
T=json.load(open('timing.json'));D0=sys.argv[1] if len(sys.argv)>1 else 'out/frames';cuts=[round(x['t']*T['fps']) for x in T['shots']]+[round(T['dur']*T['fps'])];N=cuts[-1]
g=lambda i:np.asarray(Image.open(f'{D0}/f{i:04d}.png').convert('RGB').resize((135,240)),np.float32)
with P(8) as p:f=list(p.map(g,range(N)))
D=lambda a,b:float(abs(f[a]-f[b]).mean());m=[0]+[D(i,i-1) for i in range(1,N)]
print('black',[i for i in range(N) if f[i].mean()<2][:9],'frozen',[i for i in range(1,N) if m[i]<.03][:9])
print('flicker',[(i,round(min(m[i],m[i+1]),1)) for i in range(1,N-1) if i not in cuts and i+1 not in cuts and min(m[i],m[i+1])>1.2 and D(i-1,i+1)<.6*min(m[i],m[i+1])][:12])
print('jumps',[(i,round(m[i],1)) for i in range(2,N-1) if i not in cuts and i+1 not in cuts and i-1 not in cuts and m[i]>2.5*max(m[i-1],m[i+1],.8)][:12])
print('brightness per shot',[(round(float(np.mean([x.mean() for x in f[a:b]]))),round(float(max((x>250).mean()*100 for x in f[a:b])),1)) for a,b in zip(cuts,cuts[1:])])
