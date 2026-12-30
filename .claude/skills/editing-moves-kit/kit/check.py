"""Look at every frame of finished moves.  python check.py P1 X14 ...
Prints black or blank frames, one-frame flashes, sudden jumps, held frames, size, length, loudness. A jump you planned (a cut, a hit) is fine: look at the times."""
import json,os,re,subprocess,sys
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
w,h=216,384
for c in sys.argv[1:]:
    f=f'out/{c}.mp4'; b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True); a=np.frombuffer(b.stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16); n=len(a)
    y=a.mean(3); m=y.mean((1,2)); s=y.std((1,2)); d=np.array([np.abs(a[i]-a[i-1]).mean() for i in range(1,n)]); j=[i+1 for i in range(1,n-2) if d[i]>9 and d[i]>4*max(d[i-1],d[i+1],.5)]
    fl=[i for i in range(1,n-1) if np.abs(a[i]-a[i-1]).mean()>5 and np.abs(a[i]-a[i+1]).mean()>5 and np.abs(a[i+1]-a[i-1]).mean()<.35*np.abs(a[i]-a[i-1]).mean()]
    J=json.load(open(f'out/{c}.json')); p=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate:format=duration,size','-of','json',f],capture_output=True,text=True).stdout); v=p['streams'][0]
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; k=json.loads(r[r.rindex('{'):r.rindex('}')+1])
    print(f"{c}: {n} frames (plan {round(J['dur']*30)}), {v['width']}x{v['height']} {v['r_frame_rate']}, {int(p['format']['size'])/1e6:.1f} MB, {k['input_i']} LUFS, peak {k['input_tp']} dB | dark {[i for i in range(n) if m[i]<4][:8]} blank {[i for i in range(n) if s[i]<2][:8]} flash {fl[:10]} jumps(s) {[round(i/30,2) for i in j][:14]} longest hold {max((len(q) for q in re.findall('1+',''.join('1' if x<.02 else '0' for x in d))),default=0)} frames | errors {b.stderr.decode()[:80] or 'none'}")
