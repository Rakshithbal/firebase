# BNB M01 · cinema-grade Blender core (Blender 4.2 LTS).
# Default engine: Cycles (GPU: OptiX, CUDA fallback; adaptive sampling + OIDN/OptiX denoise), EEVEE Next kept as a fallback
# (--engine eevee). Realism leads: Poly Haven / ambientCG CC0 HDRIs, PBR textures and models; the sun is measured from the HDRI
# (direction, colour and irradiance) so sky and sun agree physically; exposure is metered from the HDRI like a camera; dusty
# Karnataka haze comes from a compositor mist/fog pass (cheap, noise-free); AgX; real focal lengths / f-stops; lens imperfections
# (CA, vignette, bloom) in the compositor; film grain + 2.39:1 bars after save; every opener ends on the exact navy table.
# VRAM (RTX 3050 Ti Laptop, 4 GB): a per-shot texture pass ray-casts the camera view and picks 1k/2k/4k/8k per texture set under
# a budget (8k only for hero surfaces that fill the frame), far houses are instanced, far objects are culled, HDRI is half-float.
import bpy, bmesh, math, os, sys, random, time, re, json, shutil, subprocess
import numpy as np
from mathutils import Vector, Matrix, Euler

T_START = time.time()
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
BNB = os.path.abspath(os.path.join(HERE, '..', '..'))
ASSETS = os.path.join(BNB, 'assets')
ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
def arg(name, default=None, cast=str):
    return cast(ARGS[ARGS.index(name) + 1]) if name in ARGS else default
def flag(name): return name in ARGS

ENGINE = arg('--engine', 'cycles').lower()
if ENGINE not in ('cycles', 'eevee'): ENGINE = 'cycles'
CYCLES = ENGINE == 'cycles'
BUILD_ONLY = flag('--build-only')
HAZE_MODE = arg('--haze', 'mist')            # mist (compositor fog, default) | volume (cheap homogeneous box) | off
HAZE_K = arg('--haze-k', 1.4, float)         # Karnataka dust: multiplies each preset's haze density
EV_BIAS = arg('--ev-bias', -0.3, float)      # exposure trim on top of the HDRI meter (stops)
INT_EV = arg('--interior-ev', 4.0, float)    # interiors: extra stops over the outdoor meter (daylight factor ~3-6 %)
TEX_BUDGET_MB = arg('--texbudget', 1400.0, float)
HERO_COVER = 0.25                            # a texture set must fill >= 25 % of the frame to earn 8k
EXT_SAMPLES, INT_SAMPLES = 256, 384
FPS = 30
NAVY, NAVY2, GRIDC, ORANGE = '#0E2440', '#0B1D35', '#8FB3DA', '#EF4B06'
CACHE = os.path.join(PROJ, 'cache')
TEXCACHE = os.path.join(CACHE, 'tex')
HDRCACHE = os.path.join(CACHE, 'hdri')
WARN = []
def warn(msg):
    print('BNB WARN', msg); WARN.append(msg)

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return c
def lin(h, a=1.0):
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(v) for v in srgb(h)) + (a,)
def mix(a, b, t):
    if isinstance(a, (int, float)): return a + (b - a) * t
    return tuple(x + (y - x) * t for x, y in zip(a, b))
def smooth(a, b, x):
    if x <= a: return 0.0
    if x >= b: return 1.0
    t = (x - a) / (b - a); return t * t * (3 - 2 * t)
def ease(x): return smooth(0.0, 1.0, x)

R = random.Random(11)

# ======================================================================= scene reset
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.context.scene

scene = reset()
JITTER = flag('--jitter')
if not CYCLES:
    _TEXLIM = arg('--texlim', '1024')
    try:
        bpy.context.preferences.system.gl_texture_limit = 'CLAMP_' + _TEXLIM if _TEXLIM != 'off' else 'CLAMP_OFF'
    except Exception as e: print('prefs', e)
COLL = scene.collection
LIB = bpy.data.collections.new('LIB'); COLL.children.link(LIB)
LIB.hide_render = True; LIB.hide_viewport = True

def S(obj, k, v):
    try: setattr(obj, k, v)
    except Exception as e: print('skip', k, e)

# ======================================================================= render
def setup_render(nframes, samples=None, res=100):
    sc = scene
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1920, 1080, res
    sc.render.fps = FPS; sc.frame_start, sc.frame_end = 1, nframes
    sc.render.film_transparent = False
    vs = sc.view_settings; vs.view_transform = 'AgX'
    for lk in ('AgX - Medium High Contrast', 'AgX - Base Contrast', 'None'):
        try: vs.look = lk; break
        except Exception: pass
    vs.exposure = 0.0; vs.gamma = 1.0
    sc.render.use_overwrite = False      # chunks can be re-run: finished frames are skipped
    im = sc.render.image_settings; im.file_format = 'PNG'; im.color_mode = 'RGB'; im.color_depth = '8'; im.compression = 15
    if CYCLES: setup_cycles(samples)
    else: setup_eevee(samples or 12)

def setup_eevee(samples):
    sc = scene
    sc.render.engine = 'BLENDER_EEVEE_NEXT'
    S(sc.render, 'filter_size', 1.2)
    ee = sc.eevee
    S(ee, 'taa_render_samples', samples)
    S(ee, 'use_shadows', True); S(ee, 'shadow_ray_count', 2); S(ee, 'shadow_step_count', 8)
    S(ee, 'shadow_resolution_scale', 1.0)
    S(ee, 'use_raytracing', True); S(ee, 'ray_tracing_method', 'SCREEN')
    try:
        o = ee.ray_tracing_options; o.resolution_scale = '2'; o.use_denoise = True
        o.denoise_spatial = True; o.denoise_temporal = True; o.denoise_bilateral = True
        S(o, 'screen_trace_quality', 0.6); S(o, 'screen_trace_thickness', 0.4)
    except Exception as e: print('rt', e)
    S(ee, 'fast_gi_method', 'GLOBAL_ILLUMINATION'); S(ee, 'fast_gi_resolution', '2')
    S(ee, 'fast_gi_step_count', 8); S(ee, 'fast_gi_distance', 6.0); S(ee, 'use_fast_gi', True)
    S(ee, 'horizon_quality', 0.6)
    S(ee, 'volumetric_tile_size', '8'); S(ee, 'volumetric_samples', 48); S(ee, 'volumetric_start', 0.5)
    S(ee, 'volumetric_end', 320.0); S(ee, 'use_volumetric_shadows', True); S(ee, 'volumetric_shadow_samples', 24)
    S(ee, 'volumetric_ray_depth', 8); S(ee, 'volumetric_light_clamp', 0.0)
    S(ee, 'use_bokeh_jittered', True); S(ee, 'bokeh_max_size', 80); S(ee, 'bokeh_overblur', 4)
    S(ee, 'gi_irradiance_pool_size', '256')

def setup_cycles(samples=None):
    """Cycles tuned for an RTX 3050 Ti Laptop (4 GB): adaptive sampling, denoise with albedo+normal, clamps, no caustics,
    persistent data, auto tiles, motion blur, simplify/culling. The GPU itself is only enabled by set_gpu() at render time."""
    sc = scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
    S(cy, 'device', 'CPU')                       # build / validate on the CPU; set_gpu() switches for real renders
    S(cy, 'feature_set', 'SUPPORTED')
    S(cy, 'use_adaptive_sampling', True); S(cy, 'adaptive_threshold', arg('--noise', 0.01, float))
    S(cy, 'samples', samples or EXT_SAMPLES); S(cy, 'adaptive_min_samples', 0); S(cy, 'time_limit', 0.0)
    S(cy, 'use_denoising', True)
    den = arg('--denoiser', 'oidn')
    S(cy, 'denoiser', 'OPTIX' if den == 'optix' else 'OPENIMAGEDENOISE')
    S(cy, 'denoising_input_passes', 'RGB_ALBEDO_NORMAL'); S(cy, 'denoising_prefilter', 'ACCURATE')
    S(cy, 'denoising_quality', 'HIGH'); S(cy, 'denoising_use_gpu', den == 'oidn-gpu')   # OIDN on the CPU: 0 MB VRAM, ~3 s
    S(cy, 'use_preview_denoising', False)
    S(cy, 'max_bounces', 8); S(cy, 'diffuse_bounces', 3); S(cy, 'glossy_bounces', 3); S(cy, 'transmission_bounces', 6)
    S(cy, 'volume_bounces', 0); S(cy, 'transparent_max_bounces', 12)
    S(cy, 'sample_clamp_direct', 0.0); S(cy, 'sample_clamp_indirect', 10.0)   # rescaled to the metered exposure in finish()
    S(cy, 'blur_glossy', 1.0); S(cy, 'caustics_reflective', False); S(cy, 'caustics_refractive', False)
    S(cy, 'use_light_tree', True); S(cy, 'light_sampling_threshold', 0.01)
    S(cy, 'use_auto_tile', True); S(cy, 'tile_size', arg('--tile', 2048, int))
    S(cy, 'pixel_filter_type', 'BLACKMAN_HARRIS'); S(cy, 'filter_width', 1.5)
    S(cy, 'seed', 0); S(cy, 'use_animated_seed', True)
    S(cy, 'motion_blur_position', 'CENTER'); S(cy, 'rolling_shutter_type', 'NONE')
    sc.render.use_persistent_data = True
    sc.render.use_motion_blur = not flag('--nomb'); sc.render.motion_blur_shutter = 0.5   # 180-degree shutter
    sc.render.use_simplify = True; S(sc.render, 'simplify_subdivision_render', 6)
    S(cy, 'texture_limit_render', arg('--texlimit', 'OFF'))   # off: the texture pass picks every file's resolution itself
                                                               # (a global 4096 cap would also halve the 8k camera sky)
    S(cy, 'use_camera_cull', True); S(cy, 'camera_cull_margin', 0.15)
    S(cy, 'use_distance_cull', True); S(cy, 'distance_cull_margin', 60.0)   # culled only if outside the frustum AND > 60 m
    S(cy, 'dicing_rate', 1.5); S(cy, 'offscreen_dicing_scale', 8.0); S(cy, 'max_subdivisions', 8)
    vl = sc.view_layers[0]; vl.use_pass_mist = True

def set_gpu():
    """render time only: OptiX, else CUDA, else CPU (never called by --build-only)."""
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
    except Exception as e:
        warn('no cycles prefs %s' % e); return 'CPU'
    for dt in ('OPTIX', 'CUDA'):
        try:
            prefs.compute_device_type = dt
            try: prefs.refresh_devices()
            except Exception: prefs.get_devices()
            devs = [d for d in prefs.devices if d.type == dt]
        except Exception as e:
            print('device', dt, e); devs = []
        if devs:
            for d in prefs.devices: d.use = (d.type == dt)
            scene.cycles.device = 'GPU'
            if scene.cycles.denoiser == 'OPTIX' and dt != 'OPTIX': scene.cycles.denoiser = 'OPENIMAGEDENOISE'
            print('BNB DEVICE', dt, [d.name for d in devs], flush=True); return dt
    scene.cycles.device = 'CPU'; warn('no OptiX/CUDA GPU found: rendering on the CPU'); return 'CPU'

# ======================================================================= textures: lookup, resolution switch, derivatives
TEXDIR = os.path.join(ASSETS, 'textures')
TEX_HI = os.path.join(ASSETS, 'textures_hi')
TEX_ACG = os.path.join(ASSETS, 'textures_acg')
NO8K = {'damp_sand', 'mud_cracked_dry_03', 'sparse_grass', 'leafy_grass', 'rocky_gravel', 'gravel_floor', 'worn_asphalt'}
ACG_KIND = {'diff': 'Color', 'rough': 'Roughness', 'nor_gl': 'NormalGL', 'disp': 'Displacement', 'ao': 'AmbientOcclusion',
            'opacity': 'Opacity', 'metal': 'Metalness'}
RES_ORDER = ['1k', '2k', '4k', '8k']
RES_PX = {'1k': 1024, '2k': 2048, '4k': 4096, '8k': 8192}
DEFAULT_RES = arg('--texres', '2k')         # what materials are built with; the Cycles texture pass then re-picks per set
_IMG = {}

def _ok(p): return bool(p) and os.path.isfile(p) and not os.path.exists(p + '.part') and os.path.getsize(p) > 0

def img(path, noncolor=False):
    key = (path, noncolor)
    im = _IMG.get(key)
    try:
        if im is not None and im.name in bpy.data.images: return im
    except ReferenceError: pass
    im = bpy.data.images.load(path, check_existing=True)
    if noncolor: im.colorspace_settings.name = 'Non-Color'
    _IMG[key] = im; return im

_SRC = {}
def tex_sources(tid, kind):
    """every on-disk version of one map, {res: path}. Order of preference: textures_hi (8k, 4k, 2k), ambientCG 4K, old 2k pack."""
    key = (tid, kind)
    if key in _SRC: return _SRC[key]
    out = {}
    names = [kind] + (['diffuse'] if kind == 'diff' else [])
    d = os.path.join(TEX_HI, tid)
    if os.path.isdir(d):
        for res in ('8k', '4k', '2k', '1k'):
            if res == '8k' and tid in NO8K: continue      # incomplete 8k downloads: use 4k
            for nm in names:
                for ext in ('jpg', 'png', 'exr'):
                    p = os.path.join(d, '%s_%s_%s.%s' % (tid, nm, res, ext))
                    if _ok(p) and res not in out: out[res] = p
    d = os.path.join(TEX_ACG, tid)
    if os.path.isdir(d) and kind in ACG_KIND:
        p = os.path.join(d, '%s_4K-JPG_%s.jpg' % (tid, ACG_KIND[kind]))
        if _ok(p) and '4k' not in out: out['4k'] = p
    d = os.path.join(TEXDIR, tid)
    for ext in ('jpg', 'png'):
        p = os.path.join(d, '%s_%s_2k.%s' % (tid, kind, ext))
        if _ok(p) and '2k' not in out: out['2k'] = p
    _SRC[key] = out; return out

def tex_maxres(tid):
    best = None
    for kind in ('diff', 'opacity', 'disp', 'nor_gl'):
        for r in tex_sources(tid, kind):
            if best is None or RES_ORDER.index(r) > RES_ORDER.index(best): best = r
    return best

def derive_file(src, px, tag):
    """downscaled copy of an image file in cache/tex (ffmpeg lanczos; Blender as fallback). 16-bit PNG / EXR -> 16-bit PNG."""
    ext = os.path.splitext(src)[1].lower()
    oext = '.png' if ext in ('.png', '.exr') else '.jpg'
    dst = os.path.join(TEXCACHE, '%s_%d%s' % (tag, px, oext))
    if _ok(dst): return dst
    os.makedirs(TEXCACHE, exist_ok=True)
    tmp = dst[:-len(oext)] + '.tmp' + oext
    ff = shutil.which('ffmpeg')
    if ff:
        cmd = [ff, '-loglevel', 'error', '-y', '-i', src, '-vf', 'scale=%d:-1:flags=lanczos' % px]
        if oext == '.jpg': cmd += ['-q:v', '2']
        elif ext == '.exr': cmd += ['-pix_fmt', 'rgb48be']
        cmd += [tmp]
        try:
            r = subprocess.run(cmd, capture_output=True, timeout=240)
            if r.returncode == 0 and _ok(tmp):
                os.replace(tmp, dst); return dst
            print('ffmpeg derive failed', src, r.stderr[-300:])
        except Exception as e: print('ffmpeg', e)
    try:   # Blender fallback (slower, but always there)
        im = bpy.data.images.load(src, check_existing=False)
        w, h = im.size; im.scale(px, max(1, int(round(px * h / max(1, w)))))
        sc = scene; isf = sc.render.image_settings; old = (isf.file_format, isf.color_depth, isf.color_mode)
        isf.file_format = 'PNG' if oext == '.png' else 'JPEG'; isf.color_mode = 'RGB'
        isf.color_depth = '16' if oext == '.png' else '8'
        im.save_render(tmp, scene=sc)
        isf.file_format, isf.color_depth, isf.color_mode = old
        bpy.data.images.remove(im)
        if _ok(tmp): os.replace(tmp, dst); return dst
    except Exception as e: warn('derive failed %s: %s' % (src, e))
    return src

def texfile(tid, kind, res=None):
    """path of map `kind` of texture set `tid` at resolution res ('1k'..'8k'; None = the best on disk).
    Prefers textures_hi (8k, then 4k, then 2k), then the ambientCG mapping, then the old 2k pack. Missing smaller sizes are
    derived once into cache/tex so far-away surfaces never pull 4k/8k maps into VRAM."""
    srcs = tex_sources(tid, kind)
    if not srcs: return None
    if res is None:
        for r in ('8k', '4k', '2k', '1k'):
            if r in srcs: return srcs[r]
    if res in srcs: return srcs[res]
    want = RES_ORDER.index(res)
    higher = [r for r in RES_ORDER[want + 1:] if r in srcs]
    if higher:
        return derive_file(srcs[higher[0]], RES_PX[res], '%s_%s' % (tid, kind))
    lower = [r for r in RES_ORDER[:want] if r in srcs]
    return srcs[lower[-1]] if lower else None

def L(nt, a, b): nt.links.new(a, b)

def value(nt, name, v=0.0):
    n = nt.nodes.new('ShaderNodeValue'); n.name = name; n.label = name; n.outputs[0].default_value = v; return n

def math_node(nt, op, a=None, b=None, va=0.0, vb=0.0, clamp=False):
    n = nt.nodes.new('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
    if a is not None: L(nt, a, n.inputs[0])
    else: n.inputs[0].default_value = va
    if b is not None: L(nt, b, n.inputs[1])
    else: n.inputs[1].default_value = vb
    return n.outputs[0]

def mixc(nt, fac, a, b, blend='MIX', fval=1.0):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = blend; n.clamp_result = False
    if fac is None: n.inputs['Factor'].default_value = fval
    else: L(nt, fac, n.inputs['Factor'])
    for sock, v in ((6, a), (7, b)):
        if isinstance(v, tuple): n.inputs[sock].default_value = v
        else: L(nt, v, n.inputs[sock])
    return n.outputs[2]

def mixf(nt, fac, a, b):
    n = nt.nodes.new('ShaderNodeMix'); n.data_type = 'FLOAT'
    if isinstance(fac, (int, float)): n.inputs['Factor'].default_value = fac
    else: L(nt, fac, n.inputs['Factor'])
    for sock, v in ((2, a), (3, b)):
        if isinstance(v, (int, float)): n.inputs[sock].default_value = v
        else: L(nt, v, n.inputs[sock])
    return n.outputs[0]

# registry for the texture pass: one entry per image node
TEXREG = []      # dict(node, tid, kind, nc, tile, mat)   (pbr sets + decal layers)
MODELTEX = []    # dict(node, src, nc, mat)               (model textures)
MATINFO = {}     # pbr material -> dict(tile, adaptive, dn, out, dscale)

def _imgnode(nt, tid, kind, vec, nc, tile, mat, proj='FLAT'):
    p = texfile(tid, kind, DEFAULT_RES)
    if not p:
        return None
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(p, nc); t.interpolation = 'Linear'
    t.projection = proj
    if proj == 'BOX': t.projection_blend = 0.25
    L(nt, vec, t.inputs['Vector'])
    TEXREG.append(dict(node=t, tid=tid, kind=kind, nc=nc, tile=tile, mat=mat))
    return t

def tex_set(nt, tid, vec, proj='BOX', tile=1.0, mat=''):
    """returns dict of sockets: diff, rough, nor_gl (color), disp (float)"""
    out = {}
    for kind, nc in (('diff', False), ('rough', True), ('nor_gl', True), ('disp', True)):
        t = _imgnode(nt, tid, kind, vec, nc, tile, mat, proj)
        if t is None:
            if kind == 'diff': warn('texture set %s has no %s map' % (tid, kind))
            continue
        out[kind] = t.outputs['Color']
    return out

def _uvmap(nt, tc, coord, sx, sy, sz=1.0, loc=(0, 0, 0)):
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (sx, sy, sz)
    mp.inputs['Location'].default_value = loc; L(nt, tc.outputs[coord], mp.inputs['Vector']); return mp.outputs['Vector']

FLOOR_H_LEAK = 3.15
def _layers(nt, tc, coord, name, col, rough, normal, leak=0.0, imperf=0.0, steps=0.0, rust=0.0):
    """CC0 grime / decal layers: Leaking streaks (walls), SurfaceImperfections (concrete, tiles), Footsteps (site ground),
    Rust (steel). All are keyed to metre-scaled box UVs, so they sit at real-world scale on every object."""
    if steps > 0:
        v = _uvmap(nt, tc, coord, 1 / 1.4, 1 / 1.4)
        fd = _imgnode(nt, 'Footsteps001', 'disp', v, True, 1.4, name)
        if fd:
            bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = min(1.0, steps * 0.7)
            bp.inputs['Distance'].default_value = 0.01; L(nt, fd.outputs['Color'], bp.inputs['Height'])
            if normal is not None: L(nt, normal, bp.inputs['Normal'])
            normal = bp.outputs['Normal']
            mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.30; mr.inputs['From Max'].default_value = 0.50
            mr.inputs['To Min'].default_value = 1 - 0.3 * steps; mr.inputs['To Max'].default_value = 1.0
            L(nt, fd.outputs['Color'], mr.inputs['Value'])
            col = mixc(nt, None, col, mr.outputs['Result'], 'MULTIPLY', 1.0)
    if leak > 0:
        v = _uvmap(nt, tc, coord, 1 / 2.4, 1 / FLOOR_H_LEAK, 1.0, (0.0, -0.45 / FLOOR_H_LEAK, 0.0))   # streak tops at each floor line
        lk = _imgnode(nt, 'Leaking003', 'opacity', v, True, 2.4, name)
        if lk:
            gn = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); L(nt, gn.outputs['Normal'], sep.inputs[0])
            vert = math_node(nt, 'SUBTRACT', None, math_node(nt, 'ABSOLUTE', sep.outputs['Z']), va=1.0, clamp=True)
            m = math_node(nt, 'MULTIPLY', math_node(nt, 'MULTIPLY', lk.outputs['Color'], vert), None, vb=leak, clamp=True)
            col = mixc(nt, m, col, mixc(nt, None, col, (0.52, 0.47, 0.42, 1.0), 'MULTIPLY', 1.0))
            rough = math_node(nt, 'ADD', rough if rough is not None else None, math_node(nt, 'MULTIPLY', m, None, vb=0.08), va=0.8, clamp=True)
    if imperf > 0:
        v = _uvmap(nt, tc, coord, 1 / 1.8, 1 / 1.8)
        ip = _imgnode(nt, 'SurfaceImperfections003', 'opacity', v, True, 1.8, name)
        if ip:
            d = math_node(nt, 'MULTIPLY', math_node(nt, 'SUBTRACT', ip.outputs['Color'], None, vb=0.25), None, vb=imperf * 0.6)
            rough = math_node(nt, 'ADD', rough if rough is not None else None, d, va=0.6, clamp=True)
            dk = math_node(nt, 'SUBTRACT', None, math_node(nt, 'MULTIPLY', ip.outputs['Color'], None, vb=imperf * 0.12), va=1.0)
            col = mixc(nt, dk, (0.0, 0.0, 0.0, 1.0), col)        # col * (1 - smudge * k)
    if rust > 0:
        v = _uvmap(nt, tc, coord, 1.0, 1.0)
        rc = _imgnode(nt, 'Rust007', 'diff', v, False, 1.0, name)
        rr_ = _imgnode(nt, 'Rust007', 'rough', v, True, 1.0, name)
        if rc:
            nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 2.5; nz.inputs['Detail'].default_value = 8
            L(nt, tc.outputs['Object'], nz.inputs['Vector'])
            mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.62 - rust * 0.3
            mr.inputs['From Max'].default_value = 0.70 - rust * 0.3; L(nt, nz.outputs['Fac'], mr.inputs['Value'])
            mk = mr.outputs['Result']
            rcol = mixc(nt, None, rc.outputs['Color'], (0.62, 0.30, 0.15, 1.0), 'MULTIPLY', 0.85)
            col = mixc(nt, mk, col, rcol)
            if rr_: rough = mixf(nt, mk, rough if rough is not None else 0.5, rr_.outputs['Color'])
            else: rough = mixf(nt, mk, rough if rough is not None else 0.5, 0.85)
    return col, rough, normal

MATS = {}
def pbr(name, tid, scale=1.0, tint=None, tint_k=0.0, rough_add=0.0, nrm=1.0, bump=0.0, disp=0.0, macro=0.22,
        proj='FLAT', coord='UV', wet=False, grime=0.0, spec=0.5, sat=1.0, val=1.0, rot=0.0, uvscale=(1, 1, 1), regrade=False,
        leak=0.0, imperf=0.0, steps=0.0, rust=0.0, adaptive=False, dscale=None):
    """Poly Haven PBR material on metre-scaled box UVs; macro variation breaks tiling; optional grime/decal layers.
    disp > 0: real (vertex) displacement; adaptive=True lets the texture pass switch on adaptive subdivision for hero close-ups."""
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes['Principled BSDF']; out = nt.nodes['Material Output']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (uvscale[0] / scale, uvscale[1] / scale, uvscale[2] / scale)
    mp.inputs['Rotation'].default_value = (0, 0, rot)
    L(nt, tc.outputs[coord], mp.inputs['Vector'])
    T = tex_set(nt, tid, mp.outputs['Vector'], proj, tile=scale, mat=name)
    col = T.get('diff') or (0.5, 0.5, 0.5, 1.0)
    if isinstance(col, tuple):
        col = mixc(nt, None, col, col)
    if sat != 1.0 or val != 1.0:
        hsv = nt.nodes.new('ShaderNodeHueSaturation'); hsv.inputs['Saturation'].default_value = sat
        hsv.inputs['Value'].default_value = val; L(nt, col, hsv.inputs['Color']); col = hsv.outputs['Color']
    if isinstance(tint, (list, tuple)) and tint and isinstance(tint[0], str):
        oi = nt.nodes.new('ShaderNodeObjectInfo'); rp = nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.interpolation = 'CONSTANT'
        cr = rp.color_ramp; cr.elements[0].color = lin(tint[0]); cr.elements[1].position = 1.0 / len(tint); cr.elements[1].color = lin(tint[1 % len(tint)])
        for i, h in enumerate(tint[2:], 2):
            e = cr.elements.new(i / len(tint)); e.color = lin(h)
        L(nt, oi.outputs['Random'], rp.inputs['Fac'])
        col = mixc(nt, None, col, rp.outputs['Color'], 'MULTIPLY', tint_k)
    elif tint:
        col = mixc(nt, None, col, lin(tint), 'MULTIPLY', tint_k)
    if grime > 0:
        sepz = nt.nodes.new('ShaderNodeSeparateXYZ'); gp = nt.nodes.new('ShaderNodeNewGeometry'); L(nt, gp.outputs['Position'], sepz.inputs[0])
        nzg = nt.nodes.new('ShaderNodeTexNoise'); nzg.inputs['Scale'].default_value = 1.2; nzg.inputs['Detail'].default_value = 4
        L(nt, gp.outputs['Position'], nzg.inputs['Vector'])
        hz = math_node(nt, 'ADD', sepz.outputs['Z'], math_node(nt, 'MULTIPLY', nzg.outputs['Fac'], None, vb=0.6))
        mrg = nt.nodes.new('ShaderNodeMapRange'); mrg.inputs['From Min'].default_value = 0.3; mrg.inputs['From Max'].default_value = 1.6
        mrg.inputs['To Min'].default_value = 1 - grime; mrg.inputs['To Max'].default_value = 1.0; L(nt, hz, mrg.inputs['Value'])
        col = mixc(nt, None, col, mrg.outputs['Result'], 'MULTIPLY', 1.0)
    if macro > 0:
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.18; nz.inputs['Detail'].default_value = 2
        L(nt, tc.outputs['Object'], nz.inputs['Vector'])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 1 - macro; mr.inputs['To Max'].default_value = 1 + macro * 0.6
        mr.inputs['From Min'].default_value = 0.3; mr.inputs['From Max'].default_value = 0.7
        L(nt, nz.outputs['Fac'], mr.inputs['Value'])
        col = mixc(nt, None, col, mr.outputs['Result'], 'MULTIPLY', 1.0)
    rough = T.get('rough')
    if rough is not None and rough_add:
        rough = math_node(nt, 'ADD', rough, None, vb=rough_add, clamp=True)
    normal = None
    if 'nor_gl' in T and nrm > 0:
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nrm
        L(nt, T['nor_gl'], nm.inputs['Color']); normal = nm.outputs['Normal']
    if 'disp' in T and bump > 0:
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.02
        L(nt, T['disp'], bp.inputs['Height'])
        if normal is not None: L(nt, normal, bp.inputs['Normal'])
        normal = bp.outputs['Normal']
    if leak or imperf or steps or rust:
        col, rough, normal = _layers(nt, tc, coord, name, col, rough, normal, leak, imperf, steps, rust)
    if wet:   # puddles / wet sheen driven by WET value
        wv = value(nt, 'WET', 0.0)
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.35; nz.inputs['Detail'].default_value = 6
        L(nt, tc.outputs['Object'], nz.inputs['Vector'])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.48; mr.inputs['From Max'].default_value = 0.56
        L(nt, nz.outputs['Fac'], mr.inputs['Value'])
        if 'disp' in T:   # water collects in low spots
            inv = math_node(nt, 'SUBTRACT', None, T['disp'], va=1.0)
            mr2 = math_node(nt, 'MULTIPLY', mr.outputs['Result'], inv)
            puddle = math_node(nt, 'GREATER_THAN', mr2, None, vb=0.42)
        else: puddle = mr.outputs['Result']
        damp = wv.outputs[0]
        col = mixc(nt, damp, col, mixc(nt, None, col, (0.45, 0.45, 0.45, 1), 'MULTIPLY', 1.0))
        pw = math_node(nt, 'MULTIPLY', puddle, damp)
        rr = rough if rough is not None else None
        base_r = mixf(nt, damp, rr if rr is not None else 0.8, 0.35) if rr is not None else mixf(nt, damp, 0.8, 0.35)
        rough = mixf(nt, pw, base_r, 0.03)
        if normal is not None:
            gn = nt.nodes.new('ShaderNodeNewGeometry')
            nmix = nt.nodes.new('ShaderNodeMix'); nmix.data_type = 'VECTOR'
            L(nt, pw, nmix.inputs['Factor']); L(nt, normal, nmix.inputs[4]); L(nt, gn.outputs['Normal'], nmix.inputs[5])
            normal = nmix.outputs[1]
    rfac = None
    if regrade:
        col, rough, normal, em, rfac = regrade_layer(nt, col, rough, normal)
        L(nt, em, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1.0
    L(nt, col, b.inputs['Base Color'])
    if rough is not None: L(nt, rough, b.inputs['Roughness'])
    if normal is not None: L(nt, normal, b.inputs['Normal'])
    try: b.inputs['Specular IOR Level'].default_value = spec
    except KeyError: pass
    dn = None
    if 'disp' in T:
        dsc = disp if disp > 0 else (dscale if dscale else 0.012 * scale)
        dn = nt.nodes.new('ShaderNodeDisplacement'); dn.inputs['Scale'].default_value = dsc; dn.inputs['Midlevel'].default_value = 0.5
        dsrc = T['disp']
        if regrade: dsrc = mixf(nt, rfac, dsrc, 0.5)
        L(nt, dsrc, dn.inputs['Height'])
    if disp > 0 and dn is not None:
        L(nt, dn.outputs['Displacement'], out.inputs['Displacement'])
        S(m, 'displacement_method', 'BOTH')
    else:
        S(m, 'displacement_method', 'BUMP')
    MATINFO[name] = dict(tile=scale, adaptive=adaptive, dn=dn, out=out, tid=tid)
    MATS[name] = m; return m

def plain(name, color, rough=0.6, metal=0.0, emit=None, estr=0.0, spec=0.5, alpha=1.0, transmission=0.0, coat=0.0, rust=0.0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(color) if isinstance(color, str) else color
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    try: b.inputs['Specular IOR Level'].default_value = spec
    except KeyError: pass
    if emit:
        b.inputs['Emission Color'].default_value = lin(emit) if isinstance(emit, str) else emit
        b.inputs['Emission Strength'].default_value = estr
    if transmission:
        b.inputs['Transmission Weight'].default_value = transmission
    if coat: b.inputs['Coat Weight'].default_value = coat
    if alpha < 1.0:
        b.inputs['Alpha'].default_value = alpha; S(m, 'surface_render_method', 'BLENDED')
    if rust > 0:     # painted / bare steel with rust breaking through (Rust007)
        tc = nt.nodes.new('ShaderNodeTexCoord')
        base = mixc(nt, None, b.inputs['Base Color'].default_value[:], b.inputs['Base Color'].default_value[:])
        col, rgh, _ = _layers(nt, tc, 'Object', name, base, rough, None, rust=rust)
        L(nt, col, b.inputs['Base Color']);
        if rgh is not None: L(nt, rgh, b.inputs['Roughness'])
    MATS[name] = m; return m

def bsdf(m): return m.node_tree.nodes['Principled BSDF']

def set_val(name, v):
    for m in bpy.data.materials:
        if m.node_tree and name in m.node_tree.nodes:
            m.node_tree.nodes[name].outputs[0].default_value = v

# ---------------------------------------------------------------- regrade (real ground -> navy Build Line table)
REGRADE_FAC = {}
def grid_mask(nt, coord, cell=1.0):
    out = None
    for sc, ms, w in ((1.0 / cell, 0.022, 0.55), (1.0 / (cell * 5), 0.009, 1.0)):
        br = nt.nodes.new('ShaderNodeTexBrick'); br.offset = 0.0; br.squash = 1.0
        br.inputs['Scale'].default_value = sc; br.inputs['Mortar Size'].default_value = ms
        br.inputs['Mortar Smooth'].default_value = 0.15
        br.inputs['Brick Width'].default_value = 1.0; br.inputs['Row Height'].default_value = 1.0
        br.inputs['Color1'].default_value = (0, 0, 0, 1); br.inputs['Color2'].default_value = (0, 0, 0, 1)
        br.inputs['Mortar'].default_value = (w, w, w, 1)
        L(nt, coord, br.inputs['Vector'])
        out = br.outputs['Color'] if out is None else mixc(nt, None, out, br.outputs['Color'], 'LIGHTEN', 1.0)
    sep = nt.nodes.new('ShaderNodeSeparateColor'); L(nt, out, sep.inputs[0]); return sep.outputs[0]

def regrade_layer(nt, col, rough, normal):
    """Mask = GRADE * smoothstep(dist from plot centre beyond REG_R). Inside the mask the surface becomes the
    navy table: near-black diffuse + calibrated emission (so it reads as exact #0E2440 through AgX) + grid lines."""
    gv = value(nt, 'GRADE', 0.0); rv = value(nt, 'REG_R', 400.0)
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ'); L(nt, geo.outputs['Position'], sep.inputs[0])
    xy = nt.nodes.new('ShaderNodeCombineXYZ'); L(nt, sep.outputs[0], xy.inputs[0]); L(nt, sep.outputs[1], xy.inputs[1])
    ln = nt.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L(nt, xy.outputs[0], ln.inputs[0])
    d = math_node(nt, 'SUBTRACT', ln.outputs['Value'], rv.outputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'
    mr.inputs['From Min'].default_value = 0.0; mr.inputs['From Max'].default_value = 3.0; L(nt, d, mr.inputs['Value'])
    fac = math_node(nt, 'MULTIPLY', mr.outputs['Result'], gv.outputs[0])
    col2 = mixc(nt, fac, col, (0.0, 0.0, 0.0, 1.0))
    r2 = mixf(nt, fac, rough if rough is not None else 0.8, 0.95)
    g = grid_mask(nt, xy.outputs[0], cell=1.0)
    emc = mixc(nt, g, NAVY_EMIT, GRID_EMIT)
    emc = mixc(nt, fac, (0, 0, 0, 1), emc)
    nrm = normal
    if normal is not None:
        gn = nt.nodes.new('ShaderNodeNewGeometry')
        nmix = nt.nodes.new('ShaderNodeMix'); nmix.data_type = 'VECTOR'
        L(nt, fac, nmix.inputs['Factor']); L(nt, normal, nmix.inputs[4]); L(nt, gn.outputs['Normal'], nmix.inputs[5])
        nrm = nmix.outputs[1]
    return col2, r2, nrm, emc, fac

# emission values that display as #0E2440 / #8FB3DA through AgX-MHC at exposure 0 (calibrated by tools/calib; defaults linear sRGB)
NAVY_EMIT = lin(NAVY)
GRID_EMIT = lin(GRIDC)
try:
    _cal = json.load(open(os.path.join(HERE, 'agx_calib.json')))
    NAVY_EMIT = tuple(_cal['navy']) + (1.0,); GRID_EMIT = tuple(_cal['grid']) + (1.0,)
    ORANGE_EMIT = tuple(_cal['orange']) + (1.0,)
except Exception:
    ORANGE_EMIT = lin(ORANGE)

# ======================================================================= mesh helpers
def box_uv(bm):
    """metre-scaled box-projection UVs (one texture lookup in the shader instead of three)"""
    uvl = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal; ax = max(range(3), key=lambda i: abs(n[i]))
        for lp in f.loops:
            c = lp.vert.co
            lp[uvl].uv = (c.x, c.y) if ax == 2 else ((c.y, c.z) if ax == 0 else (c.x, c.z))

def new_obj(name, bm, mats, bevel=0.0, seg=2, smooth_=False, parent=None, coll=None, angle=35, uv=True):
    bm.normal_update()
    if uv: box_uv(bm)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth_:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); (coll or COLL).objects.link(o)
    for mm in (mats if isinstance(mats, (list, tuple)) else [mats]): me.materials.append(mm)
    if bevel > 0:
        md = o.modifiers.new('bev', 'BEVEL'); md.width = bevel; md.segments = seg
        md.limit_method = 'ANGLE'; md.angle_limit = math.radians(angle); md.harden_normals = False
        if smooth_ is False:
            S(md, 'harden_normals', True)
    if parent: o.parent = parent
    return o

def box(bm, x0, x1, y0, y1, z0, z1, mi=0, rz=0.0, pivot=None):
    c = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); s = (abs(x1 - x0), abs(y1 - y0), abs(z1 - z0))
    M = Matrix.Translation(Vector(c)) @ Matrix.Diagonal((s[0], s[1], s[2], 1))
    if rz:
        pv = Vector(pivot) if pivot else Vector(c)
        M = Matrix.Translation(pv) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Translation(-pv) @ M
    r = bmesh.ops.create_cube(bm, size=1.0, matrix=M)
    for v in r['verts']:
        for f in v.link_faces: f.material_index = mi
    return r

def boxc(bm, c, s, mi=0, rz=0.0):
    return box(bm, c[0] - s[0] / 2, c[0] + s[0] / 2, c[1] - s[1] / 2, c[1] + s[1] / 2, c[2] - s[2] / 2, c[2] + s[2] / 2, mi, rz)

def cyl(bm, p0, p1, r, n=8, mi=0, cap=True):
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0; h = d.length
    q = d.normalized().to_track_quat('Z', 'Y')
    M = Matrix.Translation((p0 + p1) / 2) @ q.to_matrix().to_4x4()
    res = bmesh.ops.create_cone(bm, cap_ends=cap, segments=n, radius1=r, radius2=r, depth=h, matrix=M)
    for v in res['verts']:
        for f in v.link_faces: f.material_index = mi
    return res

def cone(bm, c, r1, r2, h, n=24, mi=0):
    M = Matrix.Translation(Vector(c) + Vector((0, 0, h / 2)))
    res = bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r1, radius2=r2, depth=h, matrix=M)
    for v in res['verts']:
        for f in v.link_faces: f.material_index = mi
    return res

def grid_mesh(bm, x0, x1, y0, y1, nx, ny, zf=None, mi=0):
    V = {}
    for i in range(nx + 1):
        for j in range(ny + 1):
            x = x0 + (x1 - x0) * i / nx; y = y0 + (y1 - y0) * j / ny
            V[i, j] = bm.verts.new((x, y, zf(x, y) if zf else 0.0))
    for i in range(nx):
        for j in range(ny):
            f = bm.faces.new((V[i, j], V[i + 1, j], V[i + 1, j + 1], V[i, j + 1])); f.material_index = mi
    return V

def heap(bm, c, r, h, n=72, rings=22, seed=1, mi=0, flat=0.15):
    """natural material heap (sand, soil, aggregate): noisy cone with a rounded top"""
    rr = random.Random(seed); cx, cy, cz = c
    rows = []
    for k in range(rings + 1):
        t = k / rings; rad = r * (1 - t) ** 0.9 + 0.001
        z = h * (1 - (1 - t) ** 1.6) * (1 - flat * t ** 4)
        row = []
        for i in range(n):
            a = 2 * math.pi * i / n; j = 1 + rr.uniform(-0.03, 0.03) * (1 - t * 0.5)
            lump = 1 + 0.06 * math.sin(a * 5 + seed) * math.sin(t * 9 + seed * 2) + 0.04 * math.sin(a * 11 + t * 6)
            row.append(bm.verts.new((cx + math.cos(a) * rad * j * lump, cy + math.sin(a) * rad * j * lump, cz + z * (1 + 0.05 * math.sin(a * 7 + seed)) + rr.uniform(-0.012, 0.012) * h)))
        rows.append(row)
    for k in range(rings):
        for i in range(n):
            f = bm.faces.new((rows[k][i], rows[k][(i + 1) % n], rows[k + 1][(i + 1) % n], rows[k + 1][i])); f.material_index = mi
    top = bm.verts.new((cx, cy, cz + h));
    for i in range(n):
        f = bm.faces.new((rows[-1][i], rows[-1][(i + 1) % n], top)); f.material_index = mi

def empty(name, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); COLL.objects.link(o); o.location = loc; return o

# ======================================================================= models (Poly Haven .blend; models_hi first)
MODELDIR = os.path.join(ASSETS, 'models')
MODELDIR_HI = os.path.join(ASSETS, 'models_hi')
MODELDIRS = [MODELDIR_HI, MODELDIR]
_MODELS = {}
MODEL_FAIL = {}
def model_dir(aid):
    for base in MODELDIRS:
        d = os.path.join(base, aid)
        if os.path.isdir(d) and any(f.endswith('.blend') for f in os.listdir(d)): return d
    return None

def model(aid, lod=1):
    """append a Poly Haven model once into the hidden LIB collection; returns the mesh objects to instance
    (one LOD per part; GN source pieces like leaves/branches are skipped). Searches models_hi, then models.
    A file that cannot be read (some models_hi .blends are not readable by 4.2) returns [] and is logged once."""
    key = (aid, lod)
    if key in _MODELS: return _MODELS[key]
    d = model_dir(aid)
    if d is None:
        if aid not in MODEL_FAIL: MODEL_FAIL[aid] = 'missing'; warn('model %s not found' % aid)
        _MODELS[key] = []; return []
    fn = sorted(f for f in os.listdir(d) if f.endswith('.blend'))[0]
    try:
        with bpy.data.libraries.load(os.path.join(d, fn), link=False) as (src, dst):
            names = [n for n in src.objects if not any(k in n.lower() for k in ('leaves', 'branches', 'geometry_nodes', 'geonodes'))
                     or ('leaves' in n.lower() and aid.startswith(('pachira', 'wild_rooibos', 'calathea')))]
            groups = {}
            for n in names:
                mm = re.match(r'(.*)_LOD(\d+)$', n)
                base, lv = (mm.group(1), int(mm.group(2))) if mm else (n, -1)
                groups.setdefault(base, []).append((lv, n))
            pick = []
            for base, lst in groups.items():
                lvls = sorted(lst)
                if lvls[0][0] == -1: pick += [n for lv, n in lvls]; continue
                best = min(lvls, key=lambda x: (abs(x[0] - lod), -x[0]))
                pick.append(best[1])
            dst.objects = pick
    except Exception as e:
        MODEL_FAIL[aid] = str(e)[:120]; warn('model %s unreadable (%s) - skipped' % (aid, str(e)[:80]))
        _MODELS[key] = []; return []
    objs = [o for o in dst.objects if o is not None]
    for o in objs:
        for c in list(o.users_collection): c.objects.unlink(o)
        LIB.objects.link(o); o.parent = None
    for im in bpy.data.images:
        if im.filepath.startswith('//') and not os.path.exists(bpy.path.abspath(im.filepath)):
            nm = os.path.basename(im.filepath); cand = ''
            for root, _, files in os.walk(d):
                if nm in files: cand = os.path.join(root, nm); break
            if cand: im.filepath = cand
    meshes = [o for o in objs if o.type == 'MESH']
    seen = set()
    for o in meshes:   # register model textures for the resolution pass
        for ms in o.material_slots:
            mt = ms.material
            if not mt or not mt.use_nodes or mt.name in seen: continue
            seen.add(mt.name)
            for n in mt.node_tree.nodes:
                if n.type == 'TEX_IMAGE' and n.image and n.image.filepath:
                    MODELTEX.append(dict(node=n, src=bpy.path.abspath(n.image.filepath), nc=n.image.colorspace_settings.name, mat=mt.name))
    _MODELS[key] = meshes
    return _MODELS[key]

def model_bounds(aid, lod=1):
    """local (file-space) bounding box of a model's parts: (min Vector, max Vector)"""
    objs = model(aid, lod)
    if not objs: return Vector((0, 0, 0)), Vector((0, 0, 0))
    mn = Vector((1e9, 1e9, 1e9)); mx = Vector((-1e9, -1e9, -1e9))
    for o in objs:
        for c in o.bound_box:
            p = o.matrix_basis @ Vector(c)
            mn = Vector(map(min, mn, p)); mx = Vector(map(max, mx, p))
    return mn, mx

def place(aid, loc, rz=0.0, s=1.0, name=None, tag=True, lod=1):
    """instance a model (shared mesh data) into the scene; returns a parent empty"""
    src = model(aid, lod)
    root = empty(name or aid, loc); root.rotation_euler = (0, 0, rz); root.scale = (s, s, s)
    for o in src:
        c = o.copy(); COLL.objects.link(c); c.parent = root
    if tag: root['reg'] = 1
    return root

def place_on(aid, loc, rot=(0.0, 0.0, 0.0), s=1.0, z=None, ztop=None, tag=True, lod=1, name=None):
    """place a model with a full rotation and snap it so its lowest point rests at z (default loc.z), or its top at ztop"""
    root = place(aid, loc, rz=rot[2], s=s, name=name, tag=tag, lod=lod)
    root.rotation_euler = rot
    src = model(aid, lod)
    if not src: return root
    R_ = root.rotation_euler.to_matrix().to_4x4() @ Matrix.Diagonal((s, s, s, 1))
    zs = [(R_ @ (o.matrix_basis @ Vector(c))).z for o in src for c in o.bound_box]
    if ztop is not None: root.location.z = ztop - max(zs)
    else: root.location.z = (loc[2] if z is None else z) - min(zs)
    mn, mx = model_bounds(aid, lod); root['h'] = float((mx - mn).length * s) + 0.5
    return root

# ======================================================================= world: HDRI + sun measured from it
HDRDIR = os.path.join(ASSETS, 'hdri')
HDR_HI = os.path.join(ASSETS, 'hdri_hi')
WORLD = {}
# Karnataka look (Cycles): if the shot table asks for one of the old 4k skies (it passes its preferred hdri_hi sky itself
# when it can), swap it for a hot-climate CC0 sky with a real sun disk. Keyed by the preset HDRI (and its sun energy, where
# two presets share one HDRI). The old dawn/golden skies have no sun above the horizon. --hdri-swap off disables this.
HDRI_SWAP = {
    ('kloppenheim_06_puresky', None): 'qwantani_morning_puresky',          # dawn: warm, low, hazy
    ('kloofendal_48d_partly_cloudy_puresky', 6.0): 'qwantani_mid_morning_puresky',   # morning
    ('kloofendal_48d_partly_cloudy_puresky', 7.0): 'qwantani_noon_puresky',          # midday: high sun
    ('belfast_sunset_puresky', None): 'qwantani_late_afternoon_puresky',   # golden
}

def hdri_file(name):
    for d, pat in ((HDR_HI, '%s_8k.hdr'), (HDR_HI, '%s_4k.hdr'), (HDRDIR, '%s_4k.hdr')):
        p = os.path.join(d, pat % name)
        if _ok(p): return p
    raise FileNotFoundError('HDRI ' + name)

def swap_hdri(name, sun_energy):
    if arg('--hdri-swap', 'on') == 'off' or not CYCLES: return name
    for (k, e), new in HDRI_SWAP.items():
        if k == name and (e is None or abs(e - sun_energy) < 0.05):
            try: hdri_file(new); return new
            except FileNotFoundError: return name
    return name

def _save_float_image(rgb, path, fmt):
    """write an (h, w, 3) float array as .hdr ('HDR') or half-float EXR ('OPEN_EXR')"""
    h, w, _ = rgb.shape
    im = bpy.data.images.new('_tmp_save', w, h, alpha=False, float_buffer=True)
    rgba = np.ones((h, w, 4), np.float32); rgba[:, :, :3] = rgb
    im.pixels.foreach_set(rgba.ravel())
    sc = scene; isf = sc.render.image_settings
    old = (isf.file_format, isf.color_depth, isf.color_mode)
    isf.file_format = fmt; isf.color_mode = 'RGB'
    if fmt == 'OPEN_EXR':
        isf.color_depth = '16'; S(isf, 'exr_codec', 'ZIP')
    tmp = path + '.tmp' + os.path.splitext(path)[1]
    im.save_render(tmp, scene=sc)
    isf.file_format, isf.color_depth, isf.color_mode = old
    bpy.data.images.remove(im)
    os.replace(tmp, path)

def hdri_analyze(path):
    """measure an equirect HDRI once (cached in cache/hdri): sun direction, sun irradiance (W/m2 in HDRI units, integrated
    over the disk above the surrounding sky), sun colour, sky irradiance on a horizontal plane, and write a 2k lighting
    copy, a 4k copy and a half-float camera copy (clamped to the half range) for VRAM."""
    os.makedirs(HDRCACHE, exist_ok=True)
    base = os.path.splitext(os.path.basename(path))[0]
    cj = os.path.join(HDRCACHE, base + '.json')
    if _ok(cj):
        A = json.load(open(cj))
        if all(_ok(A.get(k)) for k in ('lo', 'mid', 'cam')): return A
    t0 = time.time()
    im = bpy.data.images.load(path, check_existing=False)
    w, h = im.size
    px = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(px)
    bpy.data.images.remove(im)
    px = px.reshape(h, w, 4)[:, :, :3]
    Y = px @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    f = 16; Yc = Y[:h - h % f, :w - w % f].reshape(h // f, f, w // f, f).mean(axis=(1, 3))
    Yc[: Yc.shape[0] // 2 - 1] = 0                        # only at/above the horizon (row 0 = bottom)
    j, i = np.unravel_index(np.argmax(Yc), Yc.shape)
    r0, r1 = max(0, j * f - 2 * f), min(h, (j + 1) * f + 2 * f)
    cols = np.arange(i * f - 2 * f, (i + 1) * f + 2 * f) % w
    win = Y[r0:r1][:, cols]
    jj, ii = np.unravel_index(np.argmax(win), win.shape)
    pj, pi = r0 + jj, int(cols[ii])
    u = (pi + 0.5) / w; v = (pj + 0.5) / h
    el = (v - 0.5) * math.pi; phi = (u - 0.5) * 2 * math.pi
    sd = np.array([-math.cos(phi) * math.cos(el), math.sin(phi) * math.cos(el), math.sin(el)])
    # window of +-7 degrees around the peak, angular distance of every pixel to the sun
    rad = int(math.ceil(7.0 / 180.0 * h)); rr0, rr1 = max(0, pj - rad), min(h, pj + rad + 1)
    cw = int(math.ceil(rad / max(0.15, math.cos(el)))); cc = np.arange(pi - cw, pi + cw + 1) % w
    lat = ((np.arange(rr0, rr1) + 0.5) / h - 0.5) * math.pi
    lon = ((cc + 0.5) / w - 0.5) * 2 * math.pi
    LA, LO = np.meshgrid(lat, lon, indexing='ij')
    D = np.stack([-np.cos(LO) * np.cos(LA), np.sin(LO) * np.cos(LA), np.sin(LA)], axis=-1)
    ang = np.degrees(np.arccos(np.clip(D @ sd, -1, 1)))
    wY = Y[rr0:rr1][:, cc]; wP = px[rr0:rr1][:, cc]
    dom = (2 * math.pi / w) * (math.pi / h) * np.cos(LA)
    ann = (ang > 4.0) & (ang < 6.5)
    Lref = float(np.median(wY[ann])) if ann.any() else float(np.median(Y))
    ref_rgb = [float(np.median(wP[ann][:, c])) for c in range(3)] if ann.any() else [Lref] * 3
    disk = ang < 3.0
    E_sun = float(np.sum(np.clip(wY[disk] - Lref, 0, None) * dom[disk]))
    sun_rgb = [float(np.sum(np.clip(wP[disk][:, c] - ref_rgb[c], 0, None) * dom[disk])) for c in range(3)]
    peak = float(Y[pj, pi])
    # sky irradiance on a horizontal plane with the sun disk replaced by the surrounding sky
    Ys = Y.copy(); sub = Ys[rr0:rr1][:, cc]; sub[ang < 3.5] = Lref; Ys[rr0:rr1, cc] = sub
    k = 8; Yk = Ys[:h - h % k, :w - w % k].reshape(h // k, k, w // k, k).mean(axis=(1, 3))
    latk = ((np.arange(Yk.shape[0]) + 0.5) / Yk.shape[0] - 0.5) * math.pi
    domk = (2 * math.pi / Yk.shape[1]) * (math.pi / Yk.shape[0]) * np.cos(latk)
    up = latk > 0
    E_sky_h = float(np.sum(Yk[up] * (np.sin(latk[up]) * domk[up])[:, None]))
    has_sun = bool(peak > 25.0 * max(Lref, 1e-6) and E_sun > 0.15 * E_sky_h and el > math.radians(-1.0))
    # derivatives: lighting 2k (exact area average), 4k, half-float camera copy (8k)
    def down(a, kk): return a[:a.shape[0] - a.shape[0] % kk, :a.shape[1] - a.shape[1] % kk].reshape(a.shape[0] // kk, kk, a.shape[1] // kk, kk, 3).mean(axis=(1, 3))
    lo = os.path.join(HDRCACHE, base + '_2k.hdr'); mid = os.path.join(HDRCACHE, base + '_4k.hdr'); cam = os.path.join(HDRCACHE, base + '_cam.exr')
    if not _ok(lo): _save_float_image(down(px, max(1, w // 2048)), lo, 'HDR')
    if not _ok(mid): _save_float_image(down(px, max(1, w // 4096)) if w > 4096 else px, mid, 'HDR')
    if not _ok(cam): _save_float_image(np.minimum(px, 60000.0), cam, 'OPEN_EXR')
    A = dict(src=path, w=w, h=h, u=u, v=v, el=math.degrees(el), peak=peak, E_sun=E_sun, sun_rgb=sun_rgb, Lref=Lref,
             ref_rgb=ref_rgb, E_sky_h=E_sky_h, has_sun=has_sun, lo=lo, mid=mid, cam=cam)
    json.dump(A, open(cj, 'w'), indent=1)
    print('HDRI analysed %s in %.1fs: el %.1f  E_sun %.2f  E_sky_h %.2f  sun %s' % (base, time.time() - t0, A['el'], E_sun, E_sky_h, has_sun))
    return A

def hdri_sun(path):
    """(u, v, peak) of the sun in an equirect HDRI (kept for compatibility)"""
    A = hdri_analyze(path); return A['u'], A['v'], A['peak']

DUST_K = 0.85                     # direct-beam loss to dust/haze (the lost light comes back as the compositor haze)
DUST_TINT = (1.0, 0.955, 0.89)
OMEGA_SUN = 2 * math.pi * (1 - math.cos(math.radians(0.27)))     # solid angle of the 0.54 deg solar disk

def sun_sky_ratio(el_deg):
    """direct-normal sun irradiance / diffuse sky irradiance on a horizontal plane for a hazy tropical sky, as a function of
    sun elevation (Kasten-Young air mass, broadband extinction): ~6 at the zenith, ~2 at 10 deg, ~0.5 at 2 deg."""
    e = max(1.0, el_deg)
    m = 1.0 / (math.sin(math.radians(e)) + 0.50572 * (e + 6.07995) ** -1.6364)
    return 6.0 * math.exp(-0.25 * (m - 1.0))

def finalize_world():
    """after the shot table has (re)aimed the sun (shots.aim_sun): recompute a synthetic sun for its final elevation, the
    exposure meter and the haze colour, and move the camera-visible sun disk to where the Sun light really is."""
    A = WORLD.get('A'); sun = WORLD.get('sun'); sd = WORLD.get('sundir')
    if not (CYCLES and A and sun and sd is not None): return
    el = math.degrees(math.asin(max(-1.0, min(1.0, sd.normalized().z))))
    sky_k = WORLD.get('strength', 1.0)
    if WORLD.get('synthetic'):
        energy = A['E_sky_h'] * sun_sky_ratio(el) * WORLD['synth_k'] * sky_k if el > -0.5 else 0.0
        sun.data.energy = energy; WORLD['base_energy'] = energy
    energy = WORLD['base_energy']
    E_h = energy * max(0.0, math.sin(math.radians(el))) + A['E_sky_h'] * sky_k
    WORLD['E_h'] = E_h; WORLD['sun_el'] = el
    WORLD['ev'] = max(-12.0, min(12.0, math.log2(math.pi / max(E_h, 1e-5)) + EV_BIAS))
    nt = WORLD['world'].node_tree
    if 'SUNDOT' in nt.nodes:
        nt.nodes['SUNDOT'].inputs[1].default_value = tuple(sd.normalized())
        nt.nodes['SUNL'].outputs[0].default_value = min(60000.0, energy / OMEGA_SUN) if el > -0.3 else 0.0
        nt.nodes['SUNRGB'].outputs[0].default_value = tuple(WORLD['base_color'][:3]) + (1.0,)
    fm = COMP.get('fogmix'); hp = WORLD.get('haze_params')
    if fm and hp: fm.inputs[2].default_value = tuple(c * E_h / math.pi * 0.9 for c in lin(hp[1])[:3]) + (1.0,)
    print('SUN final el %.1f  %.2f W/m2  E_h %.2f  EV %+.2f%s' % (el, energy, E_h, WORLD['ev'], '  (synthetic sun)' if WORLD.get('synthetic') else ''))

def setup_world(hdri, strength=1.0, sun_az=None, sun_energy=4.0, sun_color=(1, 0.9, 0.8), sun_angle=1.2,
                sky_clamp=6.0, bg_strength=None, sat=1.0):
    """HDRI lights the scene (looked up in assets/hdri_hi 8k first, then assets/hdri 4k); the HDRI's own sun is masked
    out of the lighting and replaced by a real Sun light pointing the same way, with the irradiance and colour measured from
    the HDRI (Cycles). Skies without a sun disk get a synthetic sun from their own sky irradiance (sun_sky_ratio).
    sun_az rotates the HDRI to put the sun where the shot wants it (azimuth in degrees, 0 = +Y, 90 = +X).
    Exposure is metered from the HDRI; camera rays see a sun disk exactly where the Sun light is (finalize_world)."""
    if not CYCLES:
        return setup_world_eevee(hdri, strength, sun_az, sun_energy, sun_color, sun_angle, sky_clamp, bg_strength, sat)
    name = swap_hdri(hdri, sun_energy)
    path = hdri_file(name); A = hdri_analyze(path)
    u, v = A['u'], A['v']
    el = (v - 0.5) * math.pi
    phi = (u - 0.5) * 2 * math.pi          # blender equirect: u = atan2(y, -x)/2pi + .5
    d_h = Vector((-math.cos(phi) * math.cos(el), math.sin(phi) * math.cos(el), math.sin(el)))
    hdr_az = math.degrees(math.atan2(d_h.x, d_h.y))
    rotz = 0.0 if sun_az is None else math.radians(sun_az - hdr_az)
    sky_k = arg('--sky-k', 1.0, float)
    w = bpy.data.worlds.new('W'); scene.world = w; w.use_nodes = True; nt = w.node_tree
    out = nt.nodes['World Output']; bg = nt.nodes['Background']; bg.name = 'BG'
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Rotation'].default_value = (0, 0, rotz); L(nt, tc.outputs['Generated'], mp.inputs['Vector'])
    env_cam = nt.nodes.new('ShaderNodeTexEnvironment'); env_cam.name = 'ENV_CAM'
    env_cam.image = bpy.data.images.load(A['cam'], check_existing=True)
    env_lo = nt.nodes.new('ShaderNodeTexEnvironment'); env_lo.name = 'ENV_LO'
    env_lo.image = bpy.data.images.load(A['lo'], check_existing=True)
    for e in (env_cam, env_lo): L(nt, mp.outputs['Vector'], e.inputs['Vector'])
    sd = Vector(d_h); sd.rotate(Euler((0, 0, -rotz)))
    # sun mask (world space): the disk + aureole are replaced by the surrounding sky for lighting rays
    nrm = nt.nodes.new('ShaderNodeVectorMath'); nrm.operation = 'NORMALIZE'; L(nt, tc.outputs['Generated'], nrm.inputs[0])
    dt = nt.nodes.new('ShaderNodeVectorMath'); dt.operation = 'DOT_PRODUCT'; L(nt, nrm.outputs[0], dt.inputs[0])
    dt.inputs[1].default_value = tuple(sd)
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = math.cos(math.radians(4.0))
    mr.inputs['From Max'].default_value = math.cos(math.radians(2.5)); L(nt, dt.outputs['Value'], mr.inputs['Value'])
    ref = tuple(A['ref_rgb']) + (1.0,)
    col_lo = env_lo.outputs['Color']; col_cam = env_cam.outputs['Color']
    if sat != 1.0:
        for nm_ in ('lo', 'cam'):
            hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = sat
            L(nt, col_lo if nm_ == 'lo' else col_cam, hs.inputs['Color'])
            if nm_ == 'lo': col_lo = hs.outputs['Color']
            else: col_cam = hs.outputs['Color']
    if A['has_sun']:
        col_lo = mixc(nt, mr.outputs['Result'], col_lo, ref)
        col_cam = mixc(nt, mr.outputs['Result'], col_cam, ref)     # the HDRI's own disk is redrawn at the light (below)
    # camera-visible sun disk + dusty aureole at the Sun light's direction (set by finalize_world after any re-aim)
    dt2 = nt.nodes.new('ShaderNodeVectorMath'); dt2.name = 'SUNDOT'; dt2.operation = 'DOT_PRODUCT'
    L(nt, nrm.outputs[0], dt2.inputs[0]); dt2.inputs[1].default_value = tuple(sd)
    md = nt.nodes.new('ShaderNodeMapRange'); md.inputs['From Min'].default_value = math.cos(math.radians(0.30))
    md.inputs['From Max'].default_value = math.cos(math.radians(0.24)); L(nt, dt2.outputs['Value'], md.inputs['Value'])
    ma = nt.nodes.new('ShaderNodeMapRange'); ma.inputs['From Min'].default_value = math.cos(math.radians(6.0))
    ma.inputs['From Max'].default_value = 1.0; L(nt, dt2.outputs['Value'], ma.inputs['Value'])
    aur = math_node(nt, 'POWER', ma.outputs['Result'], None, vb=8.0)
    srgbn = nt.nodes.new('ShaderNodeRGB'); srgbn.name = 'SUNRGB'; srgbn.outputs[0].default_value = (1, 1, 1, 1)
    sln = value(nt, 'SUNL', 0.0)
    kd = math_node(nt, 'MULTIPLY', md.outputs['Result'], sln.outputs[0])
    ka = math_node(nt, 'MULTIPLY', math_node(nt, 'MULTIPLY', aur, sln.outputs[0]), None, vb=2.0e-5)
    col_cam = mixc(nt, None, col_cam, mixc(nt, None, srgbn.outputs[0], kd, 'MULTIPLY', 1.0), 'ADD', 1.0)
    col_cam = mixc(nt, None, col_cam, mixc(nt, None, srgbn.outputs[0], ka, 'MULTIPLY', 1.0), 'ADD', 1.0)
    lp = nt.nodes.new('ShaderNodeLightPath')
    sky = mixc(nt, lp.outputs['Is Camera Ray'], col_lo, col_cam)
    # regrade to the navy studio
    gv = value(nt, 'GRADE', 0.0)
    studio_light = (0.30, 0.36, 0.46, 1.0)
    graded_cam = mixc(nt, gv.outputs[0], sky, NAVY_EMIT)
    graded_light = mixc(nt, gv.outputs[0], sky, studio_light)
    fin = mixc(nt, lp.outputs['Is Camera Ray'], graded_light, graded_cam)
    L(nt, fin, bg.inputs['Color'])
    # lighting rays see the sky FILL_K brighter (camera rays and the exposure meter do not): sunlit surfaces barely change
    # (the sky is ~15-25 % of their light), shadows open up ~1/3 stop - the gentle fill the op04 test frame asked for
    st = value(nt, 'STRENGTH', sky_k * FILL_K); bgs = value(nt, 'BGSTR', sky_k)
    sstr = mixf(nt, lp.outputs['Is Camera Ray'], st.outputs[0], bgs.outputs[0])
    gstr = mixf(nt, gv.outputs[0], sstr, 1.0)
    L(nt, gstr, bg.inputs['Strength'])
    S(w.cycles, 'sampling_method', 'MANUAL'); S(w.cycles, 'sample_map_resolution', 2048)
    S(w, 'sun_threshold', 1000.0)
    # Sun light: irradiance + colour measured from the HDRI, minus dust. A sky without a sun disk (sun at/below the horizon,
    # or overcast) gets a synthetic sun: its own sky irradiance x the clear/hazy-sky direct:diffuse ratio at that elevation,
    # scaled by how strong a sun the preset asked for (7 W/m2 = full); colour from the preset.
    synthetic = False; synth_k = 0.0
    if A['has_sun']:
        srgb_ = A['sun_rgb']; mxc = max(srgb_) or 1.0
        col = [srgb_[c] / mxc * DUST_TINT[c] for c in range(3)]; mxc = max(col); col = [c / mxc for c in col]
        energy = A['E_sun'] * DUST_K * sky_k * arg('--sun-k', 1.0, float); ang = 0.7
    else:
        col = [sun_color[c] * DUST_TINT[c] for c in range(3)]; mxc = max(col); col = [c / mxc for c in col]
        synthetic = True; synth_k = min(1.0, max(0.0, sun_energy) / 7.0) * arg('--sun-k', 1.0, float)
        energy = A['E_sky_h'] * sun_sky_ratio(math.degrees(el)) * synth_k * sky_k
        ang = max(0.7, sun_angle)
    Ld = bpy.data.lights.new('sun', 'SUN'); Ld.energy = energy; Ld.color = col; Ld.angle = math.radians(ang)
    so = bpy.data.objects.new('sun', Ld); COLL.objects.link(so)
    so.rotation_mode = 'QUATERNION'; so.rotation_quaternion = (-sd).to_track_quat('-Z', 'Y')
    E_h = energy * max(0.0, math.sin(el)) + A['E_sky_h'] * sky_k
    ev = max(-12.0, min(12.0, math.log2(math.pi / max(E_h, 1e-5)) + EV_BIAS))
    WORLD.update(dict(world=w, sun=so, sundir=sd, sun_el=math.degrees(el), sun_az=math.degrees(math.atan2(sd.x, sd.y)),
                      base_energy=energy, base_color=tuple(col), strength=sky_k, ev=ev, E_h=E_h, hdri=name, A=A,
                      preset_sun=sun_energy, synthetic=synthetic, synth_k=synth_k))
    nt.nodes['SUNL'].outputs[0].default_value = min(60000.0, energy / OMEGA_SUN) if el > -0.005 else 0.0
    nt.nodes['SUNRGB'].outputs[0].default_value = tuple(col) + (1.0,)
    print('HDRI %s (preset %s) sun el %.1f az %.1f  E_sun %.2f -> sun %.2f W/m2  E_h %.2f  EV %+.2f' % (
        name, hdri, WORLD['sun_el'], WORLD['sun_az'], A['E_sun'], energy, E_h, ev))
    return w

def setup_world_eevee(hdri, strength=1.0, sun_az=None, sun_energy=4.0, sun_color=(1, 0.9, 0.8), sun_angle=1.2,
                      sky_clamp=6.0, bg_strength=None, sat=1.0):
    """EEVEE fallback: the original look (preset sun energy, clamp, 4k sky)."""
    p4 = os.path.join(HDRDIR, hdri + '_4k.hdr')
    A = hdri_analyze(p4 if _ok(p4) else hdri_file(hdri))
    path = p4 if _ok(p4) else A['mid']
    u, v, pk = A['u'], A['v'], A['peak']
    el = (v - 0.5) * math.pi
    phi = (u - 0.5) * 2 * math.pi
    d_h = Vector((-math.cos(phi) * math.cos(el), math.sin(phi) * math.cos(el), math.sin(el)))
    hdr_az = math.degrees(math.atan2(d_h.x, d_h.y))
    rot = 0.0 if sun_az is None else math.radians(sun_az - hdr_az)
    rotz = rot
    w = bpy.data.worlds.new('W'); scene.world = w; w.use_nodes = True; nt = w.node_tree
    out = nt.nodes['World Output']; bg = nt.nodes['Background']; bg.name = 'BG'
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Rotation'].default_value = (0, 0, rotz); L(nt, tc.outputs['Generated'], mp.inputs['Vector'])
    env = nt.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(path, check_existing=True)
    L(nt, mp.outputs['Vector'], env.inputs['Vector'])
    col = env.outputs['Color']
    if sat != 1.0:
        hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = sat; L(nt, col, hs.inputs['Color']); col = hs.outputs['Color']
    clamp = mixc(nt, None, col, (sky_clamp, sky_clamp, sky_clamp, 1), 'DARKEN', 1.0)
    lp = nt.nodes.new('ShaderNodeLightPath')
    sky = mixc(nt, lp.outputs['Is Camera Ray'], clamp, col)
    gv = value(nt, 'GRADE', 0.0)
    studio_light = (0.30, 0.36, 0.46, 1.0)
    graded_cam = mixc(nt, gv.outputs[0], sky, NAVY_EMIT)
    graded_light = mixc(nt, gv.outputs[0], sky, studio_light)
    fin = mixc(nt, lp.outputs['Is Camera Ray'], graded_light, graded_cam)
    L(nt, fin, bg.inputs['Color'])
    st = value(nt, 'STRENGTH', strength); bgs = value(nt, 'BGSTR', bg_strength if bg_strength else strength)
    sstr = mixf(nt, lp.outputs['Is Camera Ray'], st.outputs[0], bgs.outputs[0])
    gstr = mixf(nt, gv.outputs[0], sstr, 1.0)
    L(nt, gstr, bg.inputs['Strength'])
    S(w, 'sun_threshold', 1000.0)
    sd = Vector(d_h); sd.rotate(Euler((0, 0, -rotz)))
    Ld = bpy.data.lights.new('sun', 'SUN'); Ld.energy = sun_energy; Ld.color = sun_color[:3]; Ld.angle = math.radians(sun_angle)
    S(Ld, 'shadow_softness_factor', 1.0); S(Ld, 'use_shadow_jitter', JITTER); S(Ld, 'shadow_filter_radius', 3.0)
    so = bpy.data.objects.new('sun', Ld); COLL.objects.link(so)
    so.rotation_mode = 'QUATERNION'; so.rotation_quaternion = (-sd).to_track_quat('-Z', 'Y')
    WORLD.update(dict(world=w, sun=so, sundir=sd, sun_el=math.degrees(el), sun_az=math.degrees(math.atan2(sd.x, sd.y)),
                      base_energy=sun_energy, base_color=tuple(sun_color[:3]), strength=strength, ev=0.0, E_h=math.pi, hdri=hdri))
    print('HDRI', hdri, 'sun el %.1f az %.1f (hdri az %.1f) peak %.1f' % (WORLD['sun_el'], WORLD['sun_az'], hdr_az, pk))
    return w

def haze(density=0.004, color='#F3E6D6', aniso=0.55, size=(400, 400, 60), center=(0, 0, 0)):
    """atmospheric haze. Cycles default: parameters only -> compositor mist/fog (setup_compositor). --haze volume: a cheap
    homogeneous volume box (no procedural density, so Cycles takes the fast homogeneous path). EEVEE: height-falloff box."""
    WORLD['haze_params'] = (density, color, aniso)
    if HAZE_MODE == 'off' or (CYCLES and HAZE_MODE != 'volume'):
        return None
    bm = bmesh.new(); boxc(bm, (center[0], center[1], size[2] / 2 - 0.5), size)
    m = bpy.data.materials.new('haze'); m.use_nodes = True; nt = m.node_tree
    nt.nodes.remove(nt.nodes['Principled BSDF'])
    pv = nt.nodes.new('ShaderNodeVolumePrincipled'); pv.name = 'VOL'
    pv.inputs['Density'].default_value = density; pv.inputs['Anisotropy'].default_value = aniso
    pv.inputs['Color'].default_value = lin(color)
    dv = value(nt, 'HAZE_D', density * (HAZE_K if CYCLES else 1.0))
    if CYCLES:
        L(nt, dv.outputs[0], pv.inputs['Density'])
        scene.cycles.volume_bounces = 1; S(scene.cycles, 'volume_step_rate', 4.0)
    else:   # density falls off with height (ground mist)
        tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); L(nt, tc.outputs['Object'], sep.inputs[0])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -size[2] / 2; mr.inputs['From Max'].default_value = size[2] / 2
        mr.inputs['To Min'].default_value = 1.6; mr.inputs['To Max'].default_value = 0.15; L(nt, sep.outputs['Z'], mr.inputs['Value'])
        mul = math_node(nt, 'MULTIPLY', mr.outputs['Result'], dv.outputs[0])
        L(nt, mul, pv.inputs['Density'])
    L(nt, pv.outputs[0], nt.nodes['Material Output'].inputs['Volume'])
    o = new_obj('haze', bm, m); o.visible_shadow = False
    S(o, 'visible_volume_scatter', True)
    WORLD['haze'] = o
    return o

# ======================================================================= camera
class Cam:
    """full-frame (36 mm) cine camera with real focal lengths / f-stops from the shot table; 9-blade iris, slight oval bokeh."""
    def __init__(self, lens=35.0, fstop=2.0, sensor=36.0):
        cd = bpy.data.cameras.new('cam'); cd.lens = lens; cd.sensor_width = sensor; cd.sensor_fit = 'HORIZONTAL'
        cd.clip_start = 0.05; cd.clip_end = 3000
        cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop; cd.dof.aperture_blades = 9; cd.dof.aperture_rotation = 0.3
        cd.dof.aperture_ratio = 1.25           # slightly oval bokeh: an anamorphic hint
        self.ob = bpy.data.objects.new('cam', cd); COLL.objects.link(self.ob); scene.camera = self.ob
        self.pos, self.tgt, self.lens, self.focus, self.fstop = [], [], [], [], []
        self.smooth = False
    # keys: list of (t, value) ; cubic smooth (Catmull-Rom with eased ends)
    def path(self, pos, tgt, lens=None, focus=None, fstop=None, smooth=False):
        """smooth=True: one continuous Catmull-Rom move through every key (no settle at interior keys)"""
        self.smooth = smooth
        self.pos = [(t, Vector(p)) for t, p in pos]; self.tgt = [(t, Vector(p)) for t, p in tgt]
        if lens: self.lens = lens
        if focus: self.focus = [(t, Vector(p) if not isinstance(p, (int, float)) else p) for t, p in focus]
        if fstop: self.fstop = fstop
    def update(self, t):
        sp = spline_cr if self.smooth else spline
        p = sp(self.pos, t); g = sp(self.tgt, t)
        self.ob.location = p
        d = g - p; self.ob.rotation_mode = 'QUATERNION'; self.ob.rotation_quaternion = d.to_track_quat('-Z', 'Y')
        if self.lens: self.ob.data.lens = spline1(self.lens, t)
        if self.focus:
            f = spline(self.focus, t) if not isinstance(self.focus[0][1], (int, float)) else spline1(self.focus, t)
            dist = (f - p).length if isinstance(f, Vector) else f
            self.ob.data.dof.focus_distance = max(0.2, dist)
        else:
            self.ob.data.dof.focus_distance = max(0.2, d.length)
        if self.fstop: self.ob.data.dof.aperture_fstop = spline1(self.fstop, t)

def _seg(keys, t):
    if t <= keys[0][0]: return 0, 0.0
    if t >= keys[-1][0]: return len(keys) - 2, 1.0
    for i in range(len(keys) - 1):
        if keys[i][0] <= t <= keys[i + 1][0]:
            return i, (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0])

def _hermite_ease(s, vs, ve):
    """normalised time warp with start/end speeds vs/ve (1 = linear speed, 0 = at rest)"""
    return (vs + ve - 2) * s ** 3 + (3 - 2 * vs - ve) * s ** 2 + vs * s

SPLINE_END_VEL = [0.6]
def spline(keys, t, vs0=0.6):
    """camera path: straight segments between keys, each with an eased time warp. The path moves at a soft
    constant-ish speed at the start/end of the shot (it reads as a move already under way) and settles at
    interior keys (so a dolly can hand over to a crane without overshoot)."""
    if len(keys) == 1: return Vector(keys[0][1])
    i, s = _seg(keys, t); n = len(keys) - 1
    vs = vs0 if i == 0 else 0.0; ve = SPLINE_END_VEL[0] if i == n - 1 else 0.0
    w = _hermite_ease(min(max(s, 0.0), 1.0), vs, ve)
    return Vector(keys[i][1]).lerp(Vector(keys[i + 1][1]), w)

def spline_cr(keys, t, vs=0.6, ve=None):
    """one continuous move through all keys: cubic Hermite with Catmull-Rom tangents (time-weighted), eased at the two
    ends only (soft start / end speed like spline()), so interior keys are passed through without stopping"""
    if len(keys) == 1: return Vector(keys[0][1])
    ve = SPLINE_END_VEL[0] if ve is None else ve
    ta, tb = keys[0][0], keys[-1][0]
    if t <= ta: return Vector(keys[0][1])
    if t >= tb: return Vector(keys[-1][1])
    tt = ta + (tb - ta) * _hermite_ease((t - ta) / (tb - ta), vs, ve)
    P = [Vector(k[1]) for k in keys]; T = [k[0] for k in keys]; n = len(keys)
    def tan(i):
        if i == 0: return (P[1] - P[0]) / (T[1] - T[0])
        if i == n - 1: return (P[-1] - P[-2]) / (T[-1] - T[-2])
        return (P[i + 1] - P[i - 1]) / (T[i + 1] - T[i - 1])
    i = 0
    for k in range(n - 1):
        if T[k] <= tt <= T[k + 1]: i = k; break
    h = T[i + 1] - T[i]; s = (tt - T[i]) / h
    h00 = 2 * s ** 3 - 3 * s ** 2 + 1; h10 = s ** 3 - 2 * s ** 2 + s; h01 = -2 * s ** 3 + 3 * s ** 2; h11 = s ** 3 - s ** 2
    return P[i] * h00 + tan(i) * (h10 * h) + P[i + 1] * h01 + tan(i + 1) * (h11 * h)

def spline1(keys, t):
    i, s = _seg(keys, t); s = ease(s)
    return keys[i][1] + (keys[i + 1][1] - keys[i][1]) * s if len(keys) > 1 else keys[0][1]

# ======================================================================= compositor
COMP = {}
MIST_D = 800.0               # mist pass range (m); the far ground stops at 780 m (envs.ground) so only sky reads as mist 1
MIST_START = 6.0             # no haze inside the first 6 m (rooms, desks, close-ups)
LENS_IN_COMP = CYCLES        # Cycles: CA + vignette are compositor nodes; EEVEE keeps the numpy post versions
CA0, VIG0 = 0.006, 0.38
FILL_K = arg('--fill-k', 1.25, float)    # exteriors: sky (fill) light x this for lighting rays only, metered exposure unchanged
SHADOW_LIFT = arg('--lift', 0.004, float)  # grade lift, applied at display exposure (see setup_compositor)
def setup_compositor(glare=0.35, grade=1.0, warm=0.06, teal=0.05, contrast=1.0):
    sc = scene; sc.use_nodes = True; nt = sc.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    rl = nt.nodes.new('CompositorNodeRLayers')
    img_ = rl.outputs['Image']
    hp = WORLD.get('haze_params')
    def cm(op, a, b=None, vb=0.0, va=0.0, clamp=False):
        n = nt.nodes.new('CompositorNodeMath'); n.operation = op; n.use_clamp = clamp
        if isinstance(a, (int, float)): n.inputs[0].default_value = a
        else: nt.links.new(a, n.inputs[0])
        if b is None: n.inputs[1].default_value = vb
        else: nt.links.new(b, n.inputs[1])
        return n.outputs[0]
    if CYCLES and hp and HAZE_MODE == 'mist':
        # Dusty air from the mist pass, built so anti-aliased edges cannot glow (test frame op04: white halo round the
        # tree against the sky). The old fog was f = 1 - exp(-sigma * d) of the pixel's AVERAGED mist; at a leaf edge the
        # average of "tree at 10 m" and "sky" is a fake distance of ~500 m, so the edge got full fog. Now:
        #  * the mist pass itself carries the distance curve, applied per SAMPLE by Cycles (inverse-quadratic falloff,
        #    6 m start), so the fog factor is LINEAR in the pass and averages exactly like the samples do: f = A * m;
        #  * the sky (m = 1) gets a lighter cap fsky through a mask that is dilated 1 px and softened 1 px, so the
        #    partly-sky edge pixels take the sky's lighter haze too (weighted down where the edge is distant geometry).
        dens, hcol, _ = hp; sig = dens * HAZE_K * 1.25
        w = sc.world; ms = w.mist_settings; ms.start = MIST_START; ms.depth = MIST_D - MIST_START; ms.falloff = 'INVERSE_QUADRATIC'
        A = min(0.95, 1.0 - math.exp(-sig * 450.0))
        fsky = min(0.22, 1.0 - math.exp(-sig * 250.0), A)
        m_ = rl.outputs['Mist']
        skym = cm('GREATER_THAN', m_, vb=0.9995)
        dl = nt.nodes.new('CompositorNodeDilateErode'); dl.mode = 'DISTANCE'; dl.distance = 1
        nt.links.new(skym, dl.inputs[0])
        bl_ = nt.nodes.new('CompositorNodeBlur'); bl_.filter_type = 'GAUSS'; bl_.use_relative = False; bl_.size_x = 1; bl_.size_y = 1
        nt.links.new(dl.outputs[0], bl_.inputs['Image'])
        er = nt.nodes.new('CompositorNodeDilateErode'); er.mode = 'DISTANCE'; er.distance = -1     # min mist of the neighbours
        nt.links.new(m_, er.inputs[0])
        wgt = cm('MULTIPLY', bl_.outputs['Image'], cm('SUBTRACT', 1.0, cm('MULTIPLY', er.outputs[0], vb=0.6)))
        wgt = cm('MAXIMUM', skym, wgt, clamp=True)
        f = cm('MULTIPLY', cm('MULTIPLY', m_, vb=A), cm('SUBTRACT', 1.0, cm('MULTIPLY', wgt, vb=1.0 - fsky / A)))
        fk = nt.nodes.new('CompositorNodeValue'); fk.outputs[0].default_value = 1.0
        f = cm('MULTIPLY', f, fk.outputs[0], clamp=True)
        E_h = WORLD.get('E_h', math.pi)
        fogc = tuple(c * E_h / math.pi * 0.9 for c in lin(hcol)[:3]) + (1.0,)
        fm = nt.nodes.new('CompositorNodeMixRGB'); nt.links.new(f, fm.inputs[0]); nt.links.new(img_, fm.inputs[1])
        fm.inputs[2].default_value = fogc
        img_ = fm.outputs['Image']; COMP['fogk'] = fk; COMP['fogmix'] = fm
    gl = nt.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'HIGH'; gl.size = 9
    gl.threshold = 0.85; gl.mix = -1 + glare
    nt.links.new(img_, gl.inputs['Image']); img_ = gl.outputs['Image']
    if LENS_IN_COMP:
        ld = nt.nodes.new('CompositorNodeLensdist'); S(ld, 'use_fit', True); S(ld, 'use_jitter', False); S(ld, 'use_projector', False)
        ld.inputs[1].default_value = 0.0; ld.inputs[2].default_value = CA0      # [1] distortion, [2] dispersion (4.2 names vary)
        nt.links.new(img_, ld.inputs[0]); img_ = ld.outputs[0]
        el_ = nt.nodes.new('CompositorNodeEllipseMask'); el_.x = 0.5; el_.y = 0.5; el_.width = 1.0; el_.height = 0.92; el_.mask_type = 'ADD'
        el_.inputs['Mask'].default_value = 0.0; el_.inputs['Value'].default_value = 1.0
        bl = nt.nodes.new('CompositorNodeBlur'); bl.filter_type = 'FAST_GAUSS'; bl.use_relative = True
        bl.factor_x = 22.0; bl.factor_y = 22.0; nt.links.new(el_.outputs['Mask'], bl.inputs['Image'])
        vm = nt.nodes.new('CompositorNodeMixRGB'); vm.blend_type = 'MULTIPLY'; vm.inputs[0].default_value = VIG0
        nt.links.new(img_, vm.inputs[1]); nt.links.new(bl.outputs['Image'], vm.inputs[2]); img_ = vm.outputs['Image']
        COMP.update(ca=ld, vig=vm)
    # Grade. The compositor runs on scene-linear values BEFORE the view exposure, and a lift adds a fixed offset there,
    # so the old teal lift (red 1 - 0.8 teal: -0.05 on red) crushed every shadow and turned the +3..+5 EV interiors
    # black-teal. The grade now runs at display exposure (x 2^EV in, / 2^EV out, EV set per frame by Shot._update) and the
    # lift only RAISES shadows a touch (cool tint), so exteriors keep their dawn / golden mood with open shadows.
    ein = nt.nodes.new('CompositorNodeExposure'); ein.inputs['Exposure'].default_value = 0.0
    nt.links.new(img_, ein.inputs['Image'])
    cb = nt.nodes.new('CompositorNodeColorBalance'); cb.correction_method = 'LIFT_GAMMA_GAIN'
    lf = SHADOW_LIFT
    cb.lift = (1 + lf, 1 + lf + teal * 0.08, 1 + lf + teal * 0.22)   # open, slightly cool shadows
    cb.gamma = (1.0, 1.0, 1.0)
    cb.gain = (1 + warm, 1 + warm * 0.35, 1 - warm * 0.6)         # warm highlights
    nt.links.new(ein.outputs['Image'], cb.inputs['Image'])
    eout = nt.nodes.new('CompositorNodeExposure'); eout.inputs['Exposure'].default_value = 0.0
    nt.links.new(cb.outputs['Image'], eout.inputs['Image'])
    gmix = nt.nodes.new('CompositorNodeMixRGB'); gmix.name = 'GRADEMIX'; gmix.inputs[0].default_value = grade
    nt.links.new(img_, gmix.inputs[1]); nt.links.new(eout.outputs['Image'], gmix.inputs[2])
    comp = nt.nodes.new('CompositorNodeComposite'); nt.links.new(gmix.outputs['Image'], comp.inputs['Image'])
    COMP.update(glare=gl, grade=gmix, base_glare=glare, base_grade=grade, ev_in=ein, ev_out=eout)

# ======================================================================= post (numpy, after save): grain, bars (+ CA/vignette on EEVEE)
POST = {'ca': 1.0, 'grain': 1.0, 'vig': 1.0, 'bars': 1.0, 'seed': 0}
BAR_FULL = (1080 - 1920 / 2.39) / 2
GRAIN_DIR = os.path.join(ASSETS, 'overlays', 'film_grain_1080p_24f')
_GRAIN = {}
def _shift(ch, k):
    """radially scale one channel by (1+k) around the centre, bilinear"""
    h, w = ch.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx, cy = (w - 1) / 2, (h - 1) / 2
    sx = cx + (xx - cx) / (1 + k); sy = cy + (yy - cy) / (1 + k)
    x0 = np.clip(np.floor(sx).astype(np.int32), 0, w - 2); y0 = np.clip(np.floor(sy).astype(np.int32), 0, h - 2)
    fx = np.clip(sx - x0, 0, 1); fy = np.clip(sy - y0, 0, 1)
    a = ch[y0, x0]; b = ch[y0, x0 + 1]; c = ch[y0 + 1, x0]; d = ch[y0 + 1, x0 + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy

def _grain_plate(frame, h, w):
    """zero-mean grain from the CC0 48-frame plate (assets/overlays), normalised to unit std; None if unavailable"""
    if not os.path.isdir(GRAIN_DIR) or flag('--grain-noise'): return None
    k = (frame - 1) % 48 + 1
    p = os.path.join(GRAIN_DIR, 'grain_%03d.png' % k)
    if not _ok(p): return None
    gi = bpy.data.images.load(p, check_existing=False)
    if tuple(gi.size) != (w, h): bpy.data.images.remove(gi); return None
    a = np.empty(w * h * 4, np.float32); gi.pixels.foreach_get(a); bpy.data.images.remove(gi)
    g = a.reshape(h, w, 4)[:, :, :3].mean(axis=2); g -= g.mean(); s = g.std()
    return g / s if s > 1e-6 else None

def post_write(scn, *_):
    post_file(scn.render.frame_path(frame=scn.frame_current), scn.frame_current)

def post_file(path, frame):
    if not os.path.exists(path): return
    im = bpy.data.images.load(path, check_existing=False)
    w, h = im.size; px = np.empty(w * h * 4, dtype=np.float32); im.pixels.foreach_get(px)
    px = px.reshape(h, w, 4); rgb = px[:, :, :3]
    if not LENS_IN_COMP:
        k = 0.0012 * POST['ca'] * (w / 1920)
        if k > 1e-5:
            rgb[:, :, 0] = _shift(rgb[:, :, 0].copy(), k); rgb[:, :, 2] = _shift(rgb[:, :, 2].copy(), -k)
        if POST['vig'] > 0.01:
            yy, xx = np.mgrid[-1:1:h * 1j, -1:1:w * 1j]
            v = np.clip(xx * xx * 0.75 + yy * yy * 0.6 - 0.2, 0, 1) ** 1.3
            rgb *= (1 - 0.28 * POST['vig'] * v)[:, :, None]
    if POST['grain'] > 0.01:
        n = _grain_plate(frame, h, w)
        if n is None:
            rng = np.random.default_rng(1000 + frame + POST['seed'])
            n = rng.standard_normal((h, w)).astype(np.float32)
        lum = rgb.mean(axis=2)
        amp = 0.014 * POST['grain'] * (0.35 + 0.65 * np.sqrt(np.clip(lum * (1 - lum) * 4, 0, 1)))
        rgb += (n * amp)[:, :, None]
        np.clip(rgb, 0, 1, out=rgb)
    bar = int(round(BAR_FULL * POST['bars'] * h / 1080))
    if bar > 0:
        px[h - bar:, :, :3] = 0; px[:bar, :, :3] = 0     # Blender pixel rows: 0 = bottom
    px[:, :, 3] = 1
    im.pixels.foreach_set(px.ravel()); im.filepath_raw = path; im.file_format = 'PNG'; im.save(); bpy.data.images.remove(im)

# ======================================================================= texture / VRAM pass (Cycles)
def _bpp(kind, path):
    """bytes per pixel as Cycles stores it: 8-bit RGB -> uchar4, 8-bit grey -> uchar, 16-bit grey PNG -> ushort, EXR -> half4"""
    ext = os.path.splitext(path)[1].lower()
    if ext == '.exr': return 8
    if kind in ('diff', 'nor_gl'): return 8 if ext == '.png' else 4
    return 2 if ext == '.png' else 1

def _view_hits(frames, nx=32, ny=12):
    """ray-cast a grid inside the 2.39 picture at a few frames: per material hit count, distances and texel needs"""
    stats = {}; total = 0; objhits = {}
    for f in frames:
        scene.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get()
        cam = scene.camera; cd = cam.data; mw = cam.matrix_world
        fr = [mw @ v for v in cd.view_frame(scene=scene)]     # tr, br, bl, tl
        o = mw.translation
        ppm0 = cd.lens * 1920.0 / cd.sensor_width
        for i in range(nx):
            for j in range(ny):
                u = (i + 0.5) / nx; vv = 0.13 + 0.74 * (j + 0.5) / ny
                top = fr[3].lerp(fr[0], u); bot = fr[2].lerp(fr[1], u)
                d = (bot.lerp(top, vv) - o).normalized()
                total += 1
                try:
                    ok, loc, nrm, idx, ob, mtx = scene.ray_cast(dg, o, d, distance=6000.0)
                except Exception:
                    ok = False
                if not ok or ob is None: continue
                dist = max(0.05, (loc - o).length)
                mat = None
                try:
                    me = ob.data; mi = me.polygons[idx].material_index; mat = ob.material_slots[mi].material
                except Exception:
                    try: mat = ob.material_slots[0].material
                    except Exception: mat = None
                if mat is None: continue
                sc_ = max(mtx.to_scale()) if mtx else 1.0
                size = max((Vector(ob.bound_box[6]) - Vector(ob.bound_box[0]))) * sc_
                s = stats.setdefault(mat.name, dict(n=0, ppm=[], dmin=1e9, size=[]))
                s['n'] += 1; s['ppm'].append(ppm0 / dist); s['dmin'] = min(s['dmin'], dist); s['size'].append(size * ppm0 / dist)
                orig = getattr(ob, 'original', ob)
                objhits.setdefault(mat.name, {}); objhits[mat.name][orig.name] = objhits[mat.name].get(orig.name, 0) + 1
    return stats, max(1, total), objhits

QUALITY_K = arg('--texq', 1.5, float)      # texel headroom over 1 texel/pixel (DOF, grazing angles, sharpening in post)
def _want(need):
    need *= QUALITY_K
    return '1k' if need <= 900 else '2k' if need <= 1900 else '4k' if need <= 3800 else '8k'

TEXPICK = {}
def texture_pass(sh):
    """choose 1k/2k/4k/8k per texture set from what the camera actually sees, keep the total under TEX_BUDGET_MB, swap the
    image nodes, enable adaptive subdivision on at most two hero ground surfaces seen from very close."""
    t0 = time.time()
    end = sh.frames
    if sh.regrade: end = max(1, int(sh.regrade[0] * FPS))
    frames = sorted(set(int(round(1 + (end - 1) * k / 5.0)) for k in range(6)))
    stats, total, objhits = _view_hits(frames)
    cover = {m: s['n'] / total for m, s in stats.items()}
    def pct(a, q): return float(np.percentile(np.array(a), q)) if a else 0.0
    # ---- pbr sets + decals, grouped by texture id
    groups = {}
    for e in TEXREG:
        g = groups.setdefault(e['tid'], dict(need=0.0, cover=0.0, entries=[]))
        g['entries'].append(e)
        s = stats.get(e['mat'])
        if s:
            g['need'] = max(g['need'], e['tile'] * pct(s['ppm'], 95))
            g['cover'] = max(g['cover'], cover[e['mat']])
    picks = {}
    for tid, g in groups.items():
        mx = tex_maxres(tid) or '2k'
        r = _want(g['need']) if g['need'] > 0 else '1k'
        if r == '8k' and not (g['cover'] >= HERO_COVER and '8k' in [x for k_ in ('diff', 'opacity', 'disp') for x in tex_sources(tid, k_)]):
            r = '4k'
        if RES_ORDER.index(r) > RES_ORDER.index(mx): r = mx
        picks[('tid', tid)] = r
    # ---- model textures (native 2k from models_hi, 1k from models): keep native when seen close, else a 1k copy
    mgroups = {}
    for e in MODELTEX:
        g = mgroups.setdefault(e['src'], dict(need=0.0, cover=0.0, entries=[]))
        g['entries'].append(e)
        s = stats.get(e['mat'])
        if s:
            g['need'] = max(g['need'], pct(s['size'], 95)); g['cover'] = max(g['cover'], cover[e['mat']])
    for src, g in mgroups.items():
        picks[('file', src)] = 'native' if g['need'] * QUALITY_K > 900 else '1k'
    t_hits = time.time() - t0
    # ---- budget
    def cost(key, r):
        if key[0] == 'tid':
            tot = 0
            for kind in set(e['kind'] for e in groups[key[1]]['entries']):
                p = (tex_sources(key[1], kind).get(r) or tex_sources(key[1], kind).get('4k') or tex_sources(key[1], kind).get('2k') or '')
                tot += RES_PX[r] ** 2 * _bpp(kind, p if p else '.jpg')
            return tot
        src = key[1]
        try:
            ims = [e['node'].image for e in mgroups[src]['entries'] if e['node'].image]
            w_ = ims[0].size[0] if ims else 2048
        except Exception: w_ = 2048
        px_ = (w_ if r == 'native' else min(w_, 1024)) ** 2
        return px_ * (8 if src.lower().endswith('.exr') else 4)
    def total_mb(): return sum(cost(k, r) for k, r in picks.items()) / 2 ** 20
    budget = TEX_BUDGET_MB
    guard = 0
    while total_mb() > budget and guard < 400:
        guard += 1
        cands = []
        for k, r in picks.items():
            if k[0] == 'tid' and r != '1k':
                cv = groups[k[1]]['cover']; cands.append((cv, -cost(k, r), k))
            elif k[0] == 'file' and r == 'native':
                cands.append((mgroups[k[1]]['cover'] + 0.5, -cost(k, r), k))
        if not cands: break
        cands.sort(); k = cands[0][2]
        picks[k] = RES_ORDER[RES_ORDER.index(picks[k]) - 1] if k[0] == 'tid' else '1k'
    # ---- apply
    any8k = False
    for tid, g in groups.items():
        r = picks[('tid', tid)]; any8k |= r == '8k'
        for e in g['entries']:
            p = texfile(tid, e['kind'], r)
            if p and (e['node'].image is None or os.path.normcase(bpy.path.abspath(e['node'].image.filepath)) != os.path.normcase(p)):
                e['node'].image = img(p, e['nc'])
    for src, g in mgroups.items():
        if picks[('file', src)] != '1k': continue
        for e in g['entries']:
            im0 = e['node'].image
            if im0 is None or (im0.size[0] and im0.size[0] <= 1024): continue
            tag = re.sub(r'[^A-Za-z0-9_]+', '_', os.path.splitext(os.path.basename(src))[0])
            p = derive_file(src, 1024, 'm_' + tag)
            if p != src:
                im = bpy.data.images.load(p, check_existing=True); im.colorspace_settings.name = e['nc']
                S(im, 'alpha_mode', im0.alpha_mode)
                e['node'].image = im
    for im in list(bpy.data.images):
        if im.users == 0: bpy.data.images.remove(im)
    TEXPICK.clear(); TEXPICK.update({('%s:%s' % k): r for k, r in picks.items()})
    # ---- adaptive subdivision for hero ground seen from very close
    adapt = []
    if not flag('--no-adaptive'):
        cands = []
        for mname, info in MATINFO.items():
            s = stats.get(mname)
            if not (info['adaptive'] and info['dn'] is not None and s): continue
            if s['dmin'] < 2.5 and cover.get(mname, 0) >= 0.10:
                for oname, n in sorted(objhits.get(mname, {}).items(), key=lambda x: -x[1]):
                    ob = bpy.data.objects.get(oname)
                    # only compact hero surfaces (the 14 m near-ground grid, heaps): never the 120 m mid ground
                    if ob and ob.type == 'MESH' and ob.name in scene.objects and max(ob.dimensions) < 40.0:
                        cands.append((n, ob, mname))
        cands.sort(key=lambda x: -x[0]); used = set()
        for n, ob, mname in cands:
            if ob.name in used or len(used) >= 1: continue
            used.add(ob.name)
            scene.cycles.feature_set = 'EXPERIMENTAL'
            S(ob.cycles, 'use_adaptive_subdivision', True); S(ob.cycles, 'dicing_rate', 1.0)
            md = ob.modifiers.new('adaptive', 'SUBSURF'); md.subdivision_type = 'SIMPLE'; md.levels = 0; md.render_levels = 2
            info = MATINFO[mname]; mt = bpy.data.materials[mname]
            for mm in [m.material for m in ob.material_slots if m.material and m.material.name in MATINFO]:
                inf = MATINFO[mm.name]
                if inf['dn'] is not None and inf['adaptive']:
                    mm.node_tree.links.new(inf['dn'].outputs['Displacement'], inf['out'].inputs['Displacement'])
                    S(mm, 'displacement_method', 'BOTH')
                    for e in TEXREG:     # true displacement wants the 16-bit height map at >= 4k
                        if e['mat'] == mm.name and e['kind'] == 'disp' and e['tid'] == inf['tid']:
                            r = picks.get(('tid', e['tid']), '2k')
                            if RES_ORDER.index(r) < 2:
                                p = texfile(e['tid'], 'disp', '4k')
                                if p: e['node'].image = img(p, True)
            adapt.append(ob.name)
    sh.tex_mb = total_mb(); sh.adaptive = adapt; sh.cover = cover
    hist = {}
    for k, r in picks.items(): hist[r] = hist.get(r, 0) + 1
    print('BNB TEXPASS %.1fs (rays %.1fs): %d sets %s, %.0f MB, adaptive %s' % (time.time() - t0, t_hits, len(picks), hist, sh.tex_mb, adapt))

def scene_tris():
    """(triangles in unique meshes, mesh instances) of the evaluated scene: what Cycles has to build BVHs for"""
    dg = bpy.context.evaluated_depsgraph_get(); seen = set(); uniq = 0; inst = 0
    for oi in dg.object_instances:
        ob = oi.object
        if ob.type != 'MESH' or ob.data is None: continue
        inst += 1
        key = ob.data.name
        if key in seen: continue
        seen.add(key)
        try:
            n = len(ob.data.polygons); a = np.empty(n, np.int32); ob.data.polygons.foreach_get('loop_total', a)
            uniq += int(a.sum() - 2 * n)
        except Exception: pass
    return uniq, inst

# ======================================================================= shot driver
def short_id(name):
    m = re.match(r'(op\d\d|seg_S\d\d)', name); return m.group(1) if m else name

def resolve_shot(name, table):
    """'op01' -> 'op01_coldopen'; exact keys pass through"""
    if name in table: return name
    c = [k for k in table if k.startswith(name + '_') or short_id(k) == name]
    if len(c) == 1: return c[0]
    raise SystemExit('unknown or ambiguous shot %s; have %s' % (name, ', '.join(sorted(short_id(k) for k in table))))

# ======================================================================= interior exposure meter (build time, CPU ray casts)
SEE_THROUGH = ('glass_clear', 'shower_glass', 'chalk', 'rain', 'drop', 'damp')
def _cast(dg, o, d, maxd=500.0):
    """scene ray cast that passes through clear glass (and other see-through materials): (hit, loc, nrm, obj)"""
    o = Vector(o)
    for _ in range(6):
        try:
            ok, loc, nrm, idx, ob, mtx = scene.ray_cast(dg, o, d, distance=maxd)
        except Exception:
            return False, None, None, None
        if not ok: return False, None, None, None
        mat = None
        try: mat = ob.material_slots[ob.data.polygons[idx].material_index].material
        except Exception: pass
        if mat is not None and mat.name.startswith(SEE_THROUGH):
            o = loc + d * 0.002; continue
        return True, loc, nrm, ob
    return False, None, None, None

def _hemi(n, N):
    """N cosine-weighted directions around normal n (deterministic spiral)"""
    n = Vector(n).normalized()
    a = Vector((1, 0, 0)) if abs(n.x) < 0.9 else Vector((0, 1, 0))
    u = n.cross(a).normalized(); v = n.cross(u)
    out = []
    ga = math.pi * (3 - math.sqrt(5))
    for i in range(N):
        r = math.sqrt((i + 0.5) / N); ph = i * ga
        x, y = r * math.cos(ph), r * math.sin(ph); z = math.sqrt(max(0.0, 1 - r * r))
        out.append((u * x + v * y + n * z).normalized())
    return out

def interior_meter(sh, N=192):
    """Expose an interior like a camera operator would: estimate the illuminance on what the camera looks at.
    direct sky + lit outside ground seen through the window (cosine-weighted ray casts from the subject), the sun if it
    reaches the subject (15 % weight, so a sun patch stays well brighter than the room), the room's inter-reflected light
    (flux in through the window x rho / (area x (1 - rho)): the integrating-sphere estimate) and the hidden fill light.
    EV = log2(pi / E) + EV_BIAS + INT_BRIGHT (a bright, airy Indian kitchen rather than a moody one)."""
    room = WORLD['room']; A = WORLD['A']; sd = WORLD['sundir'].normalized()
    x0, x1, y0, y1, H = room['x0'], room['x1'], room['y0'], room['y1'], room['h']
    rho = room.get('rho', 0.55); rho_out = 0.22
    sky_k = WORLD.get('strength', 1.0)
    E_skyh = A['E_sky_h'] * sky_k * FILL_K               # what lighting rays see (the world STRENGTH node)
    E_sun = WORLD.get('base_energy', 0.0); E_hout = WORLD.get('E_h', math.pi)
    dg = bpy.context.evaluated_depsgraph_get()
    outside = lambda p: p.x > x1 + 0.3 or p.x < x0 - 0.4 or p.y < y0 - 0.4 or p.y > y1 + 0.4 or p.z < -0.3
    def classify(d, hit, loc):
        """'sky' (escapes upward), 'out' (lit ground / houses outside, or escapes below the horizon), None (inside)"""
        if not hit: return 'sky' if d.z >= 0 else 'out'
        return 'out' if outside(loc) else None
    # ---- flux in through the window(s) and the door opening
    phi = 0.0; win_sun = 0.0
    for wd in room['windows']:
        (cx_, cy_), (nx, ny), w, s, h = wd['c'], wd['n'], wd['w'], wd['s'], wd['h']
        nrm_w = Vector((nx, ny, 0.0)); tng = Vector((-ny, nx, 0.0))
        Aw = w * (h - s); ns = sk = ot = 0; pts = []
        for i in range(5):
            for j in range(4):
                pts.append(Vector((cx_, cy_, s + (h - s) * (j + 0.5) / 4)) + tng * (w * ((i + 0.5) / 5 - 0.5)))
        cos_in = max(0.0, sd.dot(nrm_w))
        for p in pts:
            if cos_in > 0 and sd.z > 0 and not _cast(dg, p, sd)[0]: ns += 1
            for d in _hemi(nrm_w, 48):
                hit, loc, _, _ = _cast(dg, p + d * 0.01, d)
                c = classify(d, hit, loc)
                if c == 'sky': sk += 1
                elif c == 'out': ot += 1
        n = len(pts)
        if nx > 0.5: win_sun = ns / n
        phi += Aw * (E_sun * cos_in * ns / n + E_skyh * sk / (n * 48) + rho_out * E_hout * ot / (n * 48))
    Asurf = 2 * ((x1 - x0) * (y1 - y0) + (x1 - x0) * H + (y1 - y0) * H)
    E_ind = phi * rho / (Asurf * (1 - rho))
    # ---- what the camera looks at (centre + 4 near-centre rays at 5 times before the wash)
    end = max(2, min(sh.frames, int(4.3 * FPS)))
    frames = sorted(set(int(round(1 + (end - 1) * k / 4.0)) for k in range(5)))
    pts = []
    for f in frames:
        scene.frame_set(f); dg = bpy.context.evaluated_depsgraph_get()
        cam = scene.camera; mw = cam.matrix_world; o = mw.translation
        fr = [mw @ v for v in cam.data.view_frame(scene=scene)]
        for (u, v) in ((0.5, 0.5), (0.4, 0.45), (0.6, 0.45), (0.4, 0.58), (0.6, 0.58)):
            top = fr[3].lerp(fr[0], u); bot = fr[2].lerp(fr[1], u); d = (bot.lerp(top, v) - o).normalized()
            hit, loc, nrm, ob = _cast(dg, o, d, 50.0)
            if hit and not outside(loc):
                if nrm.dot(d) > 0: nrm = -nrm
                pts.append((loc, nrm))
    Es = []; sunlit = 0
    for (p, nm) in pts:
        sk = ot = 0
        for d in _hemi(nm, N):
            hit, loc, _, _ = _cast(dg, p + nm * 0.003, d)
            c = classify(d, hit, loc)
            if c == 'sky': sk += 1
            elif c == 'out': ot += 1
        e = E_skyh * sk / N + rho_out * E_hout * ot / N
        c = nm.dot(sd)
        if c > 0 and not _cast(dg, p + nm * 0.003, sd)[0]:
            e += 0.15 * E_sun * c; sunlit += 1      # light weight: a sun patch may sit ~3 stops over the room, as in life
        Es.append(e)
    E_dir = float(np.median(Es)) if Es else 0.0
    E0 = E_dir + E_ind
    # ---- hidden fill: a soft ceiling panel (invisible to camera and reflections) worth FILL_INT of the room light
    fill_int = arg('--int-fill', 0.5, float); E_fill = fill_int * E0
    z_sub = float(np.median([p.z for p, _ in pts])) if pts else 0.9
    sx, sy = (x1 - x0) * 0.55, (y1 - y0) * 0.45; Af = sx * sy
    dz = max(0.6, H - 0.03 - z_sub); r2 = Af / math.pi
    P = E_fill * 4.0 * Af * (r2 + dz * dz) / (math.pi * r2) if E_fill > 0 else 0.0
    if P > 0:
        Ld = bpy.data.lights.new('int_fill', 'AREA'); Ld.shape = 'RECTANGLE'; Ld.size = sx; Ld.size_y = sy
        Ld.energy = P; Ld.color = (1.0, 0.95, 0.88)
        fo = bpy.data.objects.new('int_fill', Ld); COLL.objects.link(fo)
        fo.location = ((x0 + x1) / 2, (y0 + y1) / 2, H - 0.03)
        for k in ('visible_camera', 'visible_glossy', 'visible_transmission'): S(fo, k, False)
    E = E0 + E_fill
    INT_BRIGHT = arg('--int-bright', 0.6, float)
    ev_out = WORLD.get('ev', 0.0)
    ev = math.log2(math.pi / max(E, 1e-5)) + EV_BIAS + INT_BRIGHT
    ev = max(ev_out + 1.5, min(ev_out + 7.5, ev))
    M = dict(ev=ev, E=E, E_dir=E_dir, E_ind=E_ind, E_fill=E_fill, fill_w=P, phi=phi, win_sun=win_sun, pts=len(pts), sunlit=sunlit,
             over_out=ev - ev_out)
    print('BNB INTERIOR METER E %.3f (direct %.3f, bounce %.3f, fill %.3f -> %.0f W)  window flux %.2f  sun through window %.0f%%  '
          'subject pts %d (%d sunlit)  EV %+.2f (outdoor %+.2f, +%.2f)' % (E, E_dir, E_ind, E_fill, P, phi, 100 * win_sun, len(pts),
                                                                          sunlit, ev, ev_out, ev - ev_out), flush=True)
    return M

class Shot:
    def __init__(self, name, seconds, out=None, samples=None):
        self.name = name; self.id = short_id(name); self.frames = int(round(seconds * FPS)); self.seconds = seconds
        self.samples_arg = arg('--samples', None, int)
        if CYCLES: setup_render(self.frames, self.samples_arg, arg('--res', 100, int))
        else: setup_render(self.frames, self.samples_arg or samples or 12, arg('--res', 100, int))
        self.out = arg('--out', out or os.path.join(PROJ, 'out', self.id))
        os.makedirs(self.out, exist_ok=True)
        scene.render.filepath = self.out.replace('\\', '/') + '/####'
        self.cam = None; self.updaters = []; self.regrade = None; self.reg_objs = []
        self.ev = 0.0; self.ev_trim = 0.0; self.interior = False; self.tex_mb = 0.0; self.adaptive = []; self.cover = {}
        self.t0 = time.time()
    def end_regrade(self, t0, t1, r_end=9.0, r_start=260.0, bars=True):
        """crane-up regrade into the navy Build Line table: the world dissolves outward-in to navy + grid."""
        self.regrade = (t0, t1, r_end, r_start, bars)
    def on_update(self, fn): self.updaters.append(fn)
    def _update(self, scn, *_):
        t = (scn.frame_current + getattr(scn, 'frame_subframe', 0.0) - 1) / FPS    # sub-frames -> real motion blur
        if self.cam: self.cam.update(t)
        g = 0.0
        if self.regrade:
            t0, t1, r_end, r_start, bars = self.regrade
            g = smooth(t0, t1, t)
            gw = smooth(t0, t0 + (t1 - t0) * 0.75, t)
            R_ = mix(r_start, r_end, 1 - (1 - gw) ** 2) if gw > 0 else 400.0
            set_val('GRADE', min(1.0, g * 1.6) if g > 0 else 0.0)
            set_val('REG_R', R_)
            w = WORLD.get('world')
            if w: w.node_tree.nodes['GRADE'].outputs[0].default_value = smooth(t0 + (t1 - t0) * 0.15, t1, t)
            # objects beyond the radius sink into the table
            for o in self.reg_objs:
                d = Vector((o['bx'], o['by'])).length
                k = smooth(R_ - 2.0, R_ + 4.0, d) * (1.0 if g > 0 else 0.0)
                o.location.z = o['bz'] - k * o['bh']
                o.hide_render = k > 0.995
            sun = WORLD.get('sun')
            if sun:
                key = Vector((0.45, 0.42, -1.0)).normalized()
                d = WORLD['sundir'] * -1
                dd = (d * (1 - g) + key * g).normalized()
                sun.rotation_quaternion = dd.to_track_quat('-Z', 'Y')
                sun.data.energy = mix(WORLD['base_energy'], 3.2, g)
                sun.data.color = mix(WORLD['base_color'], (1.0, 0.97, 0.93), g)
            hz = WORLD.get('haze')
            if hz: hz.active_material.node_tree.nodes['HAZE_D'].outputs[0].default_value = WORLD['haze_d'] * (1 - g) + 0.0001
            POST['ca'] = 1 - g; POST['grain'] = 1 - g; POST['vig'] = 1 - g
            POST['bars'] = (1 - smooth(t0 + (t1 - t0) * 0.5, t1, t)) if bars else 1.0
            if COMP:
                COMP['grade'].inputs[0].default_value = COMP['base_grade'] * (1 - g)
                COMP['glare'].mix = -1 + COMP['base_glare'] * (1 - g * 0.8)
            if self.cam: self.cam.ob.data.dof.aperture_fstop = mix(self.cam.ob.data.dof.aperture_fstop, 11.0, g)
        for fn in self.updaters: fn(t, g)
        if CYCLES:
            # the navy table (and the shot table's NAVYWASH for segments) is calibrated at exposure 0: fade the metered
            # exposure, haze and lens FX out with the regrade / wash so every shot lands on exact #0E2440
            wash = 0.0
            nw = scene.node_tree.nodes.get('NAVYWASH') if scene.node_tree else None
            if nw: wash = smooth(0.0, 0.9, nw.inputs[0].default_value)
            f = max(g, wash)
            ev = self.ev * (1 - f)
            scene.view_settings.exposure = ev
            if COMP.get('ev_in'):
                COMP['ev_in'].inputs['Exposure'].default_value = ev; COMP['ev_out'].inputs['Exposure'].default_value = -ev
            if COMP.get('glare'): COMP['glare'].threshold = 1.0 * 2.0 ** (-ev)
            # motion blur: full 180-degree shutter for the main move; the fast crane-up into the table (openers) gets a
            # 45-degree shutter, so the subject stays readable as the move starts (test frame op09:200 was smeared)
            if self.regrade:
                r0 = self.regrade[0]
                scene.render.motion_blur_shutter = 0.5 * (1.0 - 0.75 * smooth(r0 - 0.5, r0 + 0.3, t))
            lens = min(1 - f, POST.get('ca', 1.0))
            if COMP.get('fogk'): COMP['fogk'].outputs[0].default_value = lens
            if COMP.get('ca'): COMP['ca'].inputs[2].default_value = CA0 * lens
            if COMP.get('vig'): COMP['vig'].inputs[0].default_value = VIG0 * min(1 - f, POST.get('vig', 1.0))
        # only render the 2.39:1 picture area while the bars are closed (bars are painted afterwards anyway)
        r = scene.render
        if POST['bars'] > 0.999 and not flag('--nobarcrop'):
            b_ = (BAR_FULL - 2) / 1080.0
            r.use_border = True; r.use_crop_to_border = False
            r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = 0.0, 1.0, b_, 1.0 - b_
        else:
            r.use_border = False
    def _cycles_finish(self):
        cy = scene.cycles
        self.interior = 'room_walls' in bpy.data.objects
        self.ev = WORLD.get('ev', 0.0) + (INT_EV if self.interior else 0.0) + self.ev_trim
        self.meter = None
        if self.interior:
            if not self.samples_arg: cy.samples = INT_SAMPLES
            cy.diffuse_bounces = 4                                  # light has to bounce round the room
            w = WORLD.get('world')
            if w and 'ENV_CAM' in w.node_tree.nodes and WORLD.get('A'):     # the sky is only seen through a window: 4k is enough
                w.node_tree.nodes['ENV_CAM'].image = bpy.data.images.load(WORLD['A']['mid'], check_existing=True)
            if WORLD.get('room') and not flag('--interior-ev'):
                try:
                    self.meter = interior_meter(self)
                    self.ev = self.meter['ev'] + self.ev_trim
                except Exception as e:
                    import traceback; traceback.print_exc(); warn('interior meter failed: %s' % e)
        # clamp indirect relative to the metered exposure (kills fireflies without darkening bright scenes). Interiors
        # live on bounce light (a sun patch lights the room), so their clamp is 4x looser.
        cy.sample_clamp_indirect = (40.0 if self.interior else 10.0) * 2.0 ** (-self.ev)
        # far objects: camera + distance culling (instanced far houses, far trees)
        for o in bpy.data.objects:
            if o.name.startswith(('far', 'farp')) or o.get('far'):
                S(o.cycles, 'use_camera_cull', True); S(o.cycles, 'use_distance_cull', True)
        if not flag('--no-texpass'):
            try: texture_pass(self)
            except Exception as e:
                import traceback; traceback.print_exc(); warn('texture pass failed: %s' % e)
    def finish(self):
        if WORLD.get('haze'): WORLD['haze_d'] = WORLD['haze'].active_material.node_tree.nodes['HAZE_D'].outputs[0].default_value
        # register objects for the sink-at-end: anything tagged 'reg' (models, neighbour houses, poles)
        for o in bpy.data.objects:
            if o.get('reg') and o.parent is None and o.name in COLL.objects:
                o['bx'], o['by'], o['bz'] = o.location.x, o.location.y, o.location.z
                o['bh'] = float(o.get('h', 14.0)) + 1.0
                self.reg_objs.append(o)
        bpy.app.handlers.frame_change_pre.clear(); bpy.app.handlers.frame_change_pre.append(self._update)
        bpy.app.handlers.render_write.clear()
        if not flag('--nopost'): bpy.app.handlers.render_write.append(post_write)
        if CYCLES:
            self.ev_trim = scene.view_settings.exposure      # a per-shot trim set by the shot table (seg(exposure=...))
            finalize_world()
            self.ev = WORLD.get('ev', 0.0) + self.ev_trim
            scene.frame_set(1); self._update(scene)
            self._cycles_finish()
        scene.frame_set(1); self._update(scene)
        try: open(os.path.join(self.out, 'frames.txt'), 'w').write('%d\n' % self.frames)   # read by tools/render_shot.sh
        except Exception as e: print('frames.txt', e)
        if flag('--save'):
            bpy.ops.wm.save_as_mainfile(filepath=os.path.join(self.out, self.name + '.blend'))
        print('BNB shot ready:', self.name, 'frames', self.frames, 'objects', len(bpy.data.objects), 'build %.1fs' % (time.time() - self.t0))

# ======================================================================= reports, estimates, render loop
def estimate(sh, tris):
    """rough per-frame time on an RTX 3050 Ti Laptop (OptiX), from scene complexity. To be replaced by GPU test frames."""
    if not CYCLES: return 8.0
    s = scene.cycles.samples
    base = 26.0 if not sh.interior else 44.0
    base *= (s / (EXT_SAMPLES if not sh.interior else INT_SAMPLES)) ** 0.8
    base += 3.0 * tris / 1e6 + (8.0 if sh.adaptive else 0.0) + (25.0 if WORLD.get('haze') else 0.0)
    base += 4.0      # OIDN on the CPU + compositor + PNG/grain post
    return base

def vram_estimate(sh, tris):
    hd = 0.0
    w = WORLD.get('world')
    if w:
        for n in w.node_tree.nodes:
            if n.type == 'TEX_ENVIRONMENT' and n.image:
                x, y = n.image.size; hd += x * y * (8 if n.image.filepath.lower().endswith('.exr') else 16) / 2 ** 20
    geo = tris * 110 / 2 ** 20 + (350 if sh.adaptive else 0)
    return dict(tex=sh.tex_mb, hdri=hd, geo=geo, buffers=180.0, context=380.0, total=sh.tex_mb + hd + geo + 180 + 380)

def build_report(sh):
    tris, inst = scene_tris()
    vr = vram_estimate(sh, tris) if CYCLES else {}
    est = estimate(sh, tris)
    rep = dict(shot=sh.id, name=sh.name, engine=ENGINE, frames=sh.frames, objects=len(bpy.data.objects), mesh_instances=inst,
               unique_tris=tris, hdri=WORLD.get('hdri'), sun_el=round(WORLD.get('sun_el', 0), 1),
               sun_w=round(WORLD.get('base_energy', 0), 2), ev=round(sh.ev, 2), interior=sh.interior,
               samples=scene.cycles.samples if CYCLES else None, adaptive=sh.adaptive, tex_mb=round(sh.tex_mb),
               vram_mb={k: round(v) for k, v in vr.items()}, est_s=round(est), build_s=round(time.time() - T_START, 1),
               warnings=sorted(set(WARN)), model_fail=sorted(MODEL_FAIL))
    if getattr(sh, 'meter', None):
        rep['meter'] = {k: (round(v, 3) if isinstance(v, float) else v) for k, v in sh.meter.items()}
    hero = sorted(k for k, r in TEXPICK.items() if r in ('8k', '4k'))
    rep['tex_4k_8k'] = ['%s=%s' % (k, TEXPICK[k]) for k in hero]
    print('BNB REPORT ' + json.dumps(rep), flush=True)
    if CYCLES and vr and vr['total'] > 3700: warn('VRAM estimate %.0f MB is close to 4 GB' % vr['total'])
    return rep

def render_loop(sh):
    """render the missing frames of this shot (resume), one Blender process, stopping before --deadline (epoch s) or after
    --max-seconds. Each frame is written to a temp file, post-processed, then renamed, so a killed chunk never leaves a
    half-written PNG behind."""
    deadline = arg('--deadline', 0.0, float)
    maxs = arg('--max-seconds', 0.0, float)
    if maxs and not deadline: deadline = T_START + maxs
    if CYCLES: set_gpu()
    out = sh.out; os.makedirs(out, exist_ok=True)
    fin = lambda f: os.path.join(out, '%04d.png' % f)
    rng = arg('--frames', None)
    frames = range(1, sh.frames + 1)
    if rng:
        a, b = (rng.split('-') + [rng])[:2]; frames = range(int(a), int(b) + 1)
    todo = [f for f in frames if not _ok(fin(f))]
    for f in os.listdir(out):
        if f.startswith('_tmp_'):
            try: os.remove(os.path.join(out, f))
            except Exception: pass
    print('BNB RENDER %s: %d of %d frames to do' % (sh.id, len(todo), len(frames)), flush=True)
    times = []; first_est = arg('--first-est', 150.0, float); n = 0
    for f in todo:
        if deadline:
            e = first_est if not times else (times[-1] if len(times) == 1 else float(np.median(times[1:])))
            if time.time() + 1.15 * e > deadline:
                print('BNB DEADLINE stop before frame %d (est %.0fs)' % (f, e), flush=True); break
        t0 = time.time()
        scene.frame_set(f)
        bpy.ops.render.render(write_still=False)
        tmp = os.path.join(out, '_tmp_%04d.png' % f)
        bpy.data.images['Render Result'].save_render(tmp, scene=scene)
        if not flag('--nopost'): post_file(tmp, f)
        os.replace(tmp, fin(f))
        dt = time.time() - t0; times.append(dt); n += 1
        print('BNB FRAME %s %04d %.1fs' % (sh.id, f, dt), flush=True)
    rem = len([f for f in range(1, sh.frames + 1) if not _ok(fin(f))])
    print('BNB CHUNK %s rendered %d remaining %d avg %.1fs' % (sh.id, n, rem, (sum(times[1:]) / max(1, len(times) - 1)) if len(times) > 1 else (times[0] if times else 0)), flush=True)
    return rem
