# BNB M01 · Act 3 / Part 7 opener "Services" (12 s, 360 frames). Afternoon light.
# The brick shell: ground-floor walls with RCC columns, lintels and the slab, first-floor walls half up, starter bars.
# Electrical conduits run in chases up the front wall to switch boxes and along the slab edge (orange: the one idea),
# grey PVC drain and supply pipes come down the side wall to the ground.
# 0–8 s slow arc from front-left toward the front · 8–11 s crane up to the navy table + regrade · hold.
# PC:  blender.exe -b -P op_act3_part7.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_act3_part7
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_act3_part7', 12.0, 'afternoon', sun=(34.0, 235.0))
shot.standard_town(seed=29, skip=[(-16.0, -17.0, 2.0, -6.5)])
shot.add_ground()
shot.add_haze()

W.hero_house('shell', name='hero')
W.plot_pegs(shot, color_mat=W.M('timber'), strings=False)

D2, W2, PL, FH = 3.7, 5.0, 0.6, 3.0
yf = -D2 - 0.13                                   # just proud of the front brick face
og = W.orange_mat(2.6)
cd = W.MB('conduits', bevel=0.004)
# chases: vertical conduit runs from the slab down to switch boxes, then a horizontal run under the slab
for x in (-4.4, -0.6, 3.9):
    cd.box(x - 0.025, x + 0.025, yf - 0.03, yf, 1.6, PL + FH, og)
    cd.box(x - 0.07, x + 0.07, yf - 0.05, yf, 1.45, 1.65, og)                # switch box
cd.box(-4.4, 3.9, yf - 0.03, yf, PL + FH - 0.18, PL + FH - 0.13, og)
# conduit stubs standing up out of the slab for the first floor
for x, y in ((-3.0, -2.0), (1.0, -2.5), (3.5, 1.5), (-1.5, 2.0)):
    cd.seg_between((x, y, PL + FH + 0.15), (x, y, PL + FH + 0.75), 0.02, og, seg=8)
conduits = cd.done()
# grey PVC: a drain stack + a supply line down the right side wall, bends at the bottom into the ground
pv = W.MB('pipes', bevel=0.004)
pvc = W.M('pvc', rough=0.45)
xr = W2 + 0.2
for y, r in ((1.2, 0.055), (2.4, 0.03)):
    pv.seg_between((xr, y, 0.15), (xr, y, PL + FH + 1.3), r, pvc, seg=12)
    pv.seg_between((xr, y, 0.15), (xr + 0.6, y, 0.05), r, pvc, seg=12)
    for z in (1.0, 2.2, 3.4):
        pv.box(xr - 0.06, xr + 0.02, y - r - 0.02, y + r + 0.02, z, z + 0.04, W.M('dark'))   # clamps
pv.cyl(xr + 0.7, 1.2, 0.0, 0.25, 0.12, W.M('concrete'), seg=12)                              # inspection chamber lid
pipes = pv.done()
# a coil of PVC conduit + a bundle of pipes on the ground
cl = W.MB('coil')
for k in range(5):
    cl.cyl(0, 0, k * 0.035, 0.38, 0.03, W.M('pvc'), seg=20)
cl.cyl(0, 0, -0.01, 0.3, 0.2, W.M('concrete'), seg=20)
cl.done(loc=(-7.4, -2.4, 0.0))
pb = W.MB('pipebundle')
for k in range(6):
    pb.seg_between((0, k * 0.12, 0.06 + (k % 2) * 0.1), (3.0, k * 0.12, 0.06 + (k % 2) * 0.1), 0.05, pvc, seg=10)
pb.done(loc=(6.4, -4.0, 0.0), rotz=0.15)
br = W.block_stack('bricks', 'brick', nx=5, ny=3, nz=6); br.location = (-7.6, 1.6, 0)

shot.camera([
    (0.0, (-17.0, -13.0, 2.6), (-1.0, -1.0, 2.3), 2.4),
    (8.0, (-5.5, -17.5, 3.2), (0.5, -1.5, 2.4), 2.4),
], lens=36.0, focus=[(0.0, (-4.4, -3.9, 2.2)), (8.0, (-0.6, -3.9, 2.4))])

shot.end_on_table(8.0, 11.0, cam_end=(-8.0, -27.0, 22.0), look_end=(1.5, 1.5, 1.2))
shot.finish()
