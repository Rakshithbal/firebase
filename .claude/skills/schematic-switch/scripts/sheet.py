import os,sys
from PIL import Image
a,b,st,n,out=sys.argv[1:6]; fr=[i for i in range(int(a),int(b),int(st)) if os.path.exists(f'out/frames/f{i:04d}.png')]; w=360;h=640
s=Image.new('RGB',(int(n)*w,-(-len(fr)//int(n))*h))
for k,i in enumerate(fr):s.paste(Image.open(f'out/frames/f{i:04d}.png').resize((w,h)),(k%int(n)*w,k//int(n)*h))
s.save(out,quality=88);print(fr)
