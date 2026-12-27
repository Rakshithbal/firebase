# BNB M01 · shared Blender world for the cinematic openers (Blender 4.2 LTS, EEVEE Next).
# Palette B "Navy studio" in true material colours, crafted-model language: bevelled blocks, faceted low-poly organics,
# paper pop-ups. No people, faces, brands or readable text.
#
# Every opener does:   import bnb_world as W ; shot = W.Shot('name', seconds, 'dawn') ; ...build... ; shot.end_on_table(...) ; shot.finish()
# Run on the PC:       blender.exe -b -P op_xxx.py -s 1 -e 120 -a -- --out F:\...\name
#   (-s/-e/-a must come AFTER -P and BEFORE "--"; everything after "--" is read by this module.)
# Units: metres, Z up. The plot is centred on the origin, the road runs along X in front of it (−Y side).
import bpy, bmesh, math, os, sys, argparse, random
from mathutils import Vector, Matrix, Euler, Quaternion

FPS = 30
RES = (1920, 1080)
SAMPLES = 48
VIEW_TRANSFORM = 'AgX'                 # switch to 'Standard' if the orange key still washes out (see README)
LOOKS = ['AgX - Medium High Contrast', 'Medium High Contrast']
LETTERBOX_PX = 132                     # bar height at 1080p (the three.js cold open used 138)
LETTERBOX_RGB = (5, 11, 20)            # #050B14
GRID_GLOW = 0.08                       # emission on the grid lines so they read after the navy grade
GRADE_END = 0.55                       # compositor navy grade kept on the last frame (1 = full peak strength, 0 = clean palette B)

# ---------------------------------------------------------------- palette B (true material colours)
P = dict(
    navy='#0E2440', navy2='#0B1D35', table='#0A1A30', edge='#091A2F', grid='#8FB3DA', ink='#EEF3FA', label='#8FB3DA',
    model='#F4EDE2', core='#BDB3A4', concrete='#B0AAA1', concreteLt='#C8C3BB', brick='#9C4630', brickBack='#7E3826',
    aac='#D8D6D1', mortar='#D2CBBF', screed='#BFBAB2', soil='#8A5F35', soilDark='#5C3D20', grass='#77A957',
    timber='#B07B45', steel='#6A4434', tree='#7DAE60', treeWarm='#6A9A50', water='#4FC3F7', tile='#C3D0D8',
    orange='#EF4B06', orangeEmit='#FF3D00', red='#D93A2B', teal='#1F8A8A',
    paper='#F4EDE2', chalk='#EEF3FA', dark='#1C2B40', road='#77726C', roadEdge='#9A948B', tank='#3A3F47', wire='#2A2F38',
    sand='#C9A46E', sheet='#6F8193', bag='#B9B4AA', pvc='#E8E6E0', plaster='#EDE6DA', paint='#E2B48C', win='#3A2814', winLit='#FFB25A',
)
WASHES = ['#F4EDE2', '#E3D3B4', '#CFD8C6', '#DDBDB2', '#D8D6D1', '#D9CBB0', '#E6DCCB']


def srgb2lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rgb(hex_, lin=True):
    h = hex_.lstrip('#')
    v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(srgb2lin(x) for x in v) if lin else tuple(v)


def rgba(hex_, a=1.0):
    return rgb(hex_) + (a,)


def _try(obj, attr, val):
    """Set an attribute if this Blender build has it (EEVEE Next renamed / removed many settings)."""
    try:
        if hasattr(obj, attr):
            setattr(obj, attr, val)
            return True
    except Exception as e:  # noqa
        print('[bnb] could not set', attr, '=', val, ':', e)
    return False


def smooth3(u):
    u = max(0.0, min(1.0, u))
    return u * u * (3 - 2 * u)      # = Blender's 2-key auto-clamped Bezier


# ---------------------------------------------------------------- args
def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    ap = argparse.ArgumentParser(prog='bnb opener')
    ap.add_argument('--out', default=None, help='output folder for PNG frames')
    ap.add_argument('--preview', action='store_true', help='50%% resolution, 16 samples (fast look test)')
    ap.add_argument('--samples', type=int, default=None)
    ap.add_argument('--save-blend', action='store_true', help='also save <out>/<name>.blend for inspection')
    ap.add_argument('--no-letterbox', action='store_true')
    ap.add_argument('--no-haze', action='store_true', help='skip the haze volume (fast framing checks)')
    ap.add_argument('--engine', default='BLENDER_EEVEE_NEXT', help='BLENDER_EEVEE_NEXT (default) or CYCLES for a sanity check')
    a, _ = ap.parse_known_args(argv)
    return a


# ---------------------------------------------------------------- materials
_MATS = {}


def mat(name, hex_, rough=0.8, emit=None, strength=0.0, metal=0.0, alpha=None, spec=0.35):
    if name in _MATS:
        return _MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = rgba(hex_)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Specular IOR Level'].default_value = spec
    if emit:
        b.inputs['Emission Color'].default_value = rgba(emit)
        b.inputs['Emission Strength'].default_value = strength
    if alpha is not None:
        b.inputs['Alpha'].default_value = alpha
        _try(m, 'surface_render_method', 'DITHERED')
        _try(m, 'blend_method', 'HASHED')
    m.diffuse_color = rgba(hex_)
    _MATS[name] = m
    return m


def M(key, **kw):
    """Palette material by token: M('brick'), M('concrete', rough=0.9)."""
    rough = kw.pop('rough', {'water': 0.2, 'tile': 0.5, 'tank': 0.55, 'steel': 0.55}.get(key, 0.85))
    return mat('bnb_' + key, P[key], rough=rough, **kw)


def wash(i):
    return mat('bnb_wash%d' % (i % len(WASHES)), WASHES[i % len(WASHES)], rough=0.9)


def orange_mat(strength=3.2):
    """BNB orange #EF4B06 that survives AgX: slightly darker base + saturated #FF3D00 emission (AgX pulls bright
    oranges toward yellow/white, the redder emission hue compensates). Glare adds the halo."""
    return mat('bnb_ORANGE', '#C83A04', rough=0.4, emit=P['orangeEmit'], strength=strength, spec=0.5)


def lit_window_mat(strength=4.0):
    return mat('bnb_winLit', P['win'], rough=0.5, emit=P['winLit'], strength=strength)


# ---------------------------------------------------------------- node helper (shader + compositor)
class NB:
    def __init__(self, nt):
        self.nt, self.n, self.l = nt, nt.nodes, nt.links

    def node(self, t, **props):
        nd = self.n.new(t)
        for k, v in props.items():
            setattr(nd, k, v)
        return nd

    def put(self, sock, v):
        if isinstance(v, bpy.types.NodeSocket):
            self.l.new(v, sock)
        elif v is not None:
            sock.default_value = v

    def math(self, op, a, b=None, clamp=False):
        nd = self.node('ShaderNodeMath', operation=op, use_clamp=clamp)
        self.put(nd.inputs[0], a)
        if b is not None:
            self.put(nd.inputs[1], b)
        return nd.outputs[0]

    def vmath(self, op, a, b=None, out='Vector', scale=None):
        nd = self.node('ShaderNodeVectorMath', operation=op)
        self.put(nd.inputs[0], a)
        if b is not None:
            self.put(nd.inputs[1], b)
        if scale is not None:
            self.put(nd.inputs['Scale'], scale)
        return nd.outputs[out]

    def mix(self, fac, a, b, blend='MIX'):
        nd = self.node('ShaderNodeMixRGB', blend_type=blend)
        self.put(nd.inputs['Fac'], fac)
        self.put(nd.inputs['Color1'], a)
        self.put(nd.inputs['Color2'], b)
        return nd.outputs['Color']

    def value(self, v, name):
        nd = self.node('ShaderNodeValue', name=name, label=name)
        nd.outputs[0].default_value = v
        return nd

    def line(self, coord, spacing, width):
        """1 on grid lines of a coordinate (hard edge; TAA anti-aliases it)."""
        f = self.math('FRACT', self.math('ADD', self.math('DIVIDE', coord, spacing), 0.5))
        d = self.math('ABSOLUTE', self.math('SUBTRACT', f, 0.5))
        return self.math('LESS_THAN', d, width)


# ---------------------------------------------------------------- mesh builder (one object, many parts, material slots)
class MB:
    def __init__(self, name, bevel=0.0, seg=2):
        self.name, self.bevel, self.seg = name, bevel, seg
        self.bm = bmesh.new()
        self.mats, self.idx = [], {}

    def _mi(self, m):
        if m.name not in self.idx:
            self.idx[m.name] = len(self.mats)
            self.mats.append(m)
        return self.idx[m.name]

    def _tag(self, verts, m):
        mi = self._mi(m)
        fs = set()
        for v in verts:
            fs.update(v.link_faces)
        for f in fs:
            f.material_index = mi
        return list(verts)

    def box(self, x0, x1, y0, y1, z0, z1, m):
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        if z1 < z0: z0, z1 = z1, z0
        T = Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)) @ Matrix.Diagonal((max(x1 - x0, 1e-4), max(y1 - y0, 1e-4), max(z1 - z0, 1e-4), 1))
        r = bmesh.ops.create_cube(self.bm, size=1.0, matrix=T)
        return self._tag(r['verts'], m)

    def boxc(self, cx, cy, cz, sx, sy, sz, m, rotz=0.0):
        T = Matrix.Translation((cx, cy, cz)) @ Matrix.Rotation(rotz, 4, 'Z') @ Matrix.Diagonal((sx, sy, sz, 1))
        r = bmesh.ops.create_cube(self.bm, size=1.0, matrix=T)
        return self._tag(r['verts'], m)

    def cyl(self, x, y, z, r, h, m, seg=12, r2=None, rot=None):
        T = Matrix.Translation((x, y, z + h / 2)) if rot is None else Matrix.Translation((x, y, z)) @ rot @ Matrix.Translation((0, 0, h / 2))
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, matrix=T)
        return self._tag(res['verts'], m)

    def seg_between(self, p, q, r, m, seg=8, r2=None):
        p, q = Vector(p), Vector(q)
        d = q - p
        if d.length < 1e-6:
            return []
        rot = d.normalized().to_track_quat('Z', 'Y').to_matrix().to_4x4()
        T = Matrix.Translation((p + q) / 2) @ rot
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=d.length, matrix=T)
        return self._tag(res['verts'], m)

    def ico(self, c, r, m, sub=1, scale=(1, 1, 1), jitter=0.0, seed=1, rotz=0.0):
        T = Matrix.Translation(c) @ Matrix.Rotation(rotz, 4, 'Z') @ Matrix.Diagonal((scale[0], scale[1], scale[2], 1))
        res = bmesh.ops.create_icosphere(self.bm, subdivisions=sub, radius=r, matrix=T)
        if jitter:
            rr = random.Random(seed)
            for v in res['verts']:
                v.co += Vector((rr.uniform(-1, 1), rr.uniform(-1, 1), rr.uniform(-1, 1))) * jitter * r
        return self._tag(res['verts'], m)

    def cone(self, c, r, h, m, seg=4, rot=None, scale=(1, 1, 1)):
        T = Matrix.Translation(c) @ (rot if rot is not None else Matrix()) @ Matrix.Diagonal((scale[0], scale[1], scale[2], 1)) @ Matrix.Translation((0, 0, h / 2))
        res = bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r, radius2=0.0, depth=h, matrix=T)
        return self._tag(res['verts'], m)

    def quad(self, pts, m):
        vs = [self.bm.verts.new(Vector(p)) for p in pts]
        f = self.bm.faces.new(vs)
        f.material_index = self._mi(m)
        return f

    def prism_xz(self, pts, y0, y1, m, ox=0.0, oz=0.0):
        """Extrude a 2-D outline drawn in the XZ plane (x, z) along Y from y0 to y1 (paper cut-outs, hills)."""
        front = [self.bm.verts.new((ox + x, y0, oz + z)) for x, z in pts]
        back = [self.bm.verts.new((ox + x, y1, oz + z)) for x, z in pts]
        fs = [self.bm.faces.new(front), self.bm.faces.new(list(reversed(back)))]
        n = len(pts)
        for i in range(n):
            j = (i + 1) % n
            fs.append(self.bm.faces.new((front[i], front[j], back[j], back[i])))
        bmesh.ops.recalc_face_normals(self.bm, faces=fs)
        mi = self._mi(m)
        for f in fs:
            f.material_index = mi
        return fs

    def grid_sheet(self, sx, sy, nx, ny, m):
        res = bmesh.ops.create_grid(self.bm, x_segments=nx, y_segments=ny, size=0.5, matrix=Matrix.Diagonal((sx, sy, 1, 1)))
        return self._tag(res['verts'], m)

    def wall(self, axis, a0, a1, c0, c1, z0, z1, m, openings=(), m_sill=None):
        """Wall along `axis` ('x' or 'y') from a0..a1, thickness c0..c1, height z0..z1, with rectangular
        openings [(o0, o1, zb, zt), ...] along the same axis. Builds piers + sill + lintel boxes."""
        ops = sorted(openings)
        cuts = [a0]
        for o0, o1, zb, zt in ops:
            cuts += [o0, o1]
        cuts.append(a1)
        def B(p0, p1, q0, q1, mm):
            if p1 - p0 < 1e-3 or q1 - q0 < 1e-3:
                return
            if axis == 'x':
                self.box(p0, p1, c0, c1, q0, q1, mm)
            else:
                self.box(c0, c1, p0, p1, q0, q1, mm)
        for i in range(0, len(cuts), 2):
            B(cuts[i], cuts[i + 1], z0, z1, m)
        for o0, o1, zb, zt in ops:
            B(o0, o1, z0, zb, m)
            B(o0, o1, zt, z1, m)
            if m_sill is not None and zb > z0 + 0.05:
                if axis == 'x':
                    self.box(o0 - 0.05, o1 + 0.05, c0 - 0.04, c1 + 0.04, zb - 0.06, zb, m_sill)
                else:
                    self.box(c0 - 0.04, c1 + 0.04, o0 - 0.05, o1 + 0.05, zb - 0.06, zb, m_sill)

    def done(self, loc=(0, 0, 0), rotz=0.0, shadow=True):
        me = bpy.data.meshes.new(self.name)
        self.bm.to_mesh(me)
        self.bm.free()
        for m in self.mats:
            me.materials.append(m)
        ob = bpy.data.objects.new(self.name, me)
        bpy.context.scene.collection.objects.link(ob)
        ob.location = loc
        ob.rotation_euler = (0, 0, rotz)
        if self.bevel > 0:
            md = ob.modifiers.new('Bevel', 'BEVEL')
            md.width = self.bevel
            md.segments = self.seg
            md.limit_method = 'ANGLE'
            md.angle_limit = math.radians(30)
        _try(ob, 'visible_shadow', shadow)
        return ob


def empty(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(e)
    e.location = loc
    e.empty_display_size = 0.5
    return e


# ---------------------------------------------------------------- keyframe helpers
_LINEAR = set()


def key(owner, attr, frame, value=None, index=-1):
    if value is not None:
        setattr(owner, attr, value)
    owner.keyframe_insert(attr, frame=frame, index=index)


def key_sock(sock, frame, value):
    sock.default_value = value
    sock.keyframe_insert('default_value', frame=frame)


def _fcurve(owner, attr, index):
    idb = owner.id_data
    ad = idb.animation_data
    if not ad or not ad.action:
        return None
    return ad.action.fcurves.find(owner.path_from_id(attr), index=index)


def value_at(owner, attr, frame):
    cur = getattr(owner, attr)
    try:
        n = len(cur)
    except TypeError:
        fc = _fcurve(owner, attr, 0)
        return fc.evaluate(frame) if fc else cur
    out = []
    for i in range(n):
        fc = _fcurve(owner, attr, i)
        out.append(fc.evaluate(frame) if fc else cur[i])
    return tuple(out)


def key_to(owner, attr, value, f0, f1, mid=None):
    """Key `attr` from whatever it is at f0 (animated or not) to `value` at f1 (Bezier ease). mid=(frame, value) optional."""
    start = value_at(owner, attr, f0)
    setattr(owner, attr, start)
    owner.keyframe_insert(attr, frame=f0)
    if mid is not None:
        setattr(owner, attr, mid[1])
        owner.keyframe_insert(attr, frame=mid[0])
    setattr(owner, attr, value)
    owner.keyframe_insert(attr, frame=f1)


def mark_linear(owner, attr, cycles=False):
    fc_all = []
    idb = owner.id_data
    ad = idb.animation_data
    if ad and ad.action:
        path = owner.path_from_id(attr)
        for fc in ad.action.fcurves:
            if fc.data_path == path:
                fc_all.append(fc)
    for fc in fc_all:
        for k in fc.keyframe_points:
            k.interpolation = 'LINEAR'
        if cycles and not any(md.type == 'CYCLES' for md in fc.modifiers):
            fc.modifiers.new('CYCLES')
        _LINEAR.add((idb.name, fc.data_path, fc.array_index))


def _all_anim_ids():
    ids = list(bpy.data.objects) + list(bpy.data.lights) + list(bpy.data.cameras) + list(bpy.data.materials) + list(bpy.data.worlds) + list(bpy.data.scenes)
    out = []
    for i in ids:
        out.append(i)
        nt = getattr(i, 'node_tree', None)
        if nt is not None:
            out.append(nt)
    return out


def ease_all():
    """Every non-linear key → Bezier with auto-clamped handles (slow-in / slow-out, no overshoot)."""
    for idb in _all_anim_ids():
        ad = getattr(idb, 'animation_data', None)
        if not ad or not ad.action:
            continue
        for fc in ad.action.fcurves:
            if (idb.name, fc.data_path, fc.array_index) in _LINEAR or fc.modifiers:
                continue
            for k in fc.keyframe_points:
                if k.interpolation != 'CONSTANT':
                    k.interpolation = 'BEZIER'
                    k.handle_left_type = k.handle_right_type = 'AUTO_CLAMPED'
            fc.update()


# ---------------------------------------------------------------- sky / light presets
# sun: elevation°, azimuth° (from +Y toward +X); sky colours; sun colour/strength; world strength; haze density/colour
PRESETS = {
    'dawn':        dict(el=6.0,  az=40,  top='#16284A', mid='#5D6E96', hor='#E9A574', glow='#FFD7A0', sun='#FFB77A', sunE=3.2, worldE=0.9, haze=0.007, hazeC='#F2C49A', disc=60),
    'morning':     dict(el=22.0, az=70,  top='#3E6FB0', mid='#86AEDB', hor='#E8D9C0', glow='#FFF0D0', sun='#FFE2BE', sunE=4.0, worldE=1.0, haze=0.005, hazeC='#E9E2D6', disc=25),
    'late_morning': dict(el=40.0, az=110, top='#3B6FB6', mid='#7FA9DA', hor='#DCE6EE', glow='#FFF6E4', sun='#FFF1DC', sunE=4.4, worldE=1.0, haze=0.004, hazeC='#E2E8EE', disc=20),
    'noon':        dict(el=62.0, az=160, top='#356AB3', mid='#78A4D8', hor='#D8E3EC', glow='#FFFFFF', sun='#FFF6EA', sunE=4.6, worldE=1.05, haze=0.003, hazeC='#DDE5EC', disc=15),
    'low_sun':     dict(el=11.0, az=75,  top='#2F558E', mid='#7E9CC4', hor='#F0C792', glow='#FFDDA8', sun='#FFC88E', sunE=5.5, worldE=1.1, haze=0.008, hazeC='#EFD2AC', disc=40),
    'afternoon':   dict(el=34.0, az=235, top='#3A6AAE', mid='#86AAD6', hor='#EADFCB', glow='#FFF0D6', sun='#FFE8C8', sunE=4.3, worldE=1.0, haze=0.0045, hazeC='#E8E0D2', disc=20),
    'golden':      dict(el=9.0,  az=255, top='#3B4F86', mid='#A08AA6', hor='#F2A35E', glow='#FFC77A', sun='#FFB060', sunE=3.6, worldE=0.85, haze=0.009, hazeC='#F4BE84', disc=45),
    'dusk':        dict(el=-2.0, az=260, top='#0F1236', mid='#3A2D66', hor='#E8875A', glow='#FFC27E', sun='#FF9C6C', sunE=0.9, worldE=0.75, haze=0.009, hazeC='#7E6A9A', disc=0),
    'rain':        dict(el=30.0, az=200, top='#4A5566', mid='#7D8896', hor='#A9B1BA', glow='#C9CDD2', sun='#DDE2E8', sunE=1.4, worldE=1.15, haze=0.012, hazeC='#AEB6BF', disc=0),
}


def sun_dir(el, az):
    e, a = math.radians(el), math.radians(az)
    return Vector((math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e))).normalized()


STUDIO_KEY = Vector((-0.55, -0.42, 1.0)).normalized()     # palette B keyDir [-0.55, 1, 0.42] (three.js y-up) → Blender z-up


# ---------------------------------------------------------------- the Shot
class Shot:
    def __init__(self, name, seconds, preset='morning', sun=None, **overrides):
        """sun=(elevation°, azimuth°) overrides the preset's sun; other preset keys can be overridden by keyword."""
        self.name, self.seconds = name, seconds
        self.args = parse_args()
        self.frames = int(round(seconds * FPS))
        self.pre = dict(PRESETS[preset])
        if sun:
            self.pre['el'], self.pre['az'] = sun
        self.pre.update(overrides)
        self.sinkers = []           # (object, distance from plot)
        self.end_fades = []         # (owner, attr, end_value)
        self.hide_at_end = []
        self.letterbox_keys = None
        self.scene = bpy.context.scene
        self._clear()
        self._render_settings()
        self.world = self._world()
        self.sun = self._sun()
        self.ground = None
        self.haze = None
        self.cam = None

    # time → frame (frame 1 = t 0)
    def f(self, t):
        return 1 + int(round(t * FPS))

    # ------------------------------------------------ scene setup
    def _clear(self):
        for o in list(bpy.data.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras, bpy.data.curves, bpy.data.worlds):
            for d in list(coll):
                if d.users == 0:
                    coll.remove(d)
        _MATS.clear()

    def _render_settings(self):
        s, a = self.scene, self.args
        try:
            s.render.engine = a.engine
        except TypeError:
            s.render.engine = 'BLENDER_EEVEE_NEXT' if a.engine != 'CYCLES' else 'CYCLES'
        s.render.resolution_x, s.render.resolution_y = RES
        s.render.resolution_percentage = 50 if a.preview else 100
        s.render.fps = FPS
        s.frame_start, s.frame_end = 1, self.frames
        s.render.film_transparent = False
        s.render.use_compositing = True
        s.render.image_settings.file_format = 'PNG'
        s.render.image_settings.color_mode = 'RGB'
        s.render.image_settings.color_depth = '8'
        s.render.image_settings.compression = 15
        samples = a.samples or (16 if a.preview else SAMPLES)
        e = s.eevee
        _try(e, 'taa_render_samples', samples)
        _try(e, 'use_shadows', True)
        _try(e, 'use_soft_shadows', True)
        _try(e, 'shadow_ray_count', 2)
        _try(e, 'shadow_step_count', 6)
        _try(e, 'shadow_resolution_scale', 1.0)
        _try(e, 'use_gtao', True)
        _try(e, 'gtao_distance', 1.5)
        _try(e, 'use_raytracing', True)
        _try(e, 'ray_tracing_method', 'SCREEN')
        _try(e, 'fast_gi_method', 'GLOBAL_ILLUMINATION')
        _try(e, 'use_volumetric_shadows', True)
        _try(e, 'use_volumetric_lights', True)
        _try(e, 'volumetric_start', 0.5)
        _try(e, 'volumetric_end', 320.0)
        _try(e, 'volumetric_tile_size', '4')
        _try(e, 'volumetric_samples', 96)
        _try(e, 'volumetric_sample_distribution', 0.85)
        _try(e, 'volumetric_shadow_samples', 32)
        _try(e, 'volumetric_light_clamp', 0.0)
        _try(e, 'use_bokeh_jittered', True)
        _try(e, 'bokeh_max_size', 60.0)
        if s.render.engine == 'CYCLES':
            s.cycles.samples = a.samples or 16
            _try(s.cycles, 'use_denoising', True)
        vs = s.view_settings
        try:
            vs.view_transform = VIEW_TRANSFORM
        except TypeError:
            print('[bnb] view transform', VIEW_TRANSFORM, 'missing')
        for lk in LOOKS:
            try:
                vs.look = lk
                break
            except TypeError:
                continue
        vs.exposure = 0.0
        vs.gamma = 1.0

    def _world(self):
        p = self.pre
        w = bpy.data.worlds.new('bnb_sky')
        self.scene.world = w
        w.use_nodes = True
        nt = w.node_tree
        nt.nodes.clear()
        b = NB(nt)
        out = b.node('ShaderNodeOutputWorld')
        bg = b.node('ShaderNodeBackground')
        tc = b.node('ShaderNodeTexCoord')
        d = b.vmath('NORMALIZE', tc.outputs['Generated'])
        sep = b.node('ShaderNodeSeparateXYZ')
        b.put(sep.inputs[0], d)
        z = sep.outputs['Z']
        mr = b.node('ShaderNodeMapRange', clamp=True)
        b.put(mr.inputs[0], z)
        mr.inputs[1].default_value, mr.inputs[2].default_value = -0.02, 0.65
        ramp = b.node('ShaderNodeValToRGB')
        cr = ramp.color_ramp
        cr.interpolation = 'EASE'
        cr.elements[0].position, cr.elements[0].color = 0.0, rgba(p['hor'])
        cr.elements[1].position, cr.elements[1].color = 1.0, rgba(p['top'])
        e = cr.elements.new(0.22)
        e.color = rgba(p['mid'])
        self.sky_ramp = cr
        b.put(ramp.inputs[0], mr.outputs[0])
        sd = sun_dir(p['el'], p['az'])
        self.sun_vec = sd
        dot = b.vmath('DOT_PRODUCT', d, tuple(sd), out='Value')
        dp = b.math('MAXIMUM', dot, 0.0)
        glow = b.math('ADD', b.math('MULTIPLY', b.math('POWER', dp, 6.0), 0.45), b.math('MULTIPLY', b.math('POWER', dp, 60.0), 1.1))
        # crisp sun disc (~1.1° radius, soft 0.25° rim) → bright enough to bloom through the Glare node
        dm = b.node('ShaderNodeMapRange', clamp=True)
        b.put(dm.inputs[0], dot)
        dm.inputs[1].default_value = math.cos(math.radians(1.15))
        dm.inputs[2].default_value = math.cos(math.radians(0.9))
        self.disc_strength = b.value(p['disc'], 'disc')
        disc = b.math('MULTIPLY', dm.outputs[0], self.disc_strength.outputs[0])
        gcol = b.vmath('SCALE', tuple(rgb(p['glow'])), scale=b.math('ADD', glow, disc))
        sky = b.vmath('ADD', ramp.outputs['Color'], gcol)
        self.world_navy = b.value(0.0, 'navy')
        fin = b.mix(self.world_navy.outputs[0], sky, rgba(P['navy']))
        b.put(bg.inputs['Color'], fin)
        bg.inputs['Strength'].default_value = p['worldE']
        self.world_bg = bg
        b.put(out.inputs['Surface'], bg.outputs[0])
        return w

    def _sun(self):
        p = self.pre
        L = bpy.data.lights.new('bnb_sun', 'SUN')
        L.energy = p['sunE']
        L.color = rgb(p['sun'])
        L.angle = math.radians(2.5)
        _try(L, 'volume_factor', 1.6)
        _try(L, 'shadow_maximum_resolution', 0.002)
        o = bpy.data.objects.new('bnb_sun', L)
        self.scene.collection.objects.link(o)
        o.rotation_mode = 'QUATERNION'
        el = max(p['el'], 1.5)      # dusk keeps a grazing sun for rim light
        o.rotation_quaternion = sun_dir(el, p['az']).to_track_quat('Z', 'Y')
        return o

    def sky_to(self, preset, t0, t1, sun=True):
        """Blend the sky ramp, world strength, sun colour/energy (and haze) toward another preset (weather turns)."""
        q = PRESETS[preset]
        f0, f1 = self.f(t0), self.f(t1)
        els = sorted(self.sky_ramp.elements, key=lambda e: e.position)
        for e, k in zip(els, ('hor', 'mid', 'top')):
            key_to(e, 'color', rgba(q[k]), f0, f1)
        key_to(self.world_bg.inputs['Strength'], 'default_value', q['worldE'], f0, f1)
        key_to(self.disc_strength.outputs[0], 'default_value', q['disc'], f0, f1)
        if sun:
            key_to(self.sun.data, 'energy', q['sunE'], f0, f1)
            key_to(self.sun.data, 'color', rgb(q['sun']), f0, f1)
        if self.haze is not None:
            key_to(self.haze.inputs['Density'], 'default_value', q['haze'], f0, f1)
            key_to(self.haze.inputs['Color'], 'default_value', rgba(q['hazeC']), f0, f1)

    # ------------------------------------------------ atmosphere
    def add_haze(self, density=None, color=None, bounds=(-260.0, 260.0, -120.0, 170.0, 70.0)):
        """Haze volume box (x0, x1, y0, y1, top). Kept short of the far paper hills so they still read as layers."""
        p = self.pre
        if self.args.no_haze:
            return None
        m = bpy.data.materials.new('bnb_haze')
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        out = nt.nodes.new('ShaderNodeOutputMaterial')
        v = nt.nodes.new('ShaderNodeVolumePrincipled')
        v.inputs['Color'].default_value = rgba(color or p['hazeC'])
        v.inputs['Density'].default_value = p['haze'] if density is None else density
        v.inputs['Anisotropy'].default_value = 0.55     # forward scatter → shafts glow toward the sun
        nt.links.new(v.outputs[0], out.inputs['Volume'])
        b = MB('bnb_haze')
        b.box(bounds[0], bounds[1], bounds[2], bounds[3], -1.0, bounds[4], m)
        ob = b.done(shadow=False)
        _try(ob, 'visible_shadow', False)
        self.haze = v
        return v

    def add_shaft_spot(self, behind=60.0, energy=4.0e5, size_deg=14, target=(0, 0, 1)):
        """A narrow spot placed far along the sun direction and aimed back at the plot: in the haze volume it draws
        stronger visible shafts through the gaps between houses than the sun alone (EEVEE volumetric shadows)."""
        L = bpy.data.lights.new('bnb_shafts', 'SPOT')
        L.energy = energy
        L.color = rgb(self.pre['sun'])
        L.spot_size = math.radians(size_deg)
        L.spot_blend = 0.6
        L.shadow_soft_size = 0.4
        _try(L, 'volume_factor', 6.0)
        _try(L, 'diffuse_factor', 0.15)
        _try(L, 'specular_factor', 0.0)
        o = bpy.data.objects.new('bnb_shafts', L)
        self.scene.collection.objects.link(o)
        pos = Vector(target) + self.sun_vec * behind
        o.location = pos
        o.rotation_mode = 'QUATERNION'
        o.rotation_quaternion = (pos - Vector(target)).to_track_quat('Z', 'Y')
        self.shaft = L
        return L

    # ------------------------------------------------ ground: soil (or grass) → navy Build Line table with grid + track
    def add_ground(self, holes=(), base='soil', extent=650.0, plot_size=(12.2, 9.1)):
        m = bpy.data.materials.new('bnb_ground')
        m.use_nodes = True
        nt = m.node_tree
        bs = nt.nodes.get('Principled BSDF')
        b = NB(nt)
        geo = b.node('ShaderNodeNewGeometry')
        pos = geo.outputs['Position']
        sep = b.node('ShaderNodeSeparateXYZ')
        b.put(sep.inputs[0], pos)
        x, y = sep.outputs['X'], sep.outputs['Y']
        # full-scale earth: two noise octaves → dusty soil / dry grass patches, plot pad slightly darker
        n1 = b.node('ShaderNodeTexNoise')
        n1.inputs['Scale'].default_value = 0.12
        n1.inputs['Detail'].default_value = 3.0
        b.put(n1.inputs['Vector'], pos)
        ramp = b.node('ShaderNodeValToRGB')
        cr = ramp.color_ramp
        c0, c1 = (P['soilDark'], P['soil']) if base == 'soil' else ('#6E7F45', '#9C8D5A')
        cr.elements[0].position, cr.elements[0].color = 0.35, rgba(c0)
        cr.elements[1].position, cr.elements[1].color = 0.7, rgba(c1)
        e = cr.elements.new(0.95)
        e.color = rgba('#B08A5C')
        b.put(ramp.inputs[0], n1.outputs['Fac'])
        earth = ramp.outputs['Color']
        # navy table + Swiss grid (minor 2 m, major 8 m), faded with distance so the far table does not moiré
        gmin = b.math('MAXIMUM', b.line(x, 2.0, 0.008), b.line(y, 2.0, 0.008))
        gmaj = b.math('MAXIMUM', b.line(x, 8.0, 0.005), b.line(y, 8.0, 0.005))
        d0 = b.vmath('LENGTH', b.vmath('MULTIPLY', pos, (1.0, 1.0, 0.0)), out='Value')
        gfade = b.math('SUBTRACT', 1.0, b.math('DIVIDE', d0, 160.0), clamp=True)
        self.grid_fac = b.value(0.0, 'grid')
        gl = b.math('MULTIPLY', b.math('MULTIPLY', b.math('MAXIMUM', b.math('MULTIPLY', gmin, 0.3), b.math('MULTIPLY', gmaj, 0.6)), gfade), self.grid_fac.outputs[0])
        # build-line track printed down the table (two rails ±0.84 m + a tick every 6.4 m), from the plot toward +X
        ay = b.math('ABSOLUTE', y)
        rails = b.math('LESS_THAN', b.math('ABSOLUTE', b.math('SUBTRACT', ay, 0.84)), 0.03)
        ticks = b.math('MULTIPLY', b.line(x, 6.4, 0.004), b.math('LESS_THAN', ay, 1.4))
        xr = b.math('MULTIPLY', b.math('GREATER_THAN', x, -8.0), b.math('LESS_THAN', x, 340.0))
        track = b.math('MULTIPLY', b.math('MULTIPLY', b.math('MAXIMUM', rails, ticks), xr), self.grid_fac.outputs[0])
        navy = b.mix(gl, rgba(P['table']), rgba(P['grid']))
        navy = b.mix(b.math('MULTIPLY', track, 0.8), navy, rgba(P['chalk']))
        # ring wipe from the plot: inside radius R the ground is already table
        self.ring_R = b.value(-1.0, 'ringR')
        t = b.math('DIVIDE', b.math('SUBTRACT', self.ring_R.outputs[0], d0), 6.0, clamp=True)
        col = b.mix(t, earth, navy)
        b.put(bs.inputs['Base Color'], col)
        b.put(bs.inputs['Roughness'], b.mix(t, (1, 1, 1, 1), (0.85, 0.85, 0.85, 1)))
        bs.inputs['Specular IOR Level'].default_value = 0.2
        b.put(bs.inputs['Emission Color'], rgba(P['grid']))
        b.put(bs.inputs['Emission Strength'], b.math('MULTIPLY', b.math('MULTIPLY', b.math('MAXIMUM', gl, track), t), GRID_GLOW))
        # geometry: one big plane with rectangular holes (pits) cut out
        mb = MB('bnb_ground')
        xs = sorted({-extent, extent} | {h[0] for h in holes} | {h[2] for h in holes})
        ys = sorted({-extent, extent} | {h[1] for h in holes} | {h[3] for h in holes})
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                cx, cy = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2
                if any(h[0] < cx < h[2] and h[1] < cy < h[3] for h in holes):
                    continue
                mb.quad([(xs[i], ys[j], 0), (xs[i + 1], ys[j], 0), (xs[i + 1], ys[j + 1], 0), (xs[i], ys[j + 1], 0)], m)
        self.ground_mat = m
        self.ground = mb.done()
        return self.ground

    def add_pit(self, x0, y0, x1, y1, depth, m_wall=None, m_floor=None):
        """Walls + floor of a hole in the ground (pair with add_ground(holes=[...]))."""
        mw = m_wall or mat('bnb_pitwall', '#6E4A28', rough=1.0)
        mf = m_floor or mat('bnb_pcc', P['concreteLt'], rough=0.9)
        b = MB('pit')
        z = -depth
        b.quad([(x0, y0, 0), (x0, y0, z), (x1, y0, z), (x1, y0, 0)], mw)     # normals point into the pit
        b.quad([(x1, y1, 0), (x1, y1, z), (x0, y1, z), (x0, y1, 0)], mw)
        b.quad([(x0, y1, 0), (x0, y1, z), (x0, y0, z), (x0, y0, 0)], mw)
        b.quad([(x1, y0, 0), (x1, y0, z), (x1, y1, z), (x1, y1, 0)], mw)
        b.quad([(x0, y0, z), (x0, y1, z), (x1, y1, z), (x1, y0, z)], mf)
        return b.done()

    # ------------------------------------------------ camera
    def camera(self, keys, lens=45.0, focus=None, sensor=36.0):
        """keys: [(t, (x,y,z) camera, (x,y,z) look-at, fstop), ...]. Focus follows the look-at unless focus=[(t, (x,y,z)), ...]."""
        cd = bpy.data.cameras.new('bnb_cam')
        cd.lens, cd.sensor_width = lens, sensor
        cd.clip_start, cd.clip_end = 0.05, 4000.0
        cam = bpy.data.objects.new('bnb_cam', cd)
        self.scene.collection.objects.link(cam)
        self.scene.camera = cam
        tgt = empty('bnb_look')
        foc = empty('bnb_focus')
        c = cam.constraints.new('TRACK_TO')
        c.target, c.track_axis, c.up_axis = tgt, 'TRACK_NEGATIVE_Z', 'UP_Y'
        cd.dof.use_dof = True
        cd.dof.focus_object = foc
        _try(cd.dof, 'aperture_blades', 7)
        for t, p, q, fs in keys:
            fr = self.f(t)
            key(cam, 'location', fr, Vector(p))
            key(tgt, 'location', fr, Vector(q))
            key(cd.dof, 'aperture_fstop', fr, fs)
            if focus is None:
                key(foc, 'location', fr, Vector(q))
        if focus:
            for t, q in focus:
                key(foc, 'location', self.f(t), Vector(q))
        self.cam, self.cam_look, self.cam_focus = cam, tgt, foc
        return cam

    # ------------------------------------------------ town
    def sink(self, ob, pad=0.0):
        d = math.hypot(ob.location.x, ob.location.y) + pad
        self.sinkers.append((ob, d))
        return ob

    def standard_town(self, seed=7, gap=None, lit=0.0, washes=True, back_row=True, across=True, hills=True, poles=True, trees=True,
                      side_houses=True, skip=()):
        """North Karnataka street around the plot. gap=(x0, x1) leaves a hole in the back row (for the sun disc).
        lit = share of neighbour windows lit (dusk). skip = list of (x0,y0,x1,y1) boxes to keep clear."""
        R = random.Random(seed)
        def clear(x, y, w=6):
            return not any(a - w / 2 < x < c + w / 2 and b - 3 < y < d + 3 for a, b, c, d in skip)
        road(self)
        if poles:
            xs = list(range(-120, 200, 34))
            xs = [x for x in xs if clear(x, -11.6, 1)]
            for x in xs:
                self.sink(pole((x, -11.6)))
            self.sink(wires([(x, -11.6) for x in xs]), pad=14)
        idx = 0
        rows = []
        if side_houses:
            x = -8.5
            while x > -110:                     # same row, left of the plot (front at y = -4.5)
                w = R.uniform(8.0, 11.0); rows.append((x - w / 2, 1.0, w, 0.0)); x -= w + R.uniform(1.0, 2.2)
            x = 8.5
            while x < 160:
                w = R.uniform(8.0, 11.0); rows.append((x + w / 2, 1.0, w, 0.0)); x += w + R.uniform(1.0, 2.2)
        if back_row:
            x = -100
            while x < 160:
                w = R.uniform(8.5, 12.0); cx = x + w / 2; x += w + R.uniform(2.0, 4.5)
                if gap and gap[0] - w / 2 < cx < gap[1] + w / 2:
                    continue
                rows.append((cx, 19.0 + R.uniform(-1, 1.5), w, 0.0))
        if across:
            x = -100
            while x < 160:
                w = R.uniform(8.0, 11.0); cx = x + w / 2; x += w + R.uniform(1.2, 2.5)
                if R.random() < 0.12:
                    continue
                rows.append((cx, -21.5, w, math.pi))
        for cx, cy, w, rot in rows:
            if not clear(cx, cy, w):
                continue
            idx += 1
            fl = 2 if R.random() < 0.45 else 1
            h = house(w=w - 1.0, d=R.uniform(8.0, 10.0), floors=fl, wash=R.randrange(7) if washes else 0,
                      tank=R.random() < 0.8, stair=R.random() < 0.5, lit=(R.random() < lit), seed=idx, name='house%d' % idx)
            h.location = (cx, cy, 0)
            h.rotation_euler = (0, 0, rot)
            self.sink(h)
        if trees:
            spots = [(9.0, -5.8, 'c', 9), (-9.5, -6.0, 'n', 6), (13, 9.5, 'n', 6.5), (-14, 10, 'c', 10), (24, 11, 'c', 11), (-27, 9, 'n', 6),
                     (33, -6.2, 'n', 5.5), (-36, -6.4, 'c', 10.5), (45, 10, 'c', 9.5), (-48, 11, 'n', 7), (60, -6.1, 'c', 10),
                     (5, 27, 'c', 12), (-6, 28, 'n', 7), (18, -27, 'n', 6.5), (-20, -28, 'c', 10), (70, 11, 'n', 7)]
            for i, (x, y, k, hgt) in enumerate(spots):
                if not clear(x, y, 3):
                    continue
                t = neem(hgt, seed=i + 3) if k == 'n' else coconut(hgt, seed=i + 5)
                t.location = (x, y, 0)
                self.sink(t)
        if hills:
            paper_hills(self)

    # ------------------------------------------------ the end: crane up + navy regrade + grid → cut to three.js table
    def end_on_table(self, t0, t1, cam_end=(-16.0, -38.0, 30.0), look_end=(3.0, 4.0, 0.0), fstop_end=11.0,
                     ring_max=420.0, lb_open=None, keep=()):
        """t0..t1: crane up and away; the ground ring-wipes to the navy table with grid + track, the town folds
        into the table, sky → navy, haze clears, sun → studio key, compositor grade → navy. Hold to the last frame."""
        f0, f1, fe = self.f(t0), self.f(t1), self.frames
        # camera: crane (add an end key; the opener's own keys run up to t0)
        if self.cam is not None:
            key_to(self.cam, 'location', Vector(cam_end), f0, f1)
            key_to(self.cam_look, 'location', Vector(look_end), f0, f1)
            key_to(self.cam_focus, 'location', Vector(look_end), f0, f1)
            key_to(self.cam.data.dof, 'aperture_fstop', fstop_end, f0, f1)
        # ground ring + grid
        tr0, tr1 = t0 + 0.25, t1 - 0.2
        if self.ground is not None:
            key_sock(self.ring_R.outputs[0], self.f(tr0), 0.0)
            key_sock(self.ring_R.outputs[0], self.f(tr1), ring_max)
            key_sock(self.grid_fac.outputs[0], self.f(tr0 + 0.3), 0.0)
            key_sock(self.grid_fac.outputs[0], self.f(tr1), 1.0)
        # town folds down into the table as the ring passes it
        for ob, d in self.sinkers:
            if ob in keep:
                continue
            u = min(1.0, d / ring_max)
            # invert R(t) = ring_max * smooth3(s)
            lo, hi = 0.0, 1.0
            for _ in range(30):
                mid = (lo + hi) / 2
                if smooth3(mid) < u: lo = mid
                else: hi = mid
            ts = tr0 + (tr1 - tr0) * lo - 0.15
            a, b = self.f(max(t0, ts)), self.f(max(t0, ts) + 0.55)
            key(ob, 'scale', a, Vector(ob.scale))
            key(ob, 'location', a, Vector(ob.location))
            key(ob, 'scale', b, Vector((ob.scale.x, ob.scale.y, 0.001)))
            key(ob, 'location', b, Vector((ob.location.x, ob.location.y, ob.location.z - 0.05 if ob.location.z < 1.0 else ob.location.z)))
            ob.hide_render = False
            ob.keyframe_insert('hide_render', frame=b - 1)
            ob.hide_render = True
            ob.keyframe_insert('hide_render', frame=b)
            ob.hide_render = False
        # sky → navy, sun disc off
        key_sock(self.world_navy.outputs[0], f0, 0.0)
        key_sock(self.world_navy.outputs[0], self.f(t0 + (t1 - t0) * 0.8), 1.0)
        key_to(self.disc_strength.outputs[0], 'default_value', 0.0, f0, self.f(t0 + (t1 - t0) * 0.5))
        key_to(self.world_bg.inputs['Strength'], 'default_value', 1.0, f0, f1)
        # haze clears (slower than the ring so the crane still reads through atmosphere)
        if self.haze is not None:
            key_to(self.haze.inputs['Density'], 'default_value', 0.0, f0, f1)
        if getattr(self, 'shaft', None) is not None:
            key_to(self.shaft, 'energy', 0.0, f0, self.f(t0 + (t1 - t0) * 0.5))
        # sun → palette B studio key (top-left, warm white)
        q1 = STUDIO_KEY.to_track_quat('Z', 'Y')
        if Quaternion(value_at(self.sun, 'rotation_quaternion', f0)).dot(q1) < 0:
            q1.negate()
        key_to(self.sun, 'rotation_quaternion', q1, f0, f1)
        key_to(self.sun.data, 'color', rgb('#FFF4E6'), f0, f1)
        key_to(self.sun.data, 'energy', 3.4, f0, f1)
        for owner, attr, v in self.end_fades:
            key_to(owner, attr, v, f0, self.f(t0 + (t1 - t0) * 0.6))
        for ob in self.hide_at_end:
            ob.hide_render = False
            ob.keyframe_insert('hide_render', frame=self.f(t0 + (t1 - t0) * 0.6) - 1)
            ob.hide_render = True
            ob.keyframe_insert('hide_render', frame=self.f(t0 + (t1 - t0) * 0.6))
            ob.hide_render = False
        # compositor grade
        self.compositor(f0, self.f(t0 + (t1 - t0) * 0.75), fe)
        # letterbox opens as the camera reaches the table
        lo_ = lb_open or (t1 - 1.4, t1)
        self.letterbox_keys = (self.f(lo_[0]), self.f(lo_[1]))

    # ------------------------------------------------ compositor: Glare (bloom) → grade toward navy
    def compositor(self, f0, fpk, fe):
        s = self.scene
        s.use_nodes = True
        nt = s.node_tree
        nt.nodes.clear()
        rl = nt.nodes.new('CompositorNodeRLayers')
        gl = nt.nodes.new('CompositorNodeGlare')
        try:
            gl.glare_type = 'BLOOM'
        except TypeError:
            gl.glare_type = 'FOG_GLOW'
        gl.quality = 'HIGH'
        gl.threshold = 0.9
        gl.size = 8
        gl.mix = -0.55          # −1 = image only, 0 = 50/50
        hs = nt.nodes.new('CompositorNodeHueSat')
        cb = nt.nodes.new('CompositorNodeColorBalance')
        cb.correction_method = 'LIFT_GAMMA_GAIN'
        mx = nt.nodes.new('CompositorNodeMixRGB')
        mx.blend_type = 'MIX'
        mx.inputs[2].default_value = rgba(P['navy'])
        comp = nt.nodes.new('CompositorNodeComposite')
        L = nt.links
        L.new(rl.outputs['Image'], gl.inputs['Image'])
        L.new(gl.outputs['Image'], hs.inputs['Image'])
        L.new(hs.outputs['Image'], cb.inputs['Image'])
        L.new(cb.outputs['Image'], mx.inputs[1])
        L.new(mx.outputs['Image'], comp.inputs['Image'])
        sat, lift, gain, navy = hs.inputs['Saturation'], cb, cb, mx.inputs['Fac']
        g = GRADE_END
        def at(fr, k):
            key_sock(sat, fr, 1.0 + (0.42 - 1.0) * k)
            cb.lift = (1.0 - 0.06 * k, 1.0 - 0.01 * k, 1.0 + 0.10 * k)
            cb.keyframe_insert('lift', frame=fr)
            cb.gain = (1.0 - 0.34 * k, 1.0 - 0.18 * k, 1.0 + 0.06 * k)
            cb.keyframe_insert('gain', frame=fr)
            key_sock(navy, fr, 0.38 * k)
        at(1, 0.0)
        at(f0, 0.0)
        at(fpk, 1.0)
        at(fe, g)
        self.comp = dict(glare=gl, hs=hs, cb=cb, mix=mx)

    # ------------------------------------------------ letterbox painted onto the saved PNG (compositor masks shrink the frame in 4.2)
    def _install_letterbox(self):
        if self.args.no_letterbox:
            return
        keys = self.letterbox_keys
        bar_full = LETTERBOX_PX
        col = tuple(c / 255 for c in LETTERBOX_RGB)

        def bar_at(fr):
            if not keys:
                return bar_full
            a, b = keys
            return int(round(bar_full * (1.0 - smooth3((fr - a) / max(1, b - a)))))

        def paint(scene, *_):
            import numpy as np
            fr = scene.frame_current
            path = scene.render.frame_path(frame=fr)
            if not os.path.exists(path):
                return
            img = bpy.data.images.load(path, check_existing=False)
            w, h = img.size
            bar = int(round(bar_at(fr) * h / 1080.0))
            if bar > 0:
                px = np.empty(w * h * 4, dtype=np.float32)
                img.pixels.foreach_get(px)
                px = px.reshape(h, w, 4)
                px[:bar, :, 0], px[:bar, :, 1], px[:bar, :, 2] = col
                px[h - bar:, :, 0], px[h - bar:, :, 1], px[h - bar:, :, 2] = col
                px[:, :, 3] = 1.0
                img.pixels.foreach_set(px.ravel())
                img.filepath_raw = path
                img.file_format = 'PNG'
                img.save()
            bpy.data.images.remove(img)

        for hnd in list(bpy.app.handlers.render_write):
            if getattr(hnd, '__name__', '') == 'bnb_letterbox':
                bpy.app.handlers.render_write.remove(hnd)
        paint.__name__ = 'bnb_letterbox'
        # render_write fires right after each frame file is written (render_post fires before the file exists)
        bpy.app.handlers.render_write.append(paint)

    # ------------------------------------------------ finish
    def finish(self):
        ease_all()
        s = self.scene
        out = self.args.out or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', self.name)
        os.makedirs(out, exist_ok=True)
        s.render.filepath = os.path.join(out, self.name + '_####')
        s.frame_set(1)
        self._install_letterbox()
        if self.args.save_blend:
            bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, self.name + '.blend'), check_existing=False)
        print('[bnb] %s ready: %d frames @ %d fps → %s' % (self.name, self.frames, FPS, s.render.filepath))


# ======================================================================== builders (all return one object, origin at base)
def house(w=9.0, d=9.0, floors=1, wash=0, tank=True, stair=False, lit=False, seed=1, name='house', detail=True):
    """Flat-roofed Karnataka house: plinth, washed walls, slab bands, parapet, sunshades over windows, a door,
    stair room + water tank on the roof, low compound wall with gate gap. Front faces −Y (rotate for other sides)."""
    R = random.Random(seed * 31 + 7)
    b = MB(name, bevel=0.035)
    wm, cm, mm = wash_mat(wash), M('concrete'), M('model')
    win = lit_window_mat() if lit else M('dark', rough=0.35)
    FH, PL, SL = 3.0, 0.45, 0.18
    b.box(-w / 2 - 0.2, w / 2 + 0.2, -d / 2 - 0.2, d / 2 + 0.2, 0, PL, cm)
    z = PL
    for f in range(floors):
        b.box(-w / 2, w / 2, -d / 2, d / 2, z, z + FH, wm)
        b.box(-w / 2 - 0.25, w / 2 + 0.25, -d / 2 - 0.25, d / 2 + 0.25, z + FH, z + FH + SL, cm)
        nw = 3 if w > 9 else 2
        for i in range(nw):
            cx = -w / 2 + (i + 0.5) * w / nw
            if f == 0 and i == 0 and detail:
                b.box(cx - 0.55, cx + 0.55, -d / 2 - 0.03, -d / 2 + 0.05, z, z + 2.15, M('timber'))
                b.box(cx - 0.8, cx + 0.8, -d / 2 - 0.65, -d / 2, z + 2.3, z + 2.38, mm)
                continue
            b.box(cx - 0.65, cx + 0.65, -d / 2 - 0.04, -d / 2 + 0.05, z + 0.9, z + 2.1, win)
            b.box(cx - 0.85, cx + 0.85, -d / 2 - 0.6, -d / 2, z + 2.25, z + 2.33, mm)       # sunshade (chajja)
            if detail:
                b.box(cx - 0.72, cx + 0.72, -d / 2 - 0.1, -d / 2, z + 0.84, z + 0.9, mm)     # sill
        if detail:
            b.box(w / 2 - 0.05, w / 2 + 0.04, -0.7, 0.7, z + 0.9, z + 2.1, win)
            b.box(w / 2, w / 2 + 0.55, -0.9, 0.9, z + 2.25, z + 2.33, mm)
        z += FH + SL
    pt, ph = 0.15, 0.9
    for (x0, x1, y0, y1) in ((-w / 2 - 0.25, w / 2 + 0.25, -d / 2 - 0.25, -d / 2 - 0.25 + pt), (-w / 2 - 0.25, w / 2 + 0.25, d / 2 + 0.25 - pt, d / 2 + 0.25),
                             (-w / 2 - 0.25, -w / 2 - 0.25 + pt, -d / 2 - 0.25, d / 2 + 0.25), (w / 2 + 0.25 - pt, w / 2 + 0.25, -d / 2 - 0.25, d / 2 + 0.25)):
        b.box(x0, x1, y0, y1, z, z + ph, mm)
    if stair:
        b.box(-w / 2 + 0.3, -w / 2 + 3.0, d / 2 - 3.4, d / 2 - 0.3, z, z + 2.5, wm)
        b.box(-w / 2 + 0.15, -w / 2 + 3.15, d / 2 - 3.55, d / 2 - 0.15, z + 2.5, z + 2.62, cm)
    if tank:
        tz = z + (2.62 if stair else 0.0)
        tx, ty = (-w / 2 + 1.6, d / 2 - 1.8) if stair else (w / 2 - 1.3, d / 2 - 1.4)
        if not stair:
            b.box(tx - 0.8, tx + 0.8, ty - 0.8, ty + 0.8, tz, tz + 0.35, cm)
            tz += 0.35
        b.cyl(tx, ty, tz, 0.62, 1.1, M('tank'), seg=16)
        b.cyl(tx, ty, tz + 1.1, 0.3, 0.12, M('tank'), seg=12)
    if detail:
        cz = -d / 2 - 2.2
        b.box(-w / 2 - 0.3, -w / 2 + 1.6, cz - 0.1, cz + 0.1, 0, 1.1, mm)
        b.box(-w / 2 + 3.3, w / 2 + 0.3, cz - 0.1, cz + 0.1, 0, 1.1, mm)
    return b.done()


def wash_mat(i):
    return wash(i)


def neem(h=6.0, seed=1, name='neem'):
    """Faceted low-poly neem: tapered trunk, a few branch stubs, 4–6 jittered icosphere crowns."""
    R = random.Random(seed * 17 + 1)
    b = MB(name)
    tk = M('timber', rough=0.9)
    b.cyl(0, 0, 0, 0.22 * h / 6, h * 0.45, tk, seg=7, r2=0.14 * h / 6)
    for k in range(R.randint(4, 6)):
        a = R.uniform(0, 2 * math.pi)
        rr = h * R.uniform(0.12, 0.26)
        c = Vector((math.cos(a) * rr, math.sin(a) * rr, h * R.uniform(0.55, 0.78)))
        b.seg_between((0, 0, h * 0.4), c, 0.07 * h / 6, tk, seg=5)
        b.ico(c, h * R.uniform(0.2, 0.28), M('tree') if k % 2 else M('treeWarm'), sub=1, scale=(1, 1, 0.78), jitter=0.12, seed=seed * 10 + k)
    b.ico((0, 0, h * 0.82), h * 0.26, M('tree'), sub=1, scale=(1, 1, 0.8), jitter=0.12, seed=seed)
    return b.done()


def coconut(h=9.0, seed=1, name='coconut'):
    """Coconut palm: curved segmented trunk, drooping faceted fronds, a cluster of nuts."""
    R = random.Random(seed * 7 + 3)
    b = MB(name)
    tk = M('timber', rough=0.9)
    lx, ly = R.uniform(-0.25, 0.25), R.uniform(-0.2, 0.2)
    n = 7
    p = Vector((0, 0, 0))
    for i in range(n):
        u = (i + 1) / n
        q = Vector((lx * h * u * u, ly * h * u * u, h * u))
        b.seg_between(p, q, 0.2 - 0.06 * u, tk, seg=6, r2=0.2 - 0.06 * (u + 1 / n))
        b.ico(q, 0.2 - 0.06 * u, tk, sub=1, scale=(1, 1, 0.35))
        p = q
    for k in range(10):
        a = k / 10 * 2 * math.pi + R.uniform(-0.2, 0.2)
        droop = R.uniform(1.75, 2.2)
        rot = Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(droop, 4, 'Y')
        b.cone(p + Vector((0, 0, -0.1)), 0.45, 3.6, M('tree') if k % 2 else M('treeWarm'), seg=4, rot=rot, scale=(1, 0.22, 1))
    for k in range(4):
        a = k * math.pi / 2
        b.ico(p + Vector((math.cos(a) * 0.25, math.sin(a) * 0.25, -0.35)), 0.2, M('treeWarm'), sub=1)
    return b.done()


def pole(xy, name='pole'):
    b = MB(name, bevel=0.02)
    c = M('concrete')
    b.box(-0.13, 0.13, -0.13, 0.13, 0, 9.0, c)
    b.box(-0.08, 0.08, -1.1, 1.1, 8.3, 8.48, c)
    for y in (-0.95, 0.0, 0.95):
        b.cyl(0, y, 8.48, 0.05, 0.18, M('model'), seg=8)
    return b.done(loc=(xy[0], xy[1], 0))


def wires(points, height=8.62, offsets=(-0.95, 0.0, 0.95), sag=0.9, name='wires'):
    """Sagging wires between poles (curve objects with a round bevel), three conductors."""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = 0.018
    cu.bevel_resolution = 1
    for i in range(len(points) - 1):
        (x0, y0), (x1, y1) = points[i], points[i + 1]
        for dy in offsets:
            sp = cu.splines.new('POLY')
            n = 14
            sp.points.add(n - 1)
            for k in range(n):
                u = k / (n - 1)
                x, y = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + dy
                z = height - sag * 4 * u * (1 - u)
                sp.points[k].co = (x, y, z, 1)
    ob = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(ob)
    cu.materials.append(M('wire'))
    return ob


def road(shot, y0=-10.4, y1=-6.6, length=900.0):
    b = MB('road')
    b.box(-length / 2, length / 2, y0, y1, 0, 0.04, M('road', rough=0.95))
    b.box(-length / 2, length / 2, y1, y1 + 0.35, 0, 0.07, M('roadEdge', rough=0.95))
    b.box(-length / 2, length / 2, y0 - 0.35, y0, 0, 0.07, M('roadEdge', rough=0.95))
    yc = (y0 + y1) / 2
    x = -length / 2
    while x < length / 2:                    # dashed centre line (paint, not text)
        b.box(x, x + 1.6, yc - 0.06, yc + 0.06, 0.04, 0.045, M('chalk'))
        x += 4.0
    ob = b.done()
    shot.sink(ob, pad=12)
    return ob


def paper_hills(shot, layers=((120, 260, 6.5, '#6E6470'), (170, 360, 9.5, '#857788'), (240, 480, 13.0, '#9C8C98'), (330, 640, 17.0, '#B29C9E')), seed=70):
    """Layered cut-paper hills (Deccan mesa tops) standing on the horizon, lighter with depth. Facing −Y."""
    out = []
    for i, (dist, width, height, col) in enumerate(layers):
        R = random.Random(seed + i * 5)
        pts = [(-width / 2, -1.0)]
        x = -width / 2
        while x < width / 2:
            x += width * R.uniform(0.03, 0.08)
            flat = R.random() < 0.65
            hz = height * (R.uniform(0.82, 1.0) if flat else R.uniform(0.45, 0.7))
            pts.append((min(x, width / 2) - width * 0.012, hz))
            pts.append((min(x, width / 2), hz))
        pts.append((width / 2, -1.0))
        b = MB('hill%d' % i, bevel=0.25, seg=1)
        b.prism_xz(pts, 0.0, 1.2, mat('bnb_hill%d' % i, col, rough=0.95))
        ob = b.done(loc=(R.uniform(-30, 30), dist, 0))
        shot.sink(ob, pad=25)
        out.append(ob)
    return out


def popup_marker(name, xy, color_mat=None, flag_mat=None, h=1.0):
    """Peg + folded paper tent flag. Origin at the base so it can pop up (rotate X from −90° to 0)."""
    b = MB(name, bevel=0.006)
    pm = color_mat or orange_mat()
    b.box(-0.04, 0.04, -0.04, 0.04, 0, h, pm)
    fm = flag_mat or M('paper', rough=0.9)
    for s in (-1, 1):                      # two cards leaning together = a folded paper tent
        T = Matrix.Translation((0, s * 0.035, h + 0.045)) @ Matrix.Rotation(s * 0.42, 4, 'X')
        r = bmesh.ops.create_cube(b.bm, size=1.0, matrix=T @ Matrix.Diagonal((0.22, 0.01, 0.14, 1)))
        b._tag(r['verts'], fm)
    return b.done(loc=(xy[0], xy[1], 0))


def pop_up(shot, ob, t, axis=0, flat=-90.0, dur=0.6):
    """Paper pop-up: lying flat → stands with a small settle (no cartoon bounce)."""
    rot = list(ob.rotation_euler)
    a, b, c = shot.f(t), shot.f(t + dur * 0.75), shot.f(t + dur)
    if a > 1:
        r0 = rot[:]; r0[axis] = rot[axis] + math.radians(flat); key(ob, 'rotation_euler', 1, Euler(r0))
    r0 = rot[:]; r0[axis] = rot[axis] + math.radians(flat); key(ob, 'rotation_euler', a, Euler(r0))
    r1 = rot[:]; r1[axis] = rot[axis] + math.radians(-4.0 if flat > 0 else 4.0); key(ob, 'rotation_euler', b, Euler(r1))
    key(ob, 'rotation_euler', c, Euler(rot))


def string_line(name, p, q, z=0.3, r=0.008, m=None):
    b = MB(name)
    b.seg_between((p[0], p[1], z), (q[0], q[1], z), r, m or M('chalk'), seg=5)
    return b.done()


def surveyor(name='surveyor', with_staff=True):
    """Tripod + level instrument + a banded staff (bands only, no numbers)."""
    b = MB(name, bevel=0.008)
    leg, head = mat('bnb_alu', '#C9CCD1', rough=0.4, metal=0.6), M('model')
    top = Vector((0, 0, 1.35))
    for k in range(3):
        a = k * 2 * math.pi / 3 + 0.3
        b.seg_between(top, (math.cos(a) * 0.55, math.sin(a) * 0.55, 0), 0.022, leg, seg=6)
    b.cyl(0, 0, 1.33, 0.09, 0.06, M('dark'), seg=12)
    b.box(-0.09, 0.09, -0.13, 0.13, 1.39, 1.55, head)
    b.cyl(0, -0.16, 1.48, 0.045, 0.36, head, seg=10, rot=Matrix.Rotation(math.pi / 2, 4, 'X'))
    b.cyl(0, 0.0, 1.55, 0.03, 0.04, M('dark'), seg=8)
    if with_staff:
        sx, sy = 1.6, 3.4
        for i in range(8):
            mm = M('chalk') if i % 2 == 0 else mat('bnb_staffband', '#3A4458', rough=0.6)
            b.box(sx - 0.035, sx + 0.035, sy - 0.015, sy + 0.015, i * 0.3, (i + 1) * 0.3, mm)
    return b.done()


def block_stack(name, kind='brick', nx=4, ny=3, nz=6, unit=None, gap=0.012):
    """Stack of bricks (0.23×0.11×0.075) or AAC blocks (0.6×0.2×0.2) in alternating courses."""
    if unit is None:
        unit = (0.23, 0.11, 0.075) if kind == 'brick' else (0.6, 0.2, 0.2)
    m = M('brick') if kind == 'brick' else M('aac')
    b = MB(name, bevel=0.008 if kind == 'brick' else 0.012)
    ux, uy, uz = unit
    for k in range(nz):
        swap = k % 2 == 1
        cx, cy = (ny, nx) if swap else (nx, ny)
        sx, sy = (uy, ux) if swap else (ux, uy)
        W, D = nx * (ux + gap), ny * (uy + gap)
        for i in range(int(round(W / (sx + gap)))):
            for j in range(int(round(D / (sy + gap)))):
                x0 = -W / 2 + i * (sx + gap)
                y0 = -D / 2 + j * (sy + gap)
                b.box(x0, x0 + sx, y0, y0 + sy, k * (uz + gap), k * (uz + gap) + uz, m)
    return b.done()


def sand_cone(name='sand', r=1.4, h=0.9, seed=3, m=None):
    b = MB(name)
    v = b.cone((0, 0, 0), r, h, m or M('sand', rough=1.0), seg=9)
    R = random.Random(seed)
    for vv in v:
        if vv.co.z > 0.01:
            vv.co.z *= R.uniform(0.85, 1.05)
        else:
            vv.co.x *= R.uniform(0.9, 1.1); vv.co.y *= R.uniform(0.9, 1.1)
    return b.done()


def soil_heap(name='heap', r=1.8, h=1.0, seed=4):
    b = MB(name)
    b.ico((0, 0, 0), r, mat('bnb_dug', '#7A5230', rough=1.0), sub=1, scale=(1.0, 0.8, h / r), jitter=0.18, seed=seed)
    return b.done()


def track_decal(name='track', x0=-6.0, x1=60.0, y=0.0, z=0.004):
    """Mesh version of the printed build-line track (the ground shader also prints it on the table)."""
    b = MB(name)
    c = M('chalk')
    for s in (-1, 1):
        b.box(x0, x1, y + s * 0.84 - 0.03, y + s * 0.84 + 0.03, 0, z, c)
    x = x0
    while x <= x1:
        b.box(x - 0.025, x + 0.025, y - 1.2, y + 1.2, 0, z, c)
        x += 6.4
    return b.done()


def plot_pegs(shot, size=(12.2, 9.1), color_mat=None, up_times=None, strings=True, z=0.35, name='peg'):
    """Corner pegs (orange, truly emissive) + chalk strings around the plot."""
    sx, sy = size[0] / 2, size[1] / 2
    corners = [(-sx, -sy), (sx, -sy), (sx, sy), (-sx, sy)]
    obs = []
    for i, c in enumerate(corners):
        o = popup_marker('%s%d' % (name, i), c, color_mat=color_mat, h=0.55)
        if up_times:
            pop_up(shot, o, up_times[i])
        obs.append(o)
    if strings:
        for i in range(4):
            obs.append(string_line('%s_str%d' % (name, i), corners[i], corners[(i + 1) % 4], z=z))
    return obs


def cloud(name, seed=1, size=30.0, m=None):
    """Faceted paper-grey monsoon cloud: a flat-bottomed cluster of icospheres."""
    R = random.Random(seed)
    b = MB(name)
    mm = m or mat('bnb_cloud', '#8E97A4', rough=1.0)
    mt = mat('bnb_cloudtop', '#B6BEC8', rough=1.0)
    for k in range(9):
        c = (R.uniform(-0.5, 0.5) * size, R.uniform(-0.25, 0.25) * size, R.uniform(0.0, 0.18) * size)
        b.ico(c, size * R.uniform(0.18, 0.3), mt if k % 3 == 0 else mm, sub=1, scale=(1.3, 1.0, 0.55), jitter=0.12, seed=seed * 9 + k)
    b.box(-size * 0.62, size * 0.62, -size * 0.3, size * 0.3, -size * 0.12, -size * 0.02, mm)
    return b.done(shadow=True)


def rain(shot, area=(70, 60), height=24.0, n=2600, period_s=2.4, center=(0, 0), slant=0.12, alpha=0.35, t_in=None):
    """Deterministic rain: a mesh of thin streaks, two tiles high, falling one tile per period on a cycled linear
    curve (frame-exact for chunked renders). Fades in by keying the material alpha."""
    m = mat('bnb_rain', '#D8E2EE', rough=0.3, alpha=alpha, emit='#C9D6E6', strength=0.15)
    b = MB('rain')
    R = random.Random(11)
    for tile in (0, 1):
        for i in range(n):
            x = center[0] + R.uniform(-area[0] / 2, area[0] / 2)
            y = center[1] + R.uniform(-area[1] / 2, area[1] / 2)
            z = tile * height + R.uniform(0, height)
            b.seg_between((x, y, z), (x - slant * 0.9, y, z + 0.9), 0.009, m, seg=3)
    ob = b.done(shadow=False)
    P0, P1 = 1, 1 + int(period_s * FPS)
    key(ob, 'location', P0, Vector((0, 0, 0)))
    key(ob, 'location', P1, Vector((slant * height / 0.6 * 0.0, 0, -height)))
    mark_linear(ob, 'location', cycles=True)
    a_sock = m.node_tree.nodes['Principled BSDF'].inputs['Alpha']
    if t_in:
        key_sock(a_sock, shot.f(t_in[0]), 0.0)
        key_sock(a_sock, shot.f(t_in[1]), alpha)
    shot.end_fades.append((a_sock, 'default_value', 0.0))
    return ob


def hero_house(stage='finished', name='hero', lit=False, paint_mat=None, gate=True):
    """The plot's house, G+1 on a 10 × 7.4 m footprint, at the plot centre, front to −Y.
    stage: 'frame' (columns + slab + props) · 'shell' (brick walls G + slab + half first-floor walls, openings)
           · 'plaster' (two floors plastered) · 'finished' (painted, sunshades, windows, door, gate)."""
    W2, D2 = 5.0, 3.7
    PL, FH, SL = 0.6, 3.0, 0.15
    cols = [(x, y) for x in (-W2, 0.0, W2) for y in (-D2, 0.0, D2)]
    concrete, brick = M('concrete'), M('brick')
    parts = {}
    b = MB(name + '_' + stage, bevel=0.025)
    b.box(-W2 - 0.25, W2 + 0.25, -D2 - 0.25, D2 + 0.25, 0, PL, concrete)                      # plinth
    z1 = PL + FH
    # openings on the front (−Y) wall: door left, two windows; sides one window each
    front_ops = [(-3.9, -2.8, 0.0, 2.2), (-1.2, 0.4, 0.9, 2.1), (1.8, 3.6, 0.9, 2.1)]
    side_ops = [(-0.9, 0.9, 0.9, 2.1)]
    back_ops = [(-2.5, -1.3, 1.2, 2.1), (1.5, 3.0, 0.9, 2.1)]
    if stage == 'frame':
        for x, y in cols:
            b.box(x - 0.15, x + 0.15, y - 0.15, y + 0.15, PL, z1, concrete)
            for dx in (-0.09, 0.09):                                                           # starter bars above slab
                for dy in (-0.09, 0.09):
                    b.box(x + dx - 0.008, x + dx + 0.008, y + dy - 0.008, y + dy + 0.008, z1 + SL, z1 + SL + 0.9, M('steel'))
        b.box(-W2 - 0.2, W2 + 0.2, -D2 - 0.2, D2 + 0.2, z1, z1 + SL, concrete)                 # slab
        b.box(-W2 - 0.25, W2 + 0.25, -D2 - 0.25, D2 + 0.25, z1 - 0.03, z1, mat('bnb_ply', '#C9A26B', rough=0.8))  # shuttering ply
        R = random.Random(5)
        for i in range(9):                                                                     # props under the slab
            for j in range(5):
                x = -W2 + 0.6 + i * (2 * W2 - 1.2) / 8 + R.uniform(-0.1, 0.1)
                y = -D2 + 0.6 + j * (2 * D2 - 1.2) / 4 + R.uniform(-0.1, 0.1)
                if any(abs(x - cx) < 0.4 and abs(y - cy) < 0.4 for cx, cy in cols):
                    continue
                b.cyl(x, y, PL, 0.035, FH - 0.03, M('timber'), seg=6)
        parts['house'] = b.done()
        return parts
    wall_m = brick if stage == 'shell' else (M('plaster') if stage == 'plaster' else (paint_mat or wash(1)))
    sill = None if stage == 'shell' else M('model')
    # z-offset openings: the wall() helper takes absolute z for openings
    def zo(ops, z0):
        return [(a, c, z0 + zb, z0 + zt) for a, c, zb, zt in ops]
    front_ops_g, back_ops_g, side_ops_g = zo(front_ops, PL), zo(back_ops, PL), zo(side_ops, PL)
    front_ops_f = zo([(-3.6, -2.0, 0.9, 2.1)] + front_ops[1:], z1 + SL)
    back_ops_f, side_ops_f = zo(back_ops, z1 + SL), zo(side_ops, z1 + SL)
    def walls(z0, top, wm, fo, bo, so):
        b.wall('x', -W2, W2, -D2 - 0.115, -D2 + 0.115, z0, top, wm, fo, sill)
        b.wall('x', -W2, W2, D2 - 0.115, D2 + 0.115, z0, top, wm, bo, sill)
        b.wall('y', -D2 + 0.115, D2 - 0.115, -W2 - 0.115, -W2 + 0.115, z0, top, wm, so, sill)
        b.wall('y', -D2 + 0.115, D2 - 0.115, W2 - 0.115, W2 + 0.115, z0, top, wm, so, sill)
    walls(PL, z1, wall_m, front_ops_g, back_ops_g, side_ops_g)
    for x, y in cols:                                                                          # RCC columns read in the shell
        if stage == 'shell':
            b.box(x - 0.16, x + 0.16, y - 0.16, y + 0.16, PL, z1, concrete)
    b.box(-W2 - 0.3, W2 + 0.3, -D2 - 0.3, D2 + 0.3, z1, z1 + SL, concrete if stage == 'shell' else M('model'))
    z2 = z1 + SL + FH
    if stage == 'shell':
        walls(z1 + SL, z1 + SL + 1.4, brick, [], [], [])
        for x, y in cols:
            b.box(x - 0.16, x + 0.16, y - 0.16, y + 0.16, z1 + SL, z1 + SL + 1.9, concrete)
            for dx in (-0.09, 0.09):
                b.box(x + dx - 0.008, x + dx + 0.008, y - 0.008, y + 0.008, z1 + SL + 1.9, z1 + SL + 2.6, M('steel'))
        # lintels + window frames as concrete bands over the openings
        for a, c, zb, zt in front_ops_g:
            b.box(a - 0.15, c + 0.15, -D2 - 0.13, -D2 + 0.13, zt, zt + 0.15, concrete)
        parts['house'] = b.done()
        return parts
    walls(z1 + SL, z2, wall_m, front_ops_f, back_ops_f, side_ops_f)
    b.box(-W2 - 0.3, W2 + 0.3, -D2 - 0.3, D2 + 0.3, z2, z2 + SL, M('model'))
    for (x0, x1, y0, y1) in ((-W2 - 0.3, W2 + 0.3, -D2 - 0.3, -D2 - 0.15), (-W2 - 0.3, W2 + 0.3, D2 + 0.15, D2 + 0.3),
                             (-W2 - 0.3, -W2 - 0.15, -D2 - 0.3, D2 + 0.3), (W2 + 0.15, W2 + 0.3, -D2 - 0.3, D2 + 0.3)):
        b.box(x0, x1, y0, y1, z2 + SL, z2 + SL + 0.9, M('model'))                               # parapet
    b.box(-W2 + 0.4, -W2 + 3.2, D2 - 3.0, D2 - 0.4, z2 + SL, z2 + SL + 2.5, wall_m)            # stair room
    b.box(-W2 + 0.25, -W2 + 3.35, D2 - 3.15, D2 - 0.25, z2 + SL + 2.5, z2 + SL + 2.62, M('model'))
    b.cyl(-W2 + 1.8, D2 - 1.7, z2 + SL + 2.62, 0.6, 1.1, M('tank'), seg=16)
    for ops in (front_ops_g, front_ops_f):                                                     # sunshades
        for a, c, zb, zt in ops:
            b.box(a - 0.25, c + 0.25, -D2 - 0.75, -D2 - 0.11, zt + 0.12, zt + 0.2, M('model'))
    if stage == 'finished':
        b.box(-W2 - 0.26, W2 + 0.26, -D2 - 0.26, D2 + 0.26, PL, PL + 0.35, M('brick'))         # clay plinth band
        win = lit_window_mat() if lit else M('dark', rough=0.35)
        for ops, wall_y in ((front_ops_g, -D2 - 0.06), (front_ops_f, -D2 - 0.06)):
            for a, c, zb, zt in ops:
                if zb - PL < 0.1:           # the door
                    b.box(a, c, wall_y, wall_y + 0.08, zb, zt, M('timber'))
                else:
                    b.box(a, c, wall_y + 0.02, wall_y + 0.1, zb, zt, win)
                    b.box((a + c) / 2 - 0.025, (a + c) / 2 + 0.025, wall_y - 0.01, wall_y + 0.02, zb, zt, M('model'))
        for ops, x_ in ((side_ops_g, W2 + 0.06), (side_ops_f, W2 + 0.06)):
            for a, c, zb, zt in ops:
                b.box(x_ - 0.1, x_ - 0.02, a, c, zb, zt, win)
        if gate:
            cz = -4.55 + 0.15                                                                  # compound wall on the plot line
            b.box(-6.1, -2.0, cz - 0.1, cz + 0.1, 0, 1.2, M('model'))
            b.box(1.4, 6.1, cz - 0.1, cz + 0.1, 0, 1.2, M('model'))
            b.box(-2.3, -2.0, cz - 0.15, cz + 0.15, 0, 1.5, M('model'))
            b.box(1.4, 1.7, cz - 0.15, cz + 0.15, 0, 1.5, M('model'))
    parts['house'] = b.done()
    return parts


def teal_gate(name='gate', open_deg=55.0):
    """Two teal gate leaves (frame + vertical bars) hinged on the gate posts of hero_house(gate=True), swung inward."""
    out = []
    teal = mat('bnb_teal', P['teal'], rough=0.45, metal=0.3)
    for s, hx in ((-1, -2.0), (1, 1.4)):
        b = MB('%s%d' % (name, s), bevel=0.006)
        L = 1.7 * -s
        x0, x1 = (0, L) if L > 0 else (L, 0)
        for zz in (0.1, 1.15):
            b.box(x0, x1, -0.025, 0.025, zz, zz + 0.05, teal)
        for k in range(8):
            xx = x0 + (k + 0.5) * (x1 - x0) / 8
            b.box(xx - 0.015, xx + 0.015, -0.015, 0.015, 0.1, 1.2, teal)
        b.box(x0, x0 + 0.05, -0.025, 0.025, 0.1, 1.2, teal)
        b.box(x1 - 0.05, x1, -0.025, 0.025, 0.1, 1.2, teal)
        ob = b.done(loc=(hx, -4.4, 0), rotz=-math.radians(open_deg) * s)
        out.append(ob)
    return out
