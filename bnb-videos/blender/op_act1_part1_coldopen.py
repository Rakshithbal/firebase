# BNB M01 · Act 1 / Part 1 opener = the film's cold open (10 s, 300 frames).
# Dawn over an empty North Karnataka plot: orange corner pegs + chalk string, a neem, a survey peg, material waiting.
# The sun disc sits in a gap of the back row, real shafts through the haze (sun + a narrow spot, volumetric shadows).
# 0–6 s low dolly across the plot toward the sun · 6–9 s crane up, ring-wipe to the navy table, navy regrade · 9–10 s hold.
# PC:  blender.exe -b -P op_act1_part1_coldopen.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_act1_part1_coldopen
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector

shot = W.Shot('op_act1_part1_coldopen', 10.0, 'dawn', sun=(6.0, 45.0))

# camera first (it decides where the sun sits): low, from the road side, looking NE across the plot
C0, L0 = (-14.0, -12.5, 1.65), (4.0, 6.0, 2.3)
C1, L1 = (-10.6, -12.9, 1.45), (5.0, 6.6, 2.1)

# the back-row gap the sun shows through (ray from the camera along the sun azimuth meets the back row near x 16–20)
shot.standard_town(seed=7, gap=(11.0, 25.0), skip=[(-22.0, -15.0, -5.0, -6.5)])   # keep the camera's road side clear
shot.add_ground()
shot.add_haze()
shot.add_shaft_spot(behind=70.0, energy=6.0e5, size_deg=13, target=(2.0, 2.0, 1.5))

# ---- the plot (stays on the table at the end) ----
pegs = W.plot_pegs(shot, color_mat=W.orange_mat(3.4))        # BNB orange: the one idea in this shot
n = W.neem(6.2, seed=5); n.location = (-4.3, 2.6, 0)
rock = W.MB('rock'); rock.ico((0, 0, 0.12), 0.45, W.mat('bnb_rock', '#8D857B', rough=0.95), sub=1, scale=(1.2, 1, 0.6), jitter=0.2, seed=4); rock = rock.done(loc=(1.8, -2.4, 0))
surv = W.surveyor('surveypeg', with_staff=False); surv.location = (5.2, -3.6, 0); surv.rotation_euler = (0, 0, 0.6)
bricks = W.block_stack('bricks', 'brick', nx=4, ny=3, nz=7); bricks.location = (3.6, 2.9, 0); bricks.rotation_euler = (0, 0, 0.2)
aac = W.block_stack('aac', 'aac', nx=2, ny=3, nz=3); aac.location = (4.9, 1.6, 0)
sand = W.sand_cone('sand', r=1.2, h=0.8); sand.location = (2.0, 3.3, 0)
# blank pop-up signboard at the plot front (paper card, ruled lines only — no text)
sign = W.MB('sign', bevel=0.006)
sign.box(-0.04, 0.04, -0.04, 0.04, 0, 1.2, W.M('timber'))
sign.box(0.9, 0.98, -0.04, 0.04, 0, 1.2, W.M('timber'))
sign.box(-0.1, 1.08, -0.03, 0.0, 0.7, 1.45, W.M('paper', rough=0.9))
for i, (ww, zz) in enumerate(((0.6, 1.33), (0.85, 1.2), (0.7, 1.1), (0.8, 1.0))):
    sign.box(0.02, 0.02 + ww, -0.035, -0.03, zz, zz + (0.04 if i == 0 else 0.022), W.mat('bnb_inkline', '#B9B0A2', rough=0.9))
sign = sign.done(loc=(0.8, -5.6, 0), rotz=-0.2)
# north pennant: paper triangle on a stake
north = W.MB('north', bevel=0.004)
north.box(-0.025, 0.025, -0.025, 0.025, 0, 1.6, W.M('model'))
north.prism_xz([(0.02, 1.2), (0.62, 1.36), (0.02, 1.52)], -0.006, 0.006, W.M('paper', rough=0.9))
north = north.done(loc=(6.6, 4.0, 0), rotz=0.8)

# dust motes in the low sun: tiny emissive specks drifting slowly through the shafts
motes = W.MB('motes')
import random
R = random.Random(9)
mm = W.mat('bnb_mote', '#FFE6C4', rough=0.5, emit='#FFE6C4', strength=2.0)
for i in range(160):
    motes.ico((R.uniform(-7, 9), R.uniform(-5, 7), R.uniform(0.2, 2.6)), R.uniform(0.008, 0.016), mm, sub=1)
motes = motes.done(shadow=False)
W.key(motes, 'location', 1, Vector((0, 0, 0)))
W.key(motes, 'location', shot.frames, Vector((0.8, 0.5, 0.25)))
W.mark_linear(motes, 'location')
shot.hide_at_end.append(motes)

# ---- camera: slow low dolly (shallow DOF on the near string), then the end crane ----
shot.camera([
    (0.0, C0, L0, 2.0),
    (6.0, C1, L1, 2.2),
], lens=40.0, focus=[(0.0, (-6.1, -4.55, 0.5)), (6.0, (-6.1, -4.55, 0.5))])   # focus on the near orange peg

shot.end_on_table(6.0, 9.0, cam_end=(-9.0, -27.0, 21.0), look_end=(3.0, 3.0, 0.0), lb_open=(7.6, 9.0))
shot.finish()
