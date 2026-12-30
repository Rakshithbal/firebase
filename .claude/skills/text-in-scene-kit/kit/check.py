"""Look at every frame of the finished videos. python check.py X6 X9 X12 X15"""
import json,re,subprocess,sys,os; from concurrent.futures import ThreadPoolExecutor
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); w,h=216,384; CUTS={'X15':(96,192)}
def one(c):
    f=f'out/{c}.mp4'; b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True); a=np.frombuffer(b.stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16); n=len(a); y=a.mean(3); m=y.mean((1,2)); s=y.std((1,2)); d=np.array([0]+[np.abs(a[i]-a[i-1]).mean() for i in range(1,n)])
    jumps=[(i,round(float(d[i]),1)) for i in range(2,n-2) if d[i]>4 and d[i]>2.6*max(d[i-1],d[i+1],.4)]
    # flicker: a small tile that goes up and straight back down (or the reverse) on its own
    t=y[:,:h//12*12,:w//12*12].reshape(n,h//12,12,w//12,12).mean((2,4)); e=t[1:-1]-(t[:-2]+t[2:])/2; mv=np.abs(t[2:]-t[:-2]); q=np.abs(e)*(np.abs(e)>2.5*mv+1.2); fl=q.max((1,2)); 
    p=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration:format=duration,size','-of','json',f],capture_output=True,text=True).stdout); v=p['streams'][0]
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; k=json.loads(r[r.rindex('{'):r.rindex('}')+1])
    hold=max((len(z) for z in re.findall('1+',''.join('1' if x<.02 else '0' for x in d[1:]))),default=0); worst=np.argsort(-fl)[:6]
    return f"{c}: {n} frames {p['format']['duration'][:5]} s {v['width']}x{v['height']} {v['r_frame_rate']} {int(p['format']['size'])/1e6:.1f} MB | {k['input_i']} LUFS, peak {k['input_tp']} dB | dark {[i for i in range(n) if m[i]<4][:6]} blank {[i for i in range(n) if s[i]<3][:6]} jumps {jumps[:8]} (planned cuts {CUTS.get(c,())}) longest freeze {hold} | flicker tiles >3: {int((q>3).sum())}, worst {[(int(i)+1,round(float(fl[i]),1),tuple(int(z)*12*5 for z in np.unravel_index(q[i].argmax(),q[i].shape)[::-1])) for i in worst if fl[i]>0]} | decode errors {b.stderr.decode()[:80] or 'none'}"
if __name__=='__main__':
    with ThreadPoolExecutor(4) as ex: [print(x) for x in ex.map(one,sys.argv[1:])]
