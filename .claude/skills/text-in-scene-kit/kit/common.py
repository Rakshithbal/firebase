"""Shared Blender helpers: materials, shapes, lettering, animation, camera, render loop."""
import bpy, math, sys, os, time, random
from mathutils import Vector, Matrix
HERE=os.path.dirname(os.path.abspath(__file__)); FPS=30
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
def arg(n,d=None): return A[A.index(n)+1] if n in A else d
R=random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
sc=bpy.context.scene; col=sc.collection
def font(n): return bpy.data.fonts.load(f'{HERE}/fonts/{n}.ttf',check_existing=True)
# ---- easing ----
def cl(x,a=0.,b=1.): return max(a,min(b,x))
def ss(a,b,t): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
def out(a,b,t,p=3): return 1-(1-cl((t-a)/(b-a)))**p
def io(a,b,t,p=3): x=cl((t-a)/(b-a)); return .5*(2*x)**p if x<.5 else 1-.5*(2-2*x)**p
def back(a,b,t,s=1.6): x=cl((t-a)/(b-a))-1; return 1+x*x*((s+1)*x+s)
def lerp(a,b,k): return a+(b-a)*k if not isinstance(a,(tuple,list,Vector)) else tuple(p+(q-p)*k for p,q in zip(a,b))
def track(keys,t,p=2.2):
    """keys: [(time,value)], eased between neighbours"""
    if t<=keys[0][0]: return keys[0][1]
    for (a,u),(b,v) in zip(keys,keys[1:]):
        if t<=b: return lerp(u,v,io(a,b,t,p))
    return keys[-1][1]
# ---- materials ----
class Mat:
    def __init__(s,name='m',**k):
        s.m=bpy.data.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.b=next(n for n in s.t.nodes if n.type=='BSDF_PRINCIPLED'); s.o=next(n for n in s.t.nodes if n.type=='OUTPUT_MATERIAL'); s.set(**k)
    def set(s,color=None,rough=None,metal=None,emit=None,power=None,trans=None,coat=None,ior=None,alpha=None,spec=None,sheen=None):
        for n,v in (('Base Color',color),('Roughness',rough),('Metallic',metal),('Emission Color',emit),('Emission Strength',power),('Transmission Weight',trans),('Coat Weight',coat),('IOR',ior),('Alpha',alpha),('Specular IOR Level',spec),('Sheen Weight',sheen)):
            if v is not None: s.put(s.b.inputs[n],v)
        return s
    def put(s,inp,v):
        if isinstance(v,bpy.types.NodeSocket): s.t.links.new(v,inp)
        else:
            if isinstance(v,(tuple,list)) and hasattr(inp.default_value,'__len__') and len(inp.default_value)==4 and len(v)==3: v=(*v,1)
            inp.default_value=v
    def n(s,typ,ins={},out=0,**pr):
        q=s.t.nodes.new('ShaderNode'+typ); [setattr(q,k,v) for k,v in pr.items()]
        for k,v in ins.items(): s.put(q.inputs[k],v)
        return q.outputs[out]
    def math(s,op,a,b=0,c=0,clamp=False): return s.n('Math',{0:a,1:b,2:c},operation=op,use_clamp=clamp)
    def mix(s,a,b,f):
        q=s.t.nodes.new('ShaderNodeMix'); q.data_type='RGBA'; q.clamp_factor=True; s.put(q.inputs[0],f); s.put(q.inputs[6],a); s.put(q.inputs[7],b); return q.outputs[2]
    def coord(s,k='Object',sc_=(1,1,1),loc=(0,0,0),rot=(0,0,0)): return s.n('Mapping',{0:s.n('TexCoord',out=k),1:loc,2:rot,3:sc_})
    def noise(s,v,scale=5,detail=6,rough=.55,dist=0): return s.n('TexNoise',{'Vector':v,'Scale':scale,'Detail':detail,'Roughness':rough,'Distortion':dist})
    def ramp(s,f,a,b,lo=0.,hi=1.): return s.n('MapRange',{0:f,1:a,2:b,3:lo,4:hi},interpolation_type='SMOOTHSTEP')
    def bump(s,h,k=.3,d=.02): s.put(s.b.inputs['Normal'],s.n('Bump',{'Height':h,'Strength':k,'Distance':d})); return s
    def val(s,fn,N):
        q=s.t.nodes.new('ShaderNodeValue')
        for f in range(N): q.outputs[0].default_value=fn(f/FPS); q.outputs[0].keyframe_insert('default_value',frame=f)
        return q.outputs[0]
    def image(s,path,v,ext='CLIP',noncolor=False):
        im=bpy.data.images.load(path,check_existing=True)
        if noncolor: im.colorspace_settings.name='Non-Color'
        q=s.t.nodes.new('ShaderNodeTexImage'); q.image=im; q.extension=ext; s.put(q.inputs[0],v); return q
def flat(c,rough=.5,metal=0,**k): return Mat(color=c,rough=rough,metal=metal,**k).m
def glow(c,p): m=Mat(color=(0,0,0),rough=.6,emit=c,power=p); return m.m
# ---- shapes ----
def link(name,me,m=None,loc=(0,0,0),rot=(0,0,0),smooth=False,parent=None):
    o=bpy.data.objects.new(name,me); col.objects.link(o); o.location=loc; o.rotation_euler=rot; o.parent=parent
    if m and me and hasattr(me,'materials') and not me.materials: me.materials.append(m)
    if smooth and hasattr(me,'polygons'): me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def mesh(v,f,name='g'): me=bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v],[],f); me.update(); return me
def bev(o,w,seg=3): q=o.modifiers.new('b','BEVEL'); q.width=w; q.segments=seg; q.limit_method='ANGLE'; o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); q.harden_normals=True; return o
def box(size,loc,m,b=0,rot=(0,0,0),parent=None,name='box'):
    x,y,z=[s/2 for s in size]; o=link(name,mesh([(i,j,k) for i in(-x,x) for j in(-y,y) for k in(-z,z)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]),m,loc,rot,parent=parent)
    return bev(o,b) if b else o
def lathe(prof,m,loc=(0,0,0),seg=64,rot=(0,0,0),parent=None,smooth=True,me_only=False):
    v=[(r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),z) for r,z in prof for i in range(seg)]; n=len(prof)
    f=[(j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i) for j in range(n-1) for i in range(seg)]
    me=mesh(v,f)
    if me_only: me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return me
    return link('lathe',me,m,loc,rot,smooth,parent)
def cyl(r,h,loc,m,rot=(0,0,0),seg=48,parent=None): return lathe([(0,-h/2),(r*.98,-h/2),(r,-h/2+r*.02),(r,h/2-r*.02),(r*.98,h/2),(0,h/2)],m,loc,seg,rot,parent,smooth=False)
def ball(r,loc,m,parent=None,seg=20): return lathe([(r*math.sin(math.pi*i/12),-r*math.cos(math.pi*i/12)) for i in range(13)],m,loc,seg,parent=parent)
def tube(pts,r,m,parent=None,loc=(0,0,0),cyclic=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; s=c.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u=cyclic
    for p,q in zip(s.points,pts): p.co=(*q,1)
    return link('tube',c,m,loc,parent=parent)
def sheet(w,h,loc,m,rot=(0,0,0),parent=None,nx=1,ny=1):
    """flat panel in its own X-Y plane; UV in metres from the lower left corner"""
    v=[(w*(i/nx-.5),h*(j/ny-.5),0) for j in range(ny+1) for i in range(nx+1)]; f=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
    me=mesh(v,f); uv=me.uv_layers.new(); [setattr(uv.data[l.index],'uv',(v[l.vertex_index][0]+w/2,v[l.vertex_index][1]+h/2)) for l in me.loops]
    return link('sheet',me,m,loc,rot,parent=parent)
def letters(s,fnt,size,m,loc=(0,0,0),rot=(0,0,0),extrude=.05,bevel=.008,align='CENTER',parent=None,side=None,space=1):
    c=bpy.data.curves.new('txt','FONT'); c.body=s; c.font=font(fnt); c.size=size; c.extrude=extrude; c.bevel_depth=bevel; c.bevel_resolution=2; c.align_x=align; c.space_character=space
    o=link('txt_'+s,c,m,loc,rot,parent=parent); return o
def lamp(kind,loc,power,color=(1,1,1),size=.2,target=None,rot=None,parent=None,spot=None,sy=None):
    l=bpy.data.lights.new('l',kind); l.energy=power; l.color=color
    if kind=='AREA': l.size=size; l.shape='RECTANGLE' if sy else 'SQUARE'; l.size_y=sy or size
    elif kind=='SUN': l.angle=size
    else: l.shadow_soft_size=size
    if spot: l.spot_size=math.radians(spot); l.spot_blend=.6
    o=bpy.data.objects.new('l',l); col.objects.link(o); o.location=loc; o.parent=parent
    if target: o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if rot: o.rotation_euler=rot
    return o
# ---- animation ----
def key(o,path,fn,N,step=1,idx=-1):
    for f in list(range(0,N,step))+[N]:
        v=fn(f/FPS)
        if idx>=0: getattr(o,path)[idx]=v
        else: setattr(o,path,v)
        o.keyframe_insert(path,frame=f,index=idx)
WRAPS=set()   # frames where a looping particle is hidden (see hide_wraps)
def hide_wraps(o,phase,N,step=1):
    """looping particles: hide the object while it jumps from the end back to the start, or motion blur draws the jump as a long streak"""
    ks=list(range(0,N,step))+[N]; hid={f for a,b in zip(ks,ks[1:]) if phase(b/FPS)<phase(a/FPS) for f in range(a,b+1)}; WRAPS.update(hid)
    for f in range(0,N+1):
        if f==0 or (f in hid)!=(f-1 in hid): o.hide_render=f in hid; o.keyframe_insert('hide_render',frame=f)
def camera(pos,look,N,fov=45,roll=lambda t:0,focus=None,fstop=2.8,shake=.0):
    """fov (vertical degrees) may be a number or a function of time; focus = function giving a point to keep sharp"""
    c=bpy.data.cameras.new('c'); c.sensor_fit='VERTICAL'; c.sensor_height=24; o=bpy.data.objects.new('c',c); col.objects.link(o); sc.camera=o; o.rotation_mode='QUATERNION'; fv=fov if callable(fov) else (lambda t:fov); c.dof.use_dof=focus is not None; c.dof.aperture_fstop=fstop; pq=None
    for f in range(-1,N+2):
        t=f/FPS; p=Vector(pos(t))+shake*Vector((math.sin(t*1.7)+.5*math.sin(t*3.1+1),math.sin(t*1.3+2),math.sin(t*2.1+4)+.4*math.sin(t*4.3))); q=(Vector(look(t))-p).to_track_quat('-Z','Y')@Matrix.Rotation(roll(t),4,'Z').to_quaternion()
        if pq and pq.dot(q)<0: q=-q
        pq=q; o.location=p; o.rotation_quaternion=q; o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_quaternion',frame=f); c.lens=12/math.tan(math.radians(fv(t))/2); c.keyframe_insert('lens',frame=f)
        if focus: c.dof.focus_distance=max(.05,(Vector(focus(t))-p).dot(q@Vector((0,0,-1)))); c.dof.keyframe_insert('focus_distance',frame=f)
    return o
def world(fn):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True
    class W(Mat):
        def __init__(s): s.t=w.node_tree; s.bg=next(n for n in s.t.nodes if n.type=='BACKGROUND')
    x=W(); fn(x); return x
def render(N,name,spp=64,exposure=0,look='AgX - Medium High Contrast',bounces=6,trans=4,blur=.45,clamp=4):
    sc.render.engine='CYCLES'; cy=sc.cycles; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pr.devices]
    cy.device='GPU'; cy.samples=int(arg('--spp',spp)); cy.use_adaptive_sampling=True; cy.adaptive_threshold=float(arg('--thr',.03)); cy.use_denoising='--raw' not in A; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_use_gpu=True; cy.denoising_input_passes='RGB_ALBEDO_NORMAL'
    cy.max_bounces=bounces; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transmission_bounces=trans; cy.transparent_max_bounces=16; cy.caustics_reflective=cy.caustics_refractive=False; cy.sample_clamp_indirect=clamp; cy.seed=7; cy.use_animated_seed=False
    r=sc.render; r.resolution_x=1080; r.resolution_y=1920; r.resolution_percentage=int(arg('--pct',100)); r.fps=FPS; r.use_motion_blur='--noblur' not in A; r.motion_blur_shutter=blur; r.use_persistent_data=True; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGB'; r.image_settings.compression=30
    sc.view_settings.view_transform='AgX'; sc.view_settings.exposure=exposure
    try: sc.view_settings.look=look
    except TypeError: print('LOOKS',[i.identifier for i in sc.view_settings.bl_rna.properties['look'].enum_items])
    od=os.path.join(HERE,arg('--out',f'out/{name}')); os.makedirs(od,exist_ok=True)
    fr=[round(float(x)*FPS) for x in arg('--stills').split(',')] if '--stills' in A else range(int(arg('--from',0)),min(N,int(arg('--to',N))),int(arg('--step',1)))
    if '--save' in A: bpy.ops.wm.save_as_mainfile(filepath=f'{od}/{name}.blend')
    print('BUILT objects',len(bpy.data.objects),flush=True)
    if '--build' in A: return
    for f in fr:
        fn=f'{od}/f{f:04d}.png'
        if os.path.exists(fn) and os.path.getsize(fn)>1000 and '--stills' not in A: continue
        t=time.time(); sc.frame_set(f); r.filepath=fn; bpy.ops.render.render(write_still=True); print('FRAME',f,round(time.time()-t,1),flush=True)
