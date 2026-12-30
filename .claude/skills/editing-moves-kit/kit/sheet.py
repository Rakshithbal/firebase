import sys,glob; from PIL import Image,ImageDraw
# python sheet.py out.jpg cols width files...
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); f=[x for a in sys.argv[4:] for x in sorted(glob.glob(a))]; h=w*16//9; r=-(-len(f)//c); S=Image.new('RGB',(c*(w+6),r*(h+6)))
for i,x in enumerate(f): S.paste(Image.open(x).convert('RGB').resize((w,h),Image.LANCZOS),(i%c*(w+6),i//c*(h+6)))
S.save(o,quality=90)
