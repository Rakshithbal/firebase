"""Mask garbled printed text in Flow clips S16 (cement bags) and S23 (water tank lettering + remove person).
Originals are kept as FLOW_KIT/out/S16_orig.mp4 and S23_orig.mp4; new S16.mp4 / S23.mp4 are written in place.
Then run:  python M01/flow_to_segments.py S16 S23 --force
"""
import os, shutil, subprocess
OUT = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\FLOW_KIT\out'

def keep_orig(sid):
    src = os.path.join(OUT, sid + '.mp4'); orig = os.path.join(OUT, sid + '_orig.mp4')
    if not os.path.exists(orig): shutil.copy2(src, orig)
    return orig

def piecewise(keys):
    # keys: [(t, value), ...] -> nested ffmpeg if() expression, linear between keys, held outside
    expr = str(keys[-1][1])
    for (t0, v0), (t1, v1) in reversed(list(zip(keys[:-1], keys[1:]))):
        expr = f"if(lt(T,{t1}),{v0}+({v1}-{v0})*(T-{t0})/({t1}-{t0}),{expr})"
    return f"if(lt(T,{keys[0][0]}),{keys[0][1]},{expr})"

def run(cmd):
    print(' '.join(cmd[:6]), '...'); subprocess.run(cmd, check=True)

# --- S16: blur the cement-bag stack (grows from the left edge as the camera moves) ---
o16 = keep_orig('S16')
xr = piecewise([(0, 90), (1, 90), (2, 320), (3, 520), (4, 690), (5, 810), (6, 880), (8, 900)])
fc16 = (f"[0:v]split[a][b];[b]boxblur=22:3[bl];"
        f"color=black:s=1920x1080:r=24:d=8,format=gray,geq=lum='if(between(Y,280,700)*lt(X,{xr}),255,0)',boxblur=18[m];"
        f"[a][bl][m]maskedmerge,format=yuv420p[v]")
run(['ffmpeg', '-y', '-loglevel', 'error', '-i', o16, '-filter_complex', fc16, '-map', '[v]', '-an',
     '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-r', '24', os.path.join(OUT, 'S16.mp4')])

# --- S23: use the clean 4.4-8.0 s part (no person), slowed to 6 s, and blur the tank lettering ---
o23 = keep_orig('S23')
xc = piecewise([(0, 955), (0.8, 862), (1.6, 822), (2.4, 820), (3.6, 812)])  # text x centre, time from 4.4 s
fc23 = (f"[0:v]trim=start=4.4:end=8.0,setpts=PTS-STARTPTS,split[a][b];[b]boxblur=14:2[bl];"
        f"color=black:s=1920x1080:r=24:d=3.6,format=gray,geq=lum='if(between(Y,440,690)*between(X,{xc}-55,{xc}+55),255,0)',boxblur=12[m];"
        f"[a][bl][m]maskedmerge,setpts=PTS*1.6667,framerate=24,format=yuv420p[v]")
run(['ffmpeg', '-y', '-loglevel', 'error', '-i', o23, '-filter_complex', fc23, '-map', '[v]', '-an',
     '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', os.path.join(OUT, 'S23.mp4')])
print('done')
