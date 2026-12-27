# BNB M01 · Part 8 opener "Finishes" (10 s, 300 frames). Golden hour.
# The G+1 house is plastered; a warm paint coat rises up the front wall from the plinth while a steel-pipe scaffold
# with timber planks stands in front. No people: the paint simply climbs, like a time-lapse of the finish going on.
# 0–6.2 s slow push-in, low and warm · 6.2–9.2 s crane up to the navy table + regrade · hold.
# PC:  blender.exe -b -P op_part8.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part8
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_part8', 10.0, 'golden', sun=(9.0, 248.0))
shot.standard_town(seed=31, skip=[(-14.0, -17.0, -1.0, -6.5)])
shot.add_ground()
shot.add_haze()

W.hero_house('plaster', name='hero')
D2, W2, PL, FH, SL = 3.7, 5.0, 0.6, 3.0, 0.15
z1 = PL + FH
z2 = z1 + SL + FH

# paint coat: a 1 cm skin on the front wall with the same openings, scaled up from the plinth over ~5 s
paint = W.mat('bnb_paintcoat', W.P['paint'], rough=0.8)
pc = W.MB('paint', bevel=0.0)
yp = -D2 - 0.125
fo_g = [(-3.9, -2.8, PL + 0.0, PL + 2.2), (-1.2, 0.4, PL + 0.9, PL + 2.1), (1.8, 3.6, PL + 0.9, PL + 2.1)]
fo_f = [(-3.6, -2.0, z1 + SL + 0.9, z1 + SL + 2.1), (-1.2, 0.4, z1 + SL + 0.9, z1 + SL + 2.1), (1.8, 3.6, z1 + SL + 0.9, z1 + SL + 2.1)]
pc.wall('x', -W2 - 0.11, W2 + 0.11, yp - 0.012, yp, PL, z1, paint, fo_g)
pc.box(-W2 - 0.31, W2 + 0.31, -D2 - 0.312, -D2 - 0.3, z1, z1 + SL, paint)
pc.wall('x', -W2 - 0.11, W2 + 0.11, yp - 0.012, yp, z1 + SL, z2, paint, fo_f)
coat = pc.done(loc=(0, 0, PL))
# geometry was built at absolute heights; move the origin to the plinth top so scale Z grows from there
for v in coat.data.vertices:
    v.co.z -= PL
coat.data.update()
W.key(coat, 'scale', 1, Vector((1, 1, 0.001)))
W.key(coat, 'scale', shot.f(0.6), Vector((1, 1, 0.001)))
W.key(coat, 'scale', shot.f(5.6), Vector((1, 1, 1)))
# the rising wet edge: a thin darker band that rides the top of the coat
edge = W.MB('wetedge')
edge.box(-W2 - 0.12, W2 + 0.12, yp - 0.016, yp - 0.011, -0.05, 0.0, W.mat('bnb_wet', '#C9A98A', rough=0.5))
edge = edge.done(loc=(0, 0, PL))
W.key(edge, 'location', 1, Vector((0, 0, PL)))
W.key(edge, 'location', shot.f(0.6), Vector((0, 0, PL)))
W.key(edge, 'location', shot.f(5.6), Vector((0, 0, z2)))
shot.hide_at_end.append(edge)

# scaffold: steel standards, ledgers, cross braces and timber planks along the front
sc = W.MB('scaffold', bevel=0.004)
tube = W.mat('bnb_tube', '#8A9099', rough=0.4, metal=0.6)
ys_ = (-D2 - 0.6, -D2 - 1.6)
xs_ = [-W2 - 0.4 + i * (2 * W2 + 0.8) / 5 for i in range(6)]
for x in xs_:
    for y in ys_:
        sc.seg_between((x, y, 0.0), (x, y, z2 + 1.2), 0.024, tube, seg=8)
        sc.box(x - 0.08, x + 0.08, y - 0.08, y + 0.08, 0.0, 0.02, W.M('timber'))
for z in (1.9, 3.9, 5.9):
    for y in ys_:
        sc.seg_between((xs_[0], y, z), (xs_[-1], y, z), 0.02, tube, seg=8)
    for x in xs_:
        sc.seg_between((x, ys_[0], z), (x, ys_[1], z), 0.02, tube, seg=8)
    for k in range(4):
        sc.box(xs_[0], xs_[-1], ys_[1] + 0.05 + k * 0.24, ys_[1] + 0.27 + k * 0.24, z + 0.02, z + 0.07, W.M('timber'))
for i in range(5):
    x0, x1 = xs_[i], xs_[i + 1]
    sc.seg_between((x0, ys_[1], 0.2), (x1, ys_[1], 1.9), 0.016, tube, seg=6)
    sc.seg_between((x1, ys_[1], 1.9), (x0, ys_[1], 3.9), 0.016, tube, seg=6)
scaffold = sc.done()
# paint tins and a tray on the bottom plank (plain, unlabelled)
pt = W.MB('tins', bevel=0.003)
for k, x in enumerate((-2.0, -1.7, 1.2)):
    pt.cyl(x, ys_[1] + 0.4, 1.97, 0.12, 0.2, W.mat('bnb_tin', '#B7BBC0', rough=0.35, metal=0.7), seg=16)
    pt.cyl(x, ys_[1] + 0.4, 2.17, 0.11, 0.01, paint, seg=16)
pt.done()
W.plot_pegs(shot, color_mat=W.M('timber'), strings=False)

shot.camera([
    (0.0, (-11.5, -15.5, 2.0), (0.0, -1.0, 3.0), 2.4),
    (6.2, (-6.2, -13.4, 2.3), (0.5, -2.0, 3.2), 2.4),
], lens=36.0, focus=[(0.0, (-1.0, -4.3, 2.6)), (6.2, (-1.0, -4.3, 3.2))])

shot.end_on_table(6.2, 9.2, cam_end=(-8.0, -27.0, 22.0), look_end=(1.5, 1.5, 1.5))
shot.finish()
