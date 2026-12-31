# BNB M01 · reusable real-world environments for the cinematic shots.
# street (a Karnataka residential layout), the hero plot at any construction stage, interiors, terrace, desk.
# Plot: 30x40 ft (9.1 x 12.2 m) centred at the origin, front (road) towards -Y.
import bpy, bmesh, math, random
from mathutils import Vector, Matrix
import cine as C
from cine import box, boxc, cyl, cone, heap, new_obj, pbr, plain, lin, grid_mesh

PW, PD = 9.14, 12.19          # plot
ROAD_Y0, ROAD_Y1 = -16.2, -7.2  # asphalt band (9 m road); shoulders to the plot fronts at +-6.1
COLS_X = (-3.95, 0.0, 3.95)
COLS_Y = (-5.35, -1.75, 1.85, 5.35)
FLOOR_H = 3.15

# ======================================================================= materials
def M():
    """real-world materials. Texture sets resolve through cine.texfile (textures_hi 8k/4k -> ambientCG -> old 2k pack) and the
    Cycles texture pass re-picks the resolution per shot. Grime/decal layers (CC0 ambientCG): leak = Leaking003 rain streaks
    under every floor line on walls, imperf = SurfaceImperfections003 smudges on concrete/tiles, steps = Footsteps001 on site
    ground, rust = Rust007 on steel. adaptive=True: ground the texture pass may give adaptive-subdivision displacement in
    hero close-ups (everything else uses bump + normal maps, or vertex displacement on the dense ground grid)."""
    m = {}
    m['ground'] = pbr('ground_laterite', 'red_laterite_soil_stones', scale=2.2, nrm=1.0, bump=0.6, disp=0.05, macro=0.3, regrade=True, sat=0.9, tint='#A8694A', tint_k=0.4, val=0.92, steps=0.45, adaptive=True)
    m['ground_far'] = pbr('ground_dry', 'dry_ground_rocks', scale=3.0, nrm=0.8, bump=0.3, macro=0.3, regrade=True, tint='#B07A55', tint_k=0.35)
    m['shoulder'] = pbr('shoulder', 'brown_mud_dry', scale=2.5, nrm=0.8, bump=0.4, macro=0.25, regrade=True, tint='#B98B66', tint_k=0.3, steps=0.3)
    m['asphalt'] = pbr('asphalt', 'asphalt_02', scale=3.5, nrm=0.6, bump=0.2, macro=0.18, regrade=True, wet=True, val=0.9, imperf=0.35)
    m['brick'] = pbr('brick', 'red_brick_03', scale=1.6, nrm=1.0, bump=0.4, macro=0.12, sat=1.05, leak=0.18)
    m['brick_stack'] = pbr('brick_stack', 'red_bricks_04', scale=1.2, nrm=1.0, bump=0.3, macro=0.1)
    m['plaster'] = pbr('plaster_cement', 'plastered_wall_04', scale=2.2, nrm=0.8, bump=0.2, macro=0.15, sat=0.4, leak=0.35, imperf=0.2)
    m['concrete'] = pbr('concrete', 'concrete_wall_003', scale=1.8, nrm=0.8, bump=0.2, macro=0.18, sat=0.6, leak=0.3, imperf=0.5)
    m['concrete_fresh'] = pbr('concrete_fresh', 'rough_concrete', scale=1.5, nrm=0.6, bump=0.25, macro=0.15, val=0.85, sat=0.5, imperf=0.3)
    m['slab_top'] = pbr('slab_top', 'concrete_floor_worn_001', scale=2.5, nrm=0.7, bump=0.15, macro=0.2, wet=True, imperf=0.5)
    m['pcc'] = pbr('pcc', 'gravel_concrete_03', scale=1.2, nrm=0.8, bump=0.3, macro=0.12, imperf=0.3)
    m['soil'] = pbr('soil', 'red_mud_stones', scale=1.5, nrm=1.0, bump=0.5, macro=0.2, tint='#A0674A', tint_k=0.25, regrade=True, steps=0.3, adaptive=True)
    m['strata'] = pbr('strata', 'excavated_soil_wall', scale=1.6, nrm=1.0, bump=0.4, macro=0.12, tint='#B3714B', tint_k=0.35)
    m['sand'] = pbr('sand', 'gravelly_sand', scale=0.8, nrm=0.8, bump=0.3, macro=0.12, tint='#E0C49A', tint_k=0.35, adaptive=True)
    m['aggregate'] = pbr('aggregate', 'rocky_gravel', scale=0.8, nrm=1.0, bump=0.6, macro=0.1, sat=0.3, val=0.95, adaptive=True)
    m['planks'] = pbr('planks', 'weathered_brown_planks', scale=1.4, nrm=0.8, bump=0.2, macro=0.15)
    m['wood'] = pbr('wood', 'wood_planks', scale=1.2, nrm=0.6, bump=0.1, macro=0.1, sat=0.9)
    m['tin'] = pbr('tin', 'corrugated_iron_02', scale=1.6, nrm=1.0, bump=0.3, macro=0.12, rust=0.3)
    m['rebar'] = pbr('rebar', 'rusty_metal_02', scale=0.5, nrm=0.6, bump=0.2, macro=0.1, sat=0.8, val=0.75, rust=0.6)
    m['metal'] = pbr('metal', 'metal_plate', scale=1.0, nrm=0.5, macro=0.1, val=0.6, rust=0.35)
    m['tiles'] = pbr('tiles', 'large_floor_tiles_02', scale=1.2, nrm=0.6, bump=0.1, macro=0.05, imperf=0.35)
    m['granite'] = pbr('granite', 'granite_tile', scale=1.0, nrm=0.3, macro=0.05, val=0.55, rough_add=-0.15, imperf=0.4)
    m['tiles_small'] = pbr('tiles_small', 'floor_tiles_06', scale=1.0, nrm=0.5, bump=0.1, macro=0.05, wet=True, imperf=0.3)
    m['compound'] = pbr('compound', 'plastered_wall_04', scale=2.0, nrm=0.7, bump=0.2, macro=0.18, sat=0.15, tint=['#CFC6B6', '#BDB4A4', '#D8CDB8', '#C2BBAF'], tint_k=1.0, val=1.25, grime=0.45, leak=0.5)
    m['glass'] = plain('glass', '#1B2530', rough=0.04, spec=0.8, metal=0.0, coat=0.0)
    m['frame'] = plain('frame', '#2A2A2A', rough=0.45, metal=0.6, rust=0.1)
    m['grill'] = plain('grill', '#232323', rough=0.5, metal=0.7, rust=0.2)
    m['tank'] = plain('tank', '#151617', rough=0.55)
    m['pvc'] = plain('pvc', '#C9C6BE', rough=0.4)
    m['pvc_orange'] = plain('pvc_orange', '#E06A2C', rough=0.45)
    m['wire'] = plain('wire', '#121212', rough=0.6)
    m['bitumen'] = plain('bitumen', '#0E0E0E', rough=0.35, spec=0.6)
    m['nylon'] = plain('nylon', '#EDE7D9', rough=0.5)
    m['chalk'] = plain('chalk', '#EDE6D8', rough=0.95, spec=0.1, alpha=0.35)
    m['paper'] = plain('paper', '#EFE7D6', rough=0.85, spec=0.2)
    m['orange'] = plain('bnb_orange', ORANGE_LIN(), rough=0.55, spec=0.4)
    m['orange_glow'] = plain('bnb_orange_glow', ORANGE_LIN(), rough=0.5, emit=C.ORANGE_EMIT, estr=0.0)
    m['lamp'] = plain('lamp_warm', '#FFE2B0', rough=0.4, emit='#FFC98A', estr=0.0)
    m['window_lit'] = plain('window_lit', '#1B2530', rough=0.08, emit='#FFB868', estr=0.0)
    m['water'] = plain('water', '#2C3A3A', rough=0.02, spec=0.9)
    m['bag'] = pbr('cement_bag', 'painted_plaster_wall', scale=0.6, nrm=0.5, macro=0.1, tint='#C9C2B2', tint_k=1.0)
    m['bamboo'] = plain('bamboo', '#9B7A4E', rough=0.7)
    m['glass_clear'] = glass_clear()
    m['ac'] = plain('ac_unit', '#D9D8D2', rough=0.45)
    m['ac_dark'] = plain('ac_grille', '#2B2C2E', rough=0.5, metal=0.4)
    m['door_ms'] = plain('ms_door', '#33433F', rough=0.45, metal=0.3, rust=0.15)
    m['pipe_pvc'] = plain('pvc_grey', '#8E9190', rough=0.45)
    m['meter_box'] = plain('meter_box', '#6F7471', rough=0.5, metal=0.3)
    return m

def glass_clear():
    """clear window glass for interiors: transparent (so the sun and sky reach the room and shadow rays pass, which a
    refractive glass would block with caustics off) plus a Fresnel reflection. The old interior panes used the dark
    opaque exterior 'glass' material, which shut every interior shot's window: the S37 test frame came out near black."""
    if 'glass_clear' in C.MATS: return C.MATS['glass_clear']
    mt = bpy.data.materials.new('glass_clear'); mt.use_nodes = True; nt = mt.node_tree
    nt.nodes.remove(nt.nodes['Principled BSDF']); out = nt.nodes['Material Output']
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); tr.inputs['Color'].default_value = (0.95, 0.975, 0.965, 1.0)
    try: gl = nt.nodes.new('ShaderNodeBsdfGlossy')
    except Exception: gl = nt.nodes.new('ShaderNodeBsdfAnisotropic')
    gl.inputs['Roughness'].default_value = 0.02
    fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.52
    mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(fr.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs['Surface'])
    C.S(mt, 'surface_render_method', 'BLENDED')
    C.MATS['glass_clear'] = mt
    return mt

def ORANGE_LIN(): return lin(C.ORANGE)
MAT = {}
def mats():
    if not MAT: MAT.update(M())
    return MAT

def paint(name, color, tex='painted_plaster_wall', scale=2.4, leak=None):
    """painted plaster; exterior paint (the default texture) gets rain streaks, interior paint does not"""
    if leak is None: leak = 0.3 if tex == 'painted_plaster_wall' else 0.0
    return pbr('paint_' + name, tex, scale=scale, nrm=0.7, bump=0.15, macro=0.12, tint=color, tint_k=1.0, sat=0.3, val=1.05,
               leak=leak, imperf=0.15 if leak == 0 else 0.0)

def dress(aid, loc, rz=0.0, s=1.0, rot=None, tag=True, lod=1, ztop=None, z=None):
    """set dressing from models_hi (or models): rests the model on z (default loc z) after rotation, or hangs it from ztop.
    Unreadable / missing models are skipped (logged by cine.model)."""
    try:
        return C.place_on(aid, loc, rot=rot if rot else (0.0, 0.0, rz), s=s, z=z, ztop=ztop, tag=tag, lod=lod)
    except Exception as e:
        C.warn('dress %s failed: %s' % (aid, e)); return None

# ======================================================================= ground
NEAR = (-7.0, 7.0, -7.2, 7.6)     # x0, x1, y0, y1 of the dense near ground (the far plane has a hole exactly here)

def ground(holes=(), plot_mat='ground', r=60.0, wet=0.0):
    """near ground (displaced, with pit holes), shoulders, asphalt road, far ground plane.
    The far plane (z -0.03) is a frame around the near ground, never under it, so a camera inside a pit sees sky and
    nothing shows through the pit openings from above (this replaces shots.far_ground_hole)."""
    m = mats()
    bm = bmesh.new()
    # near ground covering plot rows y in [-7.2, 30], x in [-30, 30] at 0.1 m around the plot, coarser outside
    x0, x1, y0, y1 = NEAR
    nx, ny = int(round((x1 - x0) / 0.1)), int(round((y1 - y0) / 0.1))
    V = {}
    for i in range(nx + 1):
        for j in range(ny + 1):
            V[i, j] = bm.verts.new((x0 + i * 0.1, y0 + j * 0.1, 0.0))
    def inhole(ax, bx, ay, by):
        # a cell is cut only if it lies wholly inside a hole: edges that fall mid-cell leave a lip over the pit wall
        # (at most one cell), never a slit with nothing under it now that the far plane no longer covers the plot
        e = 1e-6
        for (hx0, hx1, hy0, hy1, hd) in holes:
            if hx0 - e <= ax and bx <= hx1 + e and hy0 - e <= ay and by <= hy1 + e: return True
        return False
    for i in range(nx):
        for j in range(ny):
            ax, ay = x0 + i * 0.1, y0 + j * 0.1
            if not inhole(ax, ax + 0.1, ay, ay + 0.1): bm.faces.new((V[i, j], V[i + 1, j], V[i + 1, j + 1], V[i, j + 1]))
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    near = new_obj('ground_near', bm, m[plot_mat]); near['reg_ground'] = 1
    # pit walls + bottoms
    if holes:
        bm = bmesh.new()
        for (hx0, hx1, hy0, hy1, hd) in holes:
            for (a, b) in (((hx0, hy0), (hx1, hy0)), ((hx1, hy0), (hx1, hy1)), ((hx1, hy1), (hx0, hy1)), ((hx0, hy1), (hx0, hy0))):
                vs = [bm.verts.new((a[0], a[1], 0.0)), bm.verts.new((b[0], b[1], 0.0)), bm.verts.new((b[0], b[1], -hd)), bm.verts.new((a[0], a[1], -hd))]
                bm.faces.new(vs)
            bm.faces.new([bm.verts.new((hx0, hy0, -hd)), bm.verts.new((hx0, hy1, -hd)), bm.verts.new((hx1, hy1, -hd)), bm.verts.new((hx1, hy0, -hd))])
        new_obj('pit_walls', bm, m['strata'])
    # ring of medium ground around (same material, no displacement density) -> use far material blend
    bm = bmesh.new()
    def ring_face(ax0, ax1, ay0, ay1, n=1):
        grid_mesh(bm, ax0, ax1, ay0, ay1, max(1, int((ax1 - ax0) / 1.5)), max(1, int((ay1 - ay0) / 1.5)))
    ring_face(-60, -7.0, -7.2, 60); ring_face(7.0, 60, -7.2, 60); ring_face(-7.0, 7.0, 7.6, 60)
    ring_face(-60, 60, -60, ROAD_Y0 - 1.2)
    o = new_obj('ground_mid', bm, m[plot_mat])
    # shoulders (dirt) between road and plots
    bm = bmesh.new()
    grid_mesh(bm, -60, 60, ROAD_Y1, -7.2, 80, 4, zf=lambda x, y: 0.005)
    grid_mesh(bm, -60, 60, ROAD_Y0 - 1.2, ROAD_Y0, 80, 2, zf=lambda x, y: 0.005)
    new_obj('shoulder', bm, m['shoulder'])
    # road
    bm = bmesh.new(); grid_mesh(bm, -400, 400, ROAD_Y0, ROAD_Y1, 160, 4, zf=lambda x, y: 0.03)
    new_obj('road', bm, m['asphalt'])
    # far ground: four quads framing the near ground (no lid over the pits). They stop at 780 m: the compositor haze reads
    # mist 1 as sky (cine.MIST_D 800 m), so no ground may lie beyond it (the horizon dip at 780 m is < 0.2 deg)
    bm = bmesh.new(); FG = 780
    for (ax0, ax1, ay0, ay1) in ((-FG, FG, -FG, y0), (-FG, FG, y1, FG), (-FG, x0, y0, y1), (x1, FG, y0, y1)):
        grid_mesh(bm, ax0, ax1, ay0, ay1, 1, 1, zf=lambda x, y: -0.03)
    new_obj('ground_far', bm, m['ground_far'])
    C.set_val('WET', wet)

# ======================================================================= scatter (geometry nodes)
_SC = {}
def scatter_coll(aid):
    if aid in _SC: return _SC[aid]
    objs = [o for o in C.model(aid, 1) if 'tiny' not in o.name]
    col = bpy.data.collections.new('SC_' + aid); C.LIB.children.link(col)
    for o in objs:
        if o.name not in col.objects: col.objects.link(o)
    _SC[aid] = col; return col

def scatter(aid, rects, density=1.0, scale=(0.7, 1.3), seed=1, name=None, avoid=()):
    """scatter instances of a Poly Haven model over rectangles (x0,x1,y0,y1) using geometry nodes."""
    bm = bmesh.new()
    rr = random.Random(seed)
    for (x0, x1, y0, y1) in rects:
        grid_mesh(bm, x0, x1, y0, y1, max(1, int((x1 - x0) / 1.0)), max(1, int((y1 - y0) / 1.0)), zf=lambda x, y: 0.0)
    if avoid:
        kill = [f for f in bm.faces if any(a[0] < f.calc_center_median().x < a[1] and a[2] < f.calc_center_median().y < a[3] for a in avoid)]
        bmesh.ops.delete(bm, geom=kill, context='FACES')
    o = new_obj(name or ('scatter_' + aid), bm, plain('none', '#000000'))
    ng = bpy.data.node_groups.new('GN_' + (name or aid), 'GeometryNodeTree')
    ng.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry')
    ng.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    n = ng.nodes; Lk = ng.links.new
    gi = n.new('NodeGroupInput'); go = n.new('NodeGroupOutput')
    dp = n.new('GeometryNodeDistributePointsOnFaces'); dp.distribute_method = 'POISSON'
    dp.inputs['Density Max'].default_value = density; dp.inputs['Distance Min'].default_value = 0.15; dp.inputs['Seed'].default_value = seed
    ci = n.new('GeometryNodeCollectionInfo'); ci.inputs['Collection'].default_value = scatter_coll(aid)
    ci.inputs['Separate Children'].default_value = True; ci.inputs['Reset Children'].default_value = True
    ip = n.new('GeometryNodeInstanceOnPoints'); ip.inputs['Pick Instance'].default_value = True
    rv = n.new('FunctionNodeRandomValue'); rv.data_type = 'FLOAT_VECTOR'
    rv.inputs['Min'].default_value = (0, 0, 0); rv.inputs['Max'].default_value = (0.08, 0.08, 6.283); rv.inputs['Seed'].default_value = seed + 3
    rs = n.new('FunctionNodeRandomValue'); rs.data_type = 'FLOAT'
    rs.inputs[2].default_value = scale[0]; rs.inputs[3].default_value = scale[1]; rs.inputs['Seed'].default_value = seed + 7
    ri = n.new('FunctionNodeRandomValue'); ri.data_type = 'INT'; ri.inputs[4].default_value = 0; ri.inputs[5].default_value = 99; ri.inputs['Seed'].default_value = seed + 11
    Lk(gi.outputs[0], dp.inputs['Mesh']); Lk(dp.outputs['Points'], ip.inputs['Points'])
    Lk(ci.outputs[0], ip.inputs['Instance']); Lk(rv.outputs[0], ip.inputs['Rotation']); Lk(rs.outputs[1], ip.inputs['Scale'])
    Lk(ri.outputs[2], ip.inputs['Instance Index'])
    Lk(ip.outputs[0], go.inputs[0])
    md = o.modifiers.new('scatter', 'NODES'); md.node_group = ng
    return o

# ======================================================================= street furniture
def pole(x, y, h=8.5, name='pole'):
    m = mats(); bm = bmesh.new()
    # tapered RCC pole (I-section look simplified to a tapered box)
    v = []
    for z, s in ((0, 0.11), (h, 0.06)):
        v.append([bm.verts.new((x + dx * s, y + dy * s * 1.6, z)) for dx, dy in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    for i in range(4):
        bm.faces.new((v[0][i], v[0][(i + 1) % 4], v[1][(i + 1) % 4], v[1][i]))
    bm.faces.new(v[1]);
    box(bm, x - 0.9, x + 0.9, y - 0.05, y + 0.05, h - 0.55, h - 0.45, mi=1)
    for dx in (-0.8, 0.0, 0.8):
        cyl(bm, (x + dx, y, h - 0.45), (x + dx, y, h - 0.3), 0.03, mi=1)
    o = new_obj(name, bm, [m['concrete'], m['metal']]); o['reg'] = 1; o['h'] = h
    return [(x + dx, y, h - 0.32) for dx in (-0.8, 0.0, 0.8)]

def wires(tops_a, tops_b, sag=0.55, name='wire'):
    m = mats()
    for k, (a, b) in enumerate(zip(tops_a, tops_b)):
        cu = bpy.data.curves.new(name + str(k), 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.006; cu.bevel_resolution = 2
        sp = cu.splines.new('POLY'); n = 24; sp.points.add(n - 1)
        for i in range(n):
            t = i / (n - 1); p = Vector(a).lerp(Vector(b), t); p.z -= sag * 4 * t * (1 - t)
            sp.points[i].co = (p.x, p.y, p.z, 1)
        o = bpy.data.objects.new(name + str(k), cu); C.COLL.objects.link(o); cu.materials.append(m['wire'])
        o['reg'] = 1; o['h'] = 9.0

def street_poles(y=-6.7, xs=(-46, -18, 10.5, 38)):
    tops = [pole(x, y, name='pole%d' % i) for i, x in enumerate(xs)]
    for i in range(len(tops) - 1): wires(tops[i], tops[i + 1], name='w%d_' % i)

# ======================================================================= houses
PALETTE = ['#EBDDB8', '#F0E6CF', '#D7DCCB', '#E9CFA2', '#D9C3A0', '#C6D3C0', '#E8C6B2', '#DCD8CF', '#CFC7E0', '#EAD7A8', '#BFD2D6', '#F1E2C6']

def window(bm, mi_glass, mi_frame, mi_grill, x0, x1, z0, z1, y, out=-1, grill=True, depth=0.12):
    """window on a wall face at y (normal out = -1 for -Y). x0..x1 along X."""
    fy = y + out * 0.005
    box(bm, x0, x1, fy - 0.01, fy + 0.01, z0, z1, mi=mi_glass)
    t = 0.05
    for (a, b, c, d) in ((x0 - t, x1 + t, z0 - t, z0), (x0 - t, x1 + t, z1, z1 + t), (x0 - t, x0, z0, z1), (x1, x1 + t, z0, z1), ((x0 + x1) / 2 - 0.02, (x0 + x1) / 2 + 0.02, z0, z1)):
        box(bm, a, b, fy - 0.03 if out < 0 else fy, fy if out < 0 else fy + 0.03, c, d, mi=mi_frame)
    if grill:
        gy = y + out * 0.09
        n = max(3, int((x1 - x0) / 0.13))
        for i in range(1, n):
            xx = x0 + (x1 - x0) * i / n
            box(bm, xx - 0.007, xx + 0.007, gy - 0.007, gy + 0.007, z0, z1, mi=mi_grill)
        for zz in (z0 + 0.04, (z0 + z1) / 2, z1 - 0.04):
            box(bm, x0, x1, gy - 0.01, gy + 0.01, zz - 0.012, zz + 0.012, mi=mi_grill)

def chajja(bm, x0, x1, z, y, out=-1, depth=0.6, mi=0):
    box(bm, x0 - 0.15, x1 + 0.15, y, y + out * depth, z, z + 0.08, mi=mi)

def neighbour_v1(cx, cy, w=8.6, d=10.5, floors=2, color=None, face=-1, seed=1, lit=0.0, tank=True, name='nb', detail=True):
    """(v1, kept for reference: the plain-box house the 30 Dec test frames showed). See neighbour() below."""
    m = mats(); rr = random.Random(seed)
    col = color or PALETTE[seed % len(PALETTE)]
    pm = pbr('paint_nb', 'painted_plaster_wall', scale=2.4, nrm=0.7, bump=0.15, macro=0.12, tint=PALETTE, tint_k=1.0, sat=0.55, val=1.05, grime=0.35, leak=0.45)
    trim = pbr('paint_trim', 'painted_plaster_wall', scale=2.4, nrm=0.7, bump=0.15, macro=0.12, tint=['#B9AE9C', '#8E8578', '#A79C8B', '#C4B9A6'], tint_k=1.0, sat=0.3, leak=0.2)
    mats_ = [pm, m['glass'], m['frame'], m['grill'], trim, m['compound'], m['tank'], m['window_lit'] if lit else m['glass'], m['metal']]
    bm = bmesh.new()
    fy = cy + face * d / 2      # front face y
    H = 0.45 + floors * FLOOR_H
    box(bm, cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, 0, 0.45, mi=4)
    box(bm, cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, 0.45, H, mi=0)
    # floor bands
    for f in range(1, floors + 1):
        z = 0.45 + f * FLOOR_H - 0.15
        box(bm, cx - w / 2 - 0.04, cx + w / 2 + 0.04, cy - d / 2 - 0.04, cy + d / 2 + 0.04, z, z + 0.15, mi=4)
    # parapet
    pz = H; t = 0.12
    for (a, b, c, e) in ((cx - w / 2, cx + w / 2, cy - d / 2, cy - d / 2 + t), (cx - w / 2, cx + w / 2, cy + d / 2 - t, cy + d / 2),
                         (cx - w / 2, cx - w / 2 + t, cy - d / 2, cy + d / 2), (cx + w / 2 - t, cx + w / 2, cy - d / 2, cy + d / 2)):
        box(bm, a, b, c, e, pz, pz + 0.95, mi=0)
    box(bm, cx - w / 2 - 0.03, cx + w / 2 + 0.03, cy - d / 2 - 0.03, cy + d / 2 + 0.03, pz + 0.95, pz + 1.0, mi=4)
    # stair room + tank
    sx = cx + (w / 2 - 1.6) * (1 if seed % 2 else -1)
    box(bm, sx - 1.3, sx + 1.3, cy + d / 2 - 3.2, cy + d / 2 - 0.2, pz, pz + 2.6, mi=0)
    if tank:
        cyl(bm, (sx, cy + d / 2 - 1.7, pz + 2.6), (sx, cy + d / 2 - 1.7, pz + 3.75), 0.6, n=20, mi=6)
    # front windows
    for f in range(floors):
        z0 = 0.45 + f * FLOOR_H
        bays = [(-w / 2 + 0.9, -w / 2 + 2.6), (-0.8, 0.8), (w / 2 - 2.6, w / 2 - 0.9)] if w > 7.5 else [(-w / 2 + 0.8, -0.4), (0.4, w / 2 - 0.8)]
        for k, (a, b) in enumerate(bays):
            if f == 0 and k == 0:
                # door
                box(bm, cx + a + 0.3, cx + a + 1.3, fy + face * 0.01, fy + face * 0.03, z0, z0 + 2.15, mi=8)
                chajja(bm, cx + a + 0.3, cx + a + 1.3, z0 + 2.3, fy, face, 0.7, mi=4)
                continue
            lw = 7 if (lit and rr.random() < lit) else 1
            window(bm, lw, 2, 3, cx + a, cx + b, z0 + 0.95, z0 + 2.15, fy, face, grill=detail)
            chajja(bm, cx + a, cx + b, z0 + 2.3, fy, face, 0.55, mi=4)
    # back windows + side windows (with chajjas) so every face reads as a lived-in house
    by = cy - face * d / 2
    for f in range(floors):
        z0 = 0.45 + f * FLOOR_H
        for (a, b2) in ((-w / 2 + 1.0, -w / 2 + 2.2), (w / 2 - 2.4, w / 2 - 1.0)):
            lw = 7 if (lit and rr.random() < lit * 0.6) else 1
            window(bm, lw, 2, 3, cx + a, cx + b2, z0 + 1.0, z0 + 2.1, by, -face, grill=detail)
            chajja(bm, cx + a, cx + b2, z0 + 2.22, by, -face, 0.45, mi=4)
        for sgn in (-1, 1):
            xw = cx + sgn * (w / 2 + 0.005)
            for yc in (cy - d * 0.25, cy + d * 0.2):
                box(bm, xw - 0.012, xw + 0.012, yc - 0.6, yc + 0.6, z0 + 1.0, z0 + 2.1, mi=1)
                box(bm, xw - (0.45 if sgn < 0 else 0), xw + (0.45 if sgn > 0 else 0), yc - 0.75, yc + 0.75, z0 + 2.2, z0 + 2.28, mi=4)
        # front balcony on upper floors
        if f >= 1 and rr.random() < 0.7:
            bx0, bx1 = cx - w / 2 + 0.6, cx + rr.uniform(-0.5, 1.5)
            box(bm, bx0, bx1, fy, fy + face * 1.1, z0 - 0.15, z0, mi=4)
            box(bm, bx0, bx1, fy + face * 1.06, fy + face * 1.12, z0, z0 + 1.0, mi=0)
    # compound wall + gate (front)
    gy = cy + face * (d / 2 + 1.4)
    box(bm, cx - PW / 2, cx - 0.9, gy - 0.1, gy + 0.1, 0, 1.4, mi=5)
    box(bm, cx + 1.6, cx + PW / 2, gy - 0.1, gy + 0.1, 0, 1.4, mi=5)
    for xx in (cx - 0.9, cx + 1.6):
        box(bm, xx - 0.15, xx + 0.15, gy - 0.15, gy + 0.15, 0, 1.6, mi=4)
    for i in (range(14) if detail else ()):
        xx = cx - 0.85 + i * 2.4 / 13
        box(bm, xx - 0.01, xx + 0.01, gy - 0.01, gy + 0.01, 0.05, 1.35, mi=3)
    box(bm, cx - 0.85, cx + 1.55, gy - 0.02, gy + 0.02, 1.3, 1.36, mi=3)
    box(bm, cx - 0.85, cx + 1.55, gy - 0.02, gy + 0.02, 0.08, 0.14, mi=3)
    for sgn in (-1, 1):
        box(bm, cx + sgn * PW / 2 - 0.1, cx + sgn * PW / 2 + 0.1, gy, cy - face * d / 2, 0, 1.4, mi=5)
    o = new_obj(name, bm, mats_, bevel=0.01, seg=1)
    o['reg'] = 1; o['h'] = H + 4.0
    return o

# ----------------------------------------------------------------------- house details (v2, 30 Dec test-frame fixes)
# The op01 test frame showed the neighbours as plain flat boxes. v2 adds what a Karnataka street really has: chajjas of
# different depth and profile (flat, thin with a drip edge, box chajjas with fins, sloped wedges), plaster window
# surrounds and sills, dark frames with mullion and transom, MS grills (bars, square grid, projecting box grills),
# curtains behind some panes, parapets (solid, low wall + MS railing, corner piers, a raised blank front panel),
# stair headrooms with a steel door, coping and a small chajja, plain black ribbed rooftop tanks (no lettering) on some
# headrooms, a few plain split-AC outdoor units, PVC downpipes, two-tone facades, MS compound gates with spear tips and
# pillar caps, meter boxes, and service cables from the poles (street()). Paint carries stronger monsoon streaks
# (Leaking003) and grime. Far houses keep the 16 shared prototype meshes (no grills, railings, gates or fan grilles).
CURTAINS = ['#B9A88E', '#8E9AA4', '#C4B59A', '#9A8C80', '#A9B3A1', '#D2C6B0']
ACCENT = ['#B88E7A', '#8FA6A0', '#B9A27A', '#9AA3B5', '#C9B48A', '#A98A7A', '#7F9C8C', '#C8C0AE']

def _yb(bm, x0, x1, y, out, d0, d1, z0, z1, mi):
    """box in front of a wall face at y, from d0 to d1 metres outward (out = +-1 along Y)"""
    box(bm, x0, x1, y + out * d0, y + out * d1, z0, z1, mi=mi)

def chajja2(bm, x0, x1, z, y, out=-1, depth=0.6, mi=0, style='flat'):
    """sunshade over an opening: 'flat' slab, 'thin' slab with a drip edge, 'box' chajja with side fins, 'sloped' wedge"""
    xa, xb = x0 - 0.15, x1 + 0.15
    if style == 'sloped':
        t0, t1 = 0.14, 0.05; y0_, y1_ = y, y + out * depth
        bot = [bm.verts.new(p) for p in ((xa, y0_, z), (xb, y0_, z), (xb, y1_, z), (xa, y1_, z))]
        top = [bm.verts.new(p) for p in ((xa, y0_, z + t0), (xb, y0_, z + t0), (xb, y1_, z + t1), (xa, y1_, z + t1))]
        fs = [bm.faces.new(bot), bm.faces.new(top[::-1])]
        for i in range(4):
            j = (i + 1) % 4; fs.append(bm.faces.new((bot[i], bot[j], top[j], top[i])))
        for f in fs: f.material_index = mi
        bmesh.ops.recalc_face_normals(bm, faces=fs)
        return
    th = 0.06 if style in ('thin', 'box') else 0.08
    _yb(bm, xa, xb, y, out, 0.0, depth, z, z + th, mi)
    if style == 'thin':
        _yb(bm, xa, xb, y, out, depth - 0.05, depth, z - 0.07, z, mi)
    elif style == 'box':
        for xx in (xa, xb - 0.06):
            _yb(bm, xx, xx + 0.06, y, out, 0.0, depth, z - 0.5, z, mi)

def window2(bm, bi, mi_glass, mi_frame, mi_grill, mi_trim, x0, x1, z0, z1, y, out=-1, grill='bars', detail=True):
    """window on a wall face at y (out = outward +-1): plaster surround and sill (bm), dark frame with a mullion and a
    transom (bm), glass or a curtain (bm), and an MS grill (bi, the unbevelled iron mesh): vertical bars, a square grid,
    or a projecting box grill with a sheet top."""
    box(bm, x0, x1, y + out * 0.015, y + out * 0.022, z0, z1, mi=mi_glass)      # proud of a 12 mm accent-panel skin
    for (a, b, c, e) in ((x0 - 0.08, x1 + 0.08, z1, z1 + 0.08), (x0 - 0.08, x0, z0, z1), (x1, x1 + 0.08, z0, z1)):
        _yb(bm, a, b, y, out, 0.0, 0.025, c, e, mi_trim)
    _yb(bm, x0 - 0.1, x1 + 0.1, y, out, 0.0, 0.07, z0 - 0.06, z0, mi_trim)
    t = 0.045; zt = z0 + (z1 - z0) * 0.72; xm = (x0 + x1) / 2
    for (a, b, c, e) in ((x0, x1, z0, z0 + t), (x0, x1, z1 - t, z1), (x0, x0 + t, z0, z1), (x1 - t, x1, z0, z1),
                         (xm - 0.02, xm + 0.02, z0, z1), (x0, x1, zt - 0.02, zt + 0.02)):
        _yb(bm, a, b, y, out, 0.004, 0.035, c, e, mi_frame)
    if not detail: return
    if grill == 'box':
        dp = 0.2; n = max(3, int((x1 - x0) / 0.12))
        for i in range(n + 1):
            xx = x0 - 0.04 + (x1 - x0 + 0.08) * i / n
            _yb(bi, xx - 0.007, xx + 0.007, y, out, dp - 0.007, dp + 0.007, z0 - 0.03, z1 + 0.03, mi_grill)
        for zz in (z0 - 0.02, (z0 + z1) / 2, z1 + 0.02):
            _yb(bi, x0 - 0.05, x1 + 0.05, y, out, dp - 0.01, dp + 0.01, zz - 0.012, zz + 0.012, mi_grill)
            for xx in (x0 - 0.05, x1 + 0.038):
                _yb(bi, xx, xx + 0.012, y, out, 0.03, dp, zz - 0.012, zz + 0.012, mi_grill)
        _yb(bi, x0 - 0.06, x1 + 0.06, y, out, 0.03, dp + 0.02, z1 + 0.04, z1 + 0.055, mi_grill)
        return
    g0, g1 = 0.075, 0.095; n = max(3, int((x1 - x0) / 0.13))
    for i in range(1, n):
        xx = x0 + (x1 - x0) * i / n
        _yb(bi, xx - 0.007, xx + 0.007, y, out, g0, g1, z0, z1, mi_grill)
    if grill == 'grid':
        k = max(3, int((z1 - z0) / 0.15))
        for j in range(1, k):
            zz = z0 + (z1 - z0) * j / k
            _yb(bi, x0, x1, y, out, g0, g1, zz - 0.007, zz + 0.007, mi_grill)
    else:
        for zz in (z0 + 0.04, (z0 + z1) / 2, z1 - 0.04):
            _yb(bi, x0, x1, y, out, g0 - 0.005, g1 + 0.005, zz - 0.012, zz + 0.012, mi_grill)

def ac_unit(bm, x, z, y, out, mi_body, mi_dark, detail=True):
    """a plain split-AC outdoor unit on angle brackets (no badge, no lettering): body, round fan grille, side vent"""
    w_, h_, d_ = 0.78, 0.54, 0.28
    _yb(bm, x - w_ / 2, x + w_ / 2, y, out, 0.06, 0.06 + d_, z, z + h_, mi_body)
    yf = y + out * (0.06 + d_); fx = x - 0.1; zc = z + h_ / 2
    cyl(bm, (fx, yf, zc), (fx, yf + out * 0.006, zc), 0.19, n=24 if detail else 10, mi=mi_dark)
    if detail:
        for k in (-0.12, -0.04, 0.04, 0.12):
            box(bm, fx - 0.18, fx + 0.18, yf, yf + out * 0.011, zc + k - 0.004, zc + k + 0.004, mi=mi_body)
        box(bm, x + 0.17, x + 0.33, yf, yf + out * 0.004, z + 0.08, z + h_ - 0.08, mi=mi_dark)
        cyl(bm, (x + w_ / 2 - 0.06, y + out * 0.07, z + 0.1), (x + w_ / 2 - 0.06, y + out * 0.005, z + 0.1), 0.025, n=8, mi=mi_body)
    for xx in (x - w_ / 2 + 0.08, x + w_ / 2 - 0.08):
        _yb(bm, xx - 0.02, xx + 0.02, y, out, 0.0, 0.06 + d_, z - 0.04, z, mi_dark)
        _yb(bm, xx - 0.02, xx + 0.02, y, out, 0.0, 0.03, z - 0.32, z, mi_dark)

def sintex(bm, x, y, z, r=0.6, h=1.2, mi=0, n=20, mi_stand=None):
    """a plain black ribbed rooftop water tank (no lettering, no logo) on a small stand"""
    box(bm, x - r * 0.85, x + r * 0.85, y - r * 0.85, y + r * 0.85, z, z + 0.08, mi=mi if mi_stand is None else mi_stand)
    prof = [(r * 0.94, 0.0), (r, 0.05 * h)]
    for k in (0.25, 0.5, 0.75):
        prof += [(r, (k - 0.03) * h), (r * 1.025, k * h), (r, (k + 0.03) * h)]
    prof += [(r, 0.85 * h), (r * 0.86, 0.94 * h), (r * 0.42, 1.0 * h), (r * 0.34, 1.0 * h), (r * 0.34, 1.06 * h), (r * 0.30, 1.08 * h)]
    lathe(bm, prof, n=n, M=Matrix.Translation((x, y, z + 0.08)), mi=mi)

def neighbour(cx, cy, w=8.6, d=10.5, floors=2, color=None, face=-1, seed=1, lit=0.0, tank=True, name='nb', detail=True):
    """a plastered, painted Karnataka house (v2): plinth, floors with framed windows and grills, varied chajjas, balconies,
    a parapet, stair headroom with door, rooftop tank(s), AC units, downpipe, compound wall with an MS gate.
    Footprint, floor heights, compound wall line and gate opening are exactly as in v1 (camera paths were checked on them).
    detail=False (far, instanced houses): no grills, railings, gate bars or fan grilles."""
    m = mats(); rr = random.Random(seed)
    pm = pbr('paint_nb', 'painted_plaster_wall', scale=2.4, nrm=0.7, bump=0.15, macro=0.22, tint=PALETTE, tint_k=1.0, sat=0.55, val=1.05, grime=0.45, leak=0.7)
    trim = pbr('paint_trim', 'painted_plaster_wall', scale=2.4, nrm=0.7, bump=0.15, macro=0.12, tint=['#B9AE9C', '#8E8578', '#A79C8B', '#C4B9A6'], tint_k=1.0, sat=0.3, leak=0.3)
    acc = pbr('paint_nb_acc', 'painted_plaster_wall', scale=2.4, nrm=0.7, bump=0.15, macro=0.2, tint=ACCENT, tint_k=1.0, sat=0.5, val=1.0, grime=0.35, leak=0.6)
    cur = plain('curtain%d' % (seed % len(CURTAINS)), CURTAINS[seed % len(CURTAINS)], rough=0.9, spec=0.2)
    mats_ = [pm, m['glass'], m['frame'], m['grill'], trim, m['compound'], m['tank'], m['window_lit'] if lit else m['glass'], m['metal'],
             cur, m['ac'], m['ac_dark'], m['door_ms'], m['pipe_pvc'], acc, m['meter_box']]
    bm = bmesh.new(); bi = bmesh.new() if detail else bm       # bi: thin MS work, kept out of the bevel modifier
    fy = cy + face * d / 2; by = cy - face * d / 2
    H = 0.45 + floors * FLOOR_H
    ch_style = rr.choice(('flat', 'thin', 'box', 'sloped')); ch_depth = rr.uniform(0.45, 0.75)
    grill = rr.choice(('bars', 'grid', 'box', 'bars')); par = rr.choice(('solid', 'rail', 'piers', 'stepped'))
    two_tone = rr.random() < 0.55; curtain_p = rr.uniform(0.15, 0.5); n_ac = rr.choice((0, 0, 1, 1, 2))
    band = 14 if two_tone else 4
    box(bm, cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, 0, 0.45, mi=4)
    box(bm, cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, 0.45, H, mi=0)
    for f in range(1, floors + 1):
        z = 0.45 + f * FLOOR_H - 0.15
        box(bm, cx - w / 2 - 0.04, cx + w / 2 + 0.04, cy - d / 2 - 0.04, cy + d / 2 + 0.04, z, z + 0.15, mi=band)
    if two_tone and floors >= 2:     # a vertical accent panel up the front
        xa = cx - w / 2 + rr.uniform(0.0, 0.4); xb = xa + w * rr.uniform(0.28, 0.45)
        _yb(bm, xa, xb, fy, face, 0.0, 0.012, 0.45, H - 0.15, 14)
    # ---- parapet
    pz = H; t = 0.12
    walls4 = ((cx - w / 2, cx + w / 2, cy - d / 2, cy - d / 2 + t), (cx - w / 2, cx + w / 2, cy + d / 2 - t, cy + d / 2),
              (cx - w / 2, cx - w / 2 + t, cy - d / 2, cy + d / 2), (cx + w / 2 - t, cx + w / 2, cy - d / 2, cy + d / 2))
    ph = 0.55 if par == 'rail' else 0.95
    for (a, b, c, e) in walls4:
        box(bm, a, b, c, e, pz, pz + ph, mi=0)
        box(bm, a - 0.03, b + 0.03, c - 0.03, e + 0.03, pz + ph, pz + ph + 0.05, mi=4)       # coping (no lid over the terrace)
    if par == 'rail':
        zr0, zr1 = pz + ph + 0.05, pz + 1.0
        for (a, b, c, e) in walls4:
            ax = (b - a) > (e - c); L_ = (b - a) if ax else (e - c); mx_, my_ = (a + b) / 2, (c + e) / 2
            step = 0.14 if detail else 1.5; n = max(2, int(L_ / step)); r_ = 0.008 if detail else 0.02
            for i in range(n + 1):
                q = (a if ax else c) + 0.04 + (L_ - 0.08) * i / n
                if ax: box(bi, q - r_, q + r_, my_ - r_, my_ + r_, zr0, zr1, mi=3)
                else: box(bi, mx_ - r_, mx_ + r_, q - r_, q + r_, zr0, zr1, mi=3)
            if ax: box(bi, a, b, my_ - 0.02, my_ + 0.02, zr1 - 0.03, zr1 + 0.01, mi=3)
            else: box(bi, mx_ - 0.02, mx_ + 0.02, c, e, zr1 - 0.03, zr1 + 0.01, mi=3)
    elif par == 'piers':
        xsP = [cx - w / 2 + 0.15, cx + w / 2 - 0.15]
        for xx in xsP + [cx - w / 6, cx + w / 6]:
            for yy in ((fy - face * 0.15,) if abs(xx - cx) < w / 4 else (cy - d / 2 + 0.15, cy + d / 2 - 0.15)):
                box(bm, xx - 0.15, xx + 0.15, yy - 0.15, yy + 0.15, pz, pz + 1.3, mi=0)
                box(bm, xx - 0.19, xx + 0.19, yy - 0.19, yy + 0.19, pz + 1.3, pz + 1.36, mi=4)
    elif par == 'stepped':           # a raised blank panel at the centre of the front parapet
        yf0 = fy - face * t
        box(bm, cx - w * 0.18, cx + w * 0.18, min(fy, yf0), max(fy, yf0), pz + ph, pz + 1.45, mi=band if band == 14 else 0)
        box(bm, cx - w * 0.18 - 0.03, cx + w * 0.18 + 0.03, min(fy, yf0) - 0.03, max(fy, yf0) + 0.03, pz + 1.45, pz + 1.5, mi=4)
    # ---- stair headroom: steel door, small chajja, coping; tank(s) on its roof
    sx = cx + (w / 2 - 1.6) * (1 if seed % 2 else -1); sy0, sy1 = cy + d / 2 - 3.2, cy + d / 2 - 0.2
    box(bm, sx - 1.3, sx + 1.3, sy0, sy1, pz, pz + 2.6, mi=0)
    box(bm, sx - 1.35, sx + 1.35, sy0 - 0.05, sy1 + 0.05, pz + 2.6, pz + 2.66, mi=4)
    box(bm, sx - 0.45, sx + 0.45, sy0 - 0.02, sy0 + 0.01, pz, pz + 2.05, mi=12)
    box(bm, sx - 0.62, sx + 0.62, sy0 - 0.45, sy0, pz + 2.15, pz + 2.22, mi=4)
    if tank:
        tr = rr.uniform(0.5, 0.62); sintex(bm, sx + rr.uniform(-0.45, 0.45), cy + d / 2 - 1.7, pz + 2.66, r=tr, h=rr.uniform(1.0, 1.25),
                                           mi=6, n=20 if detail else 12, mi_stand=4)
    # ---- front: door + windows with surrounds, grills, chajjas; balconies on upper floors
    bays = [(-w / 2 + 0.9, -w / 2 + 2.6), (-0.8, 0.8), (w / 2 - 2.6, w / 2 - 0.9)] if w > 7.5 else [(-w / 2 + 0.8, -0.4), (0.4, w / 2 - 0.8)]
    for f in range(floors):
        z0 = 0.45 + f * FLOOR_H
        for k, (a, b) in enumerate(bays):
            if f == 0 and k == 0:
                box(bm, cx + a + 0.3, cx + a + 1.3, fy + face * 0.01, fy + face * 0.03, z0, z0 + 2.15, mi=8)
                for (p0, p1, q0, q1) in ((cx + a + 0.22, cx + a + 1.38, z0 + 2.15, z0 + 2.23), (cx + a + 0.22, cx + a + 0.3, z0, z0 + 2.15),
                                         (cx + a + 1.3, cx + a + 1.38, z0, z0 + 2.15)):
                    _yb(bm, p0, p1, fy, face, 0.0, 0.04, q0, q1, 4)
                chajja2(bm, cx + a + 0.3, cx + a + 1.3, z0 + 2.3, fy, face, max(0.7, ch_depth), mi=4, style=ch_style)
                continue
            lw = 7 if (lit and rr.random() < lit) else (9 if (detail and rr.random() < curtain_p) else 1)
            window2(bm, bi, lw, 2, 3, 4, cx + a, cx + b, z0 + 0.95, z0 + 2.15, fy, face, grill=grill, detail=detail)
            chajja2(bm, cx + a, cx + b, z0 + 2.3, fy, face, ch_depth, mi=4, style=ch_style)
        if f >= 1 and rr.random() < 0.7:
            bx0, bx1 = cx - w / 2 + 0.6, cx + rr.uniform(-0.5, 1.5)
            _yb(bm, bx0, bx1, fy, face, 0.0, 1.1, z0 - 0.15, z0, 4)
            if detail and rr.random() < 0.5:      # MS railing
                n = int((bx1 - bx0) / 0.12)
                for i in range(n + 1):
                    xx = bx0 + 0.02 + (bx1 - bx0 - 0.04) * i / n
                    _yb(bi, xx - 0.008, xx + 0.008, fy, face, 1.06, 1.08, z0, z0 + 0.95, 3)
                _yb(bi, bx0, bx1, fy, face, 1.04, 1.1, z0 + 0.95, z0 + 1.0, 3)
                for xx in (bx0, bx1 - 0.016): _yb(bi, xx, xx + 0.016, fy, face, 0.0, 1.1, z0 + 0.95, z0 + 1.0, 3)
            else:
                _yb(bm, bx0, bx1, fy, face, 1.06, 1.12, z0, z0 + 1.0, band if band == 14 else 0)
    # ---- back + side windows
    for f in range(floors):
        z0 = 0.45 + f * FLOOR_H
        for (a, b2) in ((-w / 2 + 1.0, -w / 2 + 2.2), (w / 2 - 2.4, w / 2 - 1.0)):
            lw = 7 if (lit and rr.random() < lit * 0.6) else 1
            window2(bm, bi, lw, 2, 3, 4, cx + a, cx + b2, z0 + 1.0, z0 + 2.1, by, -face, grill='bars', detail=detail)
            chajja2(bm, cx + a, cx + b2, z0 + 2.22, by, -face, 0.45, mi=4, style='flat')
        for sgn in (-1, 1):
            xw = cx + sgn * (w / 2 + 0.005)
            for yc in (cy - d * 0.25, cy + d * 0.2):
                box(bm, xw - 0.012, xw + 0.012, yc - 0.6, yc + 0.6, z0 + 1.0, z0 + 2.1, mi=1)
                box(bm, xw - 0.03, xw + 0.03, yc - 0.65, yc + 0.65, z0 + 0.95, z0 + 1.0, mi=4)
                box(bm, xw - (0.45 if sgn < 0 else 0), xw + (0.45 if sgn > 0 else 0), yc - 0.75, yc + 0.75, z0 + 2.2, z0 + 2.28, mi=4)
    # ---- services: AC units (one under an upper-floor window, one on the terrace), a PVC downpipe
    for i in range(n_ac):
        if i == 0 and floors >= 2:
            a, b = bays[-1]; ac_unit(bm, cx + (a + b) / 2, 0.45 + FLOOR_H + 0.22, fy, face, 10, 11, detail)
        else:
            ac_unit(bm, cx - math.copysign(rr.uniform(0.2, 1.1), sx - cx), pz + 0.14, fy - face * 0.95, face, 10, 11, detail)   # away from the headroom
    xp = cx + (w / 2 - 0.12) * (1 if seed % 2 == 0 else -1)
    cyl(bm, (xp, fy + face * 0.06, pz + 0.55), (xp, fy + face * 0.06, 0.06), 0.04, n=8, mi=13)
    cyl(bm, (xp, fy + face * 0.06, pz + 0.55), (xp, fy - face * 0.1, pz + 0.55), 0.04, n=8, mi=13)
    # ---- compound wall (same lines as v1), pillar caps, coping, gate, meter box
    gy = cy + face * (d / 2 + 1.4)
    box(bm, cx - PW / 2, cx - 0.9, gy - 0.1, gy + 0.1, 0, 1.4, mi=5)
    box(bm, cx + 1.6, cx + PW / 2, gy - 0.1, gy + 0.1, 0, 1.4, mi=5)
    for (a, b) in ((cx - PW / 2, cx - 1.05), (cx + 1.75, cx + PW / 2)):
        box(bm, a, b, gy - 0.12, gy + 0.12, 1.4, 1.45, mi=4)
    for xx in (cx - 0.9, cx + 1.6):
        box(bm, xx - 0.15, xx + 0.15, gy - 0.15, gy + 0.15, 0, 1.6, mi=4)
        box(bm, xx - 0.2, xx + 0.2, gy - 0.2, gy + 0.2, 1.6, 1.68, mi=4)
    if detail:
        xa_, xb_ = cx - 0.75, cx + 1.45; xm_ = (xa_ + xb_) / 2
        for (l0, l1) in ((xa_, xm_ - 0.01), (xm_ + 0.01, xb_)):
            for i in range(10):
                xx = l0 + 0.03 + (l1 - l0 - 0.06) * i / 9
                box(bi, xx - 0.009, xx + 0.009, gy - 0.009, gy + 0.009, 0.05, 1.36, mi=3)
                box(bi, xx - 0.016, xx + 0.016, gy - 0.016, gy + 0.016, 1.36, 1.42, mi=3)
            for zz in (0.08, 0.75, 1.3):
                box(bi, l0, l1, gy - 0.02, gy + 0.02, zz - 0.025, zz + 0.025, mi=3)
            box(bi, l0, l1, gy - 0.005, gy + 0.005, 0.1, 0.45, mi=3)
            for xx in (l0, l1 - 0.04): box(bi, xx, xx + 0.04, gy - 0.02, gy + 0.02, 0.05, 1.36, mi=3)
        _yb(bm, cx + 1.85, cx + 2.2, gy - face * 0.1, -face, 0.0, 0.1, 0.85, 1.25, 15)
    else:
        box(bm, cx - 0.75, cx + 1.45, gy - 0.012, gy + 0.012, 0.05, 1.35, mi=3)
    for sgn in (-1, 1):
        box(bm, cx + sgn * PW / 2 - 0.1, cx + sgn * PW / 2 + 0.1, gy, cy - face * d / 2, 0, 1.4, mi=5)
    o = new_obj(name, bm, mats_, bevel=0.01, seg=1)
    if detail:
        oi = new_obj(name + '_iron', bi, mats_)
        oi.parent = o
    o['reg'] = 1; o['h'] = H + 4.0
    return o

_FARP = {}
def far_house(x, y, w, d, floors, face, seed, lit, tank, name):
    """an instance of a far-house prototype (built once per (floors, face, tank, lit) at the origin, kept in the hidden LIB)"""
    key = (floors, face, bool(tank), lit > 0)
    if key not in _FARP:
        p = neighbour(0.0, 0.0, w=8.5, d=9.5, floors=floors, face=face, seed=seed, lit=lit, tank=tank,
                      name='farp_%d_%d_%d_%d' % (floors, face, int(bool(tank)), int(lit > 0)), detail=False)
        for c in list(p.users_collection): c.objects.unlink(p)
        C.LIB.objects.link(p)
        for md in list(p.modifiers): p.modifiers.remove(md)      # no bevel on far houses: keeps the shared mesh light
        _FARP[key] = p
    p = _FARP[key]
    o = bpy.data.objects.new(name, p.data); C.COLL.objects.link(o)
    o.location = (x, y, 0.0); o.scale = (w / 8.5, d / 9.5, 1.0)
    o['reg'] = 1; o['h'] = 0.45 + floors * FLOOR_H + 4.0; o['far'] = 1
    return o

def empty_plot(cx, cy, seed=1, weeds=True):
    """vacant plot: survey stones at corners, weeds."""
    m = mats(); bm = bmesh.new(); rr = random.Random(seed)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(bm, cx + sx * PW / 2 - 0.08, cx + sx * PW / 2 + 0.08, cy + sy * PD / 2 - 0.08, cy + sy * PD / 2 + 0.08, -0.1, 0.25)
    o = new_obj('stones%d' % seed, bm, m['concrete'], bevel=0.02); o['reg'] = 1; o['h'] = 1.0

def street(lit=0.0, seed=7, skip=(), tank=True, trees=True, far=True):
    """a residential layout: our plot at the origin, neighbours either side, a row across the road, a back row."""
    rr = random.Random(seed)
    xs = [-36.6, -27.4, -18.3, -9.15, 9.15, 18.3, 27.4, 36.6]
    kinds = {}
    for i, x in enumerate(xs):
        k = rr.random()
        kinds[x] = 'empty' if (abs(x) < 10 and k < 0.35) or k < 0.18 else 'house'
    kinds[-9.15] = 'house'; kinds[9.15] = 'empty'
    drops = []
    for i, x in enumerate(xs):
        if any(s[0] <= x <= s[1] for s in skip): continue
        if kinds[x] == 'house':
            fl = rr.choice((1, 2, 2, 2, 3))
            neighbour(x, -0.3, w=8.4, d=10.4, floors=fl, face=-1, seed=seed + i, lit=lit, tank=tank, name='nbA%d' % i)
            drops.append((x + 3.4, -5.55, 0.45 + fl * FLOOR_H - 0.35, 'nbA%d' % i))
        else:
            empty_plot(x, 0, seed + i)
    # across the road (facing +Y)
    for i, x in enumerate([-41, -32, -23, -14, -4.5, 4.5, 14, 23, 32, 41]):
        fl = rr.choice((1, 2, 2, 3))
        neighbour(x, -24.0, w=8.2, d=10.0, floors=fl, face=1, seed=seed + 20 + i, lit=lit, tank=tank, name='nbB%d' % i)
        if x in (-23, 14): drops.append((x - 3.3, -18.95, 0.45 + fl * FLOOR_H - 0.35, 'nbB%d' % i))
    # back row (facing +Y to the next road)
    for i, x in enumerate([-36.6, -27.4, -18.3, -9.15, 0, 9.15, 18.3, 27.4, 36.6]):
        if x != 9.15 and rr.random() < 0.9:
            neighbour(x, 13.0, w=8.4, d=10.0, floors=rr.choice((2, 2, 3)), face=1, seed=seed + 40 + i, lit=lit, tank=tank, name='nbC%d' % i)
    if far:
        # 80 far houses share 16 prototype meshes (floors x facing x tank), scaled to each plot: instanced in Cycles/OptiX
        # (one BVH per prototype), no grills, colour still varies per instance (paint uses Object Info > Random).
        for i in range(80):
            x = rr.uniform(-170, 170); y = rr.choice((rr.uniform(30, 150), rr.uniform(-160, -38)))
            far_house(x, y, w=rr.uniform(7, 10), d=rr.uniform(8, 11), floors=rr.choice((1, 2, 2, 3, 4)), face=1 if y > 0 else -1,
                      seed=seed + 60 + i, lit=lit * 0.8, tank=rr.random() < 0.6, name='far%d' % i)
    street_poles()
    # service cables: each house within reach of a pole gets a sagging drop from the nearest cross-arm to its front corner
    # (two houses across the road get one over the road, as Indian streets do). Children of the house, so they go with it
    # when a shot removes the house.
    PX = (-46, -18, 10.5, 38)
    for k, (hx, hy, hz, hname) in enumerate(drops):
        px = min(PX, key=lambda p: abs(p - hx))
        if abs(px - hx) > 22 or bpy.data.objects.get(hname) is None: continue
        top = (px + (0.8 if hx > px else -0.8), -6.7, 8.5 - 0.32)
        before = set(bpy.data.objects.keys())
        wires([top], [(hx, hy, hz)], sag=0.4, name='svc%d_' % k)
        for o in bpy.data.objects:
            if o.name not in before and o.parent is None: o.parent = bpy.data.objects[hname]; o['reg'] = 0
    if trees:   # a covered car parked on the road edge (covered: no badge, no plate)
        car = dress('covered_car', (-12.4, -8.3, 0.0), rz=math.pi / 2)
        if car is not None: car['h'] = 2.5
    if trees:
        for (x, y, aid, s, rz, lod) in ((-13.5, -6.9, 'jacaranda_tree', 0.85, 0.4, 1), (13.0, -6.8, 'tree_small_02', 1.4, 1.2, 1),
                                        (-4.0, -18.4, 'island_tree_01', 1.1, 2.0, 1), (24.0, -17.6, 'tree_small_02', 1.5, 0.2, 1),
                                        (30.0, -6.9, 'island_tree_02', 1.0, 0.7, 1), (-22, 21, 'island_tree_01', 1.2, 0.3, 1)):
            t = C.place(aid, (x, y, 0), rz=rz, s=s, lod=lod); t['h'] = 14.0
        for i, (x, y) in enumerate(((11.5, 15.5), (5.5, 19.0), (16.0, 22.0), (-12.0, 18.5), (-28.0, 16.0), (26.0, 14.5), (40, 20), (-40, 18))):
            t = C.place(('island_tree_02', 'island_tree_01', 'tree_small_02')[i % 3], (x, y, 0), rz=i * 1.7, s=1.3 + 0.3 * (i % 3), lod=1); t['h'] = 14.0

def grass_on_plots():
    scatter('grass_medium_01', [(-PW / 2 + 0.3, PW / 2 - 0.3, -PD / 2 + 0.3, PD / 2 - 0.3)], density=1.6, scale=(0.35, 0.8), seed=3, name='grass_plot')
    scatter('grass_medium_01', [(9.15 - PW / 2, 9.15 + PW / 2, -PD / 2, PD / 2)], density=3.5, scale=(0.5, 1.1), seed=5, name='grass_nb')
    scatter('grass_medium_01', [(-60, 60, ROAD_Y1 + 0.2, -7.3)], density=2.2, scale=(0.5, 1.1), seed=9, name='grass_shoulder')
    scatter('grass_medium_01', [(-PW / 2, PW / 2, -PD / 2, -PD / 2 + 2.5)], density=4.0, scale=(0.5, 1.2), seed=13, name='grass_front')
    # dry-season scrub (models_hi): rooibos-like dry bushes on the vacant plot and the road edge, a few spiny shrubs
    # further out. Kept clear of the plot front (x within +-8 m) where low cameras look along the build line.
    if C.model('wild_rooibos_bush', 1):
        scatter('wild_rooibos_bush', [(9.15 - PW / 2 + 0.4, 9.15 + PW / 2 - 0.4, -PD / 2 + 0.4, PD / 2 - 0.4)], density=0.35, scale=(1.6, 3.2), seed=17, name='dry_nb')
        scatter('wild_rooibos_bush', [(-60, -8, -7.15, -6.3), (8, 60, -7.15, -6.3)], density=0.25, scale=(1.4, 2.6), seed=19, name='dry_shoulder')
    if C.model('didelta_spinosa', 1):
        scatter('didelta_spinosa', [(-60, -14, -7.1, -6.4), (14, 60, -7.1, -6.4)], density=0.04, scale=(0.45, 0.8), seed=23, name='dry_spiny')

# ======================================================================= plot details
def chalk_line(x0, x1, y, z=0.012, w=0.025, ticks=True):
    """the faint printed build-line, as a surveyor's chalk line with station ticks."""
    m = mats(); bm = bmesh.new()
    box(bm, x0, x1, y - w / 2, y + w / 2, z - 0.004, z)
    if ticks:
        x = math.ceil(x0)
        while x < x1:
            box(bm, x - 0.012, x + 0.012, y - 0.16, y + 0.16, z - 0.004, z); x += 1.0
    o = new_obj('buildline', bm, m['chalk']); o.visible_shadow = False
    return o

def pegs_and_strings(w=8.6, d=11.6, accent=False):
    """corner pegs and string lines. accent=True paints the peg heads orange (only when the pegs are the shot's one idea)."""
    m = mats(); bm = bmesh.new()
    pts = [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]
    for (x, y) in pts:
        box(bm, x - 0.025, x + 0.025, y - 0.025, y + 0.025, -0.05, 0.55, mi=0)
        box(bm, x - 0.027, x + 0.027, y - 0.027, y + 0.027, 0.42, 0.55, mi=2 if accent else 0)
    for i in range(4):
        a, b = pts[i], pts[(i + 1) % 4]
        cyl(bm, (a[0], a[1], 0.4), (b[0], b[1], 0.4), 0.0025, n=5, mi=1)
    new_obj('pegs', bm, [m['wood'], m['nylon'], m['orange']], bevel=0.004)

def station_peg(x, y, h=0.5, accent=True):
    """a timber peg on the chalk build-line with a painted head (the station marker). accent=True: orange head (the shot's
    one idea); accent=False: the head band stays bare timber, so extra pegs never compete with the accent."""
    m = mats(); bm = bmesh.new()
    box(bm, x - 0.022, x + 0.022, y - 0.022, y + 0.022, -0.1, h, mi=0)
    box(bm, x - 0.024, x + 0.024, y - 0.024, y + 0.024, h - 0.12, h + 0.004, mi=1 if accent else 0)
    return new_obj('station_peg', bm, [m['wood'], m['orange']] if accent else [m['wood']], bevel=0.004)

def popup_card(x, y, rz=0.0, h=0.42, w=0.3, accent=False):
    """paper pop-up marker (the crafted hint): a folded card standing on the ground, crease shadow, orange dot."""
    m = mats(); bm = bmesh.new()
    # two leaves of a tent fold
    a = bm.verts.new((x - w / 2, y - 0.12, 0.002)); b = bm.verts.new((x + w / 2, y - 0.12, 0.002))
    c = bm.verts.new((x + w / 2, y, h)); d = bm.verts.new((x - w / 2, y, h))
    e = bm.verts.new((x + w / 2, y + 0.12, 0.002)); f = bm.verts.new((x - w / 2, y + 0.12, 0.002))
    bm.faces.new((a, b, c, d)); bm.faces.new((d, c, e, f))
    sl = bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.003)
    if accent:
        cyl(bm, (x, y - 0.065, h * 0.5), (x, y - 0.07, h * 0.5), 0.03, n=16, mi=1)
    o = new_obj('card', bm, [plain('card_paper', '#E6DCC6', rough=0.8), m['orange']])
    o.rotation_euler = (0, 0, rz); return o

ROCKS = (('namaqualand_rocks_01', (1.2, 2.2)), ('rock_07', (0.8, 1.6)), ('namaqualand_stones_01', (1.6, 3.0)))
def rocks(n=6, area=(-4, 4, -5, 5), seed=2):
    """laterite rubble: scanned CC0 rock clusters from models_hi (boulder_01 as a fallback), seated slightly into the soil"""
    rr = random.Random(seed)
    for i in range(n):
        aid, (s0, s1) = ROCKS[i % len(ROCKS)]
        x, y, rz, s = rr.uniform(area[0], area[1]), rr.uniform(area[2], area[3]), rr.uniform(0, 6), rr.uniform(s0, s1)
        if C.model(aid, 2):
            dress(aid, (x, y, 0.0), rz=rz, s=s, tag=False, lod=2, z=-0.015)
        else:
            C.place('boulder_01', (x, y, 0), rz=rz, s=rr.uniform(0.12, 0.3), tag=False, lod=2)

def brick_stack(x, y, nx=5, ny=4, nz=8, rz=0.0, name='bricks'):
    m = mats(); bm = bmesh.new(); L_, W_, H_ = 0.23, 0.11, 0.075; g = 0.012
    rr = random.Random(int(x * 10 + y))
    for k in range(nz):
        for i in range(nx):
            for j in range(ny):
                if k == nz - 1 and rr.random() < 0.3: continue
                ox, oy = (i * (L_ + g), j * (W_ + g)) if k % 2 == 0 else (i * (L_ + g) + 0.02, j * (W_ + g) - 0.01)
                box(bm, ox, ox + L_, oy, oy + W_, k * (H_ + 0.004), k * (H_ + 0.004) + H_, rz=0)
    o = new_obj(name, bm, m['brick_stack'], bevel=0.006, seg=1)
    o.location = (x, y, 0); o.rotation_euler = (0, 0, rz); return o

def cement_bags(x, y, n=12, rz=0.0):
    """a stack of plain cement bags on a plank pallet (bevelled boxes, plain paper material).
    Deliberately NOT the CC0 models_hi/cement_bag model: its diffuse texture (checked 29 Dec) is printed all over with
    'CEMENT', a fictional maker's name and logo, weights, grade codes, icons and a barcode (brand rule: no readable text,
    numbers or logos), so the model is skipped rather than retextured."""
    m = mats(); bm = bmesh.new()
    for k in range(4):
        for i in range(3):
            box(bm, i * 0.47, i * 0.47 + 0.44, (k % 2) * 0.05, (k % 2) * 0.05 + 0.72, k * 0.14, k * 0.14 + 0.13)
    o = new_obj('bags', bm, m['bag'], bevel=0.05, seg=3)
    o.location = (x, y, 0.02); o.rotation_euler = (0, 0, rz)
    # tarp-ish plank pallet
    bm = bmesh.new(); box(bm, -0.05, 1.45, -0.05, 0.85, -0.02, 0.02)
    p = new_obj('pallet', bm, m['planks']); p.location = (x, y, 0.0); p.rotation_euler = (0, 0, rz)

def rebar_bundle(x, y, length=12.0, n=30, rz=0.0, name='rebar_bundle'):
    m = mats(); bm = bmesh.new(); rr = random.Random(5)
    for i in range(n):
        a = rr.uniform(0, 2 * math.pi); r = 0.12 * math.sqrt(rr.random())
        y0 = math.cos(a) * r; z0 = 0.15 + math.sin(a) * r * 0.6 + 0.12
        sag = 0.0
        cyl(bm, (0, y0, z0), (length, y0 + rr.uniform(-0.02, 0.02), z0 + rr.uniform(-0.02, 0.02)), 0.006 if i % 3 else 0.008, n=6)
    for xx in (1.0, length / 2, length - 1.0):
        box(bm, xx - 0.06, xx + 0.06, -0.3, 0.3, 0, 0.12, mi=1)
    o = new_obj(name, bm, [m['rebar'], m['wood']])
    o.location = (x, y, 0); o.rotation_euler = (0, 0, rz); return o

def site_shed(x, y, rz=0.0):
    m = mats(); bm = bmesh.new()
    for (px, py) in ((0, 0), (3.0, 0), (0, 2.4), (3.0, 2.4)):
        box(bm, px - 0.05, px + 0.05, py - 0.05, py + 0.05, 0, 2.3 if py == 0 else 2.0, mi=1)
    # roof (sloped tin)
    v = [bm.verts.new(p) for p in ((-0.3, -0.3, 2.35), (3.3, -0.3, 2.35), (3.3, 2.7, 2.02), (-0.3, 2.7, 2.02))]
    bm.faces.new(v)
    # back + side walls of tin
    box(bm, -0.02, 3.02, 2.38, 2.42, 0, 2.0, mi=0); box(bm, -0.02, 0.02, 0, 2.4, 0, 2.0, mi=0)
    o = new_obj('shed', bm, [m['tin'], m['planks']])
    sol = o.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.01
    o.location = (x, y, 0); o.rotation_euler = (0, 0, rz); return o

def water_drum(x, y):
    """blue HDPE water drum (plain, no labels)"""
    bm = bmesh.new(); cyl(bm, (x, y, 0), (x, y, 0.92), 0.29, n=32)
    for z in (0.3, 0.62): cyl(bm, (x, y, z - 0.015), (x, y, z + 0.015), 0.296, n=32)
    cyl(bm, (x + 0.12, y, 0.92), (x + 0.12, y, 0.95), 0.05, n=16)
    o = new_obj('drum', bm, plain('drum_blue', '#1F4E8C', rough=0.45, spec=0.5), bevel=0.01, smooth_=True); return o

# ======================================================================= site machines (plain, no branding)
def lathe(bm, prof, n=32, M=None, mi=0, cap0=True, cap1=True, smooth=True):
    """surface of revolution about local +Z from a (radius, z) profile, placed by matrix M. Side faces smooth, caps flat."""
    M = M or Matrix.Identity(4); rings = []
    for (r, z) in prof:
        rings.append([bm.verts.new(M @ Vector((r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z))) for i in range(n)])
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        for i in range(n):
            f = bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i])); f.material_index = mi; f.smooth = smooth
    if cap0: f = bm.faces.new(list(reversed(rings[0]))); f.material_index = mi
    if cap1: f = bm.faces.new(rings[-1]); f.material_index = mi
    return rings

def _wheel(bm, x, y0, y1, r, mi_tyre, mi_hub, n=28):
    """a tyre between y0 and y1 (axis along Y) with a recessed hub"""
    cyl(bm, (x, y0, r), (x, y1, r), r, n=n, mi=mi_tyre)
    s = 1 if y1 > y0 else -1
    cyl(bm, (x, y1 - s * 0.01, r), (x, y1 + s * 0.004, r), r * 0.55, n=n, mi=mi_hub)

def machine_mats():
    """PBR materials for the site machines, from the CC0 asset library (see assets/CREDITS.md):
    ambientCG PaintedMetal012 (chipped white paint) tinted per part, Poly Haven metal_plate for steel, rough_concrete
    (fresh) for the concrete crust. No decals, no lettering, no logos; none of the paints is the BNB orange."""
    m = mats()
    return dict(
        drum_mixer=pbr('mixer_paint', 'PaintedMetal012', scale=0.9, nrm=0.6, bump=0.1, macro=0.15, tint='#73808A', tint_k=1.0, sat=0.7, grime=0.35),
        drum_rmc=pbr('rmc_drum_paint', 'PaintedMetal012', scale=1.6, nrm=0.6, bump=0.1, macro=0.18, tint='#DEDBD2', tint_k=1.0, sat=0.6, grime=0.5),
        cab=pbr('rmc_cab_paint', 'PaintedMetal012', scale=1.4, nrm=0.5, bump=0.05, macro=0.12, tint='#D4D2CA', tint_k=1.0, sat=0.5, grime=0.3),
        steel=pbr('machine_steel', 'metal_plate', scale=0.8, nrm=0.5, macro=0.1, val=0.38, rust=0.35),
        tyre=plain('tyre_rubber', '#151515', rough=0.85, spec=0.3),
        hub=plain('hub_steel', '#55585B', rough=0.45, metal=0.8, rust=0.2),
        glass=m['glass'], lamp=m['lamp'], crust=m['concrete_fresh'], grill=m['grill'])

def concrete_mixer(x, y, rz=0.0, tilt=55.0, name='mixer'):
    """a towable one-bag tilting-drum concrete mixer, built from primitives: ~2.3 m long with the tow bar, 1.45 m wide,
    drum about 1.05 m across, mouth up at `tilt` deg from vertical. Plain grey-blue paint, no marks.
    Returns {'root', 'drum', 'mouth'}: rotate the drum about its local Z to spin it (rotation_mode 'ZYX')."""
    mm = machine_mats(); P, S_, T, H = 0, 1, 2, 3       # paint, steel, tyre, hub
    root = C.empty(name, (x, y, 0.0)); root.rotation_euler = (0, 0, rz)
    bm = bmesh.new()
    for sx in (-1, 1):                                   # chassis rails, legs, axle stubs, wheels
        box(bm, sx * 0.38 - 0.03, sx * 0.38 + 0.03, -0.95, 0.75, 0.42, 0.50, mi=S_)
        box(bm, sx * 0.38 - 0.025, sx * 0.38 + 0.025, -0.85, -0.80, 0.0, 0.42, mi=S_)
        box(bm, sx * 0.38 - 0.06, sx * 0.38 + 0.06, -0.88, -0.77, 0.0, 0.015, mi=S_)
        cyl(bm, (sx * 0.38, 0.05, 0.30), (sx * 0.58, 0.05, 0.30), 0.03, n=10, mi=S_)
        cyl(bm, (sx * 0.58, 0.05, 0.30), (sx * 0.72, 0.05, 0.30), 0.30, n=28, mi=T)
        cyl(bm, (sx * 0.715, 0.05, 0.30), (sx * 0.728, 0.05, 0.30), 0.16, n=20, mi=H)
        box(bm, sx * 0.56, sx * 0.74, -0.30, 0.40, 0.62, 0.64, mi=P)                   # mudguard
        box(bm, sx * 0.55 - 0.04, sx * 0.55 + 0.04, 0.09, 0.21, 0.44, 1.12, mi=P)     # yoke upright
        box(bm, sx * 0.38, sx * 0.59, 0.08, 0.22, 0.42, 0.50, mi=S_)                   # its bracket on the rail
    for yy in (-0.9, -0.2, 0.7): box(bm, -0.38, 0.38, yy - 0.03, yy + 0.03, 0.42, 0.48, mi=S_)
    cyl(bm, (0.0, -0.95, 0.46), (0.0, -1.62, 0.40), 0.035, n=10, mi=S_)                  # tow bar + eye + jockey stand
    cyl(bm, (0.0, -1.62, 0.43), (0.0, -1.62, 0.37), 0.05, n=14, mi=S_)
    cyl(bm, (0.0, -1.45, 0.42), (0.0, -1.45, 0.0), 0.022, n=10, mi=S_)
    box(bm, -0.7, -0.26, -0.78, -0.28, 0.50, 0.92, mi=P)                                 # engine hood
    box(bm, -0.72, -0.24, -0.80, -0.26, 0.92, 0.95, mi=P)
    cyl(bm, (-0.62, -0.7, 0.95), (-0.62, -0.7, 1.12), 0.018, n=8, mi=S_)                 # exhaust stub
    cyl(bm, (-0.6, 0.15, 1.12), (0.6, 0.15, 1.12), 0.03, n=10, mi=S_)                     # trunnion shaft
    for k in range(16):                                                                   # tilting handwheel
        a0, a1 = 2 * math.pi * k / 16, 2 * math.pi * (k + 1) / 16
        cyl(bm, (0.66, 0.15 + 0.22 * math.cos(a0), 1.12 + 0.22 * math.sin(a0)), (0.66, 0.15 + 0.22 * math.cos(a1), 1.12 + 0.22 * math.sin(a1)), 0.012, n=6, mi=S_)
    for k in range(4):
        a = math.pi / 2 * k + 0.4; cyl(bm, (0.66, 0.15, 1.12), (0.66, 0.15 + 0.22 * math.cos(a), 1.12 + 0.22 * math.sin(a)), 0.009, n=6, mi=S_)
    cyl(bm, (0.6, 0.15, 1.12), (0.68, 0.15, 1.12), 0.04, n=12, mi=S_)
    body = new_obj(name + '_frame', bm, [mm['drum_mixer'], mm['steel'], mm['tyre'], mm['hub']], bevel=0.004)
    body.parent = root
    # drum: local +Z is its axis (base at -0.27, mouth at +0.66), pivot on the trunnion
    bm = bmesh.new()
    lathe(bm, [(0.05, -0.27), (0.30, -0.27), (0.44, -0.21), (0.52, -0.08), (0.53, 0.12), (0.48, 0.28), (0.34, 0.52),
               (0.28, 0.62), (0.30, 0.64), (0.30, 0.67), (0.27, 0.67)], n=40, mi=0, cap1=False)
    lathe(bm, [(0.535, 0.0), (0.585, 0.0), (0.585, 0.05), (0.535, 0.05), (0.535, 0.0)], n=40, mi=1, cap0=False, cap1=False)   # gear ring
    lathe(bm, [(0.27, 0.6), (0.0, 0.48)], n=40, mi=2, cap0=False, cap1=False, smooth=False)                     # the mix inside
    drum = new_obj(name + '_drum', bm, [mm['drum_mixer'], mm['steel'], mm['crust']])
    drum.parent = root; drum.location = (0.0, 0.15, 1.12)
    drum.rotation_mode = 'ZYX'; drum.rotation_euler = (-math.radians(tilt), 0.0, 0.0)
    mouth = Vector((0.0, 0.15 + 0.66 * math.sin(math.radians(tilt)), 1.12 + 0.66 * math.cos(math.radians(tilt))))
    return dict(root=root, drum=drum, mouth=mouth)

def readymix_truck(x, y, rz=0.0, name='rmc'):
    """a plain transit-mixer (ready-mix) truck, 6x4, built from primitives: 8.6 m long, 2.5 m wide, 3.8 m to the hopper;
    drum 5 m long, 2.3 m across, rear mouth raised ~14 deg. Cab front at local +X, chute at -X. Off-white paint,
    no lettering, no stripes, no logos, no number plates. Returns {'root', 'drum', 'chute'}."""
    mm = machine_mats(); CB, S_, T, H, G, L_, K, GR = 0, 1, 2, 3, 4, 5, 6, 7
    root = C.empty(name, (x, y, 0.0)); root.rotation_euler = (0, 0, rz)
    bm = bmesh.new(); R = 0.52
    for sy in (-1, 1):
        box(bm, -4.1, 3.95, sy * 0.45 - 0.05, sy * 0.45 + 0.05, 0.85, 1.12, mi=S_)        # chassis rails
        _wheel(bm, 2.9, sy * 0.95, sy * 1.24, R, T, H)                                    # steer axle
        for ax in (-1.55, -2.92):                                                          # tandem, dual tyres
            _wheel(bm, ax, sy * 0.62, sy * 0.92, R, T, H); _wheel(bm, ax, sy * 0.94, sy * 1.24, R, T, H)
        box(bm, -3.55, -0.95, sy * 0.95, sy * 1.26, 1.10, 1.14, mi=S_)                     # rear mudguards
        box(bm, 2.35, 3.45, sy * 0.92, sy * 1.26, 1.12, 1.16, mi=CB)                       # front wing
        if sy < 0: cyl(bm, (0.2, -1.0, 0.78), (1.35, -1.0, 0.78), 0.27, n=20, mi=S_)    # fuel tank
        else: box(bm, 0.3, 1.0, 0.75, 1.05, 0.55, 1.0, mi=S_)                            # battery box
        box(bm, 4.05, 4.12, sy * 1.25, sy * 1.30, 2.0, 2.4, mi=GR)                          # mirror
        cyl(bm, (4.0, sy * 1.18, 2.35), (4.08, sy * 1.27, 2.35), 0.012, n=6, mi=GR)
        box(bm, 4.3, 4.35, sy * 0.95 - 0.12, sy * 0.95 + 0.12, 1.22, 1.36, mi=L_)          # headlamps (off)
    for ax in (2.9, -1.55, -2.92): cyl(bm, (ax, -0.95, R), (ax, 0.95, R), 0.07, n=10, mi=S_)
    for xx in (-3.9, -2.2, -0.2, 1.6, 3.6): box(bm, xx - 0.04, xx + 0.04, -0.45, 0.45, 0.88, 1.08, mi=S_)
    # cab: body, roof, windscreen and side glass, grille, bumper, steps
    box(bm, 2.4, 4.3, -1.2, 1.2, 1.1, 2.95, mi=CB)
    box(bm, 2.45, 4.2, -1.18, 1.18, 2.95, 3.08, mi=CB)
    box(bm, 4.3, 4.32, -1.08, 1.08, 2.0, 2.82, mi=G)
    for sy in (-1, 1):
        box(bm, 3.25, 4.15, sy * 1.2, sy * 1.215, 1.95, 2.8, mi=G)
        box(bm, 3.6, 4.0, sy * 1.0, sy * 1.25, 0.62, 0.66, mi=S_); box(bm, 3.6, 4.0, sy * 1.0, sy * 1.25, 0.92, 0.96, mi=S_)
    box(bm, 4.3, 4.34, -0.75, 0.75, 1.2, 1.75, mi=GR)
    box(bm, 4.28, 4.45, -1.22, 1.22, 0.55, 0.9, mi=S_)
    # water tank behind the cab, drum pedestal and rear roller stand
    cyl(bm, (2.07, -0.9, 2.35), (2.07, 0.9, 2.35), 0.3, n=24, mi=CB)
    box(bm, 1.55, 1.95, -0.4, 0.4, 1.12, 2.0, mi=S_)
    for sy in (-1, 1):
        cyl(bm, (-1.3, sy * 0.5, 1.12), (-1.4, sy * 0.6, 1.98), 0.07, n=10, mi=S_)     # rear roller stand
        cyl(bm, (-1.36, sy * 0.68, 2.02), (-1.48, sy * 0.68, 2.0), 0.09, n=14, mi=S_)  # rollers under the track
    box(bm, -1.55, -1.15, -0.9, 0.9, 1.12, 1.2, mi=S_)
    # rear: ladder and platform (to one side of the chute), hopper and chute
    for yy in (0.45, 0.95): cyl(bm, (-4.05, yy, 0.75), (-3.7, yy, 3.0), 0.02, n=8, mi=S_)
    for k in range(8):
        z = 0.95 + k * 0.28; xx = -4.05 + 0.35 * (z - 0.75) / 2.25
        cyl(bm, (xx, 0.45, z), (xx, 0.95, z), 0.013, n=6, mi=S_)
    box(bm, -3.85, -3.35, 0.3, 1.1, 3.0, 3.04, mi=S_)
    hop = Vector((-3.62, 0.0, 3.32))
    lathe(bm, [(0.22, -0.18), (0.55, 0.32), (0.58, 0.36)], n=24, M=Matrix.Translation(hop), mi=S_, cap0=False, cap1=False, smooth=False)
    ch0, ch1 = Vector((-3.58, 0.0, 2.72)), Vector((-4.5, 0.0, 2.28))
    q = (ch1 - ch0).normalized().to_track_quat('Z', 'Y')
    lathe(bm, [(0.2, 0.0), (0.2, (ch1 - ch0).length)], n=16, M=Matrix.Translation(ch0) @ q.to_matrix().to_4x4(), mi=S_, cap0=False, cap1=False)
    body = new_obj(name + '_body', bm, [mm['cab'], mm['steel'], mm['tyre'], mm['hub'], mm['glass'], mm['lamp'], mm['crust'], mm['grill']], bevel=0.008)
    body.parent = root
    # drum from the front cone (pedestal) to the rear mouth, local +Z along its axis
    F, Rr = Vector((1.75, 0.0, 2.02)), Vector((-3.15, 0.0, 3.24))
    ax = Rr - F; Ln = ax.length
    bm = bmesh.new()
    prof = [(0.12, 0.0), (0.62, 0.05), (0.98, 0.55), (1.15, 1.35), (1.16, 2.35), (1.04, 3.2), (0.74, 4.2), (0.46, Ln - 0.12),
            (0.48, Ln - 0.08), (0.48, Ln), (0.42, Ln)]
    lathe(bm, prof, n=48, mi=0, cap1=False)
    lathe(bm, [(0.42, Ln - 0.06), (0.0, Ln - 0.35)], n=48, mi=2, cap0=False, cap1=False, smooth=False)              # mix in the mouth
    def rad(z):
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            if z0 <= z <= z1 and z1 > z0: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
        return prof[-1][0]
    for zc in (1.2, 3.2):                                                                                            # roller track + band
        lathe(bm, [(rad(zc) - 0.01, zc), (rad(zc) + 0.03, zc), (rad(zc + 0.12) + 0.03, zc + 0.12), (rad(zc + 0.12) - 0.01, zc + 0.12)],
              n=48, mi=1, cap0=False, cap1=False)
    drum = new_obj(name + '_drum', bm, [mm['drum_rmc'], mm['steel'], mm['crust']])
    drum.parent = root; drum.location = F
    drum.rotation_mode = 'QUATERNION'; drum.rotation_quaternion = ax.normalized().to_track_quat('Z', 'Y')
    return dict(root=root, drum=drum, chute=ch1)

# ======================================================================= the hero house at a stage
STAGES = ['empty', 'pit', 'excavation', 'footing', 'plinth', 'columns', 'slab', 'walls', 'plastered', 'finished']

def column_bars(bm, x, y, z0, z1, mi=0, n=4):
    for dx in (-0.08, 0.08):
        for dy in (-0.14, 0.14):
            cyl(bm, (x + dx, y + dy, z0), (x + dx, y + dy, z1), 0.008, n=6, mi=mi)
    z = z0 + 0.1
    while z < z1 - 0.05:   # stirrups
        for (a, b) in (((-0.09, -0.15), (0.09, -0.15)), ((0.09, -0.15), (0.09, 0.15)), ((0.09, 0.15), (-0.09, 0.15)), ((-0.09, 0.15), (-0.09, -0.15))):
            cyl(bm, (x + a[0], y + a[1], z), (x + b[0], y + b[1], z), 0.004, n=4, mi=mi)
        z += 0.15

def wall_x(bm, x0, x1, y, t, z0, z1, openings=(), mi=0):
    """wall along X between x0..x1 at y (thickness t), openings = [(xc, w, sill, head)] (z relative to z0)"""
    cuts = sorted(openings)
    xs = x0
    for (xc, w, sill, head) in cuts:
        a, b = xc - w / 2, xc + w / 2
        if a > xs: box(bm, xs, a, y - t / 2, y + t / 2, z0, z1, mi=mi)
        if sill > 0: box(bm, a, b, y - t / 2, y + t / 2, z0, z0 + sill, mi=mi)
        box(bm, a, b, y - t / 2, y + t / 2, z0 + head, z1, mi=mi)
        xs = b
    if xs < x1: box(bm, xs, x1, y - t / 2, y + t / 2, z0, z1, mi=mi)

def wall_y(bm, y0, y1, x, t, z0, z1, openings=(), mi=0):
    xs = y0
    for (yc, w, sill, head) in sorted(openings):
        a, b = yc - w / 2, yc + w / 2
        if a > xs: box(bm, x - t / 2, x + t / 2, xs, a, z0, z1, mi=mi)
        if sill > 0: box(bm, x - t / 2, x + t / 2, a, b, z0, z0 + sill, mi=mi)
        box(bm, x - t / 2, x + t / 2, a, b, z0 + head, z1, mi=mi)
        xs = b
    if xs < y1: box(bm, x - t / 2, x + t / 2, xs, y1, z0, z1, mi=mi)

FRONT_OPEN = {0: [(-2.6, 1.05, 0.0, 2.15), (-0.9, 1.2, 0.9, 2.1), (2.0, 1.8, 0.9, 2.1)],
              1: [(-2.0, 1.8, 0.9, 2.1), (2.0, 1.8, 0.9, 2.1)]}
SIDE_OPEN = {0: [(-3.4, 1.2, 0.9, 2.1), (3.6, 1.2, 0.9, 2.1)], 1: [(-3.4, 1.2, 0.9, 2.1), (3.6, 1.2, 0.9, 2.1)]}

# The street's compound-wall line: street() builds its neighbours at cy -0.3, d 10.4, so neighbour() puts their front
# walls at y -6.9 (1.4 m ahead of their facades). The finished hero house now uses the same line, which leaves it a
# front yard of about the same depth as the neighbours'. Illustrative only: no setback rule is implied or stated.
STREET_WALL_Y = -6.9

def hero_house(stage='finished', floors=2, wall_finish=None, lit=0.0, paint_color='#EDE3CF', door_orange=False, wet=0.0,
               origin=None, front_wall_y=None):
    """our house. returns dict of named objects. The plinth top is at 0.45 m.
    origin=(x, y): build the same house on another plot (everything it creates is moved by x, y), e.g. S10's stages
    side by side along the street. front_wall_y: the finished stage's front compound wall line, relative to the house
    (default STREET_WALL_Y); the porch is sized to fit between the facade and that wall."""
    if origin is not None and (origin[0] or origin[1]):
        before = set(bpy.data.objects.keys())
        out = hero_house(stage, floors, wall_finish, lit, paint_color, door_orange, wet, None, front_wall_y)
        for o in bpy.data.objects:
            if o.name not in before and o.parent is None:
                o.location.x += origin[0]; o.location.y += origin[1]
        return out
    m = mats(); si = STAGES.index(stage); out = {}
    ZP = 0.45
    xs0, xs1 = COLS_X[0] - 0.12, COLS_X[-1] + 0.12
    ys0, ys1 = COLS_Y[0] - 0.19, COLS_Y[-1] + 0.19
    if si >= STAGES.index('footing') and si < STAGES.index('plinth'):
        bm = bmesh.new(); bb = bmesh.new()
        for x in COLS_X:
            for y in COLS_Y:
                box(bm, x - 0.75, x + 0.75, y - 0.75, y + 0.75, -1.5, -1.42, mi=1)      # PCC bed
                box(bm, x - 0.6, x + 0.6, y - 0.6, y + 0.6, -1.42, -1.12, mi=0)          # footing
                box(bm, x - 0.3, x + 0.3, y - 0.4, y + 0.4, -1.12, -1.0, mi=0)
                column_bars(bb, x, y, -1.1, 1.2)
        new_obj('footings', bm, [m['concrete_fresh'], m['pcc']], bevel=0.01)
        out['bars'] = new_obj('starter_bars', bb, m['rebar'])
        return out
    if si >= STAGES.index('plinth'):
        bm = bmesh.new()
        # plinth beams on the column grid + the plinth fill
        for y in COLS_Y: box(bm, xs0, xs1, y - 0.12, y + 0.12, ZP - 0.45, ZP)
        for x in COLS_X: box(bm, x - 0.12, x + 0.12, ys0, ys1, ZP - 0.45, ZP)
        new_obj('plinth_beams', bm, m['concrete'], bevel=0.01)
        if si >= STAGES.index('walls'):
            bm = bmesh.new(); box(bm, xs0, xs1, ys0, ys1, ZP - 0.06, ZP - 0.005)
            new_obj('plinth_fill', bm, m['slab_top'])
        if stage == 'plinth':
            bm = bmesh.new()
            for y in COLS_Y: box(bm, xs0, xs1, y - 0.121, y + 0.121, ZP, ZP + 0.006)
            for x in COLS_X: box(bm, x - 0.121, x + 0.121, ys0, ys1, ZP, ZP + 0.006)
            new_obj('dpc', bm, m['bitumen'])
            bb = bmesh.new()
            for x in COLS_X:
                for y in COLS_Y: column_bars(bb, x, y, ZP - 0.3, ZP + 1.4)
            out['bars'] = new_obj('starter_bars', bb, m['rebar'])
            return out
    nfl = 1 if si < STAGES.index('plastered') else floors
    if si >= STAGES.index('columns'):
        bm = bmesh.new(); bb = bmesh.new(); sh = bmesh.new()
        top_cols = ZP + FLOOR_H * (1 if si < STAGES.index('walls') else nfl) - 0.15
        for x in COLS_X:
            for y in COLS_Y:
                box(bm, x - 0.115, x + 0.115, y - 0.19, y + 0.19, ZP, ZP + FLOOR_H - 0.15)
                if si >= STAGES.index('plastered') and nfl > 1:
                    box(bm, x - 0.115, x + 0.115, y - 0.19, y + 0.19, ZP + FLOOR_H, ZP + 2 * FLOOR_H - 0.15)
                if stage in ('columns', 'slab', 'walls'):
                    zb = ZP + FLOOR_H - 0.15 if stage == 'columns' else ZP + FLOOR_H
                    column_bars(bb, x, y, zb - 0.1, zb + 0.9)
        new_obj('columns', bm, m['concrete'] if si < STAGES.index('plastered') else m['plaster'], bevel=0.008)
        if stage in ('columns', 'slab', 'walls'): out['bars'] = new_obj('col_bars', bb, m['rebar'])
        if stage == 'columns':   # shuttering boxes on two columns + props
            for (x, y) in ((COLS_X[2], COLS_Y[0]), (COLS_X[1], COLS_Y[2])):
                box(sh, x - 0.16, x + 0.16, y - 0.24, y + 0.24, ZP, ZP + 2.2)
                for (dx, dy) in ((1.1, 0), (0, -1.1)):
                    cyl(sh, (x + dx, y + dy, 0.05), (x + dx * 0.15, y + dy * 0.2, ZP + 1.9), 0.035, n=8, mi=0)
            new_obj('shutter', sh, m['planks'])
    if si >= STAGES.index('slab'):
        bm = bmesh.new()
        levels = [ZP + FLOOR_H] + ([ZP + 2 * FLOOR_H] if nfl > 1 else [])
        for z in levels:
            box(bm, xs0 - 0.05, xs1 + 0.05, ys0 - 0.05, ys1 + 0.05, z - 0.15, z)
            for y in COLS_Y: box(bm, xs0, xs1, y - 0.115, y + 0.115, z - 0.45, z - 0.15)
            for x in COLS_X: box(bm, x - 0.115, x + 0.115, ys0, ys1, z - 0.45, z - 0.15)
        slab = new_obj('slabs', bm, m['concrete'] if si < STAGES.index('plastered') else m['plaster'], bevel=0.01)
        out['slab'] = slab
        bm = bmesh.new(); zt = levels[-1]
        box(bm, xs0 - 0.04, xs1 + 0.04, ys0 - 0.04, ys1 + 0.04, zt - 0.02, zt + 0.003)
        out['slab_top'] = new_obj('slab_top', bm, m['slab_top'])
        if stage == 'slab':   # props under the slab + plank shuttering underside
            bm = bmesh.new(); rr = random.Random(4)
            x = xs0 + 0.5
            while x < xs1 - 0.3:
                y = ys0 + 0.5
                while y < ys1 - 0.3:
                    cyl(bm, (x + rr.uniform(-0.05, 0.05), y + rr.uniform(-0.05, 0.05), ZP), (x, y, ZP + FLOOR_H - 0.48), 0.04, n=7)
                    y += 1.0
                x += 1.0
            pr = new_obj('props', bm, m['wood'])
            bm = bmesh.new(); box(bm, xs0, xs1, ys0, ys1, ZP + FLOOR_H - 0.48, ZP + FLOOR_H - 0.45)
            new_obj('shutter_under', bm, m['planks'])
    if si >= STAGES.index('walls'):
        wm = m['brick'] if si == STAGES.index('walls') else (m['plaster'] if si == STAGES.index('plastered') else paint('hero', paint_color))
        bm = bmesh.new(); t = 0.23
        for f in range(nfl):
            z0 = ZP + f * FLOOR_H; z1 = z0 + FLOOR_H - 0.45
            fo = [(xc, w, s, h) for (xc, w, s, h) in FRONT_OPEN[min(f, 1)]]
            wall_x(bm, xs0, xs1, ys0 + t / 2, t, z0, z1, fo)
            wall_x(bm, xs0, xs1, ys1 - t / 2, t, z0, z1, [(-1.5, 1.2, 0.9, 2.1), (2.2, 0.9, 1.4, 2.1)])
            wall_y(bm, ys0, ys1, xs0 + t / 2, t, z0, z1, SIDE_OPEN[min(f, 1)])
            wall_y(bm, ys0, ys1, xs1 - t / 2, t, z0, z1, SIDE_OPEN[min(f, 1)])
            # lintel band + chajjas over front openings
            if si >= STAGES.index('walls'):
                for (xc, w, s, h) in fo:
                    box(bm, xc - w / 2 - 0.15, xc + w / 2 + 0.15, ys0 - 0.6, ys0 + t, z0 + h, z0 + h + 0.08, mi=1)
        if si >= STAGES.index('plastered'):   # parapet
            zt = ZP + nfl * FLOOR_H
            for (a, b, c, d) in ((xs0, xs1, ys0, ys0 + 0.15), (xs0, xs1, ys1 - 0.15, ys1), (xs0, xs0 + 0.15, ys0, ys1), (xs1 - 0.15, xs1, ys0, ys1)):
                box(bm, a, b, c, d, zt, zt + 1.0)
            box(bm, xs1 - 3.0, xs1 - 0.15, ys1 - 3.4, ys1 - 0.15, zt, zt + 2.6)   # stair head room
        walls = new_obj('walls', bm, [wm, m['concrete'] if si == STAGES.index('walls') else wm], bevel=0.006, seg=1)
        out['walls'] = walls
    if stage == 'walls':   # first-floor starter bars already added; scaffolding on the front
        bm = bmesh.new()
        for x in (xs0 - 0.2, -2.0, 0.0, 2.0, xs1 + 0.2):
            for y in (ys0 - 0.9, ys0 - 1.6):
                cyl(bm, (x, y, 0), (x, y, 5.5), 0.035, n=7)
        for z in (1.6, 3.2, 4.8):
            for y in (ys0 - 0.9, ys0 - 1.6):
                cyl(bm, (xs0 - 0.3, y, z), (xs1 + 0.3, y, z), 0.03, n=7)
        new_obj('scaffold', bm, m['bamboo'])
    if si >= STAGES.index('finished'):
        bm = bmesh.new(); zt = ZP + nfl * FLOOR_H
        for f in range(nfl):
            z0 = ZP + f * FLOOR_H
            for (xc, w, s, h) in FRONT_OPEN[min(f, 1)]:
                if s == 0: continue
                window(bm, 1 if not lit else 4, 2, 3, xc - w / 2 + 0.03, xc + w / 2 - 0.03, z0 + s, z0 + h, ys0 + 0.05, -1)
            for x in (xs0, xs1):
                for (yc, w, s, h) in SIDE_OPEN[min(f, 1)]:
                    box(bm, x - 0.12, x + 0.12, yc - w / 2, yc + w / 2, z0 + s, z0 + h, mi=1)
        # main door (front, GF left)
        xc, w, s, h = FRONT_OPEN[0][0]
        box(bm, xc - w / 2, xc + w / 2, ys0 + 0.06, ys0 + 0.1, ZP, ZP + h, mi=5)
        # porch landing + step, sized to the front yard so nothing reaches the compound wall:
        # deep yard -> landing with a step in front; shallow yard -> a short landing with the step on its gate side
        gy = STREET_WALL_Y if front_wall_y is None else front_wall_y
        clear = ys0 - (gy + 0.1)                      # facade to the inside face of the front wall
        if clear >= 2.2:
            pd = min(1.2, clear - 1.0)
            box(bm, xc - 1.0, xc + 1.0, ys0 - pd, ys0, 0, ZP - 0.15, mi=6); box(bm, xc - 0.8, xc + 0.8, ys0 - pd - 0.4, ys0 - pd, 0, 0.15, mi=6)
        else:
            pd = max(0.5, min(0.9, clear - 0.6))
            box(bm, xc - 1.0, xc + 1.0, ys0 - pd, ys0, 0, ZP - 0.15, mi=6)
            box(bm, xc + 1.0, xc + 1.4, ys0 - pd + 0.05, ys0 - 0.05, 0, 0.15, mi=6)    # step down towards the gate
        # water tank on the terrace
        sintex(bm, xs1 - 1.6, ys1 - 1.8, zt + 2.6, r=0.6, h=1.12, mi=7, n=24)    # plain ribbed black tank, no lettering
        # porch lamp
        box(bm, xc + 0.7, xc + 0.85, ys0 - 0.12, ys0 - 0.02, ZP + 2.2, ZP + 2.45, mi=8)
        door_mat = m['orange'] if door_orange else m['wood']
        new_obj('finish', bm, [m['glass'], m['frame'], m['grill'], m['glass'], m['window_lit'], door_mat, m['granite'], m['tank'], m['lamp']], bevel=0.005, seg=1)
        # compound wall + gate + yard (front wall on the street's wall line, in line with the neighbours')
        cw = paint('compound', '#D8D2C6'); bm = bmesh.new()
        box(bm, -PW / 2, -1.6, gy - 0.1, gy + 0.1, 0, 1.35); box(bm, 1.6, PW / 2, gy - 0.1, gy + 0.1, 0, 1.35)
        for sgn in (-1, 1): box(bm, sgn * PW / 2 - 0.1, sgn * PW / 2 + 0.1, gy, PD / 2, 0, 1.35)
        for xx in (-1.6, 1.6): box(bm, xx - 0.17, xx + 0.17, gy - 0.17, gy + 0.17, 0, 1.6, mi=0)
        new_obj('compound_wall', bm, cw, bevel=0.01)
        bm = bmesh.new()
        for i in range(24):
            xx = -1.4 + i * 2.8 / 23; box(bm, xx - 0.012, xx + 0.012, gy - 0.012, gy + 0.012, 0.06, 1.3)
        for zz in (0.08, 0.7, 1.28): box(bm, -1.42, 1.42, gy - 0.02, gy + 0.02, zz - 0.025, zz + 0.025)
        new_obj('gate', bm, m['grill'])
        bm = bmesh.new(); box(bm, -PW / 2 + 0.1, PW / 2 - 0.1, gy + 0.1, ys0 - 0.01, 0.0, 0.04)
        new_obj('yard', bm, pbr('pavers', 'floor_tiles_06', scale=1.4, nrm=0.6, bump=0.1, wet=True, sat=0.5))
    return out

# ======================================================================= site material yard
def site_yard(x=0.0, y=0.0, rz=0.0, shed=True):
    """materials waiting on site: sand + aggregate heaps, brick stacks, cement bags on a pallet, steel bundle, drum, shed."""
    m = mats(); bm = bmesh.new()
    heap(bm, (x - 2.6, y + 3.4, 0), 1.4, 0.85, seed=3, mi=0)
    heap(bm, (x - 0.2, y + 4.0, 0), 1.2, 0.75, seed=4, mi=1)
    new_obj('heaps', bm, [m['sand'], m['aggregate']], smooth_=True)
    brick_stack(x + 2.0, y + 2.6, nx=6, ny=4, nz=9, rz=0.1)
    brick_stack(x + 2.0, y + 1.7, nx=6, ny=4, nz=6, rz=0.1, name='bricks2')
    cement_bags(x - 3.6, y + 0.8, rz=0.3)
    rebar_bundle(x - 4.2, y - 1.2, length=9.0, rz=0.05)
    water_drum(x + 3.6, y + 0.2)
    if shed: site_shed(x + 1.2, y + 4.6, rz=0.0)
    yard_dressing(x, y, shed)

def yard_dressing(x, y, shed=True):
    """hand tools and site clutter from models_hi, placed around the heaps, bricks and bags (no labels, no people)."""
    dress('rusted_spade_01', (x - 2.25, y + 2.95, 0.45), rot=(0.38, 0.05, 0.6))                  # blade in the sand heap
    dress('picke_dirty_01', (x - 0.9, y + 2.05, 0.0), rot=(math.pi / 2, 0.0, 1.15))              # pickaxe lying on the ground
    dress('wooden_bucket_02', (x - 1.55, y + 1.35, 0.0), rz=1.2)                                 # mortar tub
    dress('wooden_bucket_01', (x + 3.05, y + 0.9, 0.0), rz=0.4)                                  # bucket by the drum
    plain_trowel(x + 2.5, y + 2.85, 0.715, rz=0.7)     # on the brick stack (modelled: the CC0 trowel_01 has a stamped maker's mark)
    dress('sledgehammer_01', (x + 1.2, y + 0.9, 0.0), rot=(math.pi / 2, 0.0, 2.6))
    dress('crowbar_01', (x - 3.0, y - 0.35, 0.0), rot=(math.pi / 2, 0.0, 0.3))
    dress('garden_gloves_01', (x - 3.25, y + 1.05, 0.585), rz=0.5)                               # on the cement bags
    dress('wooden_crate_02', (x + 4.1, y + 3.4, 0.0), rz=0.15)
    if shed:
        dress('folding_wooden_stool', (x + 2.0, y + 5.4, 0.0), rz=0.5)
        dress('ladder_sectioned_01', (x + 5.0, y + 6.2, 0.0), rot=(math.pi / 2, 0.0, 0.1))     # ladder lying beside the shed

def plain_trowel(x, y, z, rz=0.0, name='trowel'):
    """a plain brick trowel (steel blade, timber handle), no marks"""
    m = mats(); bm = bmesh.new()
    v = [bm.verts.new(p) for p in ((0.0, -0.055, 0.0), (0.2, 0.0, 0.0), (0.0, 0.055, 0.0))]
    bm.faces.new(v)
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.002)
    cyl(bm, (-0.005, 0.0, 0.003), (-0.04, 0.0, 0.045), 0.005, n=8, mi=0)
    cyl(bm, (-0.04, 0.0, 0.045), (-0.16, 0.0, 0.05), 0.014, n=14, mi=1)
    o = new_obj(name, bm, [plain('trowel_steel', '#9EA2A6', rough=0.35, metal=1.0), m['wood']], bevel=0.0015)
    o.location = (x, y, z); o.rotation_euler = (0, 0, rz); return o

def rain_streaks(n=1400, area=(-12, 12, -14, 10), h=9.0, name='rain'):
    """static rain streaks (thin translucent quads); moved each frame by the shot updater for a falling read."""
    rr = random.Random(21); bm = bmesh.new()
    for i in range(n):
        x = rr.uniform(area[0], area[1]); y = rr.uniform(area[2], area[3]); z = rr.uniform(0.0, h); L_ = rr.uniform(0.35, 0.6)
        v = [bm.verts.new(p) for p in ((x, y, z), (x + 0.004, y, z), (x + 0.004 + 0.03, y, z + L_), (x + 0.03, y, z + L_))]
        bm.faces.new(v)
    mt = plain('rain', '#DDE6EE', rough=0.1, alpha=0.18)
    o = new_obj('rain', bm, mt, uv=False); o.visible_shadow = False
    return o

# ======================================================================= interiors
ROOM = dict(x0=-2.1, x1=2.1, y0=-2.5, y1=2.5, h=3.0)
# kitchen platform (kind='kitchen'): counter height, recessed sink basin floor and the tap spout tip, for shots that
# animate water (S41's drop falls from TAP into the basin and stops at SINK_Z).
KITCHEN = dict(ch=0.85, sink=(ROOM['x1'] - 0.62 + 0.08, ROOM['x1'] - 0.14, -0.25, 0.65), sink_z=0.85 - 0.2,
               tap=(ROOM['x1'] - 0.3, 0.2, 0.85 + 0.32))
BATH_FINISHES = ('basic', 'standard', 'premium')

def _span_cuts(a0, a1, z1, openings):
    """wall pieces (a0, a1, zlo, zhi) for a lining from the floor to z1 along one wall, leaving the openings
    (centre, width, sill, head) clear and clamping everything to the lining height."""
    out = []; s = a0
    for (c, w, sill, head) in sorted(openings):
        a, b = max(a0, c - w / 2), min(a1, c + w / 2)
        if sill >= z1 or b <= a: continue
        if a > s: out.append((s, a, 0.0, z1))
        if sill > 0: out.append((a, b, 0.0, sill))
        if head < z1: out.append((a, b, head, z1))
        s = b
    if s < a1: out.append((s, a1, 0.0, z1))
    return out

def bath_finish(name, win, door, x0, x1, y0, y1, H):
    """one finish of the S38 bathroom: wall lining (6 mm skin inside the walls), floor skin and finish-specific fittings.
    basic: small white wall tiles to dado height (shower corner to door height), painted above, anti-skid floor, exposed
    CPVC supply. standard: full-height light wall tiles, small floor tiles. premium: full-height stone slabs, stone floor,
    a fixed glass shower screen and a rain head. Returns the objects (shots may show one finish at a time)."""
    m = mats(); k = 0.006; objs = []
    if name == 'basic':
        lm = pbr('bath_wall_basic', 'long_white_tiles', scale=1.0, nrm=0.5, bump=0.1, sat=0.5, val=1.05, rough_add=-0.25, imperf=0.3)
        fl = pbr('bath_floor_basic', 'anti_skid_tiles', scale=1.2, nrm=0.6, bump=0.1, sat=0.7, imperf=0.3)
        hz = 1.2
    elif name == 'premium':
        lm = pbr('bath_wall_premium', 'marble_01', scale=1.8, nrm=0.3, macro=0.05, sat=0.8, val=1.08, rough_add=-0.35)
        fl = pbr('bath_floor_premium', 'marble_01', scale=1.4, nrm=0.3, macro=0.05, sat=0.7, val=0.78, rough_add=-0.3, rot=0.7)
        hz = H
    else:
        lm = pbr('wall_tiles', 'large_floor_tiles_02', scale=0.6, nrm=0.5, bump=0.1, sat=0.25, val=1.25, rough_add=-0.3)
        fl = m['tiles_small']
        hz = H
    bm = bmesh.new()
    for (a, b, za, zb) in _span_cuts(y0, y1, hz, [win]): box(bm, x1 - k, x1, a, b, za, zb)          # window wall (+X)
    for (a, b, za, zb) in _span_cuts(y0, y1, hz, []): box(bm, x0, x0 + k, a, b, za, zb)
    for (a, b, za, zb) in _span_cuts(x0, x1, hz, [door]): box(bm, a, b, y0, y0 + k, za, zb)         # door wall (-Y)
    for (a, b, za, zb) in _span_cuts(x0, x1, hz, []): box(bm, a, b, y1 - k, y1, za, zb)
    if hz < 2.1:     # basic: the shower corner is tiled to door height
        box(bm, x0, x0 + k, y0, y0 + 1.3, hz, 2.1); box(bm, x0, x0 + 1.4, y0, y0 + k, hz, 2.1)
    objs.append(new_obj('bath_lining_' + name, bm, lm, bevel=0.002, seg=1))
    bm = bmesh.new(); box(bm, x0 + k, x1 - k, y0 + k, y1 - k, 0.0, 0.008)
    objs.append(new_obj('bath_floor_' + name, bm, fl))
    chrome = plain('chrome', '#DDDDDD', rough=0.08, metal=1.0)
    bm = bmesh.new()
    if name == 'basic':      # exposed supply pipe down to a plain arm shower
        cyl(bm, (x0 + 0.03, y0 + 0.7, 1.95), (x0 + 0.35, y0 + 0.75, 2.0), 0.015, n=10, mi=1)
        cyl(bm, (x0 + 0.025, y0 + 1.5, 0.9), (x0 + 0.025, y0 + 1.5, 2.2), 0.012, n=10, mi=0)
        cyl(bm, (x0 + 0.025, y0 + 0.7, 2.2), (x0 + 0.025, y0 + 1.5, 2.2), 0.012, n=10, mi=0)
        cyl(bm, (x0 + 0.025, y0 + 0.7, 1.95), (x0 + 0.025, y0 + 0.7, 2.2), 0.012, n=10, mi=0)
        o = new_obj('bath_fit_basic', bm, [plain('cpvc', '#D9CDA8', rough=0.45), chrome], smooth_=True)
    elif name == 'premium':  # fixed glass screen on the shower edge, ceiling-arm rain head, concealed valve plate
        box(bm, x0 + k, x0 + 0.95, y0 + 1.27, y0 + 1.28, 0.028, 2.05, mi=0)        # standing on the threshold strip
        box(bm, x0 + k, x0 + 0.97, y0 + 1.265, y0 + 1.285, 2.05, 2.07, mi=1)
        cyl(bm, (x0 + 0.03, y0 + 0.65, 2.25), (x0 + 0.42, y0 + 0.65, 2.25), 0.012, n=10, mi=1)
        cyl(bm, (x0 + 0.42, y0 + 0.65, 2.25), (x0 + 0.42, y0 + 0.65, 2.235), 0.13, n=32, mi=1)
        box(bm, x0 + k, x0 + 0.02, y0 + 0.55, y0 + 0.75, 1.0, 1.2, mi=1)
        o = new_obj('bath_fit_premium', bm, [plain('shower_glass', '#DCE6EA', rough=0.02, spec=0.9, transmission=1.0), chrome], bevel=0.002)
    else:                    # the standard arm shower
        cyl(bm, (x0 + 0.03, y0 + 0.7, 1.9), (x0 + 0.35, y0 + 0.7, 2.0), 0.015, n=10, mi=0)
        o = new_obj('bath_fit_standard', bm, [chrome], smooth_=True)
    objs.append(o)
    for o in objs: o['finish'] = name
    return objs

def interior(kind='tiled', wet=0.0, outside_house=True, finish='standard'):
    """a 4.2 x 5.0 m room. kind: bare (brick + conduits), plaster (half plastered), tiled (finished room),
    kitchen (granite platform, recessed steel sink), bath (tiled bathroom). Window in the +X wall, door in the -Y wall.
    finish (bath only): 'basic' | 'standard' | 'premium', or 'all' to build the three in place (out['finishes'] maps each
    name to its objects; the shot shows one at a time). The WC/basin, floor drain and shower rim are the same in all three."""
    m = mats(); x0, x1, y0, y1, H = ROOM['x0'], ROOM['x1'], ROOM['y0'], ROOM['y1'], ROOM['h']; t = 0.23
    if kind == 'bare': wm, fm = m['brick'], m['pcc']
    elif kind == 'plaster': wm, fm = m['brick'], m['pcc']
    elif kind == 'bath': wm, fm = paint('bath_upper', '#E9E5DC', tex='white_plaster_02', scale=2.0), m['tiles_small']
    else: wm, fm = paint('room', '#EEE7DA', tex='white_plaster_02', scale=2.0), pbr('floor_tile_glossy', 'large_floor_tiles_02', scale=1.2, nrm=0.4, rough_add=-0.35, sat=0.6)
    win = (0.2, 1.5, 0.9, 2.1) if kind != 'bath' else (0.6, 0.9, 1.5, 2.1)
    bm = bmesh.new()
    wall_y(bm, y0 - t, y1 + t, x1 + t / 2, t, 0, H, [win])              # window wall (+X)
    wall_y(bm, y0 - t, y1 + t, x0 - t / 2, t, 0, H, [])
    wall_x(bm, x0, x1, y0 - t / 2, t, 0, H, [(-1.0, 1.0, 0.0, 2.1)])      # door wall (-Y)
    wall_x(bm, x0, x1, y1 + t / 2, t, 0, H, [])
    walls = new_obj('room_walls', bm, wm, bevel=0.004, seg=1)
    bm = bmesh.new(); box(bm, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, -0.15, 0.0)
    new_obj('room_floor', bm, fm)
    bm = bmesh.new(); box(bm, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, H, H + 0.15)
    new_obj('room_ceiling', bm, m['concrete'] if kind in ('bare', 'plaster') else paint('ceiling', '#F1ECE3', tex='white_plaster_02'))
    out = {'walls': walls}
    # room description for cine.interior_meter (exposure from the light that really reaches the subject + hidden fill)
    C.WORLD['room'] = dict(x0=x0, x1=x1, y0=y0, y1=y1, h=H, rho=0.35 if kind in ('bare', 'plaster') else 0.6,
                           windows=[dict(c=(x1 - 0.02, win[0]), n=(1.0, 0.0), w=win[1], s=win[2], h=win[3]),        # window (+X)
                                    dict(c=(-1.0, y0 + 0.02), n=(0.0, -1.0), w=1.0, s=0.0, h=2.1)])              # door (-Y)
    # skylight through the window (sky-coloured area light filling the opening) + a soft bounce from the floor
    yc, w, s_, h_ = win
    Ld = bpy.data.lights.new('window_sky', 'AREA'); Ld.shape = 'RECTANGLE'; Ld.size = w; Ld.size_y = h_ - s_
    Ld.energy = 650.0 * w * (h_ - s_); Ld.color = (0.86, 0.91, 1.0)
    lo = bpy.data.objects.new('window_sky', Ld); C.COLL.objects.link(lo)
    # fixed: the light used to face +X (out of the window); +pi/2 about Y points its emission (-Z) into the room (-X)
    lo.location = (x1 + 0.02, yc, (s_ + h_) / 2); lo.rotation_euler = (0, math.pi / 2, 0)
    Lb = bpy.data.lights.new('bounce', 'AREA'); Lb.size = 2.5; Lb.energy = 120.0; Lb.color = (1.0, 0.92, 0.82)
    bo = bpy.data.objects.new('bounce', Lb); C.COLL.objects.link(bo); bo.location = (0.4, 0.0, 0.05); bo.rotation_euler = (math.pi, 0, 0)
    if C.CYCLES:
        # Cycles: the window is a light portal - the real HDRI sky and the sun come in through it (path traced GI does the
        # bounce, so the fake floor bounce is switched off)
        C.S(Ld.cycles, 'is_portal', True); Ld.size = w + 0.1; Ld.size_y = h_ - s_ + 0.1
        bo.hide_render = True; Lb.energy = 0.0
    if kind == 'plaster':   # lower part plastered (fresh, darker), the rest bare brick
        bm = bmesh.new()
        for (a, b, c, d) in ((x0, x1, y1 - 0.0, y1 + 0.02), (x0 - 0.02, x0, y0, y1)):
            box(bm, a, b, c, d, 0.0, 1.55)
        new_obj('plaster_coat', bm, pbr('plaster_wet', 'plastered_wall_04', scale=1.6, nrm=0.6, bump=0.3, sat=0.3, val=0.72, rough_add=-0.2))
        bm = bmesh.new()   # straight edge leaning + mortar pan
        box(bm, -0.8, -0.7, y1 - 0.25, y1 - 0.2, 0.0, 2.0)
        cone(bm, (0.6, 1.6, 0.0), 0.32, 0.26, 0.12, n=28, mi=1)
        new_obj('tools', bm, [m['metal'], m['tank']], bevel=0.005)
    if kind == 'bare':      # conduits chased into the wall + switch box + floor pipes
        bm = bmesh.new()
        for xx in (-1.2, 0.4):
            cyl(bm, (xx, y1 - 0.01, 1.2), (xx, y1 - 0.01, H), 0.012, n=8)
        cyl(bm, (-1.2, y1 - 0.01, H - 0.02), (0.4, y1 - 0.01, H - 0.02), 0.012, n=8)
        box(bm, -1.32, -1.08, y1 - 0.03, y1 + 0.01, 1.05, 1.25, mi=1)
        cyl(bm, (x0 + 0.01, -1.8, 0.3), (x0 + 0.01, 1.8, 0.3), 0.012, n=8)
        cyl(bm, (-1.4, -2.0, 0.03), (1.6, 1.2, 0.03), 0.02, n=10, mi=2)
        new_obj('conduits', bm, [m['pvc'], m['metal'], m['pvc_orange']])
        # chase grooves (dark lines in the brick)
    if kind in ('tiled', 'kitchen', 'bath'):
        bm = bmesh.new(); xw = x1 + t / 2
        # window frame + glass in the +X wall opening (built along Y)
        yc, w, s, h = win
        box(bm, xw - 0.02, xw + 0.02, yc - w / 2, yc + w / 2, s, h, mi=0)
        for (a, b, c, d) in ((yc - w / 2, yc + w / 2, s - 0.05, s), (yc - w / 2, yc + w / 2, h, h + 0.05), (yc - w / 2 - 0.05, yc - w / 2, s, h), (yc + w / 2, yc + w / 2 + 0.05, s, h), (yc - 0.02, yc + 0.02, s, h)):
            box(bm, xw - 0.04, xw + 0.0, a, b, c, d, mi=1)
        for i in range(1, 10):
            yy = yc - w / 2 + w * i / 10; box(bm, xw + 0.08, xw + 0.095, yy - 0.006, yy + 0.006, s, h, mi=2)
        # door: wooden shutter ajar in the -Y opening
        box(bm, -1.5, -0.55, y0 - 0.06, y0 - 0.02, 0.0, 2.08, mi=3, rz=-0.9, pivot=(-1.5, y0 - 0.04, 0))
        box(bm, -1.55, -1.5, y0 - 0.12, y0 + 0.02, 0, 2.12, mi=3); box(bm, -0.5, -0.45, y0 - 0.12, y0 + 0.02, 0, 2.12, mi=3)
        box(bm, -1.55, -0.45, y0 - 0.12, y0 + 0.02, 2.1, 2.16, mi=3)
        new_obj('joinery', bm, [m['glass_clear'], m['frame'], m['grill'], m['wood']], bevel=0.003)
        # skirting (not in the bathroom: its walls are tiled to the floor)
        if kind != 'bath':
            bm = bmesh.new(); box(bm, x0, x1, y1 - 0.012, y1, 0, 0.1); box(bm, x0, x0 + 0.012, y0, y1, 0, 0.1)
            new_obj('skirting', bm, fm)
    if kind == 'kitchen':
        bm = bmesh.new(); ch = KITCHEN['ch']; dp = 0.62
        sx0, sx1, sy0, sy1 = KITCHEN['sink']; sz = KITCHEN['sink_z']
        box(bm, x0, x1, y1 - dp, y1, ch - 0.04, ch, mi=0)                 # granite along the back wall
        # L along the window wall, cut around the sink: the basin is open, so the S41 drop falls into a real bowl
        box(bm, x1 - dp, x1, -1.2, sy0, ch - 0.04, ch, mi=0); box(bm, x1 - dp, x1, sy1, y1 - dp, ch - 0.04, ch, mi=0)
        box(bm, x1 - dp, sx0, sy0, sy1, ch - 0.04, ch, mi=0); box(bm, sx1, x1, sy0, sy1, ch - 0.04, ch, mi=0)
        box(bm, x0 + 0.05, x1 - 0.05, y1 - dp + 0.04, y1, 0, ch - 0.04, mi=1)
        box(bm, x1 - dp + 0.04, x1, -1.15, sy0 - 0.02, 0, ch - 0.04, mi=1); box(bm, x1 - dp + 0.04, x1, sy1 + 0.02, y1 - dp, 0, ch - 0.04, mi=1)
        box(bm, x1 - dp + 0.04, x1, sy0 - 0.02, sy1 + 0.02, 0, sz - 0.08, mi=1)                       # cabinet under the bowl
        box(bm, x1 - dp + 0.04, sx0 - 0.005, sy0 - 0.02, sy1 + 0.02, sz - 0.08, ch - 0.04, mi=1)      # front panel
        box(bm, sx1 + 0.005, x1, sy0 - 0.02, sy1 + 0.02, sz - 0.08, ch - 0.04, mi=1)                  # back panel
        # recessed steel basin: four walls, floor, a lip on the granite and a drain (mi 2 steel, mi 4 chrome)
        tk = 0.008
        box(bm, sx0, sx1, sy0, sy1, sz - tk, sz, mi=2)
        box(bm, sx0, sx0 + tk, sy0, sy1, sz, ch - 0.04, mi=2); box(bm, sx1 - tk, sx1, sy0, sy1, sz, ch - 0.04, mi=2)
        box(bm, sx0, sx1, sy0, sy0 + tk, sz, ch - 0.04, mi=2); box(bm, sx0, sx1, sy1 - tk, sy1, sz, ch - 0.04, mi=2)
        for (a, b, c, d) in ((sx0 - 0.02, sx1 + 0.02, sy0 - 0.02, sy0 + 0.004), (sx0 - 0.02, sx1 + 0.02, sy1 - 0.004, sy1 + 0.02),
                             (sx0 - 0.02, sx0 + 0.004, sy0, sy1), (sx1 - 0.004, sx1 + 0.02, sy0, sy1)):
            box(bm, a, b, c, d, ch, ch + 0.003, mi=2)
        cyl(bm, ((sx0 + sx1) / 2, (sy0 + sy1) / 2, sz), ((sx0 + sx1) / 2, (sy0 + sy1) / 2, sz + 0.004), 0.042, n=24, mi=4)
        box(bm, x0, x1, y1 - 0.015, y1, ch, ch + 0.6, mi=3)                # dado tiles above platform
        # dado on the window wall, cut round the window (it used to run straight across the lower half of the opening and
        # blocked half the kitchen's daylight)
        wy0, wy1 = win[0] - win[1] / 2, win[0] + win[1] / 2
        box(bm, x1 - 0.015, x1, -1.2, wy0, ch, ch + 0.6, mi=3); box(bm, x1 - 0.015, x1, wy1, y1, ch, ch + 0.6, mi=3)
        box(bm, x1 - 0.015, x1, wy0, wy1, ch, win[2], mi=3)
        cyl(bm, (x1 - 0.1, 0.2, ch), (x1 - 0.1, 0.2, ch + 0.32), 0.012, n=10, mi=4)
        cyl(bm, (x1 - 0.1, 0.2, ch + 0.32), (x1 - 0.3, 0.2, ch + 0.32), 0.011, n=10, mi=4)
        new_obj('kitchen', bm, [m['granite'], paint('cabinet', '#CFC6B5', tex='white_plaster_02'), plain('steel', '#B8B8B8', rough=0.25, metal=1.0),
                                pbr('dado', 'large_floor_tiles_02', scale=0.45, nrm=0.5, sat=0.3, val=1.35, rough_add=-0.35), plain('chrome', '#DDDDDD', rough=0.08, metal=1.0)], bevel=0.006)
    if kind == 'bath':
        bm = bmesh.new()
        cyl(bm, (x0 + 0.5, y1 - 0.35, 0), (x0 + 0.5, y1 - 0.35, 0.68), 0.09, n=20, mi=0)
        box(bm, x0 + 0.2, x0 + 0.8, y1 - 0.5, y1 - 0.02, 0.68, 0.84, mi=0)
        zf = 0.008       # on top of the finish floor skin
        # shower area threshold: a granite strip on its two open sides (it used to be a solid slab that buried the drain)
        box(bm, x0 + 0.006, x0 + 1.4, y0 + 1.25, y0 + 1.3, zf, zf + 0.02, mi=1); box(bm, x0 + 1.35, x0 + 1.4, y0 + 0.006, y0 + 1.25, zf, zf + 0.02, mi=1)
        box(bm, x0 + 0.6, x0 + 0.75, y0 + 0.6, y0 + 0.75, zf, zf + 0.005, mi=2)  # floor drain
        new_obj('bath', bm, [plain('ceramic', '#F4F3F0', rough=0.08, coat=0.5), m['granite'], plain('chrome', '#DDDDDD', rough=0.08, metal=1.0)], bevel=0.01)
        names = BATH_FINISHES if finish == 'all' else ((finish,) if finish in BATH_FINISHES else ('standard',))
        out['finishes'] = {n: bath_finish(n, win, (-1.0, 1.0, 0.0, 2.1), x0, x1, y0, y1, H) for n in names}
    room_dressing(kind, x0, x1, y0, y1, H)
    if outside_house:   # a neighbour and garden outside the window so the view is real
        # the neighbour stands ~15 m out and to the +Y side, so the morning/midday sun (az ~90-150 deg) reaches the
        # window past its corner; it sits on the outside ground, which is 0.6 m below the room floor
        nb = neighbour(x1 + 15.0 + 4.2, 6.0, w=8.4, d=9.0, floors=2, face=-1, seed=31, name='window_view')
        nb.location.z = -0.6
        C.place('island_tree_01', (x1 + 3.5, 3.2, -0.3), rz=1.0, s=1.0, lod=1, tag=False)
        bm = bmesh.new(); grid_mesh(bm, x1, x1 + 45, -40, 40, 6, 8, zf=lambda x, y: -0.6)
        new_obj('outside_ground', bm, mats()['ground'])
    return out

def room_dressing(kind, x0, x1, y0, y1, H):
    """furniture / props from models_hi, kept against the walls so the shot table's camera paths stay clear.
    Window in the +X wall, door at x ~ -1.0 in the -Y wall. Poly Haven furniture faces -Y (rz=0 = backs to the +Y wall).
    Deliberately sparse: shots.py adds each shot's own props (S37 vessels, S42 snag kit, S43 desk, S38 ends on the floor
    drain), so nothing goes in the room centre, on the platforms, near the drain or on the ceiling the S34 camera tilts to."""
    if kind == 'kitchen':
        dress('ceiling_fan', (0.0, 0.3, 0.0), rz=0.4, tag=False, ztop=H)
    elif kind == 'tiled':     # living room: sofa against the back wall, side table + basket, a potted plant in the corner
        dress('Sofa_01', (-0.75, y1 - 0.4, 0.0), rz=0.0, tag=False)
        dress('side_table_01', (0.55, y1 - 0.32, 0.0), tag=False)
        dress('wicker_basket_01', (0.55, y1 - 0.32, 0.55), rz=0.3, tag=False)
        dress('pachira_aquatica_01', (x0 + 0.38, y1 - 0.4, 0.0), rz=1.0, tag=False)

# ======================================================================= desk (papers, drawings)
def doc_mat(name='doc', kind='text', tone='#EFE8D8'):
    """paper with unreadable printed lines (text-like rows or plan-like rectangles). No real text."""
    if name in C.MATS: return C.MATS[name]
    mt = bpy.data.materials.new(name); mt.use_nodes = True; nt = mt.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    br = nt.nodes.new('ShaderNodeTexBrick'); br.offset = 0.5; br.squash = 1.0
    if kind == 'text':
        br.inputs['Scale'].default_value = 1.0; br.inputs['Brick Width'].default_value = 0.035; br.inputs['Row Height'].default_value = 0.009
        br.inputs['Mortar Size'].default_value = 0.0035
    else:
        br.inputs['Scale'].default_value = 1.0; br.inputs['Brick Width'].default_value = 0.09; br.inputs['Row Height'].default_value = 0.06
        br.inputs['Mortar Size'].default_value = 0.0012; br.offset = 0.0
    br.inputs['Color1'].default_value = (1, 1, 1, 1); br.inputs['Color2'].default_value = (1, 1, 1, 1); br.inputs['Mortar'].default_value = (0, 0, 0, 1)
    C.L(nt, tc.outputs['Object'], br.inputs['Vector'])
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 40.0; C.L(nt, tc.outputs['Object'], nz.inputs['Vector'])
    sep = nt.nodes.new('ShaderNodeSeparateColor'); C.L(nt, br.outputs['Color'], sep.inputs[0])
    inv = C.math_node(nt, 'SUBTRACT', None, sep.outputs[0], va=1.0)
    if kind == 'text':   # break the rows into word-like dashes: text block (fac -> row/inter-row)
        brk = nt.nodes.new('ShaderNodeTexBrick'); brk.offset = 0.37; brk.inputs['Scale'].default_value = 1.0
        brk.inputs['Brick Width'].default_value = 0.012; brk.inputs['Row Height'].default_value = 0.0045; brk.inputs['Mortar Size'].default_value = 0.0012
        brk.inputs['Color1'].default_value = (1, 1, 1, 1); brk.inputs['Color2'].default_value = (0.2, 0.2, 0.2, 1); brk.inputs['Mortar'].default_value = (0, 0, 0, 1)
        brk.inputs['Bias'].default_value = 0.6
        C.L(nt, tc.outputs['Object'], brk.inputs['Vector'])
        s2 = nt.nodes.new('ShaderNodeSeparateColor'); C.L(nt, brk.outputs['Color'], s2.inputs[0])
        # rows of ink where brick2 bright and within the margin band
        sx = nt.nodes.new('ShaderNodeSeparateXYZ'); C.L(nt, tc.outputs['Generated'], sx.inputs[0])
        mx = C.math_node(nt, 'MULTIPLY', C.math_node(nt, 'GREATER_THAN', sx.outputs['X'], None, vb=0.12), C.math_node(nt, 'LESS_THAN', sx.outputs['X'], None, vb=0.88))
        my = C.math_node(nt, 'MULTIPLY', C.math_node(nt, 'GREATER_THAN', sx.outputs['Y'], None, vb=0.1), C.math_node(nt, 'LESS_THAN', sx.outputs['Y'], None, vb=0.86))
        ink = C.math_node(nt, 'MULTIPLY', C.math_node(nt, 'GREATER_THAN', s2.outputs[0], None, vb=0.9), C.math_node(nt, 'MULTIPLY', mx, my))
        ink = C.math_node(nt, 'MULTIPLY', ink, None, vb=0.55)
    else:
        ink = C.math_node(nt, 'MULTIPLY', inv, None, vb=0.8)
    col = C.mixc(nt, ink, lin(tone), (0.12, 0.13, 0.16, 1.0))
    C.L(nt, col, b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.8
    try: b.inputs['Specular IOR Level'].default_value = 0.25
    except KeyError: pass
    b.inputs['Subsurface Weight'].default_value = 0.0
    C.MATS[name] = mt; return mt

def sheet(x, y, w=0.21, d=0.297, rz=0.0, z=0.0, mt=None, curl=0.0, name='sheet'):
    bm = bmesh.new()
    V = grid_mesh(bm, -w / 2, w / 2, -d / 2, d / 2, 6, 8, zf=lambda a, b: curl * ((b / d + 0.5) ** 3) * 0.05)
    o = new_obj(name, bm, mt or doc_mat(), uv=False)
    sol = o.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.0006
    o.location = (x, y, z); o.rotation_euler = (0, 0, rz); return o

def desk(kind='papers', tabletop='wood', site_bg=True, tape=True):
    """a table with documents / drawings. kind: papers | plans | blank (the bare table: shots add their own items).
    tape=True adds the orange tape measure (the accent); pass False when it is not the shot's one idea.
    Table top at z=0.76, centred at origin."""
    m = mats(); rr = random.Random(5)
    bm = bmesh.new(); box(bm, -1.0, 1.0, -0.55, 0.55, 0.72, 0.76)
    for (x, y) in ((-0.92, -0.47), (0.92, -0.47), (-0.92, 0.47), (0.92, 0.47)): box(bm, x - 0.03, x + 0.03, y - 0.03, y + 0.03, 0, 0.72)
    new_obj('table', bm, m['wood'] if tabletop == 'wood' else m['planks'], bevel=0.004)
    z = 0.761
    if kind == 'papers':
        for i in range(7):
            sheet(rr.uniform(-0.45, 0.35), rr.uniform(-0.25, 0.2), rz=rr.uniform(-0.5, 0.5), z=z + i * 0.0012, mt=doc_mat('doc%d' % (i % 3), 'text', ('#F1EBDD', '#ECE3CF', '#E9E4DA')[i % 3]), curl=rr.uniform(0, 0.6), name='doc%d' % i)
        # a file folder + a stamped-looking card (blank) + a pen
        bm = bmesh.new(); box(bm, 0.25, 0.58, -0.05, 0.38, z, z + 0.025)
        new_obj('folder', bm, plain('folder', '#7C6A55', rough=0.7), bevel=0.003)
        bm = bmesh.new(); cyl(bm, (-0.15, -0.32, z + 0.006), (0.0, -0.36, z + 0.006), 0.0045, n=10)
        new_obj('pen', bm, plain('pen', '#1E2A3A', rough=0.3), smooth_=True)
    elif kind == 'plans':
        sheet(0.0, 0.0, w=0.84, d=0.59, rz=0.05, z=z, mt=doc_mat('plan', 'plan', '#EEF0EC'), name='plan')
        sheet(0.25, 0.12, w=0.59, d=0.42, rz=-0.3, z=z + 0.002, mt=doc_mat('plan2', 'plan', '#E8ECEA'), curl=0.8, name='plan2')
        bm = bmesh.new()
        for i in range(3): cyl(bm, (-0.85, -0.3 + i * 0.09, z + 0.04), (-0.2, -0.33 + i * 0.09, z + 0.04), 0.04, n=24)
        new_obj('rolls', bm, doc_mat('roll', 'plan', '#ECEDE8'), smooth_=True)
        bm = bmesh.new(); box(bm, -0.1, 0.25, -0.22, -0.19, z + 0.002, z + 0.006)      # scale ruler
        cyl(bm, (0.32, -0.25, z + 0.005), (0.47, -0.21, z + 0.005), 0.004, n=8, mi=1)  # pencil
        new_obj('tools', bm, [plain('ruler', '#D8D2C2', rough=0.4), plain('pencil', '#3A3A3A', rough=0.4)])
    if tape:   # orange tape measure (the accent)
        bm = bmesh.new(); cyl(bm, (0.55, -0.3, z), (0.55, -0.3, z + 0.04), 0.035, n=28); box(bm, 0.55, 0.62, -0.315, -0.285, z + 0.002, z + 0.004, mi=1)
        new_obj('tape', bm, [mats()['orange'], plain('tapeblade', '#D9C78A', rough=0.4, metal=0.5)], bevel=0.004)
    if kind != 'blank':   # brick as paperweight
        bm = bmesh.new(); box(bm, -0.55, -0.32, 0.18, 0.29, z, z + 0.075)
        new_obj('brick_pw', bm, mats()['brick'], bevel=0.006)
    if site_bg:   # the site, out of focus behind
        ground(); hero_house('columns'); site_yard(0, 0, shed=False)
