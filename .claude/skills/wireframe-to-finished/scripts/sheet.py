import glob,sys
from PIL import Image,ImageDraw
f=sorted(glob.glob(sys.argv[1]),key=lambda p:(len(p),p));n=int(sys.argv[3]) if len(sys.argv)>3 else 6;w,h=300,533
s=Image.new('RGB',(n*w,-(-len(f)//n)*h))
for i,p in enumerate(f):
    im=Image.open(p).convert('RGB').resize((w,h));ImageDraw.Draw(im).text((8,8),p[-9:-4],fill='white');s.paste(im,(i%n*w,i//n*h))
s.save(sys.argv[2],quality=90)
