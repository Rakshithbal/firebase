# BNB M01 · Part 9 opener = the finale (12 s, 360 frames). Dusk, just after sunset.
# The finished house: painted walls, clay plinth band, warm lit windows, the teal gate open, a porch lamp.
# Slow dolly to the door; at ~3.5 s the BNB-orange key turns in the lock and slides out toward camera (the one idea),
# then the crane up and away: the street folds into the navy table, full navy regrade, haze clears, letterbox opens.
# 0–6.5 s dolly to the door · 6.5–10.4 s crane to the table · 10.4–12 s hold on the table.
# PC:  blender.exe -b -P op_part9_finale.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_part9_finale
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector, Matrix, Euler

shot = W.Shot('op_part9_finale', 12.0, 'dusk', haze=0.012)         # slightly stronger haze than the dusk preset (0.009)
shot.standard_town(seed=37, lit=0.55, skip=[(-12.0, -26.0, 4.0, -6.5)])
shot.add_ground()
shot.add_haze()

hero = W.hero_house('finished', name='hero', lit=True, paint_mat=W.mat('bnb_housepaint', '#E8D7BC', rough=0.85))
W.teal_gate('gate', open_deg=62.0)

D2, PL = 3.7, 0.6
LOCK = Vector((-3.0, -D2 - 0.06, PL + 1.05))      # door spans x −3.9..−2.8 on the front wall

# ---- the key: precise-mechanism style, oversized a touch so it reads (shaft along −Y out of the lock) ----
km = W.orange_mat(3.6)
kb = W.MB('key', bevel=0.003)
kb.seg_between((0, 0.02, 0), (0, -0.26, 0), 0.014, km, seg=12)                     # shaft
kb.box(-0.004, 0.004, -0.02, 0.06, -0.045, -0.012, km)                               # bit (teeth)
kb.box(-0.004, 0.004, 0.0, 0.03, -0.06, -0.045, km)
kb.cyl(0, -0.27, 0, 0.026, 0.02, km, seg=16, rot=Matrix.Rotation(math.pi / 2, 4, 'X'))   # collar
for k in range(14):                                                                  # bow ring
    a0, a1 = k / 14 * 2 * math.pi, (k + 1) / 14 * 2 * math.pi
    r = 0.07
    kb.seg_between((math.cos(a0) * r, -0.355, math.sin(a0) * r), (math.cos(a1) * r, -0.355, math.sin(a1) * r), 0.016, km, seg=8)
key = kb.done(loc=tuple(LOCK))
key.rotation_mode = 'XYZ'
# turn in the lock (about its own shaft = local Y), then slide out toward the camera, settle
W.key(key, 'rotation_euler', 1, Euler((0, 0, 0)))
W.key(key, 'rotation_euler', shot.f(3.2), Euler((0, 0, 0)))
W.key(key, 'rotation_euler', shot.f(4.0), Euler((0, math.radians(90), 0)))
W.key(key, 'location', 1, LOCK)
W.key(key, 'location', shot.f(4.1), LOCK)
W.key(key, 'location', shot.f(5.2), LOCK + Vector((0, -0.22, 0.0)))

# ---- dusk lights: porch lamp over the door, a little window spill, a streetlight ----
def point(name, loc, energy, color, radius=0.15):
    L = W.bpy.data.lights.new(name, 'POINT')
    L.energy = energy
    L.color = W.rgb(color)
    L.shadow_soft_size = radius
    W._try(L, 'volume_factor', 1.0)
    o = W.bpy.data.objects.new(name, L)
    W.bpy.context.scene.collection.objects.link(o)
    o.location = loc
    shot.end_fades.append((L, 'energy', 0.0))        # practical lights fade out as the street folds into the table
    return o
point('porch', (-3.35, -D2 - 0.6, PL + 2.45), 60.0, '#FFB872', 0.1)
lamp = W.MB('lamp', bevel=0.004)
lamp.box(-0.09, 0.09, -0.09, 0.09, -0.1, 0.06, W.lit_window_mat(6.0))
lamp.box(-0.12, 0.12, -0.12, 0.12, 0.06, 0.1, W.M('dark'))
lamp.done(loc=(-3.35, -D2 - 0.2, PL + 2.55))
for x in (-0.4, 2.7):
    point('spill%d' % int(x * 10), (x, -D2 - 0.9, PL + 1.5), 35.0, '#FFB25A', 0.6)
point('street', (-11.0, -10.6, 8.3), 900.0, '#FFC98A', 0.3)

shot.camera([
    (0.0, (-4.6, -22.0, 2.4), (-2.9, -3.8, 1.8), 2.4),
    (3.0, (-4.0, -14.0, 2.0), (-3.0, -3.8, 1.7), 2.0),
    (6.5, (-3.6, -8.2, 1.78), (-3.0, -3.9, 1.62), 1.8),
], lens=50.0, focus=[(0.0, tuple(LOCK)), (6.5, tuple(LOCK + Vector((0, -0.22, 0))))])

shot.end_on_table(6.5, 10.4, cam_end=(-8.0, -28.0, 23.0), look_end=(1.5, 1.5, 1.5), lb_open=(8.8, 10.4))
shot.finish()
