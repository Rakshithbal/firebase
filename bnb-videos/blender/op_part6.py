# BNB M01 · Part 6 opener "Frame and walls" (10 s, 300 frames). Monsoon turns.
# RCC columns and the first slab on timber props (shuttering ply still under it, starter bars above), a brick stack
# waiting. Faceted paper-grey monsoon clouds roll in over the hills, the light flattens, light rain starts.
# 0–6.5 s slow push-in · 6.5–9.3 s crane up to the navy table + regrade (rain and clouds clear) · hold.
# PC:  blender.exe -b -P op_part6.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part6
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_part6', 10.0, 'morning', sun=(30.0, 120.0))
shot.standard_town(seed=23, skip=[(-14.0, -17.0, -1.0, -6.5)])
shot.add_ground()
shot.add_haze()
shot.sky_to('rain', 1.0, 5.0)

W.hero_house('frame', name='hero')
W.plot_pegs(shot, color_mat=W.M('timber'), strings=False)
br = W.block_stack('bricks', 'brick', nx=5, ny=3, nz=8); br.location = (7.8, -2.0, 0)
br2 = W.block_stack('bricks2', 'brick', nx=5, ny=3, nz=6); br2.location = (7.9, -0.4, 0)
# curing pond on the slab top: a thin water film held by mortar bunds (blue, true material colour)
cp = W.MB('curing', bevel=0.01)
cp.box(-4.6, 4.6, -3.3, 3.3, 3.75, 3.77, W.M('water'))
for (x0, x1, y0, y1) in ((-4.7, 4.7, -3.4, -3.3), (-4.7, 4.7, 3.3, 3.4), (-4.7, -4.6, -3.4, 3.4), (4.6, 4.7, -3.4, 3.4)):
    cp.box(x0, x1, y0, y1, 3.75, 3.82, W.M('mortar'))
cp.done()

# monsoon clouds: roll in from behind the hills toward the plot
R = random.Random(5)
for i in range(9):
    c = W.cloud('cloud%d' % i, seed=i + 1, size=R.uniform(30, 50))
    x = R.uniform(-120, 160)
    z = R.uniform(22, 34)
    y0, y1 = R.uniform(240, 300), R.uniform(90, 140)
    W.key(c, 'location', 1, Vector((x, y0, z)))
    W.key(c, 'location', shot.f(6.5), Vector((x - 15, y1, z - 5)))
    shot.sink(c, pad=0.0)
# light rain fades in
W.rain(shot, area=(80, 70), height=26.0, n=2400, center=(0.0, 4.0), t_in=(3.0, 5.0), alpha=0.3)

shot.camera([
    (0.0, (-9.5, -15.5, 2.1), (0.0, 0.0, 2.4), 2.4),
    (6.5, (-5.2, -13.0, 1.8), (0.5, 0.0, 2.6), 2.2),
], lens=38.0, focus=[(0.0, (-5.0, -3.7, 2.0)), (6.5, (-5.0, -3.7, 2.0))])

shot.end_on_table(6.5, 9.3, cam_end=(-8.0, -26.0, 22.0), look_end=(1.5, 1.5, 1.0))
shot.finish()
