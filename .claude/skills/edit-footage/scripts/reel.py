"""Make a reel from footage with a JSON plan.
  python reel.py plan.json --stills 1,3,5     look first (writes <out>_stills.jpg)
  python reel.py plan.json                    full film with sound
  python reel.py --check film.mp4             black, frozen, loudness, contact sheet
The plan format is in references/plan.md."""
import sys,os,json,subprocess,re,math,glob,wave,tempfile,shutil,functools,threading
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import cv2
HERE=os.path.dirname(os.path.abspath(__file__)); SR=48000
def _font(*names):
    for n in names:
        for d in (HERE+'/../fonts/','C:/Windows/Fonts/','/usr/share/fonts/**/','/usr/local/share/fonts/**/','/Library/Fonts/','/System/Library/Fonts/**/'):
            g=glob.glob(d+n,recursive=True)
            if g: return g[0]
    return HERE+'/../fonts/Montserrat-Bold.ttf'
FONT=dict(bold=_font('Montserrat-Bold.ttf'),tall=_font('impact.ttf','Anton*.ttf','LiberationSansNarrow-Bold.ttf'),serif=_font('georgiai.ttf','DejaVuSerif-BoldItalic.ttf','LiberationSerif-Italic.ttf'),mono=_font('consolab.ttf','DejaVuSansMono-Bold.ttf','LiberationMono-Bold.ttf'),
 hand=_font('segoeprb.ttf','comicbd.ttf'),indic=_font('NirmalaB.ttf','Nirmala.ttf','NotoSansKannada-Bold.ttf','NotoSans*Kannada*.ttf','NotoSansDevanagari-Bold.ttf'))
# ---------- footage
PHOTO=('.jpg','.jpeg','.png','.webp')
@functools.lru_cache(200)
def _info(src,m):
    if src.lower().endswith(PHOTO):
        w,h=Image.open(src).size; return dict(w=w,h=h,fps=30,dur=600.0,hdr=False,audio=False)
    j=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',src],capture_output=True,text=True,check=True).stdout)
    v=next(s for s in j['streams'] if s['codec_type']=='video' and not s.get('disposition',{}).get('attached_pic')); w,h=v['width'],v['height']
    rot=next((abs(int(float(s['rotation']))) for s in v.get('side_data_list',[]) if 'rotation' in s),0)
    if rot%180==90: w,h=h,w
    a,b=map(int,v.get('avg_frame_rate','30/1').split('/')); fps=a/b if a and b else 30
    d=float(v.get('duration') or j['format'].get('duration') or 0)
    return dict(w=w,h=h,fps=fps,dur=d,hdr=v.get('color_transfer') in('arib-std-b67','smpte2084'),audio=any(s['codec_type']=='audio' for s in j['streams']))
def info(src):
    if not os.path.isfile(src): raise SystemExit('file not found: '+src)
    return _info(src,os.path.getmtime(src))
def tone(I):      # iPhone HDR to normal colour
    return 'zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,' if I['hdr'] else ''
_cut=None; _lock=threading.Lock()
def cutter():     # person mask 0..1 for an RGB picture
    global _cut
    with _lock:
        if _cut is None:
            home=os.path.expanduser('~'); 
            if not any(glob.glob(home+p) for p in('/.rembg/models/u2net_human_seg/*.onnx','/.u2net/u2net_human_seg.onnx')): raise RuntimeError('person cut-out model is not on this computer: ask before downloading u2net_human_seg')
            from rembg import new_session; s=new_session('u2net_human_seg')
            def f(a):
                with _lock2: m=np.asarray(s.predict(Image.fromarray(a))[0].convert('L').resize((a.shape[1],a.shape[0])),np.float32)/255
                return cv2.GaussianBlur(np.clip((m-.25)/.5,0,1),(0,0),max(1,a.shape[1]/540))
            _cut=f
    return _cut
_lock2=threading.Lock()
def ease(u): u=min(1,max(0,u)); return u*u*(3-2*u)
def out3(u): u=min(1,max(0,u)); return 1-(1-u)**3
def back(u): u=min(1,max(0,u))-1; return 1+2.4*u**3+1.4*u*u
class Reader:
    """frames of one shot, already cropped to (W,H); speed may be a number or [start,end] for a ramp"""
    def __init__(s,S,W,H,fps,start=0):
        I=s.I=info(S['src']); s.W,s.H=W,H; s.fps=fps; a=S.get('in',0); b=min(S.get('out',I['dur']),I['dur']); v=S.get('speed',1); s.v=v if isinstance(v,list) else [v,v]; s.a=a
        s.n=max(1,round((b-a)/((s.v[0]+s.v[1])/2)*fps)); s.S=S; fx,fy=S.get('focus',[.5,.5]); ar=W/H; Z=max(1.0,min(1.6,max(S['zoom']) if S.get('zoom') else 1)); cw=int(W*Z/2)*2; ch=int(H*Z/2)*2
        if S.get('fit','fill')=='fill': vf=f"scale={cw}:{ch}:force_original_aspect_ratio=increase:flags=bicubic,crop={cw}:{ch}:(iw-ow)*{fx}:(ih-oh)*{fy}"; s.cw,s.ch=cw,ch
        else: k=min(W/I['w'],H/I['h']); s.cw,s.ch=int(I['w']*k/2)*2,int(I['h']*k/2)*2; vf=f'scale={s.cw}:{s.ch}'
        s.i0=int(s.src_t(start)*fps); s.i=s.i0-1; s.buf=None
        s.p=subprocess.Popen(['ffmpeg','-v','error','-threads','4','-hwaccel','auto',*(['-loop','1','-framerate',str(fps)] if S['src'].lower().endswith(PHOTO) else ['-ss','%.4f'%(a+s.i0/fps)]),'-i',S['src'],'-an','-vf',f'fps={fps},{vf},{tone(I)}format=rgb24','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    def src_t(s,k): t=k/s.fps; D=s.n/s.fps; return s.v[0]*t+(s.v[1]-s.v[0])*t*t/(2*D)
    def get(s,k):
        w=int(s.src_t(k)*s.fps+1e-6)
        while s.i<w:
            b=s.p.stdout.read(s.cw*s.ch*3)
            if len(b)<s.cw*s.ch*3: break
            s.buf=np.frombuffer(b,np.uint8).reshape(s.ch,s.cw,3); s.i+=1
        if s.buf is None: raise SystemExit(f"no picture at {s.a}s in {s.S['src']}: check in/out")
        if s.S.get('fit','fill')=='fill': return s.buf
        bg=cv2.resize(cv2.GaussianBlur(cv2.resize(s.buf,(108,192)),(0,0),9),(s.W,s.H))//5*2; y=(s.H-s.ch)//2; x=(s.W-s.cw)//2; bg[y:y+s.ch,x:x+s.cw]=s.buf; return bg
    def close(s): s.p.kill()
def grade(a,g):
    if not g or g=='none': return a
    x=a.astype(np.float32)/255; L=(x@np.array([.299,.587,.114],np.float32))[...,None]
    if g=='grey': x=np.repeat((L-.5)*1.12+.48,3,2)
    elif g=='flat': x=(L+(x-L)*.45)*.8+.13
    elif g=='warm': x=L+(x-L)*.98; x=(x-.5)*1.05+.5; x*=np.array([1.03,1.0,.94],np.float32)
    elif g=='night': x=np.power(np.clip(x,0,1),1.35)*np.array([.62,.72,.98],np.float32)
    elif g=='bright': x=np.power(np.clip(x,0,1),.8)
    elif g=='dim': x=x*.45
    return (np.clip(x,0,1)*255).astype(np.uint8)
def move(a,W,H,z,focus,ang=0,dx=0):
    z=max(1,z)
    h,w=a.shape[:2]; k=z*W/w; fx,fy=focus; cx=min(max(fx*w,W/2/k),w-W/2/k); cy=min(max(fy*h,H/2/k),h-H/2/k)
    M=cv2.getRotationMatrix2D((cx,cy),ang,k*(1+abs(ang)*.022)); M[0,2]+=W/2-cx+dx; M[1,2]+=H/2-cy; return cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_AREA if k<.7 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT_101)
def shot_frame(S,R,k,W,H,fps):
    n=R.n; u=k/max(1,n-1); z0,z1=S.get('zoom',[1,1]); e=ease(u) if S.get('zoom_ease') else u; z=z0+(z1-z0)*e
    r0,r1=S.get('tilt',[0,0]); a=R.get(k); g=S.get('grade')
    a=move(a,W,H,z,S.get('zoom_at',[.5,.5]),r0+(r1-r0)*ease(u))
    if S.get('grade_from') is not None:
        c=ease((k/fps-S['grade_from'])/.25); a=grade(a,S.get('grade_before')) if c<=0 else grade(a,g) if c>=1 else cv2.addWeighted(grade(a,S.get('grade_before')),1-c,grade(a,g),c,0)
    else: a=grade(a,g)
    m=5
    for w,j in ((S.get('join'),k),(S.get('_next'),n-1-k)):
        if w=='whip' and j<m: q=(1-j/m)**1.4; L=int(W*.55*q)|1; a=cv2.blur(np.roll(a,int((W*.35*q)*(1 if j==k else -1)),1),(L,1))
        if w=='flash' and j<4 and j==k: a=cv2.addWeighted(a,1-.8*(1-j/4),np.full_like(a,255),.8*(1-j/4),0)
        if w=='black' and j<6: a=(a*(j/6)).astype(np.uint8)
    return a
# ---------- text drawing
def rgba(c,a=255):
    if isinstance(c,(list,tuple)): return tuple(c)
    c=c.lstrip('#'); return tuple(int(c[i:i+2],16) for i in(0,2,4))+(a,)
def indic(s): return any(0x900<=ord(c)<=0xDFF for c in s)
@functools.lru_cache(400)
def word(s,size,color='#ffffff',font='bold',stroke=0,shadow=True):
    """one line of text as RGBA; Kannada and Hindi go through ffmpeg because it joins the letters correctly"""
    p=int(size*.35)+stroke
    if indic(s):
        d=tempfile.mkdtemp(); shutil.copy(FONT['indic'],d+'/f.ttf'); W=int(size*len(s)*1.1)+4*p; H=int(size*2.6); fam=ImageFont.truetype(FONT['indic'],20).getname()[0]
        open(d+'/t.ass','w',encoding='utf8').write(f"[Script Info]\nScriptType: v4.00+\nPlayResX: {W}\nPlayResY: {H}\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\nStyle: D,{fam},{int(size*1.35)},&H00FFFFFF,-1,1,0,0,7,{p},0,{p}\n[Events]\nFormat: Start,End,Style,Text\nDialogue: 0:00:00.00,0:00:09.00,D,{s}\n")
        subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i',f'color=black:s={W}x{H}','-vf','ass=t.ass:fontsdir=.:shaping=complex','-frames:v','1','m.png'],cwd=d,check=True); m=Image.open(d+'/m.png').convert('L'); b=m.getbbox() or (0,0,9,9); m=m.crop((b[0]-min(p,b[0]),max(0,b[1]-p),b[2]+p,b[3]+p)); shutil.rmtree(d,ignore_errors=True)
    else:
        f=ImageFont.truetype(FONT.get(font,font),size); b=f.getbbox(s,stroke_width=stroke); A,D=f.getmetrics(); m=Image.new('L',(b[2]-min(0,b[0])+2*p,A+D+2*p)); ImageDraw.Draw(m).text((p-min(0,b[0]),p),s,fill=255,font=f)
    im=Image.new('RGBA',m.size)
    if shadow: sh=m.filter(ImageFilter.GaussianBlur(size*.07+1)).point(lambda v:int(v*.6)); im.paste((0,0,0,255),(0,int(size*.03)),sh); 
    if stroke: im.paste((0,0,0,255),(0,0),m.filter(ImageFilter.MaxFilter(stroke*2+1)))
    top=Image.new('RGBA',m.size,rgba(color)[:3]+(0,)); top.putalpha(m); im.alpha_composite(top); return im
def fit(s,size,maxw,color,font='bold',stroke=0,shadow=True):
    im=word(s,size,color,font,stroke,shadow)
    want=size
    while im.width-size*.7>maxw and size>22: size=int(size*.93); im=word(s,size,color,font,stroke,shadow)
    if size<want*.75 and s not in _told: _told.add(s); print(f'NOTE: "{s}" was made smaller to fit ({want} to {size})')
    return im
_told=set()
def put(C,im,cx,cy,sc=1,al=1,ang=0):
    if al<=.004 or sc<=.01: return
    if ang: im=im.rotate(ang,Image.BICUBIC,expand=True)
    if abs(sc-1)>.004: im=im.resize((max(1,int(im.width*sc)),max(1,int(im.height*sc))),Image.BILINEAR)
    if al<.996: im=im.copy(); im.putalpha(im.getchannel('A').point(lambda v:int(v*al)))
    x,y=int(cx-im.width/2),int(cy-im.height/2); C.alpha_composite(im,(max(0,x),max(0,y)),(max(0,-x),max(0,-y))) if x<C.width and y<C.height and x+im.width>0 and y+im.height>0 else None
@functools.lru_cache(200)
def panel(w,h,color,r=26,a=255,line=None):
    k=2; im=Image.new('RGBA',(w*k,h*k)); ImageDraw.Draw(im).rounded_rectangle((0,0,w*k-1,h*k-1),r*k,fill=rgba(color,a),outline=rgba(line) if line else None,width=4*k if line else 0); return im.resize((w,h),Image.LANCZOS)
def label(s,size,bg,fg,font='bold'):
    t=fit(s,size,900,fg,font,shadow=False); im=panel(t.width,int(size*1.75),bg,int(size*.35)).copy(); im.alpha_composite(t,(0,max(0,(im.height-t.height)//2))) if t.height<=im.height else im.alpha_composite(t.crop((0,(t.height-im.height)//2,t.width,(t.height-im.height)//2+im.height)),(0,0)); return im
def wrap(s,size,maxw,font='bold'):
    L=[''];
    for w in s.split():
        q=(L[-1]+' '+w).strip()
        if word(q,size,'#ffffff',font,0,False).width-size*.7>maxw and L[-1]: L.append(w)
        else: L[-1]=q
    return L
ACC='#ffd400'; X0,X1,Y0,Y1=65,1015,220,1500
def draw(C,o,t):
    """one text item on the RGBA layer C at film time t"""
    k=o['type']; a=o.get('at',0); b=o.get('until',1e9)
    if not a-.001<=t<b: return
    q=t-a; end=min(1,(b-t)/.15); x,y=o.get('pos',[540,None]); col=o.get('color','#ffffff'); acc=o.get('accent',ACC); sz=o.get('size'); font=o.get('font','bold'); D=ImageDraw.Draw(C); say=o.get('text','')
    if k in('words','sing','bigsmall') and o.get('words'): W=[w for w in o['words']]
    if k=='words':                                   # X2 one word at a time
        for i,(s,e,w) in enumerate(W):
            if s<=t<(min(e+.35,W[i+1][0]) if i+1<len(W) else e+.35): put(C,fit(w,sz or 120,940,acc if w.strip('.,!?').lower() in [z.lower() for z in o.get('key',[])] else col,font,stroke=6),x,y or 1330,.86+.14*back((t-s)/.12))
    elif k=='sing':                                  # X11 line with the spoken word coloured
        n=o.get('per_line',5); G=[W[i:i+n] for i in range(0,len(W),n)]
        for j,g in enumerate(G):
            if g[0][0]<=t<(G[j+1][0][0] if j+1<len(G) else g[-1][1]+.4):
                s=sz or 74; I=[word(w,s,acc if a0<=t<max(b0,g[i+1][0] if i+1<len(g) else b0+.4) else col,font,4) for i,(a0,b0,w) in enumerate(g)]; pd=int(s*.35)+4; w=sum(i.width-2*pd for i in I)+s*.28*(len(I)-1); sc=min(1,930/w); cx=x-w*sc/2
                for i in I: ww=(i.width-2*pd)*sc; put(C,i,cx+ww/2,y or 1330,sc); cx+=ww+s*.28*sc
    elif k=='bigsmall':                              # X14
        put(C,fit(o['small'],sz or 46,900,col,font),x,(y or 330)+o.get('gap',118),1,min(q/.15,end)); 
        if q>o.get('big_after',.35): put(C,fit(o['big'],o.get('big_size',190),950,acc if o.get('accent') else col,o.get('big_font','tall')),x,y or 330,.9+.1*back((q-o.get('big_after',.35))/.16),end)
    elif k=='title':                                 # headline, up to 3 lines, key word coloured
        s=sz or 92; key=[z.lower() for z in o.get('key',[])]; yy=y or 420
        for i,l in enumerate(say.split('\n')):
            c=acc if any(z in l.lower() for z in key) else col; u=(q-i*.12)/.2 if o.get('still')is None else 1; put(C,fit(l,s,950,c,font,stroke=o.get('stroke',4)),x,yy+i*s*1.18+(1-out3(u))*26,1,min(ease(u),end))
    elif k=='slam':                                  # X1 stacked blocks, each [time, word, size, colour?]
        yy=y or 330
        for i,w in enumerate(o['blocks']):
            if t>=w[0]: put(C,fit(w[1],w[2],960,w[3] if len(w)>3 else col,font),x,yy,2.0-1.0*back((t-w[0])/.14),min(1,(t-w[0])/.06)*end)
            yy+=w[2]*1.02
    elif k=='chapter':                               # X5
        u=out3(q/.35); yy=y or 300; T=fit(say,sz or 78,900,col,font); put(C,T,X0+T.width/2-20-(1-u)*60,yy,1,min(u,end)); g=label(o.get('tag',''),34,acc,'#111111') if o.get('tag') else None
        if g: put(C,g,X0+g.width/2,yy+84,1,min(ease((q-.25)/.2),end))
    elif k=='count':                                 # X6
        d=o.get('seconds',2); v=o['from']+(o['to']-o['from'])*ease(q/d); s=f"{v:,.{o.get('decimals',0)}f}"; put(C,fit(o.get('before','')+s+o.get('after',''),sz or 190,960,acc if q>=d else col,font,stroke=5),x,y or 520,1+.12*max(0,1-abs(q-d)/.12),end)
        if o.get('label'): put(C,fit(o['label'],44,900,col,font),x,(y or 520)+140,1,end)
    elif k=='card':                                  # X8 full-screen colour card
        C.paste(rgba(o.get('bg','#111111')),(0,0,C.width,C.height)); L=say.split('\n'); s=sz or 170
        for i,l in enumerate(L): put(C,fit(l,s,940,acc if i==len(L)-1 and o.get('accent') else col,o.get('font','tall'),shadow=False),540,C.height/2+(i-(len(L)-1)/2)*s*1.1,1.12-.12*out3(q/.2))
        if o.get('small'): put(C,word(o['small'],40,col,'bold',0,False),540,C.height/2-len(L)*s*.55-80)
    elif k=='comment':                               # X9 box that types the keyword, then the reply
        w=900; yy=(y or 1120)+(1-out3(q/.3))*70; put(C,panel(w,150,'#ffffff',36),540,yy,1,min(q/.2,end)); n=int(max(0,q-.5)/.11); s=say[:n]; full=n>=len(say); D=ImageDraw.Draw(C)
        T=fit(s or 'Add a comment',58,640,'#111111' if s else '#9a9a9a',font,shadow=False); put(C,T,540-w/2+36+T.width/2,yy,1,min(q/.2,end)); cx=540-w/2+36+(T.width-20 if s else 20)
        if q>.3 and int(t*3)%2==0 and not full: D.rectangle((cx,yy-34,cx+5,yy+34),fill=(30,110,255,255))
        put(C,label('Post',40,'#1877f2' if full else '#b9d4f8','#ffffff'),540+w/2-105,yy,.92 if full and q-.5-len(say)*.11<.15 else 1,min(q/.2,end)); r=q-1.0-len(say)*.11
        if o.get('reply') and r>0: g=label(o['reply'],44,'#1f1f22','#ffffff'); put(C,g,540+w/2-g.width/2,yy+140,back(r/.2),end)
    elif k=='type':                                  # X3 typewriter boxes: q red, answer white
        s=sz or 52; n=int(q*o.get('per_second',22)); L=wrap(say,s,780,'mono'); w=max(word(l,s,'#ffffff','mono',0,False).width for l in L)+20; h=int(s*1.3*len(L)+50); yy=y or 420; put(C,panel(w,h,o.get('bg','#fff8ec'),18),540,yy,1,min(q/.12,end)); c=0
        for i,l in enumerate(L):
            m=l[:max(0,n-c)]; c+=len(l)+1
            if m: T=word(m,s,o.get('color','#1b1b1b'),'mono',0,False); put(C,T,540-w/2+10+T.width/2,yy-h/2+25+s*1.3*(i+.5),1,end)
    elif k=='pointer':                               # X10 label joined to a spot
        px,py=o['spot']; lx,ly=o.get('pos',[540,600]); u=out3(q/.35); D.line((px,py,px+(lx-px)*u,py+(ly-py)*u),fill=rgba(acc,int(255*end)),width=5); r=12+4*math.sin(t*5); D.ellipse((px-r,py-r,px+r,py+r),outline=rgba(acc,int(255*end)),width=5)
        if u>.7: g=label(say,sz or 48,o.get('bg','#111111'),col); put(C,g,lx,ly,1,min((u-.7)/.3,end))
    elif k=='ring':                                  # G1 hand-drawn circle
        px,py=o['spot']; r=o.get('r',130); n=int(90*min(1,q/.45)); P=[(px+(r*(1+.05*math.sin(i*.09)+i*.0009))*math.cos(-1.9+i*.0755),py+(r*.86*(1+.04*math.cos(i*.11)))*math.sin(-1.9+i*.0755)) for i in range(n)]
        if n>2: D.line(P,fill=rgba(o.get('accent','#ff3b30'),int(255*end)),width=o.get('width',11),joint='curve')
    elif k=='bar':                                   # G3 / G19 progress bar or story meter
        K=o['keys']; v=float(np.interp(t,[p[0] for p in K],[p[1] for p in K])); yy=y or 250; w=900; over=v>1; put(C,panel(w,34,'#000000',17,130),540,yy,1,end); W=int(max(34,min(1,v)*w)); im=panel(W,34,'#ff3b30' if over else acc,17); put(C,im,540-w/2+W/2,yy,1,end)
        if say: T=word(say,38,col); put(C,T,540-w/2+T.width/2-10,yy-52,1,end)
    elif k=='list':                                  # L6 every number shows from the start
        s=sz or 50; yy=y or 420; I=o['items']
        if say: put(C,fit(say,64,940,acc,font,stroke=3),540,yy-100,1,end)
        for i,(at,l) in enumerate(I):
            c=yy+i*s*1.55; N=word(f'{i+1}.',s,acc if t>=at else '#b5b5b5',font,2); put(C,N,X0+N.width/2,c,1,end)
            if t>=at: T=word(l[:int((t-at)*28)+1],s,col,font,2); put(C,T,X0+90+T.width/2,c,1,end)
    elif k=='note': T=fit(say,sz or 36,900,col,'bold',2); put(C,T,540,y or 1450,1,min(q/.3,end))      # G23
    elif k=='pinned':                                # G25 comment pinned on top
        L=wrap(say,48,760); h=int(96+62*len(L)); yy=(y or 340)-(1-back(q/.25))*40; put(C,panel(900,h,'#ffffff',34),540,yy,1,min(q/.1,end)); T=word(o.get('name','example_viewer'),32,'#7a7a7a',font,0,False); D=ImageDraw.Draw(C); D.ellipse((112,yy-h/2+22,164,yy-h/2+74),fill=(190,196,205,int(255*end))); put(C,T,180+T.width/2-8,yy-h/2+48,1,end)
        for i,l in enumerate(L): T=word(l,48,'#111111',font,0,False); put(C,T,180+T.width/2-14,yy-h/2+112+i*62,1,min(q/.1,end))
    elif k=='clock':                                 # G28 / P8 / P9: "from" to "to" seconds counted for real, or a clock time
        if 'from' in o: s=str(max(o.get('to',0),math.ceil(o['from']-q)))
        else: s=say
        if o.get('bg'): C.paste(rgba(o['bg']),(0,0,C.width,C.height))
        put(C,fit(s,sz or 230,940,acc,o.get('font','bold'),stroke=5),x,y or 760,1+.1*(1-min(1,(q%1)/.15)) if 'from' in o else 1.1-.1*out3(q/.2),end)
        if o.get('label'): put(C,fit(o['label'],46,900,col,font,stroke=3),x,(y or 760)-(sz or 230)*.75,1,end)
    elif k=='boards':                                # G29 / X16 two boards
        yy=y or 900
        for i,(w,bg,fg) in enumerate(((o['a'],'#ffd400','#111111'),(o['b'],'#ffffff','#111111'))): u=back((q-i*.25)/.22); put(C,label(w,sz or 76,bg,fg),540,yy+i*190,u if q>i*.25 else 0,end,(-2,2)[i])
        if say: put(C,fit(say,64,940,col,font,stroke=4),540,yy-150,1,min(q/.2,end))
    elif k=='bubbles':                               # G10, each [time, text]
        s=sz or 44; V=[w for w in o['items'] if t>=w[0]]; yy=y or 700
        for i,w in enumerate(V): j=len(V)-1-i; g=label(w[1],int(s*(1+.09*i)),'#ffffff' if j==0 else '#cfcfcf','#111111'); put(C,g,540,yy-j*s*2.0,back((t-w[0])/.16),end*(1 if j==0 else .85))
    elif k=='outline':                               # G5 / G16 outline drawn round a shape: points in screen pixels
        P=o['points']+[o['points'][0]]; Ls=[math.dist(P[i],P[i+1]) for i in range(len(P)-1)]; r=sum(Ls)*min(1,q/.7); V=[tuple(P[0])]
        for i,l in enumerate(Ls):
            u=min(1,r/l); V.append((P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u)); r-=l
            if r<=0: break
        if len(V)>1: D.line(V,fill=rgba(acc,int(255*end)),width=o.get('width',9),joint='curve')
    elif k=='curve':                                 # X13 text on an arc: centre, radius, side top|bottom
        cx,cy=o.get('centre',[540,900]); r=o.get('r',400); s=sz or 96; G=[word(c,s,col,font,0,False) if c!=' ' else None for c in say]; pd=int(s*.35); wd=[(g.width-2*pd+s*.05) if g else s*.3 for g in G]; tot=sum(wd)/r; top=o.get('side','top')=='top'; th=-tot/2
        for i,g in enumerate(G):
            m=th+wd[i]/2/r; th+=wd[i]/r
            if g and q>i*.035: put(C,g,cx+r*math.sin(m),cy-r*math.cos(m) if top else cy+r*math.cos(m),.7+.3*back((q-i*.035)/.12),end,-math.degrees(m) if top else math.degrees(m))
    else: raise SystemExit('unknown text type: '+k)
# ---------- layouts with a second picture
def layout(S,a,b,u,t,W,H):
    k=S['layout']; 
    if k=='split':                                   # L1 sliding line, b = after
        K=S.get('line',[[0,1],[.35,.5],[.75,.5],[1,0]]); x=int(W*np.interp(u,[p[0] for p in K],[p[1] for p in K])); a=a.copy(); a[:,x:]=b[:,x:]
        if 0<x<W: a[:,max(0,x-3):x+3]=255; cv2.circle(a,(x,H//2),34,(255,255,255),-1,cv2.LINE_AA); cv2.putText(a,'< >',(x-27,H//2+9),0,.8,(20,20,20),2,cv2.LINE_AA)
        return a
    if k=='stack': h=H//2; o=np.empty_like(a); o[:h]=a[H//4:H//4+h]; o[h:]=b[H//4:H//4+h]; o[h-3:h+3]=255; return o
    if k=='halves': w=W//2; o=np.empty_like(a); o[:,:w]=a[:,W//4:W//4+w]; o[:,w:]=b[:,W//4:W//4+w]; o[:,w-3:w+3]=255; return o
    bg=np.full_like(a,0); bg[:]=np.array(rgba(S.get('bg','#ece9e4'))[:3],np.uint8)
    if k=='cards': im=Image.fromarray(bg).convert('RGBA'); A=[(a,340,-6,280,760),(b,620,3,660,820)]                        # L2 raw small, final big
    elif k=='tv': im=Image.fromarray(bg).convert('RGBA'); A=[(b,640,0,540,700)]
    elif k=='pip': im=Image.fromarray(a).convert('RGBA'); A=[(b,S.get('pip_w',340),0,*S.get('pip_at',[790,1180]))]           # L3
    else: raise SystemExit('unknown layout: '+k)
    for p,w,ang,cx,cy in A:
        h=int(w*p.shape[0]/p.shape[1]) if k!='pip' else int(w*1.2); q=cv2.resize(p,(w,int(w*p.shape[0]/p.shape[1])),interpolation=cv2.INTER_AREA)[:h]; c=Image.fromarray(q).convert('RGBA'); c.putalpha(panel(w,h,'#ffffff',30).getchannel('A')); put(im,c,cx,cy,1,1,ang)
    return np.asarray(im.convert('RGB'))
# ---------- film
def load(p):
    P=json.load(open(p,encoding='utf8')); P.setdefault('fps',30); P['size']=P.get('size',[1080,1920]); base=os.path.dirname(os.path.abspath(p)); P['_base']=base; P['out']=os.path.join(base,P.get('out','reel.mp4')); fps=P['fps']; at=0
    def path(s): return s if os.path.isabs(s) else os.path.join(base,s)
    for i,S in enumerate(P['shots']):
        for q in (S,S.get('with') or {}):
            if q.get('src'): q['src']=path(q['src'])
        if S.get('src'): I=info(S['src']); a=S.get('in',0); b=min(S.get('out',I['dur']),I['dur']); v=S.get('speed',1); v=sum(v)/2 if isinstance(v,list) else v; S['_n']=max(1,round((b-a)/v*fps))
        else: S['_n']=round(S['seconds']*fps)
        if S.get('src','').lower().endswith(PHOTO) and 'out' not in S: raise SystemExit('photo needs "out" (seconds): '+S['src'])
        S['_at']=at; at+=S['_n']; S['_next']=P['shots'][i+1].get('join') if i+1<len(P['shots']) else None
    P['_n']=at; return P
def make_shot(P,i,only=None):
    """yields (film frame number, picture). only = set of film frame numbers"""
    S=P['shots'][i]; W,H=P['size']; fps=P['fps']; ks=range(S['_n']) if only is None else sorted(k-S['_at'] for k in only if 0<=k-S['_at']<S['_n'])
    if not ks: return
    k0=ks[0]; R=Reader(S,W,H,fps,k0) if S.get('src') else None; B=None
    if S.get('with'): Q=dict(S['with']); d=S['_n']/fps; I=info(Q['src']); Q.setdefault('in',0); Q['out']=min(I['dur'],Q['in']+d*(Q.get('speed',1))); B=Reader(Q,W,H,fps,k0)
    for k in ks:
        n=S['_at']+k; t=n/fps; a=shot_frame(S,R,k,W,H,fps) if R else np.full((H,W,3),rgba(S.get('bg','#000000'))[:3],np.uint8)
        if B: a=layout(S,a,shot_frame(Q,B,min(k,B.n-1),W,H,fps),k/max(1,S['_n']-1),t,W,H)
        T=[o for o in P.get('text',[]) if o.get('at',0)-.001<=t<o.get('until',1e9)]
        for behind in (True,False):
            L=[o for o in T if bool(o.get('behind'))==behind]
            if not L: continue
            C=Image.new('RGBA',(W,H))
            for o in L: draw(C,dict(o,_t=t),t)
            bb=C.getbbox()
            if not bb: continue
            x0,y0,x1,y1=bb; c=np.asarray(C.crop(bb)); al=c[...,3:].astype(np.uint16); a=a.copy()
            if behind: m=cutter()(cv2.resize(a,(W//2,H//2),interpolation=cv2.INTER_AREA)); al=(al*(1-cv2.resize(m,(W,H))[y0:y1,x0:x1])[...,None]).astype(np.uint16)
            a[y0:y1,x0:x1]=((a[y0:y1,x0:x1]*(255-al)+c[...,:3]*al)//255).astype(np.uint8)
        yield n,a
    if R: R.close()
    if B: B.close()
def seg(P,i,tmp):
    W,H=P['size']; f=f'{tmp}/s{i:03d}.mp4'; p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(P['fps']),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','4','-preset','medium','-crf',str(P.get('crf',17)),'-maxrate','16M','-bufsize','32M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','90000',f],stdin=subprocess.PIPE)
    for n,a in make_shot(P,i): p.stdin.write(a.tobytes())
    p.stdin.close(); assert p.wait()==0; return f
# ---------- sound
_r=np.random.default_rng(7)
def fx(name):
    from scipy.signal import butter,sosfilt
    T=lambda d:np.arange(int(d*SR))/SR; bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x); N=lambda d:_r.standard_normal(int(d*SR))
    if name=='pop': t=T(.16); return np.sin(2*np.pi*(330*t+900*t*t))*np.exp(-t*30)*np.minimum(1,t/.004)*.5
    if name=='tick': t=T(.05); return bp(N(.05),2600,7600)*np.exp(-t*160)*.8
    if name=='type': t=T(.08); return bp(N(.08),900,4800)*np.exp(-t*120)*.6
    if name=='hit': t=T(.9); return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*18))/7.5))*np.exp(-t*5.2)*.8+bp(N(.9),60,1700)*np.exp(-t*42)*.4
    if name=='whoosh': t=T(.55); e=t/.55; return sum(bp(N(.55),f*.7,f*1.4)*np.clip(1-abs(e-c)*5,0,1) for c,f in((.1,450),(.3,900),(.5,1700),(.7,2800),(.9,3800)))*np.sin(np.pi*e**.75)**2*.9
    if name=='ding': t=T(1.4); return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in((1318,.4,3),(2637,.16,5)))*.6
    if name=='riser': t=T(.8); return bp(N(.8),700,5000)*(t/.8)**2*.6
    raise SystemExit('unknown sound: '+name)
def pcm(src,a=0,d=None,af=None):
    c=['ffmpeg','-v','error','-ss','%.4f'%a]+(['-t','%.4f'%d] if d else [])+['-i',src,'-vn']+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']; return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def loudness_of(y):      # rough level of the clip sound in dB, ignoring silence between
    e=np.sqrt((y[:len(y)//4800*4800].reshape(-1,4800,2)**2).mean((1,2))) if len(y)>=4800 else np.zeros(1); return 20*np.log10(max(1e-9,np.percentile(e,90)))
def sound(P,wav):
    fps=P['fps']; N=int(P['_n']/fps*SR); y=np.zeros((N+SR*2,2)); Z=P.get('sound',{}); base=P['_base']
    def add(x,at,g=1):
        a=int(at*SR); x=x if x.ndim==2 else np.repeat(x[:,None],2,1); n=min(len(x),len(y)-a); 
        if n>0 and a>=0: y[a:a+n]+=x[:n]*g
    for S in P['shots']:
        if S.get('src') and not S.get('mute') and not Z.get('mute_footage') and info(S['src'])['audio']:
            v=S.get('speed',1); v=sum(v)/2 if isinstance(v,list) else v; d=S['_n']/fps*v; at=S['_at']/fps; af=[]
            r=v
            while r>2: af.append('atempo=2'); r/=2
            while r<.5: af.append('atempo=.5'); r*=2
            if Z.get('clean'): af.insert(0,'highpass=f=80,afftdn=nr=10')
            af.append('atempo=%.5f'%r); x=pcm(S['src'],S.get('in',0),d,','.join(af))[:int(S['_n']/fps*SR)].copy(); m=min(400,len(x)//4)
            if m: x[:m]*=np.linspace(0,1,m)[:,None]; x[-m:]*=np.linspace(1,0,m)[:,None]
            add(x,at,10**(S.get('gain_db',0)/20))
    if Z.get('voice'): add(pcm(os.path.join(base,Z['voice'])),Z.get('voice_at',0))
    full=loudness_of(y[:N]); bed=bool(Z.get('music') or Z.get('voice')) or full>-38
    if not bed: print('NOTE: no music, voice or real clip sound. Sound effects are kept quiet and the film is NOT raised to -14 LUFS. Add the song in the app, or put it in sound.music.')
    speech=np.sqrt(np.convolve((y**2).mean(1)[::480],np.ones(25)/25,'same'))
    if Z.get('music'):
        m=pcm(os.path.join(base,Z['music']),Z.get('music_from',0)); m=np.tile(m,(int(np.ceil(N/len(m))),1))[:N]; g=10**(Z.get('music_db',-8 if speech.max()<.01 else -17)/20); duck=np.interp(np.arange(N),np.arange(len(speech))*480,np.where(speech>.02,.55,1)); m=m*(g*duck)[:,None]; f=int(.6*SR); m[-f:]*=np.linspace(1,0,f)[:,None]; y[:N]+=m
    J=list(Z.get('fx',[]))
    if Z.get('auto_fx',True):
        J+=[[S['_at']/fps-.18,'whoosh',.6] for S in P['shots'] if S.get('join')=='whip']+[[S['_at']/fps,'hit',.4] for S in P['shots'] if S.get('join')=='flash']; q={'pinned':'pop','pointer':'pop','ring':'whoosh','card':'hit','boards':'pop','chapter':'tick','bigsmall':'tick','outline':'whoosh'}
        for o in P.get('text',[]):
            if o['type'] in q: J.append([o.get('at',0),q[o['type']],.35])
            if o['type']=='slam': J+=[[b[0],'hit',.35] for b in o['blocks']]
            if o['type'] in('list','bubbles'): J+=[[b[0],'pop',.35] for b in o['items']]
            if o['type']=='count': J+=[[o.get('at',0)+o.get('seconds',2)*i/10,'tick',.2] for i in range(10)]+[[o.get('at',0)+o.get('seconds',2),'ding',.3]]
            if o['type']=='comment': J+=[[o.get('at',0)+.5+.11*(i+1),'type',.35] for i in range(len(o['text']))]+[[o.get('at',0)+1+.11*len(o['text']),'pop',.4]]*bool(o.get('reply'))
    for at,n,*g in J: add(fx(n),max(0,at),g[0] if g else .6)
    y=y[:N]
    if np.abs(y).max()<1e-5: return None
    def save(z): w=wave.open(wav,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(z,-1,1)*32767).astype('<i2').tobytes()); w.close()
    if not bed: save(y*min(1,.35/np.abs(y).max())); return wav
    from scipy.ndimage import minimum_filter1d,uniform_filter1d
    g=.3/max(.01,np.abs(y).max())
    for _ in range(7):
        z=y*g; pk=np.abs(z).max(1); q=np.minimum(1,.68/np.maximum(pk,1e-9)); z=z*uniform_filter1d(minimum_filter1d(q,481),241)[:,None]; save(z); L=loud(wav)[0]
        if L is None or L<-60 or abs(L+14)<.25: break
        g*=10**(min(20,-14-L)/20)
    return wav
def loud(f):
    s=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,errors='replace').stderr; a=re.findall(r'I:\s+(-?[\d.]+) LUFS',s); b=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',s); return (float(a[-1]) if a else None,float(b[-1]) if b else None)
def sheet(F,out,c=6,w=270):
    h=int(w*F[0][1].shape[0]/F[0][1].shape[1]); S=Image.new('RGB',(min(c,len(F))*(w+4),-(-len(F)//c)*(h+4)),'white'); D=ImageDraw.Draw(S); f=ImageFont.truetype(FONT['bold'],18)
    for i,(t,a) in enumerate(F): x,y=i%c*(w+4),i//c*(h+4); S.paste(Image.fromarray(cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)),(x,y)); D.rectangle((x,y,x+66,y+23),fill='black'); D.text((x+4,y),'%.2f'%t,fill='white',font=f)
    S.save(out,quality=88)
def check(f):
    I=info(f); n=round(I['dur']*30); w,h=108,int(108*I['h']/I['w']/2)*2; r=subprocess.run(['ffmpeg','-v','error','-i',f,'-an','-vf',f'fps=30,scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout; A=np.frombuffer(r,np.uint8).reshape(-1,h,w,3); g=A.astype(np.float32).mean((1,2,3)); d=np.abs(np.diff(A.astype(np.int16),axis=0)).mean((1,2,3)); L=loud(f) if I['audio'] else (None,None)
    fl=np.where((np.abs(np.diff(g))>45))[0]; worst=max([int(((fl>=s)&(fl<s+30)).sum()) for s in fl],default=0); run=best=0
    for v in d: run=run+1 if v<.02 else 0; best=max(best,run)
    print(f"{os.path.basename(f)}: {I['w']}x{I['h']}, {len(A)/30:.2f} s, {os.path.getsize(f)/1e6:.1f} MB | black frames {int((g<4).sum())} | longest frozen {best/30:.2f} s | big light jumps in one second {worst} (keep under 6) | "+(f"loudness {L[0]} LUFS, peak {L[1]} dB" if L[0] is not None else 'NO SOUND in this film'))
    k=np.linspace(0,len(A)-1,12).astype(int); S=[]
    for i in k: b=subprocess.run(['ffmpeg','-v','error','-ss','%.3f'%(i/30),'-i',f,'-frames:v','1','-vf','scale=540:-2','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout; hh=len(b)//(540*3); S.append((i/30,np.frombuffer(b,np.uint8).reshape(hh,540,3))) if hh else None
    o=os.path.splitext(f)[0]+'_check.jpg'; sheet(S,o); print('look at',o)
def main():
    sys.stdout.reconfigure(encoding='utf8')
    if sys.argv[1]=='--check': return check(sys.argv[2])
    P=load(sys.argv[1]); fps=P['fps']; print(f"{len(P['shots'])} shots, {P['_n']/fps:.2f} s; cuts at",[round(S['_at']/fps,2) for S in P['shots'][1:]])
    if '--stills' in sys.argv:
        T=[min(P['_n']-1,round(float(x)*fps)) for x in sys.argv[sys.argv.index('--stills')+1].split(',')]; F=[(n/fps,a) for i in range(len(P['shots'])) for n,a in make_shot(P,i,set(T))]; o=os.path.splitext(P['out'])[0]+'_stills.jpg'; sheet(F,o,5,380); print('look at',o); return
    from concurrent.futures import ProcessPoolExecutor
    tmp=tempfile.mkdtemp(prefix='reel_',dir=P['_base']); j=1 if any(o.get('behind') for o in P.get('text',[])) else min(int(P.get('jobs',2)),len(P['shots']))
    with ProcessPoolExecutor(j) as X: L=list(X.map(seg,[P]*len(P['shots']),range(len(P['shots'])),[tmp]*len(P['shots'])))
    open(tmp+'/l.txt','w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in L)); w=sound(P,tmp+'/a.wav')
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',tmp+'/l.txt']+(['-i',w,'-map','0:v','-map','1:a','-c:a','aac','-b:a','256k'] if w else [])+['-c:v','copy','-t','%.4f'%(P['_n']/fps),'-movflags','+faststart',P['out']],check=True); shutil.rmtree(tmp,ignore_errors=True); print('made',P['out']); check(P['out'])
if __name__=='__main__': main()
