# BNB M01 · Act 2 / Part 4 opener "Contract and money" → site setup (12 s, 360 frames). Busy morning, still no people.
# The plot is set up: a tin-sheet site shed, a pallet of cement bags under a sheet, a black water tank, a sand cone,
# brick and AAC stacks, a wheelbarrow, and the footing layout marked out with orange pegs and chalk strings
# (the pegs are the one orange idea).
# 0–8 s slow lateral dolly along the road · 8–11 s crane up to the navy table + regrade · hold.
# PC:  blender.exe -b -P op_act2_part4.py -s 1 -e 120 -a -- --out F:\...\blender_m01\op_act2_part4
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bnb_world as W
from mathutils import Vector, Matrix

shot = W.Shot('op_act2_part4', 12.0, 'morning', sun=(26.0, 80.0))
shot.standard_town(seed=17, skip=[(-16.0, -17.0, 8.0, -6.5)])
shot.add_ground()
shot.add_haze()

# ---- footing layout: orange pegs at the column grid + chalk strings on the grid lines ----
og = W.orange_mat(3.0)
xs, ys = (-5.0, 0.0, 5.0), (-3.7, 0.0, 3.7)
for i, x in enumerate(xs):
    for j, y in enumerate(ys):
        pg = W.MB('lay%d%d' % (i, j), bevel=0.004)
        pg.box(-0.035, 0.035, -0.035, 0.035, 0.0, 0.45, og)
        pg.done(loc=(x + 0.75, y - 0.75, 0.0))
for x in xs:
    W.string_line('str_x%d' % int(x), (x, -4.55), (x, 4.55), z=0.32)
for y in ys:
    W.string_line('str_y%d' % int(y * 10), (-6.1, y), (6.1, y), z=0.32)
W.plot_pegs(shot, color_mat=W.M('timber'))

# ---- site shed: block plinth, timber frame, corrugated-look sheet walls + mono-pitch roof ----
sh = W.MB('shed', bevel=0.012)
sheet, frame = W.M('sheet', rough=0.5), W.M('timber')
sw, sd, shh = 3.2, 2.4, 2.4
sh.box(-sw / 2 - 0.1, sw / 2 + 0.1, -sd / 2 - 0.1, sd / 2 + 0.1, 0.0, 0.15, W.M('concrete'))
for k in range(int(sw / 0.16)):                     # vertical ribs read as corrugation
    x = -sw / 2 + 0.08 + k * 0.16
    sh.box(x - 0.06, x + 0.06, -sd / 2 - 0.02, -sd / 2 + 0.01, 0.15, shh, sheet)
    sh.box(x - 0.06, x + 0.06, sd / 2 - 0.01, sd / 2 + 0.02, 0.15, shh + 0.3, sheet)
sh.box(-sw / 2, sw / 2, -sd / 2 + 0.01, sd / 2 - 0.01, 0.15, shh, W.mat('bnb_sheet2', '#5E6E7E', rough=0.55))
sh.box(0.4, 1.3, -sd / 2 - 0.04, -sd / 2 - 0.01, 0.15, 2.1, frame)                   # door
roof = Matrix.Translation((0, 0, shh + 0.18)) @ Matrix.Rotation(math.atan2(0.3, sd), 4, 'X')
for k in range(12):
    x = -sw / 2 - 0.2 + k * (sw + 0.4) / 12
    v = W.bmesh.ops.create_cube(sh.bm, size=1.0, matrix=roof @ Matrix.Translation((x + (sw + 0.4) / 24, 0, 0)) @ Matrix.Diagonal(((sw + 0.4) / 12 - 0.02, sd + 0.6, 0.04, 1)))
    sh._tag(v['verts'], sheet if k % 2 else W.mat('bnb_sheet3', '#7F90A2', rough=0.5))
shed = sh.done(loc=(-4.2, 2.7, 0.0), rotz=0.0)

# ---- cement bags on a timber pallet, half covered by a sheet ----
cb = W.MB('cement', bevel=0.03, seg=2)
for k in range(5):
    cb.box(-0.6 + k * 0.3, -0.6 + k * 0.3 + 0.12, -0.5, 0.5, 0.0, 0.12, W.M('timber'))
cb.box(-0.62, 0.62, -0.52, 0.52, 0.12, 0.16, W.M('timber'))
bag = W.M('bag', rough=0.95)
for lay in range(5):
    rot = lay % 2
    for i in range(2):
        for j in range(2 if rot else 3):
            if rot:
                cb.box(-0.6 + i * 0.6, -0.6 + i * 0.6 + 0.58, -0.5 + j * 0.5, -0.5 + j * 0.5 + 0.48, 0.16 + lay * 0.15, 0.16 + lay * 0.15 + 0.14, bag)
            else:
                cb.box(-0.6 + i * 0.6, -0.6 + i * 0.6 + 0.58, -0.5 + j * 0.333, -0.5 + j * 0.333 + 0.32, 0.16 + lay * 0.15, 0.16 + lay * 0.15 + 0.14, bag)
cb.box(-0.66, 0.66, -0.56, 0.1, 0.93, 0.95, W.mat('bnb_tarp', '#2F5D7C', rough=0.6))     # blue sheet, no print
cement = cb.done(loc=(2.6, 2.9, 0.0), rotz=-0.15)

# ---- black water tank on a block stand, sand cone, stacks, wheelbarrow ----
tk = W.MB('tank', bevel=0.01)
tk.box(-0.8, 0.8, -0.8, 0.8, 0.0, 0.45, W.M('aac'))
tk.cyl(0, 0, 0.45, 0.62, 1.25, mat := W.mat('bnb_blacktank', '#25292F', rough=0.55), seg=24)
for z in (0.75, 1.1, 1.45):
    tk.cyl(0, 0, z, 0.635, 0.05, mat, seg=24)
tk.cyl(0, 0, 1.7, 0.3, 0.1, mat, seg=16)
tank = tk.done(loc=(5.0, 3.2, 0.0))
sand = W.sand_cone('sand', r=1.5, h=1.0); sand.location = (0.2, 3.3, 0)
br = W.block_stack('bricks', 'brick', nx=5, ny=3, nz=8); br.location = (4.6, -0.2, 0); br.rotation_euler = (0, 0, 0.12)
aac = W.block_stack('aac', 'aac', nx=2, ny=3, nz=4); aac.location = (4.5, -2.6, 0)
wb = W.MB('barrow', bevel=0.008)
tray = W.mat('bnb_tray', '#4D6B5A', rough=0.5, metal=0.4)
wb.cyl(0.0, 0.0, 0.0, 0.2, 0.08, W.M('dark'), seg=16, rot=Matrix.Translation((0.0, 0.04, 0.2)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
for s in (-1, 1):
    wb.seg_between((0.0, 0, 0.2), (s * 0.28, -1.4, 0.55), 0.018, W.M('steel'), seg=6)
    wb.seg_between((s * 0.25, -0.9, 0.4), (s * 0.25, -0.9, 0.0), 0.015, W.M('steel'), seg=6)
wb.box(-0.32, 0.32, -0.95, -0.1, 0.32, 0.38, tray)
wb.box(-0.36, 0.36, -0.98, -0.94, 0.38, 0.62, tray)
wb.box(-0.36, 0.36, -0.14, -0.1, 0.38, 0.62, tray)
wb.box(-0.36, -0.32, -0.98, -0.1, 0.38, 0.62, tray)
wb.box(0.32, 0.36, -0.98, -0.1, 0.38, 0.62, tray)
barrow = wb.done(loc=(1.5, -2.3, 0.0), rotz=2.2)
# shovel leaning on the sand
sv = W.MB('shovel', bevel=0.004)
sv.seg_between((0, 0, 0.1), (0, 0, 1.25), 0.02, W.M('timber'), seg=6)
sv.box(-0.12, 0.12, -0.01, 0.01, -0.18, 0.12, W.mat('bnb_blade', '#7C8088', rough=0.4, metal=0.6))
shovel = sv.done(loc=(-0.9, 3.0, 0.15))
shovel.rotation_euler = (0.45, 0.0, 0.5)

shot.camera([
    (0.0, (-13.0, -15.5, 2.3), (-4.0, 1.0, 1.0), 2.4),
    (8.0, (3.5, -15.8, 2.8), (2.5, 1.0, 0.9), 2.4),
], lens=40.0, focus=[(0.0, (-3.0, -3.0, 0.5)), (4.0, (0.0, -2.5, 0.5)), (8.0, (2.5, -1.0, 0.6))])

shot.end_on_table(8.0, 11.0, cam_end=(-6.0, -27.0, 21.0), look_end=(2.0, 2.0, 0.3))
shot.finish()
