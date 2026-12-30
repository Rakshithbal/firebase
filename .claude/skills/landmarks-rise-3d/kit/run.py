"""One command per step. Run from anywhere:
python run.py land                 land, trees, camera flight, out/map.png        (about 1 minute)
python run.py stills 60,300,555    finished-looking stills with titles -> out/stills.jpg
python run.py render [jobs]        every frame, continues where it stopped (jobs 1 or 2, default 2)
python run.py finish [name]        colour, titles, sound, checks, mp4 files
Options for stills/render: --spp 32  --scale 100  --cpu"""
import sys,os,subprocess as sp,shutil,glob,time
H=os.path.dirname(os.path.abspath(__file__)); os.chdir(H); A=sys.argv[1:]; NF=1200
def opt(k,d): return A[A.index(k)+1] if k in A else d
def blender():
    for b in(os.environ.get('BLENDER'),shutil.which('blender'),'F:/blender.exe',*sorted(glob.glob('C:/Program Files/Blender Foundation/*/blender.exe'))[::-1]):
        if b and os.path.exists(b): return b
    sys.exit('Blender not found: install it or set BLENDER to its path')
def scene(args,log): return sp.Popen([blender(),'-b','-P','scene.py','--',*args,'--spp',opt('--spp','32'),'--scale',opt('--scale','100'),*(['--cpu'] if '--cpu' in A else [])],stdout=open(log,'w'),stderr=sp.STDOUT)
def bash():      # on Windows a bare "bash" can be the Linux subsystem, so look for Git's own first
    return next((b for b in('C:/Program Files/Git/bin/bash.exe','C:/Program Files/Git/usr/bin/bash.exe') if os.path.exists(b)),None) or shutil.which('bash') or sys.exit('bash not found')
def py(*a): sp.run([sys.executable,*a],check=True)
os.makedirs('out',exist_ok=True); cmd=A[0] if A else ''
if cmd=='land': py('land.py')
elif cmd=='stills':
    d='out/st'; shutil.rmtree(d,ignore_errors=True)
    for i,f in enumerate(A[1].split(',')):       # one short run per still: many stills in one run can fill a 4 GB card
        if scene(['--from',f,'--to',str(int(f)+1),'--out',d],f'out/still_{f}.log').wait() or not os.path.exists(f'{d}/f{int(f):04d}.hdr'): sys.exit(f'still {f} failed, see out/still_{f}.log')
    py('dev.py',d,'out/st_png','--sheet','out/stills.jpg'); print('look at out/stills.jpg')
elif cmd=='render':
    jobs=int(A[1]) if len(A)>1 and A[1].isdigit() else 2; d='out/hdr'; os.makedirs(d,exist_ok=True); have=lambda f:os.path.exists(f'{d}/f{f:04d}.hdr') and os.path.getsize(f'{d}/f{f:04d}.hdr')>1000
    for turn in range(6):
        miss=[f for f in range(NF) if not have(f)]
        if not miss: break
        if turn>1: jobs=1       # ran out of graphics memory twice: go on alone
        cut=[miss[len(miss)*k//jobs] for k in range(jobs)]+[miss[-1]+1]; print('turn',turn+1,'missing',len(miss),'jobs',jobs,flush=True); P=[]
        for k in range(jobs):
            if cut[k]<cut[k+1]: P.append(scene(['--from',str(cut[k]),'--to',str(cut[k+1]),'--out',d],f'out/render_{turn}_{k}.log')); time.sleep(12)
        [p.wait() for p in P]
        if len([f for f in range(NF) if not have(f)])==len(miss): sys.exit('no progress, read out/render_*.log')
    miss=[f for f in range(NF) if not have(f)]; print('missing',len(miss),miss[:10]); sys.exit(bool(miss))
elif cmd=='finish':
    py('dev.py','out/hdr','out/png'); py('audio/make.py'); py('check.py','out/png'); sp.run([bash(),'pack.sh',(A[1] if len(A)>1 else 'film_v1')],check=True)
else: print(__doc__)
