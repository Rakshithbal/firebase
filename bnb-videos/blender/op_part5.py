# BNB M01 · Part 5 opener "Foundation" (10 s, 300 frames). Low morning sun, long shadows.
# Nine excavated footing pits on the column grid, each with a steel cage (bottom mat + column starter bars + ties),
# dug soil heaps around, the layout string still across, one orange level peg in the centre pit (the one orange idea).
# 0–6.5 s slow push-in at low height · 6.5–9.3 s crane up to the navy table + regrade · hold.
# PC:  blender.exe -b -P op_part5.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part5
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_part5', 10.0, 'low_sun', sun=(11.0, 118.0))   # low side light from the right: long shadows across the pits
shot.standard_town(seed=19, skip=[(-14.0, -17.0, -1.0, -6.5)])

xs, ys = (-5.0, 0.0, 5.0), (-3.7, 0.0, 3.7)
PIT, DEPTH = 0.75, 1.5
holes = [(x - PIT, y - PIT, x + PIT, y + PIT) for x in xs for y in ys]
shot.add_ground(holes=holes)
shot.add_haze()

steel = W.M('steel', rough=0.5)
pcc = W.mat('bnb_pcc', W.P['concreteLt'], rough=0.9)
for (x0, y0, x1, y1) in holes:
    shot.add_pit(x0, y0, x1, y1, DEPTH, m_floor=pcc)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    cg = W.MB('cage_%d_%d' % (int(cx * 10), int(cy * 10)))
    z0 = -DEPTH + 0.1
    for k in range(7):                                  # bottom mat both ways
        o = -0.6 + k * 0.2
        cg.box(-0.62, 0.62, o - 0.008, o + 0.008, z0, z0 + 0.016, steel)
        cg.box(o - 0.008, o + 0.008, -0.62, 0.62, z0 + 0.016, z0 + 0.032, steel)
    for dx in (-0.11, 0.11):                            # column starter bars up out of the pit
        for dy in (-0.11, 0.11):
            cg.box(dx - 0.009, dx + 0.009, dy - 0.009, dy + 0.009, z0, 1.1, steel)
    for z in [z0 + 0.25 + i * 0.18 for i in range(13)]:   # ties
        cg.box(-0.13, 0.13, -0.13, -0.115, z, z + 0.01, steel)
        cg.box(-0.13, 0.13, 0.115, 0.13, z, z + 0.01, steel)
        cg.box(-0.13, -0.115, -0.13, 0.13, z, z + 0.01, steel)
        cg.box(0.115, 0.13, -0.13, 0.13, z, z + 0.01, steel)
    cg.done(loc=(cx, cy, 0.0))

# soil heaps between and outside the pits
R = random.Random(3)
for i, (x, y, r) in enumerate([(-2.5, 5.6, 1.6), (2.6, 5.8, 1.9), (7.4, 1.0, 1.4), (-7.6, 2.0, 1.5), (-2.4, -1.9, 0.8), (2.5, 1.9, 0.9), (7.2, -3.0, 1.1)]):
    h = W.soil_heap('heap%d' % i, r=r, h=r * 0.55, seed=i + 2)
    h.location = (x, y, 0)
    h.rotation_euler = (0, 0, R.uniform(0, 3))
# layout strings still across the grid + timber corner pegs
for x in xs:
    W.string_line('str_x%d' % int(x), (x, -4.55), (x, 4.55), z=0.4)
for y in ys:
    W.string_line('str_y%d' % int(y * 10), (-6.1, y), (6.1, y), z=0.4)
W.plot_pegs(shot, color_mat=W.M('timber'), strings=False)
# the orange level peg in the centre pit
lp = W.MB('levelpeg', bevel=0.004)
lp.box(-0.03, 0.03, -0.03, 0.03, -DEPTH + 0.05, -DEPTH + 0.62, W.orange_mat(3.2))
lp.done(loc=(0.45, -0.45, 0.0))
# a stack of spare bars on timber sleepers + a pan of binding wire
sb = W.MB('barstack')
sb.box(-0.1, 0.1, -1.6, 1.6, 0, 0.1, W.M('timber'))
sb.box(2.9, 3.1, -1.6, 1.6, 0, 0.1, W.M('timber'))
for k in range(14):
    sb.box(-0.3, 3.3, -1.0 + k * 0.05, -1.0 + k * 0.05 + 0.02, 0.1 + (k % 2) * 0.02, 0.12 + (k % 2) * 0.02, steel)
sb.done(loc=(-10.0, -1.0, 0), rotz=0.1)

shot.camera([
    (0.0, (-8.5, -13.5, 3.0), (0.0, 0.0, -0.4), 2.0),
    (6.5, (-3.6, -10.6, 2.4), (0.5, -0.5, -0.4), 2.0),
], lens=38.0, focus=[(0.0, (-5.0, -3.7, -0.3)), (6.5, (0.0, -3.7, -0.2))])

shot.end_on_table(6.5, 9.3, cam_end=(-8.0, -25.0, 20.0), look_end=(1.5, 1.5, 0.0))
shot.finish()
