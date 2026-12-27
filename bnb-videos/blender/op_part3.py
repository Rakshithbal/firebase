# BNB M01 · Part 3 opener "Design and approval" (10 s, 300 frames). Late morning.
# A paper pop-up house outline rises out of the plot like a fold-out book: the plinth sheet, then the four walls
# (door and window holes cut out), inner partitions and the first-floor outline fold up on their creases.
# A small pop-up card with one orange dot stands at the front (the approval, the one orange idea).
# 0–5.8 s slow push-in while it unfolds · 5.8–8.8 s crane up into the navy table + regrade · hold.
# PC:  blender.exe -b -P op_part3.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part3
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_part3', 10.0, 'late_morning', sun=(40.0, 115.0))
shot.standard_town(seed=13, skip=[(-14.0, -17.0, -2.0, -6.5)])
shot.add_ground()
shot.add_haze()
W.plot_pegs(shot, color_mat=W.M('timber'))      # plain timber pegs here: orange is kept for the approval card

paper = W.mat('bnb_popup', '#F6F0E6', rough=0.92)
crease = W.mat('bnb_crease', '#D9CFBF', rough=0.95)
W2, D2, H, T = 5.0, 3.7, 3.0, 0.035


def panel(name, length, height, ops, base_loc, rotz, axis, flat, t, extra_z=0.0):
    """A paper wall panel built standing in its local XZ plane (x along the wall, hinge on the ground at y=0),
    then laid flat and popped up at time t about its hinge (local X axis → rotation_euler[0] after rotz)."""
    b = W.MB(name, bevel=0.004)
    b.wall('x', 0.0, length, -T / 2, T / 2, extra_z, extra_z + height, paper, [(a, c, zb + extra_z, zt + extra_z) for a, c, zb, zt in ops])
    b.box(0.0, length, -T, T, extra_z, extra_z + 0.012, crease)          # the crease strip at the hinge
    ob = b.done(loc=base_loc, rotz=rotz)
    W.pop_up(shot, ob, t, axis=axis, flat=flat, dur=0.9)
    return ob


# plinth sheet: folds up from flat first (a thin low strip all round)
pl = W.MB('popup_plinth', bevel=0.004)
pl.box(-W2 - 0.2, W2 + 0.2, -D2 - 0.2, D2 + 0.2, 0.0, 0.03, paper)
pl = pl.done()
W.key(pl, 'scale', 1, Vector((0.001, 0.001, 1)))
W.key(pl, 'scale', shot.f(0.3), Vector((0.001, 0.001, 1)))
W.key(pl, 'scale', shot.f(1.1), Vector((1, 1, 1)))

front_ops = [(1.1, 2.2, 0.0, 2.2), (3.8, 5.4, 0.9, 2.1), (6.8, 8.6, 0.9, 2.1)]
side_ops = [(2.8, 4.6, 0.9, 2.1)]
back_ops = [(2.5, 3.7, 1.2, 2.1), (6.5, 8.0, 0.9, 2.1)]
# front wall lies toward −Y (rot +90 about its X), back toward +Y; side walls are rotated 90° so their local X runs along Y
panel('pop_front', 2 * W2, H, front_ops, (-W2, -D2, 0.03), 0.0, 0, 90.0, 1.2)
panel('pop_back', 2 * W2, H, back_ops, (W2, D2, 0.03), math.pi, 0, 90.0, 1.7)
panel('pop_left', 2 * D2, H, side_ops, (-W2, D2, 0.03), -math.pi / 2, 0, 90.0, 2.2)
panel('pop_right', 2 * D2, H, side_ops, (W2, -D2, 0.03), math.pi / 2, 0, 90.0, 2.6)
# inner partitions (lower, a little later)
panel('pop_in1', 2 * D2 - 0.2, 2.4, [(3.0, 4.0, 0.0, 2.05)], (-1.0, D2 - 0.1, 0.03), -math.pi / 2, 0, 90.0, 3.1)
panel('pop_in2', 2.8, 2.4, [(0.9, 1.9, 0.0, 2.05)], (-1.0, 0.4, 0.03), 0.0, 0, 90.0, 3.4)
# first-floor outline: a second ring of panels rising on top (thin, more open)
FZ = H + 0.03
panel('pop_f1_front', 2 * W2, 2.2, [(0.8, 2.4, 0.6, 1.8), (3.8, 5.4, 0.6, 1.8), (6.8, 8.6, 0.6, 1.8)], (-W2, -D2, FZ), 0.0, 0, 90.0, 3.9)
panel('pop_f1_back', 2 * W2, 2.2, [(2.0, 4.0, 0.6, 1.8)], (W2, D2, FZ), math.pi, 0, 90.0, 4.2)
panel('pop_f1_left', 2 * D2, 2.2, [(2.8, 4.6, 0.6, 1.8)], (-W2, D2, FZ), -math.pi / 2, 0, 90.0, 4.4)
panel('pop_f1_right', 2 * D2, 2.2, [(2.8, 4.6, 0.6, 1.8)], (W2, -D2, FZ), math.pi / 2, 0, 90.0, 4.6)

# approval card: a small paper card with one orange dot pops up at the plot front
card = W.MB('approval', bevel=0.003)
card.box(-0.35, 0.35, -0.01, 0.01, 0.0, 0.5, W.M('paper', rough=0.9))
card.cyl(0.0, -0.012, 0.25, 0.09, 0.006, W.orange_mat(3.0), seg=24, rot=W.Matrix.Rotation(math.pi / 2, 4, 'X'))
for k in range(3):
    card.box(-0.25, 0.1 + 0.05 * k, -0.013, -0.011, 0.07 + 0.04 * k, 0.085 + 0.04 * k, W.mat('bnb_inkline', '#B9B0A2', rough=0.9))
card = card.done(loc=(-3.2, -6.0, 0.0), rotz=0.25)
W.pop_up(shot, card, 4.9, axis=0, flat=90.0, dur=0.7)

shot.camera([
    (0.0, (-11.0, -18.0, 3.2), (0.0, 0.0, 1.4), 2.4),
    (5.8, (-7.0, -14.5, 2.7), (-0.5, -1.0, 1.8), 2.2),
], lens=38.0, focus=[(0.0, (0.0, -3.7, 1.4)), (5.8, (-1.5, -4.0, 1.5))])

shot.end_on_table(5.8, 8.8, cam_end=(-9.0, -27.0, 22.0), look_end=(2.0, 2.0, 0.5))
shot.finish()
