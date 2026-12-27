# BNB M01 · Part 2 opener "Papers and plan" (10 s, 300 frames). Morning.
# The empty plot is being measured: paper pop-up boundary markers stand up corner by corner, an orange measuring tape
# runs out between them (the one orange idea), a small surveyor's tripod and staff, a paper sheet lifts in the breeze.
# 0–6.5 s slow push-in · 6.5–9.3 s crane up to the navy table + regrade · hold.
# PC:  blender.exe -b -P op_part2.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part2
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector, Euler

shot = W.Shot('op_part2', 10.0, 'morning', sun=(22.0, 62.0))
shot.standard_town(seed=11, skip=[(-14.0, -17.0, -1.0, -6.5)])
shot.add_ground()
shot.add_haze()

SX, SY = 6.1, 4.55
corners = [(-SX, -SY), (SX, -SY), (SX, SY), (-SX, SY)]
# paper markers (cream stake + folded paper card) pop up one by one
for i, c in enumerate(corners):
    m = W.popup_marker('marker%d' % i, c, color_mat=W.M('model'), h=0.7)
    W.pop_up(shot, m, 0.6 + i * 0.7, axis=0, flat=-90.0)

# orange measuring tape: thin strip on the ground that runs out from each corner to the next
tape_m = W.orange_mat(2.6)
t = 1.2
for i in range(4):
    (x0, y0), (x1, y1) = corners[i], corners[(i + 1) % 4]
    L = math.hypot(x1 - x0, y1 - y0)
    b = W.MB('tape%d' % i)
    b.box(0, L, -0.02, 0.02, 0.0, 0.006, tape_m)
    tp = b.done(loc=(x0, y0, 0.01), rotz=math.atan2(y1 - y0, x1 - x0))
    tp.scale = (0.001, 1, 1)
    W.key(tp, 'scale', 1, Vector((0.001, 1, 1)))
    W.key(tp, 'scale', shot.f(t), Vector((0.001, 1, 1)))
    W.key(tp, 'scale', shot.f(t + 1.3), Vector((1, 1, 1)))
    t += 1.25
# tape reel at the first corner
reel = W.MB('reel', bevel=0.004)
reel.cyl(0, 0, 0, 0.09, 0.05, tape_m, seg=16, rot=W.Matrix.Rotation(math.pi / 2, 4, 'X'))
reel.cyl(0, 0, 0, 0.06, 0.056, W.M('dark'), seg=12, rot=W.Matrix.Rotation(math.pi / 2, 4, 'X'))
reel = reel.done(loc=(-SX - 0.15, -SY - 0.2, 0.09))

# surveyor's tripod + banded staff at the front corner
sv = W.surveyor('tripod', with_staff=True)
sv.location = (-2.8, -6.0, 0)
sv.rotation_euler = (0, 0, -0.35)

# a paper sheet (the plan) lifting in the breeze: bend + drift + flutter
sb = W.MB('sheet')
sb.grid_sheet(0.42, 0.3, 16, 12, W.M('paper', rough=0.9))
sheet = sb.done(loc=(-1.6, -5.3, 0.02))
bend = sheet.modifiers.new('bend', 'SIMPLE_DEFORM')
bend.deform_method = 'BEND'
bend.deform_axis = 'Y'
fl = [(0.0, 0.0, (0, 0, 0.0), 0.0), (3.8, 0.0, (0, 0, 0.0), 0.0), (4.4, 0.10, (0.05, 0.05, 0.05), 35.0), (5.0, 0.35, (0.25, 0.15, -0.25), -50.0),
      (5.6, 0.65, (0.5, 0.3, 0.2), 60.0), (6.2, 0.9, (0.8, 0.5, -0.15), -40.0), (6.8, 1.1, (1.1, 0.7, 0.25), 45.0), (7.6, 1.35, (1.5, 1.0, 0.0), -30.0)]
for tt, z, (dx, dy, rz), ang in fl:
    fr = shot.f(tt)
    W.key(sheet, 'location', fr, Vector((-1.6 + dx * 1.6, -5.3 + dy, 0.02 + z)))
    W.key(sheet, 'rotation_euler', fr, Euler((math.radians(ang * 0.35), math.radians(ang * 0.2), rz)))
    bend.angle = math.radians(ang)
    bend.keyframe_insert('angle', frame=fr)
shot.hide_at_end.append(sheet)

# a couple of folded plan sheets weighed down by a brick on the ground near the tripod (no text, ruled lines only)
pl = W.MB('plans', bevel=0.003)
pl.box(-0.3, 0.3, -0.21, 0.21, 0, 0.01, W.M('paper', rough=0.9))
for k in range(5):
    pl.box(-0.25, 0.1 + 0.03 * k, -0.15 + 0.06 * k, -0.14 + 0.06 * k, 0.01, 0.012, W.mat('bnb_inkline', '#B9B0A2', rough=0.9))
pl.box(-0.12, 0.11, -0.06, 0.05, 0.01, 0.085, W.M('brick'))
pl = pl.done(loc=(-2.0, -5.0, 0.0), rotz=0.3)

n = W.neem(5.8, seed=21); n.location = (4.6, 3.0, 0)

shot.camera([
    (0.0, (-9.5, -16.5, 2.5), (0.0, -1.0, 0.6), 2.2),
    (6.5, (-5.0, -13.4, 1.9), (-1.0, -3.6, 0.7), 2.0),
], lens=42.0, focus=[(0.0, (-2.8, -6.0, 1.0)), (3.5, (-2.8, -6.0, 1.0)), (6.5, (-1.5, -5.0, 0.8))])

shot.end_on_table(6.5, 9.3, cam_end=(-9.0, -27.0, 21.0), look_end=(2.0, 2.0, 0.0))
shot.finish()
