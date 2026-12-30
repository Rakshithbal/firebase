"""Look at footage before editing.  python look.py clip1.mov clip2.mov ... [--out work] [--no-speech] [--no-subject]
Per clip writes <out>/<name>_sheet.jpg (READ IT) and prints facts: size, HDR, cuts, camera motion, light, speech with
word times, loudness, silence, where the subject stands. Everything also goes to <out>/look.json."""
import sys,os,json,subprocess,re,argparse,threading
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import reel
def run(c): return subprocess.run(c,capture_output=True,text=True,errors='replace')
def frames(src,I,t0,n,step,w):
    h=int(w*I['h']/I['w']/2)*2
    r=subprocess.run(['ffmpeg','-v','error','-threads','4','-hwaccel','auto','-ss','%.3f'%t0,'-i',src,'-an','-vf',f"fps={1/step:.5f},scale={w}:{h},{reel.tone(I)}format=rgb24",'-frames:v',str(n),'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    k=len(r)//(w*h*3); return np.frombuffer(r[:k*w*h*3],np.uint8).reshape(k,h,w,3)
LOCK=threading.Lock(); _m=None
def whisper():
    global _m
    if _m is None:
        from faster_whisper import WhisperModel
        _m=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True,cpu_threads=8)
    return _m
def look(src,out,speech=True,subject=True):
    I=reel.info(src); name=re.sub(r'\W+','_',os.path.splitext(os.path.basename(src))[0]); d=I['dur']
    R=dict(file=src,seconds=round(d,2),size=f"{I['w']}x{I['h']}",shape='upright' if I['h']>I['w'] else 'wide' if I['w']>I['h'] else 'square',fps=round(I['fps'],2),hdr=I['hdr'],sound=I['audio'])
    # contact sheet
    n=min(24,max(6,int(d*1.5))); F=frames(src,I,0,n,d/n,300)
    if len(F):
        c=6 if I['h']>=I['w'] else 4; h=F.shape[1]; S=Image.new('RGB',(c*304,-(-len(F)//c)*(h+4)),'white'); D=ImageDraw.Draw(S); f=ImageFont.truetype(reel.FONT['bold'],20)
        for i,a in enumerate(F):
            x,y=i%c*304,i//c*(h+4); S.paste(Image.fromarray(a),(x,y)); D.rectangle((x,y,x+72,y+26),fill='black'); D.text((x+5,y+1),'%.1fs'%((i+.5)*d/n),fill='white',font=f)
        p=f'{out}/{name}_sheet.jpg'; S.save(p,quality=86); R['sheet']=os.path.abspath(p)
    # motion, light, cuts from small grey frames
    step=max(1/10,d/900); G=frames(src,I,0,900,step,96).astype(np.float32).mean(3)
    if len(G)>2:
        import cv2
        dif=np.abs(np.diff(G,axis=0)).mean((1,2)); med=np.median(dif)+1e-3
        cut=[round((i+1)*step,2) for i in range(len(dif)) if dif[i]>22 and dif[i]>5*med]
        sh=np.array([cv2.phaseCorrelate(G[i],G[i+1])[0] for i in range(len(G)-1)]); sp=np.hypot(*sh.T)/96/step*100
        R['cuts_already_in_clip']=cut
        if len(cut)>=max(3,d/5): R['WARNING']='already edited: ask for the original clips; text and music are baked in'
        v=float(np.median(sp)); q=float(np.percentile(sp,90))
        R['camera']='locked or nearly still' if q<3 else 'handheld, small movement' if v<6 else 'moving'
        b=float(G.mean()); R['light']=f"{'dark' if b<60 else 'bright' if b>170 else 'normal'} (mean {b:.0f} of 255)"
        e=[float(cv2.Laplacian(x.astype(np.uint8),cv2.CV_32F).var()) for x in G[::max(1,len(G)//40)]]; R['softest_moment_s']=round(int(np.argmin(e))*max(1,len(G)//40)*step,1)
        k=int(round(1/step)); 
        if len(dif)>k: m=np.convolve(dif,np.ones(k)/k,'valid'); R['busiest_second_s']=round(int(np.argmax(m))*step,1); R['calmest_second_s']=round(int(np.argmin(m))*step,1)
    if R.get('WARNING'): subject=False
    if I['audio']:
        x=run(['ffmpeg','-hide_banner','-i',src,'-vn','-af','silencedetect=noise=-35dB:d=0.45,ebur128','-f','null','-']).stderr
        m=re.findall(r'I:\s+(-?[\d.]+) LUFS',x); R['loudness_lufs']=float(m[-1]) if m else None
        R['silences']=[(round(float(a),2),round(float(b),2)) for a,b in zip(re.findall(r'silence_start: (-?[\d.]+)',x),re.findall(r'silence_end: ([\d.]+)',x))]
    if subject:
        try:
            B=[]; 
            for a in F[[len(F)//6,len(F)//2,len(F)*5//6]] if len(F) else []:
                m=reel.cutter()(a); ys,xs=np.where(m>.5)
                if len(xs)>m.size*.01: B.append([np.percentile(xs,2)/m.shape[1],np.percentile(ys,1)/m.shape[0],np.percentile(xs,98)/m.shape[1],np.percentile(ys,99)/m.shape[0]])
            R['person_box_0to1']=[round(float(v),2) for v in np.median(B,0)] if B else None
            if B:
                x0,y0,x1,y1=np.median(B,0); R['free_space']=[s for s,k in (('above the head',y0>.22),('left of the person',x0>.3),('right of the person',x1<.7)) if k] or ['little: person fills the frame']
        except Exception as e: R['person_box_0to1']='not measured (rembg or its model missing)'
    if speech and I['audio']:
        try:
          with LOCK:
            seg,inf=whisper().transcribe(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-map','0:a:0','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32),word_timestamps=True,vad_filter=True)
            W=[(round(w.start,2),round(w.end,2),w.word.strip()) for s in seg for w in s.words]; R['language']=f'{inf.language} ({inf.language_probability:.0%})'; R['words']=W; bad=inf.language_probability<.7 or sum(w[1]-w[0]<.04 for w in W)>len(W)*.2; R['speech_is']=('nothing heard' if not W else 'UNCLEAR: do not caption from this, ask the user for the words' if bad else 'clear enough to use after checking names') ; R['speech']=' '.join(w[2] for w in W)
        except Exception as e: R['speech']='not transcribed: '+str(e)[:90]+' (ask before downloading a speech model)'
    return R
def beats(f):
    import librosa
    y,sr=librosa.load(f,sr=22050,mono=True); t,b=librosa.beat.beat_track(y=y,sr=sr,units='time'); o=librosa.onset.onset_strength(y=y,sr=sr); s=[float(o[min(len(o)-1,int(x*sr/512))]) for x in b]; k=int(np.argmax([sum(s[i::4]) for i in range(4)])) if len(b)>8 else 0
    print(f"{f}: about {float(np.atleast_1d(t)[0]):.0f} beats a minute (it can be double or half)\nbeats:",[round(float(x),2) for x in b],'\nprobable bar starts:',[round(float(x),2) for x in b[k::4]]); r=librosa.feature.rms(y=y)[0]; m=np.convolve(r,np.ones(86)/86,'same'); d=m[86:]-m[:-86]; print('biggest lift (the drop) near',round((int(np.argmax(d))+43)*512/sr,1),'s')
if __name__=='__main__':
    if len(sys.argv)>2 and sys.argv[1]=='--beats': beats(sys.argv[2]); sys.exit()
    A=argparse.ArgumentParser(); A.add_argument('clips',nargs='+'); A.add_argument('--out',default='work'); A.add_argument('--no-speech',action='store_true'); A.add_argument('--no-subject',action='store_true'); a=A.parse_args(); os.makedirs(a.out,exist_ok=True)
    with ThreadPoolExecutor(2) as P: L=list(P.map(lambda c:look(c,a.out,not a.no_speech,not a.no_subject),a.clips))
    json.dump(L,open(a.out+'/look.json','w',encoding='utf8'),indent=1,ensure_ascii=False)
    sys.stdout.reconfigure(encoding='utf8')
    for R in L:
        print('\n## '+os.path.basename(R['file']))
        for k,v in R.items():
            if k not in('file','words'): print(f'{k}: {v}')
    print('\nNow READ every sheet above before planning.')
