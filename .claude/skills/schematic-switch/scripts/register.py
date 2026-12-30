"""After `node register.mjs`: proves the two views line up. Writes out/register.jpg (a checkerboard of both views) to look at.
Any line that crosses a tile edge must carry on without a step."""
import glob
from PIL import Image
f = sorted(glob.glob('out/reg_*_0.png')); s = Image.new('RGB', (1080 * len(f), 1920))
for k, p in enumerate(f):
    a, b = Image.open(p).convert('RGB'), Image.open(p.replace('_0.png', '_1.png')).convert('RGB')
    for i in range(0, 1920, 240):
        for j in range(0, 1080, 180):
            if (i // 240 + j // 180) % 2: a.paste(b.crop((j, i, j + 180, i + 240)), (j, i))
    s.paste(a, (1080 * k, 0))
s.save('out/register.jpg', quality=90); print('look at out/register.jpg')
