# BNB M01 · shot table (refined 28 Dec, see ..\SHOTLIST.md for the per-shot design and [VERIFY] notes).
#   9 openers  op01..op09: replace each part's lead-in hold. op01 = 12 s (360 f), op02..op09 = 10 s (300 f).
#              A main move, then the crane-up regrade onto the navy Build Line table.
#   45 shots   seg_S01..seg_S45: 6 s (180 f) over the start of each segment, narration continuing; each ends washed
#              toward navy #0E2440 with the bars opening (seamless dissolve to the table). The first shot of every part
#              (S01, S06, ..., S41) also starts from navy, because it follows its opener directly.
# Interfaces kept for run.py: build(name), SHOTS, SEGS, op01_coldopen ... op09_finale, seg_S01 ... seg_S45.
# Brand: objects only (no people, no faces), no brands, orange marks one idea per shot, no on-screen text or numbers.
import math, os, random
import bpy, bmesh
from mathutils import Vector, Matrix
import cine as C
import envs as E

def V(*a): return Vector(a)
PENDING = []          # per-frame updaters registered by builders (attached to the shot when it finishes)
PROPS = []            # hi-res props that were placed (validation report)

# ----------------------------------------------------------------------------- light presets
# el = sun elevation used for the Sun light (deg). The old presets took it from the HDRI, which put the golden-hour sun at
# 2 deg and the dawn sun at 8 deg, behind the neighbours: every low-sun shot (op01 above all) came out flat and shaded.
# hi = preferred 8k sky in assets\hdri_hi, used only once cine.setup_world can load from there (else the 4k 'hdri').
LIGHT = {
    'dawn':     dict(hdri='kloppenheim_06_puresky', hi='qwantani_dawn_puresky', el=10.0, strength=0.55, sun_energy=7.5, sun_color=(1.0, 0.64, 0.40), sun_angle=0.8, haze=(0.0028, '#F4DCC4'), warm=0.07, teal=0.07, glare=0.5),
    'morning':  dict(hdri='kloofendal_48d_partly_cloudy_puresky', hi='qwantani_morning_puresky', el=40.0, strength=0.7, sun_energy=6.0, sun_color=(1.0, 0.86, 0.72), sun_angle=0.6, haze=(0.0012, '#E8EEF4'), warm=0.05, teal=0.06, glare=0.35),
    'midday':   dict(hdri='kloofendal_48d_partly_cloudy_puresky', hi='qwantani_noon_puresky', el=58.0, strength=0.8, sun_energy=7.0, sun_color=(1.0, 0.95, 0.88), sun_angle=0.6, haze=(0.0008, '#E8EEF4'), warm=0.03, teal=0.05, glare=0.3),
    'overcast': dict(hdri='overcast_soil_puresky', hi='kloofendal_overcast_puresky', el=None, strength=1.1, sun_energy=0.6, sun_color=(0.85, 0.9, 1.0), sun_angle=8.0, haze=(0.0030, '#C9D0D6'), warm=0.0, teal=0.09, glare=0.25),
    'monsoon':  dict(hdri='kloofendal_overcast_puresky', hi='kloofendal_28d_misty_puresky', el=None, strength=0.9, sun_energy=0.3, sun_color=(0.8, 0.88, 1.0), sun_angle=10.0, haze=(0.0055, '#AEB8C0'), warm=-0.02, teal=0.12, glare=0.25),
    'golden':   dict(hdri='belfast_sunset_puresky', hi='qwantani_late_afternoon_puresky', el=12.0, strength=0.55, sun_energy=7.0, sun_color=(1.0, 0.70, 0.45), sun_angle=0.8, haze=(0.0022, '#F2D6B8'), warm=0.08, teal=0.07, glare=0.5),
    'evening':  dict(hdri='evening_road_01_puresky', hi='evening_road_01_puresky', el=16.0, strength=0.6, sun_energy=5.5, sun_color=(1.0, 0.62, 0.38), sun_angle=0.8, haze=(0.0025, '#EFCFB0'), warm=0.08, teal=0.08, glare=0.5),
    'dusk':     dict(hdri='qwantani_dusk_2_puresky', hi='qwantani_dusk_2_puresky', el=8.0, strength=0.9, sun_energy=0.8, sun_color=(1.0, 0.55, 0.35), sun_angle=2.0, haze=(0.0035, '#B9B4D6'), warm=0.04, teal=0.10, glare=0.6),
}

def _cine_has_hi():
    """cine.setup_world reads only assets\\hdri\\<name>_4k.hdr today; use the 8k skies once it learns hdri_hi."""
    try:
        import inspect
        src = inspect.getsource(C.setup_world)
    except Exception:
        return False
    return 'hdri_hi' in src or '_8k' in src

def aim_sun(el):
    """keep the sun's azimuth (from sun_az), set its elevation; cine's end regrade reads WORLD['sundir']."""
    W = C.WORLD; sun = W.get('sun'); sd = W.get('sundir')
    if el is None or sun is None or sd is None: return
    az = math.atan2(sd.x, sd.y); e = math.radians(el)
    nd = Vector((math.sin(az) * math.cos(e), math.cos(az) * math.cos(e), math.sin(e)))
    W['sundir'] = nd; W['sun_el'] = el
    sun.rotation_mode = 'QUATERNION'; sun.rotation_quaternion = (-nd).to_track_quat('-Z', 'Y')
    print('SUN aimed el %.1f az %.1f' % (el, math.degrees(az)))

def light(name, sun_az, haze=True, glare=None, el=None):
    L_ = LIGHT[name]
    kw = dict(strength=L_['strength'], sun_az=sun_az, sun_energy=L_['sun_energy'], sun_color=L_['sun_color'],
              sun_angle=L_['sun_angle'], bg_strength=1.0)
    hd, hi = L_['hdri'], L_.get('hi')
    if hi and hi != hd and _cine_has_hi():
        try:
            C.setup_world(hi, **kw)
        except Exception as e:
            print('HDRI hi failed', hi, e); C.setup_world(hd, **kw)
    else:
        C.setup_world(hd, **kw)
    aim_sun(el if el is not None else L_.get('el'))
    if haze: C.haze(L_['haze'][0], L_['haze'][1], aniso=0.7)
    C.setup_compositor(glare=L_['glare'] if glare is None else glare, warm=L_['warm'], teal=L_['teal'])

# ----------------------------------------------------------------------------- scene helpers
def offset_new(fn, dx=0.0, dy=0.0, dz=0.0, rz=0.0):
    """run a builder, then move everything it created (top-level objects) by an offset, rotated about its origin."""
    before = set(bpy.data.objects.keys())
    fn()
    root = C.empty('grp', (0, 0, 0))
    for o in bpy.data.objects:
        if o.name not in before and o.parent is None and o is not root and o.name in C.COLL.objects:
            o.parent = root
    root.rotation_euler = (0, 0, rz); root.location = (dx, dy, dz)
    return root

def kill(o):
    for c in list(o.children_recursive) + [o]:
        try: bpy.data.objects.remove(c, do_unlink=True)
        except Exception: pass

def drop(*names):
    for n in names:
        o = bpy.data.objects.get(n)
        if o: kill(o)

def obj(name, fn, mats, **kw):
    bm = bmesh.new(); fn(bm); return E.new_obj(name, bm, mats, **kw)

def prop(aid, loc, rz=0.0, s=1.0, name=None, lod=1, parent=None):
    """place a CC0 model from assets\\models or assets\\models_hi (never fails the build: prints PROP MISSING)."""
    for rel in (aid, os.path.join('..', 'models_hi', aid)):
        if os.path.isdir(os.path.join(C.MODELDIR, rel)):
            try:
                o = C.place(rel, (0, 0, 0), rz=rz, s=s, name=name or aid, tag=False, lod=lod)
            except Exception as e:
                print('PROP FAIL', aid, e); return None
            if parent: o.parent = parent
            o.location = loc
            PROPS.append(aid); return o
    print('PROP MISSING', aid); return None

def plain_peg(x, y, h=0.45, name='peg'):
    """a timber peg with no paint (pegs that are not the shot's one idea)"""
    return obj(name, lambda bm: E.box(bm, x - 0.022, x + 0.022, y - 0.022, y + 0.022, -0.1, h), E.mats()['wood'], bevel=0.004)

def V3(p): return Vector(p) if not isinstance(p, Vector) else p

def cam(sh, pos, tgt, lens=35, focus=None, fstop=2.2, smooth=False):
    """pos/tgt: lists of (t, xyz). lens/fstop: number or list of (t, v). focus: list of (t, xyz) or None (= target).
    smooth=True: one continuous move through all keys (cine.spline_cr) instead of settling at each interior key."""
    l0 = lens if isinstance(lens, (int, float)) else lens[0][1]
    f0 = fstop if isinstance(fstop, (int, float)) else fstop[0][1]
    sh.cam = C.Cam(lens=l0, fstop=f0)
    sh.cam.path(pos=pos, tgt=tgt, lens=None if isinstance(lens, (int, float)) else lens,
                focus=focus, fstop=None if isinstance(fstop, (int, float)) else fstop, smooth=smooth)

# ----------------------------------------------------------------------------- sun path: clear what shades the subject
def _bbox(o):
    pts = []
    for ob in [o] + list(o.children_recursive):
        if ob.type in ('MESH', 'CURVE'):
            mw = ob.matrix_world; pts += [mw @ Vector(c) for c in ob.bound_box]
    if not pts: return None
    return (Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))),
            Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts))))

def _ray_box(p, d, b):
    tmin, tmax = 0.0, 1e9
    for i in range(3):
        lo, hi = b[0][i], b[1][i]
        if abs(d[i]) < 1e-9:
            if p[i] < lo or p[i] > hi: return False
        else:
            t1, t2 = (lo - p[i]) / d[i], (hi - p[i]) / d[i]
            if t1 > t2: t1, t2 = t2, t1
            tmin, tmax = max(tmin, t1), min(tmax, t2)
            if tmin > tmax: return False
    return True

def clear_sun(sh, pts, t_end, samples=7):
    """remove neighbour houses / trees / poles that shade the subject points, but only those the camera never sees
    during [0, t_end] (so a low sun can reach the subject without a visible gap in the frame)."""
    sd = C.WORLD.get('sundir')
    if sd is None or not pts or sh.cam is None: return []
    from bpy_extras.object_utils import world_to_camera_view
    vl = bpy.context.view_layer; scn = bpy.context.scene; vl.update()
    cand = []
    for o in list(bpy.data.objects):
        if o.parent is not None or not o.get('reg') or o.name not in C.COLL.objects: continue
        b = _bbox(o)
        if b is None: continue
        if any(_ray_box(V3(p) + Vector((0, 0, 0.05)), sd, b) for p in pts): cand.append((o, b))
    if not cand: return []
    seen = set()
    for k in range(samples):
        sh.cam.update(t_end * k / (samples - 1)); vl.update()
        for o, b in cand:
            if o.name in seen: continue
            for i in range(3):
                for j in range(3):
                    for m in range(3):
                        q = Vector((b[0].x + (b[1].x - b[0].x) * i / 2, b[0].y + (b[1].y - b[0].y) * j / 2, b[0].z + (b[1].z - b[0].z) * m / 2))
                        v = world_to_camera_view(scn, sh.cam.ob, q)
                        if v.z > 0 and -0.05 <= v.x <= 1.05 and -0.05 <= v.y <= 1.05: seen.add(o.name)
    # trees are background dressing: one missing in the distance is never read as a gap, so they may go even in frame
    tree = lambda o: o.type == 'EMPTY'
    gone = [o.name for o, b in cand if o.name not in seen or tree(o)]
    kept = [o.name for o, b in cand if o.name in seen and not tree(o)]
    for o, b in cand:
        if o.name in gone: kill(o)
    if gone: print('SUN CLEAR removed', ', '.join(gone))
    if kept: print('SUN CLEAR kept (in frame)', ', '.join(kept))
    sh.cam.update(0.0)
    return gone

# ----------------------------------------------------------------------------- end of a segment shot: wash to navy
def _wash_node():
    nt = bpy.context.scene.node_tree
    if nt is None: return None
    comp = next((n for n in nt.nodes if n.bl_idname == 'CompositorNodeComposite'), None)
    if comp is None or not comp.inputs[0].links: return None
    src = comp.inputs[0].links[0].from_socket
    mx = nt.nodes.new('CompositorNodeMixRGB'); mx.name = 'NAVYWASH'; mx.blend_type = 'MIX'
    mx.inputs[0].default_value = 0.0
    nt.links.new(src, mx.inputs[1]); mx.inputs[2].default_value = C.NAVY_EMIT   # displays as #0E2440 through AgX
    nt.links.new(mx.outputs[0], comp.inputs[0])
    return mx

def seg_end(sh, first=False, exterior=True, t0=4.4, t1=6.0, wash_max=0.94):
    """last 1.6 s: sky and far ground regrade to the navy table, a compositor wash to navy, post effects off, bars open.
    first=True (first shot of a part): the shot also opens from full navy (it follows the opener's navy end)."""
    mx = _wash_node(); w = C.WORLD.get('world')
    def upd(t, g):
        e = C.smooth(t0, t1, t)
        h = 1.0 - C.smooth(0.0, 0.8, t) if first else 0.0
        if mx: mx.inputs[0].default_value = max(e * wash_max, h)
        f = max(e, h)
        C.POST['ca'] = C.POST['grain'] = C.POST['vig'] = 1.0 - f
        C.POST['bars'] = 1.0 - max(C.smooth(t0 + 0.6, t1, t), h)
        gw = C.smooth(t0 - 0.4, t1, t)
        if w and 'GRADE' in w.node_tree.nodes: w.node_tree.nodes['GRADE'].outputs[0].default_value = gw
        if exterior:
            C.set_val('GRADE', gw); C.set_val('REG_R', C.mix(70.0, 16.0, gw) if gw > 0 else 400.0)
    sh.on_update(upd)

def _attach_pending(sh):
    for fn in PENDING: sh.on_update(fn)
    PENDING.clear()

# ============================================================================= OPENERS
def opener(name, seconds, t_move, pos, tgt, lens, focus, fstop, r_end=8.2, sun=None):
    """an opener: the main move until t_move, then the crane-up regrade onto the navy table."""
    sh = C.Shot(name, seconds)
    T = seconds; tk = t_move + (T - t_move) * 0.78
    hi = [(tk, V(-7.0, -30.0, 25.0)), (T, V(-7.4, -31.5, 26.5))]
    hl = [(tk, V(0, 0, 0)), (T, V(0, 0, -0.2))]
    sh._cam_args = (pos + hi, tgt + hl, lens, focus, fstop, t_move)
    sh._sun_pts = sun or []
    sh.subject = sun or [tgt[-1][1]]
    sh.end_regrade(t_move + 0.3, t_move + (T - t_move) * 0.85, r_end=r_end)
    return sh

def finish_opener(sh):
    C.SPLINE_END_VEL[0] = 0.0        # openers settle on the table view
    pos, tgt, lens, focus, fstop, tm = sh._cam_args
    T = sh.seconds
    lens_k = (lens if isinstance(lens, list) else [(0.0, lens), (tm, lens)]) + [(T - 1.4, 32.0)]
    fst = (fstop if isinstance(fstop, list) else [(0.0, fstop), (tm, fstop)]) + [(T - 1.4, 8.0)]
    foc = (focus + [(T, V(0, 0, 0))]) if focus else None
    cam(sh, pos, tgt, lens_k, foc, fst)
    if sh._sun_pts: clear_sun(sh, sh._sun_pts, tm)
    _attach_pending(sh)
    sh.finish(); return sh

# --- op01 · Part 1 Plot · empty plot at dawn (12 s). Low on the chalk build-line at the orange station peg, then a
#     pull-back-and-rise reveal of the whole pegged plot, backlit by a 10 deg dawn sun through the gap behind it.
def op01_coldopen():
    sh = opener('op01_coldopen', 12.0, 7.6,
                [(0.0, V(-2.55, -3.15, 0.30)), (7.6, V(-0.9, -8.4, 2.3))],
                [(0.0, V(-1.2, -1.75, 0.36)), (2.0, V(-1.15, -1.6, 0.36)), (7.6, V(0.4, 1.8, 0.6))],
                [(0.0, 50.0), (2.0, 50.0), (7.6, 32.0)],
                [(0.0, V(-1.2, -1.75, 0.4)), (2.2, V(-1.2, -1.75, 0.4)), (6.4, V(0.0, -0.5, 0.3))],
                [(0.0, 2.0), (7.6, 3.2)],
                sun=[V(-1.2, -1.9, 0.3), V(0, 0, 0.2), V(0, -4.0, 0.2)])
    light('dawn', 30.0)
    E.ground(); E.street(lit=0.15, seed=7); drop('nbC4'); E.empty_plot(0.0, 13.0, seed=3)
    E.grass_on_plots()
    E.pegs_and_strings(accent=False); E.chalk_line(-30, 30, -1.75)
    E.station_peg(-1.2, -1.75, 0.45); plain_peg(1.8, -1.75, 0.45)
    E.rocks(3, (-3.5, 3.5, -4, 2))
    return finish_opener(sh)

# --- desk on site, used by op02 and the paper shots
def dw(at, rz, p):
    c, s = math.cos(rz), math.sin(rz)
    return Vector((at[0] + c * p[0] - s * p[1], at[1] + s * p[0] + c * p[1], p[2]))
def dk(at, rz, ks): return [(t, dw(at, rz, p)) for t, p in ks]

class Desk:
    def __init__(self, kind='papers', at=(1.6, -3.4), rz=0.0, tape=False):
        self.root = offset_new(lambda: E.desk(kind, site_bg=False, tape=tape), at[0], at[1], 0.0, rz)
    def kids(self, prefix): return [o for o in self.root.children if o.name.split('.')[0] == prefix]
    def drop(self, *prefixes):
        for p in prefixes:
            for o in self.kids(p): kill(o)
    def add(self, name, fn, mats, **kw):
        o = obj(name, fn, mats, **kw); o.parent = self.root; return o

def site(stage='empty', seed=17, grass=True, accent=False, wet=0.0, lit=0.0, holes=()):
    E.ground(holes=holes, wet=wet); E.street(seed=seed, lit=lit)
    if stage == 'empty':
        if grass: E.grass_on_plots()
        E.pegs_and_strings(accent=accent)
    else:
        E.hero_house(stage)
    if wet: C.set_val('WET', wet)

def orange_clip(d, x, y, z):
    d.add('clip', lambda bm: E.box(bm, x - 0.012, x + 0.012, y - 0.03, y + 0.004, z, z + 0.004), E.mats()['orange'], bevel=0.001)

# --- op02 · Part 2 Papers and plan · the approvals desk on the empty plot, morning (10 s). Top-down slide across the
#     title papers, a beat, then a tilt-up reveal of the pegged plot behind the desk. Orange: one clip on the folder.
def op02_papers_plan():
    at, rz = (0.6, -3.2), 0.12
    sh = opener('op02_papers_plan', 10.0, 6.0,
                dk(at, rz, [(0.0, (-0.8, -0.35, 1.75)), (3.0, (-0.1, -0.15, 1.6)), (6.0, (-0.2, -2.4, 1.45))]),
                dk(at, rz, [(0.0, (-0.75, -0.02, 0.76)), (3.0, (-0.05, 0.1, 0.76)), (6.0, (0.0, 5.7, 0.6))]),
                35, dk(at, rz, [(0.0, (-0.75, 0.0, 0.76)), (3.0, (-0.05, 0.1, 0.76)), (6.0, (0.0, 2.2, 0.4))]), 2.8,
                sun=[dw(at, rz, (0, 0, 0.77)), V(0, 0, 0.3)])
    light('morning', 120.0)
    site('empty', 8)
    d = Desk('papers', at, rz)
    orange_clip(d, 0.32, 0.38, 0.786)
    return finish_opener(sh)

def lineout_plain():
    """the house set out on the ground: chalk outline + centre lines, plain timber pegs at the column positions."""
    bm = bmesh.new(); mt = E.mats()['chalk']
    xs0, xs1, ys0, ys1 = E.COLS_X[0] - 0.12, E.COLS_X[-1] + 0.12, E.COLS_Y[0] - 0.19, E.COLS_Y[-1] + 0.19
    for (a, b, c, d) in ((xs0, xs1, ys0 - 0.02, ys0 + 0.02), (xs0, xs1, ys1 - 0.02, ys1 + 0.02), (xs0 - 0.02, xs0 + 0.02, ys0, ys1),
                         (xs1 - 0.02, xs1 + 0.02, ys0, ys1), (xs0, xs1, -1.77, -1.73), (xs0, xs1, 1.83, 1.87), (-0.02, 0.02, ys0, ys1)):
        E.box(bm, a, b, c, d, 0.008, 0.012)
    o = E.new_obj('lineout', bm, mt); o.visible_shadow = False
    for i, x in enumerate(E.COLS_X):
        for j, y in enumerate(E.COLS_Y): plain_peg(x, y, 0.35, name='lpeg%d%d' % (i, j))

# --- op03 · Part 3 Design and approval · the drawing becomes the ground, midday (10 s). Low behind the drawing table at
#     the plot front; slow slide while focus racks from the rolled drawings to the chalk set-out of the house beyond.
def op03_design_approval():
    at, rz = (-1.4, -6.9), 0.0
    roll = dw(at, rz, (-0.5, -0.2, 0.8))
    sh = opener('op03_design_approval', 10.0, 6.0,
                [(0.0, V(-2.6, -8.3, 1.05)), (6.0, V(-1.3, -8.25, 1.2))],
                [(0.0, V(-1.0, -5.0, 0.6)), (6.0, V(0.3, -1.0, 0.2))],
                50, [(0.0, roll), (1.8, roll), (4.2, V(0.0, -1.75, 0.1)), (6.0, V(0.0, -1.75, 0.1))], 2.0,
                sun=[V(0, -1.75, 0.1), roll])
    light('midday', 200.0)
    E.ground(); E.street(seed=9); E.grass_on_plots(); E.pegs_and_strings(accent=False); lineout_plain()
    Desk('plans', at, rz, tape=True).drop('brick_pw')          # orange: the tape measure on the drawing (dimensions)
    return finish_opener(sh)

# --- op04 · Part 4 Contract and money · site setup, morning (10 s). Lateral truck along the material yard.
def op04_site_setup():
    sh = opener('op04_site_setup', 10.0, 6.0,
                [(0.0, V(-5.6, -9.8, 1.7)), (6.0, V(-1.0, -8.6, 2.2))], [(0.0, V(-1.5, 2.0, 0.8)), (6.0, V(1.0, 2.5, 0.9))],
                35, None, 2.8, sun=[V(0, 2.5, 0.5)])
    light('morning', 110.0)
    E.ground(); E.street(seed=10); E.grass_on_plots(); E.pegs_and_strings(accent=True)
    E.site_yard(0.0, 0.0); E.chalk_line(-30, 30, -1.75)
    return finish_opener(sh)

FOOT = [(x - 0.8, x + 0.8, y - 0.8, y + 0.8, 1.5) for x in E.COLS_X for y in E.COLS_Y]
def spoil():
    bm = bmesh.new()
    for i, (x, y) in enumerate(((-6.0, 2.0), (6.0, -1.0), (5.8, 4.0))): E.heap(bm, (x, y, 0), 1.6, 0.9, seed=10 + i)
    E.new_obj('spoil', bm, E.mats()['soil'], smooth_=True)

# --- op05 · Part 5 Foundation · open footing pits with starter bars, evening (10 s). A crab along the front row of pits
#     at rim height, looking down into each; the orange reference-level peg at the first pit.
def op05_foundation():
    sh = opener('op05_foundation', 10.0, 6.0,
                [(0.0, V(-4.2, -7.2, 2.2)), (6.0, V(2.8, -7.0, 2.3))], [(0.0, V(-3.95, -5.35, -1.0)), (6.0, V(3.95, -5.0, -0.8))],
                32, None, 2.8, sun=[V(0.0, -5.35, 0.6), V(-3.95, -5.35, 0.6)])
    light('evening', 190.0)
    E.ground(holes=FOOT); E.street(seed=11); E.hero_house('footing'); E.pegs_and_strings(accent=False); spoil()
    E.rebar_bundle(-6.4, -4.6, length=8, rz=0.2)
    E.station_peg(-4.95, -6.3, 0.5)
    return finish_opener(sh)

# --- op06 · Part 6 Frame and walls · the slab on its props in monsoon rain (10 s). A forward dolly at 1.2 m through
#     the forest of props under the new slab, rain falling beyond in front and behind.
def op06_frame_walls():
    sh = opener('op06_frame_walls', 10.0, 6.0,
                [(0.0, V(-3.07, -9.2, 1.35)), (6.0, V(-3.07, -1.4, 1.2))], [(0.0, V(-3.07, 0.0, 2.2)), (6.0, V(-3.07, 8.0, 1.6))],
                24, None, 3.2)
    light('monsoon', 200.0)
    E.ground(wet=1.0); E.street(seed=12, lit=0.25); E.hero_house('slab')
    C.set_val('WET', 1.0)
    r1 = E.rain_streaks(area=(-14, 10, -16, -6.2)); r2 = E.rain_streaks(n=700, area=(-9, 9, 6.2, 12), name='rain2')
    def upd(t, g):
        for r in (r1, r2):
            r.location.z = -((t * 9.0) % 9.0); r.hide_render = g > 0.6
    sh.on_update(upd)
    return finish_opener(sh)

def hero_services():
    """first-fix services on the inside faces of the hero house (walls stage): conduits to a switch box on the back
    wall (the orange run is the one idea), a CPVC riser on the side wall."""
    m = E.mats(); yi = E.COLS_Y[-1] + 0.19 - 0.23 - 0.014; xi = E.COLS_X[-1] + 0.12 - 0.23 - 0.02
    def f(bm):
        E.cyl(bm, (-3.0, yi, 0.75), (-3.0, yi, 3.05), 0.014, n=10, mi=0)
        E.cyl(bm, (-3.0, yi, 3.05), (0.6, yi, 3.05), 0.014, n=10, mi=0)
        E.cyl(bm, (0.6, yi, 1.72), (0.6, yi, 3.05), 0.016, n=10, mi=1)
        E.box(bm, 0.48, 0.72, yi - 0.02, yi + 0.012, 1.5, 1.72, mi=2)
        E.cyl(bm, (xi, 2.4, 0.5), (xi, 2.4, 3.1), 0.02, n=10, mi=3)
        E.cyl(bm, (xi, 2.4, 1.0), (xi - 0.12, 2.4, 1.0), 0.02, n=10, mi=3)
    return obj('hero_services', f, [m['pvc'], m['pvc_orange'], m['metal'], C.plain('cpvc', '#D9CDA8', rough=0.45)])

# --- op07 · Part 7 Services · inside the walled-up ground floor, midday (10 s). Close on the switch box and conduits,
#     then a pull-out straight back through the front window opening and between the scaffold tubes to the road.
def op07_services():
    sh = opener('op07_services', 10.0, 6.4,
                [(0.0, V(1.1, 4.2, 1.5)), (6.4, V(1.65, -9.6, 1.95))], [(0.0, V(0.6, 5.29, 1.61)), (6.4, V(1.2, 2.0, 1.7))],
                24, [(0.0, V(0.6, 5.29, 1.61)), (2.0, V(0.6, 5.29, 1.61)), (6.4, V(1.4, -3.0, 1.7))], 2.8)
    light('midday', 160.0)
    E.ground(); E.street(seed=13); E.hero_house('walls'); hero_services()
    E.cement_bags(5.4, -8.0, rz=0.1)
    return finish_opener(sh)

# --- op08 · Part 8 Finishes · the painted house at golden hour (10 s). A pedestal down the facade from the parapet to
#     the front door, low sun raking across the new paint and plaster.
def op08_finishes():
    sh = opener('op08_finishes', 10.0, 6.0,
                [(0.0, V(1.4, -10.4, 7.2)), (6.0, V(0.2, -9.6, 1.35))], [(0.0, V(0.6, -5.5, 6.6)), (6.0, V(-1.6, -5.5, 1.5))],
                50, None, 2.8, sun=[V(0.0, -5.6, 1.5), V(0.0, -5.6, 4.5), V(-2.6, -5.7, 1.5)])
    light('golden', 235.0)
    E.ground(); E.street(seed=14, lit=0.1); E.hero_house('finished', paint_color='#EDE2CC')
    return finish_opener(sh)

def dusk_lights(key=False):
    xc = E.FRONT_OPEN[0][0][0]; ys0 = E.COLS_Y[0] - 0.19
    for (x, y, z, e) in ((xc + 0.78, ys0 - 0.3, 2.75, 40.0), (2.0, ys0 + 0.6, 1.6, 120.0), (-2.0, ys0 + 0.6, 4.6, 90.0), (2.0, ys0 + 0.6, 4.6, 90.0)):
        Ld = bpy.data.lights.new('warm', 'POINT'); Ld.energy = e; Ld.color = (1.0, 0.72, 0.45); Ld.shadow_soft_size = 0.3
        o = bpy.data.objects.new('warm', Ld); C.COLL.objects.link(o); o.location = (x, y, z)
    C.bsdf(E.mats()['lamp']).inputs['Emission Strength'].default_value = 12.0
    C.bsdf(E.mats()['window_lit']).inputs['Emission Strength'].default_value = 3.0

# ----------------------------------------------------------------------------- the house keys (30 Dec rebuild)
# The op09 test frame showed the "key" as a glowing orange cube and sphere. Now: a real flat brass house key (round bow
# with a hole, shoulder, blade with cut teeth and a milled rib) in a steel lock rose under a brass pull handle; a steel
# split ring hangs from its bow carrying a second (nickel) key and a plain orange tag - the one orange idea, no text.
# The hanging key and tag lie in the door plane, so they read face-on from the road. The "glow" beat is now a warm
# kiss light that brings the brass up, plus a faint lift on the tag (no emissive blob).
def _prism(bm, pts, z0, z1, M, mi):
    """extrude a 2D outline (local u, v) between local z0..z1, placed by the 4x4 matrix M"""
    bot = [bm.verts.new(M @ Vector((u, v, z0))) for (u, v) in pts]
    top = [bm.verts.new(M @ Vector((u, v, z1))) for (u, v) in pts]
    fs = [bm.faces.new(bot[::-1]), bm.faces.new(top)]
    for i in range(len(pts)):
        j = (i + 1) % len(pts); fs.append(bm.faces.new((bot[i], bot[j], top[j], top[i])))
    for f in fs: f.material_index = mi
    bmesh.ops.recalc_face_normals(bm, faces=fs)

def _annulus(bm, ro, ri, z0, z1, M, mi, n=40):
    V_ = []
    for i in range(n):
        a = 2 * math.pi * i / n; c, s = math.cos(a), math.sin(a)
        V_.append([bm.verts.new(M @ Vector((r * c, r * s, z))) for (r, z) in ((ro, z0), (ro, z1), (ri, z1), (ri, z0))])
    fs = []
    for i in range(n):
        A, B = V_[i], V_[(i + 1) % n]
        for k in range(4):
            fs.append(bm.faces.new((A[k], B[k], B[(k + 1) % 4], A[(k + 1) % 4])))
    for f in fs: f.material_index = mi
    bmesh.ops.recalc_face_normals(bm, faces=fs)

def _torus(bm, R, r, M, mi, n=36, m=8):
    rings = []
    for i in range(n):
        a = 2 * math.pi * i / n
        rings.append([bm.verts.new(M @ Vector(((R + r * math.cos(2 * math.pi * j / m)) * math.cos(a),
                                                 (R + r * math.cos(2 * math.pi * j / m)) * math.sin(a), r * math.sin(2 * math.pi * j / m))))
                      for j in range(m)])
    for i in range(n):
        A, B = rings[i], rings[(i + 1) % n]
        for j in range(m):
            f = bm.faces.new((A[j], B[j], B[(j + 1) % m], A[(j + 1) % m])); f.material_index = mi; f.smooth = True

def key_mesh(bm, M, mi=0, var=0):
    """a flat house key ~59 mm long in local coordinates (u along the key from the bow centre, v across, z thickness):
    round bow with a hole, shoulder, blade with cut teeth (var changes the cuts) and a milled rib on the face"""
    _annulus(bm, 0.0125, 0.0042, -0.0013, 0.0013, M, mi)
    cuts = [-0.0026, -0.0060, -0.0041, -0.0067, -0.0044, -0.0063, -0.0036, -0.0061, -0.0043, -0.0066, -0.0041, -0.0057, -0.0036]
    if var: cuts = [c * (1.12 if i % 3 == 1 else 0.88) if i else c for i, c in enumerate(cuts)]
    us = [0.0555, 0.0530, 0.0503, 0.0476, 0.0447, 0.0418, 0.0389, 0.0360, 0.0331, 0.0302, 0.0273, 0.0244, 0.0215]
    blade = [(0.0105, 0.0047), (0.0195, 0.0047), (0.0195, 0.0036), (0.0562, 0.0036), (0.0588, 0.0014), (0.0588, -0.0022)]
    blade += list(zip(us, cuts)) + [(0.0195, -0.0036), (0.0195, -0.0047), (0.0105, -0.0047)]
    _prism(bm, blade, -0.0011, 0.0011, M, mi)
    _prism(bm, [(0.0205, 0.0006), (0.0555, 0.0006), (0.0555, 0.0015), (0.0205, 0.0015)], 0.0011, 0.00135, M, mi)

def door_key():
    """the house keys in the front-door lock; returns the point the camera holds (centre of key, ring and tag)"""
    xc = E.FRONT_OPEN[0][0][0]; ys0 = E.COLS_Y[0] - 0.19
    door_y = ys0 + 0.06                     # outer face of the door leaf (hero_house)
    kx, kz = xc + 0.34, 1.45
    brass = C.plain('key_brass', '#C9A04E', rough=0.28, metal=1.0)
    nickel = C.plain('key_nickel', '#BFC2C4', rough=0.3, metal=1.0)
    ringm = C.plain('key_ring', '#A9ADB1', rough=0.25, metal=1.0)
    tagm = C.plain('bnb_tag', E.ORANGE_LIN(), rough=0.6, spec=0.35, emit=C.ORANGE_EMIT, estr=0.0)
    lockm = C.plain('lock_steel', '#8E9091', rough=0.32, metal=1.0)
    bm = bmesh.new()
    # lock: rose + escutcheon plate, brass pull handle above
    E.box(bm, kx - 0.026, kx + 0.026, door_y - 0.003, door_y, kz - 0.085, kz + 0.07, mi=4)
    E.cyl(bm, (kx, door_y - 0.003, kz), (kx, door_y - 0.011, kz), 0.019, n=32, mi=4)
    E.box(bm, kx - 0.0012, kx + 0.0012, door_y - 0.0115, door_y - 0.0105, kz - 0.0045, kz + 0.0045, mi=4)
    for zz in (kz + 0.11, kz + 0.27):
        E.cyl(bm, (kx, door_y, zz), (kx, door_y - 0.05, zz), 0.008, n=16, mi=0)
    E.cyl(bm, (kx, door_y - 0.05, kz + 0.1), (kx, door_y - 0.05, kz + 0.28), 0.011, n=20, mi=0)
    # inserted key: blade into the lock (+Y), bow plane horizontal, shoulder on the rose
    yb = door_y - 0.011 - 0.0195
    Min = Matrix.Translation((kx, yb, kz)) @ Matrix(((0, -1, 0, 0), (1, 0, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)))
    key_mesh(bm, Min, mi=0)
    # split ring through the bow, hanging in the plane normal to the door (it hangs over the bow's outer rim)
    rc = Vector((kx, yb - 0.010, kz - 0.0105)); R = 0.0145
    _torus(bm, R, 0.0009, Matrix.Translation(rc) @ Matrix.Rotation(math.pi / 2, 4, 'Y'), 2, n=40, m=8)
    _torus(bm, R, 0.0009, Matrix.Translation(rc + Vector((0.0019, 0, 0))) @ Matrix.Rotation(math.pi / 2, 4, 'Y'), 2, n=40, m=8)
    # second key and the tag hang from the bottom of the ring, flat in the door plane (face-on to the road)
    bot = rc - Vector((0, 0, R))
    Bh = Matrix(((0, 1, 0, 0), (0, 0, -1, 0), (-1, 0, 0, 0), (0, 0, 0, 1)))     # u -> -Z (down), v -> +X, z -> -Y
    Mk = Matrix.Translation(bot + Vector((0.001, 0.0, -0.0033))) @ Matrix.Rotation(0.14, 4, 'Y') @ Bh
    key_mesh(bm, Mk, mi=1, var=1)
    tag_pts = []
    w_, h_, r_, u0 = 0.028, 0.046, 0.0055, 0.0075
    for (cu, cv, p0) in ((u0 + r_, w_ / 2 - r_, 180), (u0 + h_ - r_, w_ / 2 - r_, 90), (u0 + h_ - r_, -w_ / 2 + r_, 0), (u0 + r_, -w_ / 2 + r_, -90)):
        for k in range(6):
            a = math.radians(p0 - 90 * k / 5)
            tag_pts.append((cu + r_ * math.cos(a), cv + r_ * math.sin(a)))
    Mt = Matrix.Translation(bot + Vector((-0.0015, 0.0025, 0.0))) @ Matrix.Rotation(-0.38, 4, 'Y') @ Bh
    _prism(bm, tag_pts, -0.00125, 0.00125, Mt, 3)
    _torus(bm, 0.0042, 0.0007, Mt @ Matrix.Translation((0.0038, 0.0, 0.0)) @ Matrix.Rotation(math.pi / 2, 4, 'X'), 2, n=20, m=6)
    _annulus(bm, 0.0032, 0.0019, -0.0016, 0.0016, Mt @ Matrix.Translation((0.0115, 0.0, 0.0)), 2, n=20)     # eyelet
    o = E.new_obj('key', bm, [brass, nickel, ringm, tagm, lockm], bevel=0.0003, seg=1, uv=False)
    # the kiss light: a small warm spot from the porch-lamp side that brings the brass up on the beat (op09) / at dusk (S45)
    kp = V(kx, yb - 0.004, kz - 0.035)
    Ld = bpy.data.lights.new('key_kiss', 'SPOT'); Ld.energy = 0.0; Ld.color = (1.0, 0.86, 0.66)
    Ld.spot_size = math.radians(30); Ld.spot_blend = 0.6; Ld.shadow_soft_size = 0.05
    lo = bpy.data.objects.new('key_kiss', Ld); C.COLL.objects.link(lo); lo.location = (kx + 0.45, door_y - 0.55, kz + 0.45)
    lo.rotation_mode = 'QUATERNION'; lo.rotation_quaternion = (kp - Vector(lo.location)).to_track_quat('-Z', 'Y')
    for k in ('visible_camera', 'visible_glossy'): C.S(lo, k, False)
    return kp

def key_beat(k):
    """0..1: the handover beat on the keys (kiss light up, the orange tag lifts a little - no glow)"""
    C.bsdf(bpy.data.materials['bnb_tag']).inputs['Emission Strength'].default_value = 0.35 * k
    lo = bpy.data.objects.get('key_kiss')
    if lo: lo.data.energy = 18.0 * k

# --- op09 · Part 9 Handover · keys at golden hour (10 s). A slow push from the road over the compound wall to the key in
#     the front door while the lens creeps from 40 to 85 mm; the key's orange glow comes up as we arrive.
def op09_finale():
    # 30 Dec: the push arrives at 5.6 s and creeps to 6.4 s (a held beat on the keys before the crane), and the crane
    # starts on a 45-degree shutter (cine), so the keys read sharp; the camera holds the new keys' centre (door_key()).
    kp = V(-2.26, -5.5145, 1.415)
    sh = opener('op09_finale', 10.0, 6.4,
                [(0.0, V(-3.9, -11.6, 1.75)), (5.6, V(-2.55, -6.45, 1.55)), (6.4, V(-2.53, -6.40, 1.545))],
                [(0.0, V(-2.4, -5.6, 1.6)), (5.6, kp), (6.4, kp)],
                [(0.0, 40.0), (5.6, 85.0), (6.4, 85.0)], [(0.0, kp), (6.4, kp)], [(0.0, 2.8), (5.6, 2.0), (6.4, 2.0)],
                sun=[V(-2.3, -5.6, 1.5), V(0, -5.6, 3.0)])
    light('golden', 250.0)
    E.ground(); E.street(seed=15, lit=0.35); E.hero_house('finished', lit=0.6, paint_color='#EDE3CF')
    door_key(); dusk_lights()
    def upd(t, g):
        key_beat(C.smooth(3.5, 5.6, t) * (1 - g))
    sh.on_update(upd)
    return finish_opener(sh)

OP09_SUBJECT = [(30, 'key', (-2.26, -5.5145, 1.415)), (90, 'key', (-2.26, -5.5145, 1.415)), (130, 'key', (-2.26, -5.5145, 1.415)),
                (180, 'key', (-2.26, -5.5145, 1.415))]

# ============================================================================= SEGMENT SHOTS (6 s)
def S(n): return 'seg_S%02d' % n

def seg(name, lightname, sun_az, build, pos, tgt, lens=35, focus=None, fstop=2.8, after=None, haze=True, shift=None,
        el=None, sun=None, inside=False, exposure=None, smooth=False, subject=None):
    sh = C.Shot(name, 6.0)
    light(lightname, sun_az, haze=haze, el=el)
    build()
    if shift:
        pos = [(t, Vector(p) + Vector(shift)) for t, p in pos]; tgt = [(t, Vector(p) + Vector(shift)) for t, p in tgt]
    cam(sh, pos, tgt, lens, focus, fstop, smooth=smooth)
    sh.subject_track = subject       # [(frame, object name, point)] for the framing check (tmp_val_scripts)
    sh.subject = sun or [tgt[-1][1]]
    if sun: clear_sun(sh, sun, 6.0)
    if exposure is not None: C.scene.view_settings.exposure = exposure
    if after: after(sh)
    _attach_pending(sh)
    n = int(name.split('_S')[-1])
    seg_end(sh, first=(n % 5 == 1), exterior=not inside)
    sh.finish(); return sh

def street_stage(stage='empty', seed=7, lit=0.0, wet=0.0, holes=(), extra=None, **kw):
    def b():
        E.ground(holes=holes, wet=wet); E.street(seed=seed, lit=lit)
        if stage in ('empty', 'excavation'):
            if stage == 'empty':
                if kw.get('grass', True): E.grass_on_plots()
            else: spoil()
            E.pegs_and_strings(accent=kw.get('accent', False))
        else: E.hero_house(stage, lit=kw.get('house_lit', 0.0))
        if wet: C.set_val('WET', wet)
        if extra: extra()
    return b

PIT = [(-0.6, 0.6, -0.6, 0.6, 1.5)]
def room(kind, extra=None):
    def b():
        E.interior(kind)
        if extra: extra()
    return b

def desk_shot(n, lt, az, kind, at, rz, pos, tgt, lens, fstop, focus=None, stage='empty', seed=17, extra=None, el=None,
              inside=None, tape=False):
    def b():
        if inside: E.interior(inside)
        else: site(stage, seed)
        d = Desk(kind, at, rz, tape)
        if extra: extra(d)
    sun = None if inside else [dw(at, rz, (0.0, 0.0, 0.78))]
    return lambda: seg(S(n), lt, az, b, dk(at, rz, pos), dk(at, rz, tgt), lens, dk(at, rz, focus) if focus else None, fstop,
                       el=el, sun=sun, inside=bool(inside))

def sump():
    m = E.mats(); bm = bmesh.new()
    E.box(bm, 2.0, 3.2, -6.0, -6.8, -0.02, 0.06); E.new_obj('sump_rim', bm, m['concrete'], bevel=0.01)
    bm = bmesh.new(); E.box(bm, 2.1, 3.1, -6.1, -6.7, -1.6, -0.9); E.new_obj('sump_water', bm, m['water'])
    bm = bmesh.new(); E.box(bm, 3.4, 4.3, -6.0, -6.7, 0.04, 0.09); E.new_obj('sump_lid', bm, m['metal'], bevel=0.005)

def rain_upd(sh):
    rain = E.rain_streaks(area=(-12, 6, -18, -4))
    sh.on_update(lambda t, g: setattr(rain.location, 'z', -((t * 9.0) % 9.0)))

# ----------------------------------------------------------------------------- per-shot props
def setback_string():
    """S03: an orange string line that starts on the plot boundary and draws in to the buildable area (illustrative
    inset only: real setbacks depend on local rules; no dimension is shown)."""
    m = E.mats(); w, d = 8.6, 11.6
    pts = [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]
    def f(bm):
        for (x, y) in pts: E.box(bm, x - 0.03, x + 0.03, y - 0.03, y + 0.03, 0.0, 0.5, mi=0)
        for i in range(4):
            a, b = pts[i], pts[(i + 1) % 4]; E.cyl(bm, (a[0], a[1], 0.42), (b[0], b[1], 0.42), 0.012, n=6, mi=0)
    o = obj('setback', f, [m['orange']])
    def upd(t, g):
        k = C.smooth(1.4, 4.8, t)
        o.scale = (1 - 0.28 * k, 1 - 0.30 * k, 1); o.location.y = 0.55 * k
    PENDING.append(upd)

def chalk_rooms():
    """S12: rooms chalked on the bare plot, public rooms at the front (road side), private at the back."""
    bm = bmesh.new(); mt = E.mats()['chalk']
    xs0, xs1, ys0, ys1 = E.COLS_X[0] - 0.12, E.COLS_X[-1] + 0.12, E.COLS_Y[0] - 0.19, E.COLS_Y[-1] + 0.19
    lines = [(xs0, xs1, ys0, ys0), (xs0, xs1, ys1, ys1), (xs0, xs0, ys0, ys1), (xs1, xs1, ys0, ys1),
             (xs0, xs1, -0.6, -0.6), (0.6, 0.6, ys0, -0.6), (-0.4, -0.4, -0.6, ys1), (xs0, -0.4, 2.6, 2.6), (-0.4, xs1, 1.9, 1.9),
             (2.2, 2.2, 1.9, ys1)]
    for (x0, x1, y0, y1) in lines:
        E.box(bm, min(x0, x1) - 0.025, max(x0, x1) + 0.025, min(y0, y1) - 0.025, max(y0, y1) + 0.025, 0.006, 0.011)
    E.box(bm, -2.9, -1.9, ys0 - 0.03, ys0 + 0.03, 0.0115, 0.0125)  # door gap marker
    o = E.new_obj('rooms_chalk', bm, mt); o.visible_shadow = False
    for x in (xs0, xs1):
        for y in (ys0, ys1): plain_peg(x, y, 0.35)

def trial_pit_peg(): E.station_peg(0.78, -0.78, 0.5)

def roles(d):
    """S11: three objects for three roles: rolled drawings (architect), a bar sample (engineer), a trowel (contractor)."""
    m = E.mats()
    d.add('bar_sample', lambda bm: [E.cyl(bm, (0.02, -0.38 + k * 0.035, 0.768), (0.42, -0.36 + k * 0.035, 0.768), 0.006, n=8) for k in range(2)], m['rebar'])
    # plain modelled trowel (the CC0 trowel_01 texture carries a stamped maker's mark: not used, brand rule)
    def tw(bm):
        E.box(bm, 0.56, 0.78, -0.30, -0.19, 0.7615, 0.7645, mi=0, rz=0.35)
        E.cyl(bm, (0.79, -0.22, 0.765), (0.83, -0.2, 0.80), 0.005, n=8, mi=0)
        E.cyl(bm, (0.83, -0.2, 0.80), (0.95, -0.155, 0.80), 0.014, n=14, mi=1)
    d.add('trowel', tw, [C.plain('trowel_steel', '#9EA2A6', rough=0.35, metal=1.0), m['wood']], bevel=0.0015)

def quotes(d):
    """S17: three quotes side by side, one clearly thinner (the cheaper one is cheaper because something is missing)."""
    d.drop(*['doc%d' % i for i in range(7)]); d.drop('folder', 'pen')
    rr = random.Random(17)
    for k, (x, nsh, tone) in enumerate(((-0.45, 16, '#F1EBDD'), (0.0, 11, '#ECE3CF'), (0.45, 3, '#E9E4DA'))):
        mt = E.doc_mat('quote%d' % k, 'text', tone)
        for i in range(nsh):
            s = E.sheet(x + rr.uniform(-0.004, 0.004), -0.05 + rr.uniform(-0.004, 0.004), rz=rr.uniform(-0.02, 0.02), z=0.761 + i * 0.0012, mt=mt, name='q%d_%d' % (k, i))
            s.parent = d.root
        d.add('binder%d' % k, lambda bm, x=x, nsh=nsh: E.box(bm, x - 0.02, x + 0.02, 0.085, 0.1, 0.761, 0.761 + nsh * 0.0012 + 0.006), C.plain('binder', '#1E1F22', rough=0.4, metal=0.5))

def agreement(d):
    """S18: a written agreement; one page turns (months pass, memories change, the paper stays)."""
    rr = random.Random(18); mt = E.doc_mat('agree', 'text', '#F2ECDF'); z = 0.7695
    for i in range(8):
        s = E.sheet(0.0 + rr.uniform(-0.002, 0.002), -0.1, rz=rr.uniform(-0.01, 0.01), z=z + i * 0.0012, mt=mt, name='ag%d' % i); s.parent = d.root
    ztop = z + 8 * 0.0012
    bm = bmesh.new(); E.grid_mesh(bm, 0.0, 0.21, -0.1485, 0.1485, 8, 8)
    pg = E.new_obj('page', bm, mt, uv=False); pg.modifiers.new('sol', 'SOLIDIFY').thickness = 0.0006
    pg.parent = d.root; pg.location = (-0.105, -0.1, ztop + 0.0006)
    def upd(t, g):
        a = C.smooth(1.4, 3.6, t)
        pg.rotation_euler = (0.0, -3.1 * a, 0.0); pg.location.z = ztop + 0.0006 + 0.0012 * a
    PENDING.append(upd)

def stamp_ring(d):
    """S14: a blank approval stamp and its orange impression on the plan (no wording: the ring is the one idea)."""
    m = E.mats()
    def f(bm):
        E.cyl(bm, (0.45, -0.2, 0.7615), (0.45, -0.2, 0.785), 0.032, n=28, mi=0)
        E.cyl(bm, (0.45, -0.2, 0.785), (0.45, -0.2, 0.80), 0.024, n=28, mi=1)
        E.cyl(bm, (0.45, -0.2, 0.80), (0.45, -0.2, 0.875), 0.011, n=16, mi=1)
        E.cyl(bm, (0.45, -0.2, 0.875), (0.45, -0.2, 0.9), 0.019, n=20, mi=1)
    d.add('stamp', f, [C.plain('stamp_base', '#26272B', rough=0.5), m['wood']], bevel=0.002)
    def ring(bm):
        cx, cy, r = 0.12, -0.1, 0.034
        for i in range(40):
            a = 2 * math.pi * i / 40
            E.box(bm, cx + math.cos(a) * r - 0.0035, cx + math.cos(a) * r + 0.0035, cy + math.sin(a) * r - 0.0035, cy + math.sin(a) * r + 0.0035, 0.7616, 0.7619, rz=a)
    d.add('stamp_ring', ring, m['orange'])

def folder_tab(d): d.add('tab', lambda bm: E.box(bm, 0.56, 0.64, 0.10, 0.16, 0.772, 0.7735), E.mats()['orange'], bevel=0.001)

def roomdesk_final(d):
    """S43: one blank last sheet, squared to the table edge, pen beside it."""
    s = E.sheet(0.02, -0.18, rz=0.0, z=0.772, mt=E.doc_mat('final', 'text', '#F3EEE2'), name='final'); s.parent = d.root

def stages_row():
    """S10: the loan arrives in stages, so the street shows them: plinth, columns, walls, finished, side by side."""
    E.ground(); E.street(seed=25, skip=((5, 40),))
    E.hero_house('plinth')
    for x, st in ((9.15, 'columns'), (18.3, 'walls'), (27.4, 'finished')):
        E.hero_house(st, origin=(x, 0.0))

def ingredients():
    """S23: the four ingredients in the order the narration names them: cement, sand, coarse aggregate, water."""
    m = E.mats(); E.cement_bags(-3.95, -1.4, rz=0.0)
    bm = bmesh.new(); E.heap(bm, (-1.0, -0.8, 0), 0.95, 0.62, seed=21, mi=0); E.heap(bm, (1.15, -0.8, 0), 0.9, 0.56, seed=22, mi=1)
    E.new_obj('heaps4', bm, [m['sand'], m['aggregate']], smooth_=True)
    E.water_drum(3.0, -0.9)

def slab_ready():
    """S26: the slab deck before the pour: plank deck on props, edge boards, the bottom and top bar mesh."""
    m = E.mats(); xs0, xs1, ys0, ys1 = E.COLS_X[0] - 0.12, E.COLS_X[-1] + 0.12, E.COLS_Y[0] - 0.19, E.COLS_Y[-1] + 0.19
    zd = 0.45 + E.FLOOR_H - 0.15
    def deck(bm):
        E.box(bm, xs0 - 0.05, xs1 + 0.05, ys0 - 0.05, ys1 + 0.05, zd - 0.04, zd)
        for (a, b, c, d) in ((xs0 - 0.08, xs1 + 0.08, ys0 - 0.08, ys0 - 0.05), (xs0 - 0.08, xs1 + 0.08, ys1 + 0.05, ys1 + 0.08),
                             (xs0 - 0.08, xs0 - 0.05, ys0 - 0.05, ys1 + 0.05), (xs1 + 0.05, xs1 + 0.08, ys0 - 0.05, ys1 + 0.05)):
            E.box(bm, a, b, c, d, zd - 0.04, zd + 0.17)
    obj('deck', deck, m['planks'])
    def props_(bm):
        rr = random.Random(4); x = xs0 + 0.5
        while x < xs1 - 0.3:
            y = ys0 + 0.5
            while y < ys1 - 0.3:
                E.cyl(bm, (x + rr.uniform(-0.05, 0.05), y + rr.uniform(-0.05, 0.05), 0.45), (x, y, zd - 0.04), 0.04, n=7); y += 1.0
            x += 1.0
    obj('deck_props', props_, m['wood'])
    def mesh(bm):
        y = ys0 + 0.1
        while y < ys1 - 0.05: E.cyl(bm, (xs0 + 0.05, y, zd + 0.03), (xs1 - 0.05, y, zd + 0.03), 0.005, n=6); y += 0.2
        x = xs0 + 0.1
        while x < xs1 - 0.05: E.cyl(bm, (x, ys0 + 0.05, zd + 0.042), (x, ys1 - 0.05, zd + 0.042), 0.005, n=6); x += 0.2
    obj('slab_mesh', mesh, m['rebar'])
    E.cement_bags(5.6, -7.6, rz=0.2)
    # the ready-mix truck has backed onto the vacant plot next door, chute towards the house; its drum and hopper show
    # over the right deck edge early in the move (plain, no lettering). The drum turns slowly, as it does while waiting.
    rmc = E.readymix_truck(9.5, 3.0, rz=0.0); drum = rmc['drum']; q0 = drum.rotation_quaternion.copy()
    from mathutils import Quaternion
    PENDING.append(lambda t, g: setattr(drum, 'rotation_quaternion', q0 @ Quaternion((0.0, 0.0, 1.0), 0.45 * t)))

def ponding():
    """S27: curing by ponding: mortar bunds in squares on the new slab, water standing inside them."""
    m = E.mats(); xs0, xs1, ys0, ys1 = E.COLS_X[0] - 0.12, E.COLS_X[-1] + 0.12, E.COLS_Y[0] - 0.19, E.COLS_Y[-1] + 0.19
    zt = 0.45 + E.FLOOR_H + 0.003
    def bunds(bm):
        for i in range(7):
            x = xs0 + (xs1 - xs0) * i / 6; E.box(bm, x - 0.045, x + 0.045, ys0, ys1, zt, zt + 0.065)
        for j in range(9):
            y = ys0 + (ys1 - ys0) * j / 8; E.box(bm, xs0, xs1, y - 0.045, y + 0.045, zt, zt + 0.065)
    obj('bunds', bunds, m['concrete_fresh'], bevel=0.015)
    obj('pond', lambda bm: E.box(bm, xs0 + 0.04, xs1 - 0.04, ys0 + 0.04, ys1 - 0.04, zt, zt + 0.035), C.plain('pond_water', '#3A4A50', rough=0.02, spec=0.9))

def half_wall():
    """S28: the walls fill the frame: a brick panel racking up between two front columns, bricks and mortar pan by it."""
    m = E.mats(); ys0 = E.COLS_Y[0] - 0.19; t = 0.23
    def f(bm):
        for (x0, x1, z0, z1) in ((-3.835, -0.115, 0.45, 1.05), (-3.835, -0.9, 1.05, 1.35), (-3.835, -1.9, 1.35, 1.65), (-3.835, -2.9, 1.65, 1.9)):
            E.box(bm, x0, x1, ys0, ys0 + t, z0, z1)
    obj('half_wall', f, m['brick'], bevel=0.004, seg=1)
    E.brick_stack(-1.6, -7.3, rz=0.2, name='bricks_s28')
    obj('mortar_pan', lambda bm: E.cone(bm, (-0.5, -6.6, 0.0), 0.32, 0.26, 0.12, n=28), m['tank'], bevel=0.005)

def bare_pipes():
    """S32: two systems: thin CPVC supply along the wall rising to a tap point, a fat uPVC drain on the floor with a
    visible fall towards the floor trap. (The orange electrical floor conduit of the bare room is removed.)"""
    drop('conduits'); y = E.ROOM['y1']
    def f(bm):
        E.cyl(bm, (-1.7, y - 0.03, 0.55), (1.2, y - 0.03, 0.55), 0.011, n=10, mi=0)
        E.cyl(bm, (1.2, y - 0.03, 0.55), (1.2, y - 0.03, 1.0), 0.011, n=10, mi=0)
        E.cyl(bm, (1.2, y - 0.03, 1.0), (1.2, y - 0.1, 1.0), 0.011, n=10, mi=0)
        E.cyl(bm, (-1.7, y - 0.3, 0.1), (1.45, y - 0.3, 0.05), 0.05, n=16, mi=1)
        E.box(bm, 1.45, 1.7, y - 0.42, y - 0.18, 0.0, 0.1, mi=1)
    obj('pipes', f, [C.plain('cpvc', '#D9CDA8', rough=0.45), C.plain('upvc', '#8C9093', rough=0.5)], smooth_=True)

def damp_patch():
    """S34: a damp stain on the ceiling under a bathroom (a real stain, not a graphic)."""
    rr = random.Random(3)
    for k, (r, a_, z, col) in enumerate(((0.62, 0.55, 2.9965, '#6E5E46'), (0.34, 0.45, 2.996, '#4F4434'))):
        bm = bmesh.new(); vs = []
        for i in range(48):
            a = 2 * math.pi * i / 48; rad = r * (1 + 0.22 * math.sin(3 * a + k) + 0.12 * math.sin(7 * a) + rr.uniform(-0.05, 0.05))
            vs.append(bm.verts.new((0.55 + math.cos(a) * rad, 1.15 + math.sin(a) * rad, z)))
        bm.faces.new(vs)
        E.new_obj('damp%d' % k, bm, C.plain('damp%d' % k, col, rough=0.95, alpha=a_), uv=False)

def kitchen_props():
    """S37: vessels, a board and a brass pot on the platform; an orange tape measure from the platform edge to the
    floor (the one idea: the platform height suits the person who cooks most)."""
    # 30 Dec: the vessels moved right, into the frame the camera ends on (they sat left of it, and frame 90 showed a blank
    # cabinet); the brass pot stands on the L-run in the window's sun patch (raking light), the board is on the left.
    m = E.mats(); ch = 0.85; y1 = E.ROOM['y1']; dp = 0.62
    steel = C.plain('steel_k', '#B9BCBF', rough=0.22, metal=1.0)
    def hollow(bm, x, y, r0, r1, h, rim=0.0, t=0.003, n=40):
        """open steel vessel (wall thickness t): base radius r0, mouth radius r1, height h, optional rolled rim"""
        pr = [(r0 * 0.96, 0.0), (r0, 0.006), (r1, h)]
        if rim: pr += [(r1 + rim, h + 0.004), (r1 + rim, h + 0.009), (r1 - t, h + 0.009)]
        else: pr += [(r1 - t, h)]
        pr += [(r0 - t, 0.008)]
        E.lathe(bm, pr, n=n, M=Matrix.Translation((x, y, ch)))
    def v(bm):
        hollow(bm, 0.98, 2.17, 0.118, 0.12, 0.155, rim=0.006)        # patila
        hollow(bm, 1.24, 2.28, 0.028, 0.035, 0.11, n=28)              # tumblers
        hollow(bm, 1.33, 2.19, 0.028, 0.035, 0.11, n=28)
        hollow(bm, 1.18, 2.0, 0.045, 0.075, 0.05, rim=0.003, n=32)    # katori
        E.cyl(bm, (0.62, 2.26, ch), (0.62, 2.26, ch + 0.012), 0.15, n=40)                 # thali behind the tape
    obj('vessels', v, steel, bevel=0.003, smooth_=True)
    obj('board', lambda bm: E.box(bm, 0.02, 0.40, 1.98, 2.3, ch, ch + 0.02), m['wood'], bevel=0.004)
    xt = 0.62; ye = y1 - dp
    def tp(bm):
        E.cyl(bm, (xt, ye + 0.06, ch), (xt, ye + 0.06, ch + 0.05), 0.035, n=28, mi=0)
        E.box(bm, xt - 0.013, xt + 0.013, ye - 0.004, ye + 0.03, ch, ch + 0.004, mi=1)
        E.box(bm, xt - 0.013, xt + 0.013, ye - 0.006, ye - 0.004, 0.0, ch + 0.002, mi=1)
        E.box(bm, xt - 0.016, xt + 0.016, ye - 0.02, ye - 0.002, 0.0, 0.01, mi=2)
    obj('tape_k', tp, [m['orange'], C.plain('tapeblade', '#D9C78A', rough=0.4, metal=0.5), m['metal']], bevel=0.002)
    prop('brass_pot_01', (1.76, 1.30, ch))

# S37 framing: the subject the camera holds at each moment (checked by ray casts in tmp_val_scripts\testfix_check.py)
S37_SUBJECT = [(30, 'tape_k', (0.62, 1.874, 0.42)), (90, 'tape_k', (0.62, 1.94, 0.875)), (130, 'vessels', (0.98, 2.17, 0.93))]

def tap_drop():
    """S41: one drop forming at the kitchen tap and falling into the recessed sink basin (a drop every 2.2 s)."""
    dm = C.plain('drop', '#E4F1F6', rough=0.02, transmission=1.0, spec=0.9)
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=0.006)
    d = E.new_obj('drop', bm, dm, smooth_=True, uv=False)
    tip = Vector(E.KITCHEN['tap']) - Vector((0, 0, 0.012))
    floor = E.KITCHEN['sink_z'] + 0.006          # the basin floor (was the flat platform top at 0.82)
    def upd(t, g):
        c = (t + 0.4) % 2.2
        if c < 1.7:
            s = 0.35 + 0.65 * C.smooth(0.0, 1.7, c); d.scale = (s, s, s * 1.15); d.location = tip - Vector((0, 0, 0.006 * s)); d.hide_render = False
        else:
            tf = c - 1.7; d.scale = (1, 1, 1.35); d.location = tip - Vector((0, 0, 0.006 + 4.905 * tf * tf)); d.hide_render = d.location.z < floor
    PENDING.append(upd)

def bath_three():
    """S38: "the same bathroom, built three ways": one room, three finishes in place (basic, standard, premium), shown
    one at a time through the slide (cuts at 2.0 s and 4.0 s); the WC/basin, rim and floor drain stay put."""
    fins = E.interior('bath', finish='all')['finishes']
    def upd(t, g):
        k = 0 if t < 2.0 else (1 if t < 4.0 else 2)
        for i, nm in enumerate(E.BATH_FINISHES):
            for o in fins[nm]:       # viewport too (the texture pass ray-casts); only on change, so no per-frame depsgraph rebuild
                h = (i != k)
                if o.hide_render != h: o.hide_render = h
                if o.hide_viewport != h: o.hide_viewport = h
    PENDING.append(upd)

def snag_kit():
    """S42: a pencil, a torch, a phone (blank dark screen) and a coin on the new floor tiles."""
    m = E.mats()
    def f(bm):
        E.cyl(bm, (0.02, -0.66, 0.004), (0.2, -0.6, 0.004), 0.0038, n=6, mi=0)
        E.cyl(bm, (0.3, -0.78, 0.017), (0.44, -0.7, 0.017), 0.016, n=20, mi=1)
        E.cyl(bm, (0.44, -0.7, 0.019), (0.47, -0.683, 0.019), 0.019, n=20, mi=1)
        E.box(bm, 0.05, 0.122, -0.5, -0.35, 0.0, 0.008, mi=2, rz=0.3)
        E.cyl(bm, (0.33, -0.5, 0.0), (0.33, -0.5, 0.002), 0.012, n=20, mi=3)
    obj('snag_kit', f, [C.plain('pencil', '#B88E4A', rough=0.5), C.plain('torch', '#2B2D30', rough=0.35, metal=0.6),
                        C.plain('phone', '#0C0D0F', rough=0.08, spec=0.7), m['metal']], bevel=0.0015)

def paint_kit(x=0.8, y=-6.25):
    """S39: a paint tray with the chosen paint, a roller and a plank at the foot of the plastered wall."""
    m = E.mats(); paint = C.plain('paint_tray_fill', '#EDE2CC', rough=0.35)
    def f(bm):
        E.box(bm, x, x + 0.32, y, y + 0.38, 0.0, 0.06, mi=0)
        E.box(bm, x + 0.02, x + 0.30, y + 0.02, y + 0.22, 0.06, 0.062, mi=1)
        E.cyl(bm, (x + 0.05, y - 0.25, 0.035), (x + 0.28, y - 0.25, 0.035), 0.032, n=20, mi=1)
        E.cyl(bm, (x + 0.165, y - 0.25, 0.035), (x + 0.2, y - 0.75, 0.03), 0.008, n=8, mi=2)
        E.box(bm, x - 0.6, x + 1.4, y + 0.45, y + 0.7, 0.0, 0.03, mi=3)
    obj('paint_kit', f, [m['metal'], paint, C.plain('handle', '#2A2C2E', rough=0.4), m['planks']], bevel=0.003)

def power_board():
    """S20: temporary supply: a timber post with a closed metal board (no labels)."""
    m = E.mats()
    def f(bm):
        E.box(bm, -4.36, -4.24, -5.66, -5.54, 0.0, 1.9, mi=0)
        E.box(bm, -4.5, -4.1, -5.74, -5.66, 1.1, 1.6, mi=1)
    obj('power_board', f, [m['wood'], m['metal']], bevel=0.004)

D = V
SEGS = {
 # ---------------------------------------------------------------- Act 1 · Part 1 · Plot
 1:  lambda: seg(S(1), 'dawn', 30, street_stage('empty', 7, accent=True), [(0, D(-18, -34, 22)), (6, D(-12, -28, 16))], [(0, D(0, 0, 0)), (6, D(0, 2, 0))], 30, None, 5.6,
                 sun=[D(0, 0, 0.3)]),
 2:  lambda: seg(S(2), 'morning', 120, street_stage('empty', 21, accent=True), [(0, D(-17, -12.2, 1.6)), (6, D(-3.0, -12.0, 1.65))], [(0, D(-15.5, 0, 1.3)), (6, D(-0.5, 0, 1.1))], 35, None, 4.0,
                 sun=[D(0, 0, 0.3)]),
 3:  lambda: seg(S(3), 'morning', 140, street_stage('empty', 22, extra=setback_string), [(0, D(0.3, -0.5, 18.0)), (6, D(0.2, -0.4, 16.5))], [(0, D(0.3, 0.0, 0)), (6, D(0.2, 0.05, 0))], 20, None, 5.6,
                 sun=[D(0, 0, 0.3)]),
 4:  desk_shot(4, 'morning', 130, 'papers', (1.6, -6.7), 0.15, [(0, (-0.6, -1.25, 1.2)), (6, (-0.45, -1.15, 1.15))], [(0, (-0.35, 3.2, 0.0)), (6, (-0.3, 3.2, 0.0))], 50, 1.8,
               focus=[(0, (-0.4, 4.7, 0.3)), (2.6, (-0.4, 4.7, 0.3)), (4.0, (-0.15, 0.0, 0.77)), (6, (-0.15, 0.0, 0.77))], seed=16,
               extra=lambda d: d.drop('brick_pw')),
 5:  lambda: seg(S(5), 'morning', 70, street_stage('empty', 20), [(0, D(6.3, -7.9, 0.4)), (6, D(9.0, -15.0, 13.0))], [(0, D(4.66, -6.02, 0.2)), (6, D(0, 10, 0))], 28, None, 4.0,
                 sun=[D(4.66, -6.02, 0.2)]),
 # ---------------------------------------------------------------- Part 2 · Papers and plan
 6:  desk_shot(6, 'overcast', 200, 'papers', (1.8, -3.6), 0.5, [(0, (-0.55, -0.75, 1.15)), (6, (-0.05, -0.45, 1.02))], [(0, (0.1, 0.0, 0.76)), (6, (0.45, 0.16, 0.78))], 50, 2.2,
               seed=18, extra=folder_tab),
 7:  lambda: seg(S(7), 'evening', 280, street_stage('empty', 23), [(0, D(30, -12, 1.5)), (6, D(27, -12.4, 1.6))], [(0, D(-10, -2, 1.5)), (6, D(-12, -2, 1.5))], 85, None, 4.0),
 8:  lambda: seg(S(8), 'morning', 110, street_stage('empty', 24, holes=PIT, extra=trial_pit_peg), [(0, D(-1.6, -1.9, 2.2)), (6, D(-0.75, -0.95, 1.0))], [(0, D(0.1, 0.1, -0.9)), (6, D(0.25, 0.25, -1.2))], 28, None, 2.8),
 9:  desk_shot(9, 'evening', 270, 'plans', (1.6, -3.4), -0.3, [(0, (-0.85, -0.35, 0.92)), (6, (-0.7, -0.25, 0.9))], [(0, (-0.43, 0.23, 0.8)), (6, (-0.1, 0.2, 0.77))], 85, 2.0,
               focus=[(0, (-0.435, 0.235, 0.8)), (2.5, (-0.435, 0.235, 0.8)), (4.5, (0.0, 0.0, 0.762)), (6, (0.0, 0.0, 0.762))], seed=19),
 10: lambda: seg(S(10), 'morning', 140, stages_row, [(0, D(-1.0, -14.6, 2.2)), (6, D(16.5, -14.2, 2.6))], [(0, D(3.5, 0, 1.5)), (6, D(21, 0, 2.0))], 35, None, 5.6,
                 sun=[D(0, -5.4, 0.5), D(9.15, -5.4, 1.5), D(18.3, -5.6, 1.5)]),
 # ---------------------------------------------------------------- Part 3 · Design and approval
 11: desk_shot(11, 'midday', 200, 'plans', (1.6, -3.4), 0.0, [(0, (-0.9, -1.0, 1.02)), (3.4, (-0.6, -1.0, 1.02)), (6, (0.75, -1.0, 1.02))],
               [(0, (-0.6, -0.22, 0.8)), (3.4, (-0.5, -0.21, 0.8)), (4.7, (0.22, -0.36, 0.77)), (5.8, (0.7, -0.22, 0.78)), (6, (0.71, -0.22, 0.78))], 50, 2.0,
               seed=31, extra=roles),
 12: lambda: seg(S(12), 'morning', 90, street_stage('empty', 32, grass=False, extra=chalk_rooms), [(0, D(0.0, -13.0, 13.5)), (6, D(0.0, -10.5, 10.5))], [(0, D(0, -0.5, 0)), (6, D(0, 0.3, 0))], 35, None, 5.6,
                 sun=[D(0, 0, 0.1)]),
 13: desk_shot(13, 'evening', 240, 'plans', (1.6, -3.4), 0.0, [(0, (-0.75, -0.55, 0.86)), (6, (-0.6, -0.6, 0.84))], [(0, (-0.2, -0.1, 0.765)), (6, (0.3, 0.2, 0.78))], 85, 1.8,
               focus=[(0, (-0.2, -0.1, 0.765)), (2.4, (-0.2, -0.1, 0.765)), (4.0, (0.28, 0.18, 0.78)), (6, (0.28, 0.18, 0.78))], seed=33,
               extra=lambda d: d.drop('rolls')),
 14: desk_shot(14, 'overcast', 200, 'plans', (1.6, -3.4), 0.0, [(0, (-0.3, -0.75, 1.15)), (6, (0.0, -0.45, 0.98))], [(0, (0.1, -0.1, 0.765)), (6, (0.12, -0.1, 0.765))], 50, 2.2,
               seed=34, extra=stamp_ring),
 15: lambda: seg(S(15), 'dawn', 40, street_stage('empty', 26, extra=lambda: (E.chalk_line(-30, 30, -1.75), E.station_peg(0.0, -1.75), prop('rusted_spade_01', (0.45, -1.3, 0.0), rz=0.6))),
                 [(0, D(-2.6, -4.6, 0.45)), (6, D(-2.2, -4.2, 0.5))], [(0, D(0.1, -1.6, 0.25)), (6, D(0.15, -1.6, 0.25))], 50, None, 2.2,
                 sun=[D(0.0, -1.75, 0.3)]),
 # ---------------------------------------------------------------- Act 2 · Part 4 · Contract and money
 16: lambda: seg(S(16), 'morning', 120, street_stage('empty', 27, extra=lambda: E.site_yard(9.6, -1.0, shed=False)), [(0, D(7.6, -4.4, 0.55)), (6, D(4.2, -4.9, 0.75))], [(0, D(5.5, -1.0, 0.35)), (6, D(-0.5, 0.5, 0.4))], 35, None, 2.8,
                 sun=[D(6.0, -0.2, 0.4), D(0, 0, 0.3)]),
 17: desk_shot(17, 'evening', 270, 'papers', (1.6, -3.4), 0.0, [(0, (-0.75, -0.85, 0.92)), (6, (0.15, -0.8, 0.9))], [(0, (-0.45, -0.05, 0.77)), (6, (0.45, -0.05, 0.765))], 85, 2.0,
               seed=37, extra=quotes),
 18: desk_shot(18, 'midday', 160, 'papers', (1.6, -3.4), 0.0, [(0, (0.35, -0.7, 1.05)), (6, (0.2, -0.55, 0.98))], [(0, (0.0, -0.1, 0.77)), (6, (-0.05, -0.1, 0.77))], 50, 2.4,
               seed=38, extra=agreement),
 19: lambda: seg(S(19), 'morning', 100, street_stage('empty', 28, extra=lambda: E.site_yard(0, 0)), [(0, D(0.6, -4.2, 0.65)), (6, D(-0.2, -0.6, 0.8))], [(0, D(0.4, 2.0, 0.6)), (6, D(-0.6, 4.0, 0.8))], 32, None, 2.8,
                 sun=[D(0, 2.0, 0.5)]),
 20: lambda: seg(S(20), 'monsoon', 150, street_stage('empty', 29, wet=0.3, extra=lambda: (E.site_yard(0, 0), power_board())), [(0, D(4.6, -2.2, 0.7)), (6, D(6.5, -6.8, 3.6))], [(0, D(3.6, 0.2, 0.6)), (6, D(0.5, 1.5, 0.6))], 28, None, 4.0),
 # ---------------------------------------------------------------- Part 5 · Foundation
 21: lambda: seg(S(21), 'morning', 120, street_stage('footing', 30, holes=FOOT), [(0, D(-0.66, -2.43, -0.95)), (6, D(-0.6, -2.4, -0.55))], [(0, D(0.0, -1.75, 1.4)), (6, D(0.05, -1.7, 1.6))], 20,
                 [(0, D(0.0, -1.75, 0.2)), (6, D(0.0, -1.75, 0.3))], 4.0),
 22: lambda: seg(S(22), 'evening', 250, street_stage('empty', 31, extra=lambda: (E.rebar_bundle(-2.0, -2.0, 9.0, rz=0.15), E.rebar_bundle(-2.2, -1.2, 9.0, rz=0.1, name='rb2'))),
                 [(0, D(-2.9, -2.5, 0.45)), (6, D(-2.2, -2.4, 0.5))], [(0, D(3.0, -1.0, 0.25)), (6, D(3.0, -1.0, 0.3))], 85, None, 2.0,
                 sun=[D(0.0, -1.6, 0.35), D(-1.0, -1.8, 0.35)]),
 23: lambda: seg(S(23), 'midday', 200, street_stage('empty', 32, extra=ingredients), [(0, D(-4.2, -4.4, 1.05)), (6, D(2.4, -4.2, 1.0))],
                 [(0, D(-3.3, -1.0, 0.35)), (2.6, D(-3.2, -1.0, 0.35)), (4.7, D(3.0, -0.9, 0.45)), (6, D(3.1, -0.9, 0.45))], 40, None, 2.8,
                 sun=[D(-3.2, -1.0, 0.3), D(0, -0.8, 0.4), D(3.0, -0.9, 0.5)]),
 24: lambda: seg(S(24), 'morning', 140, street_stage('plinth', 33), [(0, D(-4.3, -6.6, 0.6)), (6, D(-2.6, -6.6, 0.75))], [(0, D(0.5, -5.35, 0.4)), (6, D(3.0, -4.0, 0.45))], 35, None, 2.8,
                 sun=[D(-2.0, -5.35, 0.46)]),
 25: lambda: seg(S(25), 'evening', 250, street_stage('columns', 34), [(0, D(-0.9, -6.8, 0.35)), (6, D(-1.2, -7.1, 0.45))], [(0, D(0.0, -5.35, 0.7)), (6, D(0.3, -4.8, 4.2))], 24, None, 4.0,
                 sun=[D(0.0, -5.6, 1.5)]),
 # ---------------------------------------------------------------- Part 6 · Frame and walls
 26: lambda: seg(S(26), 'morning', 120, street_stage('columns', 35, extra=slab_ready), [(0, D(-2.0, -7.2, 4.3)), (6, D(-1.2, -2.4, 3.95))], [(0, D(-0.5, 0.0, 3.5)), (6, D(0.2, 4.0, 3.6))], 24, None, 4.0,
                 sun=[D(-1.0, -2.0, 3.5)]),
 27: lambda: seg(S(27), 'morning', 110, street_stage('slab', 36, extra=ponding), [(0, D(-4.6, -6.2, 3.95)), (6, D(-2.8, -4.2, 3.85))], [(0, D(1.0, 0.5, 3.62)), (6, D(2.5, 2.5, 3.62))], 24, None, 4.0),
 28: lambda: seg(S(28), 'evening', 250, street_stage('slab', 37, extra=half_wall), [(0, D(0.8, -7.6, 1.0)), (6, D(0.2, -7.2, 1.1))], [(0, D(-2.0, -5.4, 1.0)), (6, D(-2.6, -5.4, 1.2))], 50, None, 2.4,
                 sun=[D(-2.0, -5.6, 1.0)]),
 29: lambda: seg(S(29), 'midday', 200, street_stage('walls', 38), [(0, D(2.6, -6.2, 1.05)), (6, D(2.5, -6.25, 1.15))], [(0, D(2.0, -5.0, 1.6)), (6, D(2.0, -5.5, 2.62))], 24, None, 2.8),
 30: lambda: seg(S(30), 'evening', 260, street_stage('walls', 39), [(0, D(-12, -16, 3)), (6, D(-9, -16, 7))], [(0, D(0, 0, 2)), (6, D(0, 0, 1.5))], 35, None, 4.0,
                 sun=[D(0, -5.6, 1.5)]),
 # ---------------------------------------------------------------- Act 3 · Part 7 · Services
 31: lambda: seg(S(31), 'morning', 150, room('bare'), [(0, D(-1.4, -2.0, 1.5)), (6, D(-1.0, -1.6, 1.45))], [(0, D(-0.4, 2.5, 1.7)), (6, D(-0.2, 2.5, 1.8))], 24, None, 2.8, inside=True),
 32: lambda: seg(S(32), 'midday', 150, room('bare', bare_pipes), [(0, D(-1.7, -1.2, 0.45)), (6, D(-1.2, -0.9, 0.4))], [(0, D(0.0, 2.0, 0.3)), (6, D(0.6, 2.0, 0.25))], 28, None, 2.8, inside=True),
 33: lambda: seg(S(33), 'morning', 150, room('plaster'), [(0, D(1.3, 1.25, 1.45)), (6, D(-0.5, 1.35, 1.5))], [(0, D(0.4, 2.5, 1.5)), (6, D(-1.4, 2.5, 1.55))], 35, None, 2.8, inside=True),
 34: lambda: seg(S(34), 'overcast', 200, room('tiled', damp_patch), [(0, D(-1.2, -1.6, 1.3)), (6, D(-1.0, -1.4, 1.25))], [(0, D(0.6, 2.5, 1.8)), (6, D(0.55, 1.15, 2.99))], 24, None, 2.8, inside=True),
 35: lambda: seg(S(35), 'morning', 140, room('tiled'), [(0, D(-1.5, -1.6, 1.5)), (6, D(-0.6, -0.9, 1.45))], [(0, D(2.1, 0.4, 1.4)), (6, D(2.1, 0.2, 1.45))], 28, None, 2.8, inside=True,
                 sun=[D(1.6, 0.4, 0.02)], exposure=-0.3),
 # ---------------------------------------------------------------- Part 8 · Finishes
 36: lambda: seg(S(36), 'golden', 140, room('tiled'), [(0, D(-1.8, -2.2, 0.25)), (6, D(-1.5, -1.6, 0.25))], [(0, D(1.6, 1.8, 0.0)), (6, D(1.8, 2.0, 0.0))], 35, None, 2.4, inside=True,
                 el=15.0, sun=[D(1.2, 1.0, 0.02)]),
 # S37 (30 Dec): one continuous pedestal up the tape blade (0-2 s) to the orange case on the platform edge (3 s), then up
 # and over the granite to the steel vessels with the sunlit brass pot at the right edge (4.3-6 s). The old two-key move
 # aimed past the subject and frame 90 held a blank cabinet front.
 37: lambda: seg(S(37), 'morning', 140, room('kitchen', kitchen_props),
                 [(0, D(0.30, 0.92, 0.30)), (1.0, D(0.29, 0.93, 0.40)), (3.0, D(0.25, 0.98, 0.98)), (4.33, D(0.27, 1.06, 1.17)), (6, D(0.30, 1.12, 1.27))],
                 [(0, D(0.62, 1.874, 0.24)), (1.0, D(0.62, 1.874, 0.42)), (3.0, D(0.62, 1.94, 0.875)), (4.33, D(0.98, 2.17, 0.93)), (6, D(1.12, 2.15, 0.93))],
                 28, None, 2.8, inside=True, sun=[D(1.76, 1.30, 0.9)], smooth=True, subject=S37_SUBJECT),
 38: lambda: seg(S(38), 'midday', 140, bath_three, [(0, D(1.4, 1.6, 1.45)), (6, D(1.5, -0.4, 1.4))], [(0, D(-1.6, 2.1, 0.6)), (6, D(-1.4, -1.8, 0.1))], 24, None, 2.8, inside=True),
 39: lambda: seg(S(39), 'golden', 240, street_stage('plastered', 41, extra=paint_kit), [(0, D(1.2, -8.6, 4.6)), (6, D(1.0, -7.3, 0.75))], [(0, D(0.6, -5.5, 4.2)), (6, D(0.95, -6.1, 0.1))], 35, None, 2.8,
                 sun=[D(0.6, -5.6, 3.0), D(0.95, -6.1, 0.1)]),
 40: lambda: seg(S(40), 'midday', 230, street_stage('finished', 42), [(0, D(3.6, -9.6, 1.0)), (6, D(1.8, -9.2, 1.1))], [(0, D(0.0, -6.0, 0.9)), (6, D(-0.5, -6.0, 0.9))], 35, None, 2.8,
                 sun=[D(0.0, -6.1, 0.9)]),
 # ---------------------------------------------------------------- Part 9 · Handover
 41: lambda: seg(S(41), 'morning', 140, room('kitchen', tap_drop), [(0, D(1.05, -0.45, 1.2)), (6, D(1.1, -0.35, 1.05))], [(0, D(1.8, 0.2, 1.15)), (6, D(1.8, 0.2, 0.95))], 85, None, 2.0, inside=True, exposure=-0.5),
 42: lambda: seg(S(42), 'overcast', 120, room('tiled', snag_kit), [(0, D(-0.4, -1.4, 0.35)), (6, D(-0.3, -1.25, 0.3))], [(0, D(0.2, -0.6, 0.02)), (6, D(0.25, -0.55, 0.02))], 50, None, 2.0, inside=True),
 43: desk_shot(43, 'golden', 130, 'papers', (0.0, 0.6), 0.0, [(0, (0.45, -0.85, 1.15)), (6, (0.3, -0.6, 1.0))], [(0, (0.0, -0.1, 0.77)), (6, (0.02, -0.18, 0.772))], 50, 2.0,
               el=15.0, inside='tiled', extra=roomdesk_final),
 44: lambda: seg(S(44), 'monsoon', 200, street_stage('finished', 44, wet=1.0, lit=0.4, house_lit=0.6), [(0, D(-6.0, -14.0, 1.6)), (6, D(-4.0, -13.0, 1.7))], [(0, D(0, -5, 3.0)), (6, D(0, -5, 3.0))], 35, None, 3.2, after=rain_upd),
 45: lambda: seg(S(45), 'dusk', 330, street_stage('finished', 45, lit=0.6, house_lit=1.0, extra=lambda: (dusk_lights(), door_key(), key_glow(), drop('jacaranda_tree'))),
                 [(0, D(-2.55, -6.5, 1.55)), (6, D(-16.0, -30.0, 16.0))], [(0, D(-2.26, -5.5145, 1.415)), (6, D(0, -2, 2.0))], [(0, 60.0), (6, 30.0)],
                 [(0, D(-2.26, -5.5145, 1.415)), (2.0, D(-2.26, -5.5145, 1.415)), (6, D(0, -3, 2.0))], [(0, 2.4), (6, 5.6)]),
}

def key_glow():
    key_beat(1.0)

SHOTS = {f.__name__: f for f in (op01_coldopen, op02_papers_plan, op03_design_approval, op04_site_setup, op05_foundation,
                                 op06_frame_walls, op07_services, op08_finishes, op09_finale)}
for n, f in SEGS.items(): SHOTS[S(n)] = f

def build(name):
    if name not in SHOTS: raise SystemExit('unknown shot ' + name + '; have ' + ', '.join(sorted(SHOTS)))
    PENDING.clear(); PROPS.clear()
    return SHOTS[name]()
