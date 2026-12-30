"""Makes the lettering pictures the scenes use (run with normal Python): python tex.py"""
import os; from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/tex',exist_ok=True)
def F(n,s): return ImageFont.truetype(f'{H}/fonts/{n}.ttf',s)
def words(name,s,fnt,size,pad=40,sx=1):
    f=F(fnt,size); b=f.getbbox(s); w,h=b[2]-b[0]+2*pad,b[3]-b[1]+2*pad; im=Image.new('L',(w,h),0); ImageDraw.Draw(im).text((pad-b[0],pad-b[1]),s,font=f,fill=255); im.resize((int(w*sx),h)).save(f'{H}/tex/{name}.png'); print(name,im.size)
im=Image.new('L',(300,3000),0); d=ImageDraw.Draw(im); [d.text((150,3000-300*i-150),str(i),font=F('Poppins-SemiBold',250),fill=255,anchor='mm') for i in range(10)]; im.save(H+'/tex/digits.png')
if __name__=='__main__':
    words('meet','MEET','Anton-Regular',800); words('me','ME','Anton-Regular',800); words('dont',"DON'T BE",'Anton-Regular',600); words('late','LATE','Anton-Regular',900)
