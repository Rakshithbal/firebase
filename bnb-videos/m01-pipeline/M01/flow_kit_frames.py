"""Make the FLOW_KIT start frames from the Blender stills (16:9 crop of the 2.39 picture area, no bars).

  OP01..OP09.jpg  from blender_m01\\stills\\opNN\\0030.png
  S01..S45.jpg    from blender_m01\\stills\\seg_SNN\\0120.png (0060.png for some, see FRAME)
Also writes kit_sheet.jpg (segments, 5x9) and copies all 54 frames into FLOW_KIT\\start_frames\\.

  python flow_kit_frames.py              everything
  python flow_kit_frames.py OP S07       only openers + S07 (sheet and start_frames are always refreshed)
"""
import shutil
import subprocess
import sys
from pathlib import Path

STILLS = Path(r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\stills')
KIT = Path(r'F:\Users\Dell-PC\Downloads\Desktop\bnb\FLOW_KIT')
START = KIT / 'start_frames'

# picture area of the 2.39 stills: y 138..942 (804 px). 16:9 window = 1430 x 804.
W, H, Y0 = 1430, 804, 138
CENTRE = (1920 - W) // 2  # 245; 0 = left edge, 490 = right edge

# segment frame choice for the 8 shots that have a 0060 alternate
FRAME = {4: '0060', 8: '0060', 13: '0120', 17: '0060', 18: '0060', 29: '0120', 39: '0060', 41: '0060'}
XOFF = {4: 440, 6: 330, 8: 380, 17: 400, 41: 300}
# openers (frame 0030)
OP_XOFF = {2: 490, 4: 490, 5: 0, 7: 0}


def ff(*args):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args])
    if r.returncode:
        sys.exit('ffmpeg failed: %s' % ' '.join(args))


def crop(src, x, out):
    ff('-i', str(src), '-vf', 'crop=%d:%d:%d:%d,scale=1920:1080:flags=lanczos,format=yuvj444p' % (W, H, x, Y0),
       '-frames:v', '1', '-q:v', '2', str(out))


args = [a.upper() for a in sys.argv[1:]]
do_ops = not args or 'OP' in args
segs = [int(a[1:]) for a in args if a.startswith('S') and a[1:].isdigit()] or ([] if args else list(range(1, 46)))

if do_ops:
    for n in range(1, 10):
        x = OP_XOFF.get(n, CENTRE)
        crop(STILLS / ('op%02d' % n) / '0030.png', x, KIT / ('OP%02d.jpg' % n))
        print('OP%02d  0030.png  x=%d' % (n, x))
for n in segs:
    x = XOFF.get(n, CENTRE)
    src = STILLS / ('seg_S%02d' % n) / (FRAME.get(n, '0120') + '.png')
    crop(src, x, KIT / ('S%02d.jpg' % n))
    print('S%02d  %s  x=%d' % (n, src.name, x))

# contact sheet of the 45 segment frames, 5 x 9, no text
inputs = []
for n in range(1, 46):
    inputs += ['-i', str(KIT / ('S%02d.jpg' % n))]
tiles = ''.join('[%d]scale=384:216:flags=lanczos[t%d];' % (i, i) for i in range(45))
layout = '|'.join('%d_%d' % ((i % 5) * 388, (i // 5) * 220) for i in range(45))
xs = ''.join('[t%d]' % i for i in range(45))
ff(*inputs, '-filter_complex', tiles + xs + 'xstack=inputs=45:layout=%s:fill=white' % layout,
   '-frames:v', '1', '-q:v', '3', str(KIT / 'kit_sheet.jpg'))

# all 54 start frames in one folder
START.mkdir(exist_ok=True)
names = ['OP%02d.jpg' % n for n in range(1, 10)] + ['S%02d.jpg' % n for n in range(1, 46)]
for nm in names:
    shutil.copy2(KIT / nm, START / nm)
print('kit_sheet.jpg, start_frames\\ (%d files)' % len(names))
