import sys,glob,os
from PIL import Image,ImageDraw
d=sys.argv[1]; out=sys.argv[2]
fs=sorted(glob.glob(d+'/t*.jpg')); cols=7; W,H=360,640
rows=(len(fs)+cols-1)//cols
sh=Image.new('RGB',(cols*W,rows*(H+30)),(20,16,12)); dr=ImageDraw.Draw(sh)
for i,f in enumerate(fs):
    x=(i%cols)*W; y=(i//cols)*(H+30)
    sh.paste(Image.open(f).resize((W,H)),(x,y+30)); dr.text((x+8,y+6),os.path.basename(f),fill=(255,255,255))
sh.save(out)
