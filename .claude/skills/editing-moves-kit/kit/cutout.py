"""Cut a person out of a real clip so X13, X14, X18 and T2 can put words behind them.
python -I cutout.py clip.mov [start seconds] [length seconds]   -> assets/person/0000.png ...  (1080x1920, 30 fps, see-through background)
Then in js/speaker.js set REAL.on=true and REAL.n=<number printed>. Uses the rembg model already on this computer (u2net_human_seg)."""
import os,shutil,subprocess,sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
R=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(R,'assets','person'); W,H=1080,1920
MODEL=os.path.join(os.path.expanduser('~'),'.rembg','models','u2net_human_seg','u2net_human_seg.onnx')
def main(src,start=0.0,length=8.0):
    if not os.path.exists(MODEL): sys.exit('The cut-out model is not on this computer. Nothing was downloaded: ask before fetching u2net_human_seg.')
    from rembg import new_session,remove
    s=new_session('u2net_human_seg')
    if os.path.isdir(O): shutil.rmtree(O)
    os.makedirs(O)
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(start),'-t',str(length),'-i',src,'-vf',f'fps=30,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    n,last=0,None
    while len(b:=p.stdout.read(W*H*3))==W*H*3:
        f=np.frombuffer(b,np.uint8).reshape(H,W,3); m=np.asarray(remove(Image.fromarray(f),session=s,only_mask=True).resize((W,H)),np.float32)/255
        m=gaussian_filter(m,1.2); last=m if last is None else last*.35+m*.65          # steadier edge
        a=np.clip((np.minimum(last,m+.05)-.5)/.35,0,1); Image.fromarray(np.dstack([f,(a*255).astype(np.uint8)])).save(os.path.join(O,f'{n:04d}.png'),compress_level=1); n+=1
    print('REAL.n =',n)
if __name__=='__main__': main(sys.argv[1],*map(float,sys.argv[2:4]))
