"""Builds and renders the film.  blender -b -P scene.py -- --frames 0,60 --spp 32 --out out/st [--scale 50]   or --from 0 --to 540 --shard"""
import bpy,sys,os,math,time,numpy as np
from mathutils import Vector,Matrix
HERE=os.path.dirname(os.path.abspath(__file__)).replace('\\','/'); sys.path.insert(0,HERE); AS=os.path.dirname(HERE)+'/assets'; os.chdir(HERE)
import parts as PT
A=sys.argv[sys.argv.index('--')+1:]; g=lambda k,d=None:A[A.index(k)+1] if k in A else d
FPS=30; NF=1200; SUNAZ=math.radians(-20); SUNEL=math.radians(17)
import json; PL=json.load(open(HERE+'/film.json',encoding='utf8'))['places']; SITES={k:v+(PL[k]['rise'],) for k,v in dict(mirjan=(0,0,24),badami=(742,318,33),hampi=(1250,-60,38),gumbaz=(1850,260,42)).items()}   # positions must match land.py SITE
if __name__!='__main__': raise SystemExit
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; col=sc.collection; T0=time.time()
# ---------- node helpers ----------
class G:
    def __init__(s,m): s.t=m.node_tree; s.m=m
    def n(s,t,ins={},**k):
        q=s.t.nodes.new(t)
        for a,v in k.items(): setattr(q,a,v)
        for a,v in ins.items(): s.set(q.inputs[a],v)
        return q
    def set(s,i,v):
        if hasattr(v,'node') : s.t.links.new(v,i)
        elif isinstance(v,(tuple,list)) and len(v)==3 and i.type=='RGBA': i.default_value=(*v,1)
        else: i.default_value=v
    def mix(s,a,b,k,mode='MIX'):
        q=s.n('ShaderNodeMix',data_type='RGBA',blend_type=mode); s.set(q.inputs[0],k); s.set(q.inputs[6],a); s.set(q.inputs[7],b); return q.outputs[2]
    def math(s,op,a,b=0,c=0,clamp=False): q=s.n('ShaderNodeMath',operation=op,use_clamp=clamp); s.set(q.inputs[0],a); s.set(q.inputs[1],b); s.set(q.inputs[2],c); return q.outputs[0]
    def rng(s,v,a,b,c=0,d=1): q=s.n('ShaderNodeMapRange'); s.set(q.inputs[0],v); [s.set(q.inputs[i+1],w) for i,w in enumerate((a,b,c,d))]; return q.outputs[0]
    def noise(s,vec,scale,detail=4,rough=.55,w=None,dim='3D'):
        q=s.n('ShaderNodeTexNoise',noise_dimensions='4D' if w is not None else dim); s.set(q.inputs['Vector'],vec); q.inputs['Scale'].default_value=scale; q.inputs['Detail'].default_value=detail; q.inputs['Roughness'].default_value=rough
        if w is not None: s.set(q.inputs['W'],w)
        return q.outputs[0]
    def pos(s): return s.n('ShaderNodeNewGeometry').outputs['Position']
    def scale(s,v,k): q=s.n('ShaderNodeVectorMath',operation='MULTIPLY'); s.set(q.inputs[0],v); q.inputs[1].default_value=k if isinstance(k,tuple) else (k,)*3; return q.outputs[0]
    def tex(s,f,vec,data=False,box=False):
        q=s.n('ShaderNodeTexImage'); q.image=bpy.data.images.load(f,check_existing=True)
        if data: q.image.colorspace_settings.name='Non-Color'
        if box: q.projection='BOX'; q.projection_blend=.25
        s.set(q.inputs[0],vec); return q.outputs[0]
    def bump(s,h,st,dist,nrm=None): q=s.n('ShaderNodeBump'); q.inputs['Strength'].default_value=st; q.inputs['Distance'].default_value=dist; s.set(q.inputs['Height'],h); (s.set(q.inputs['Normal'],nrm) if nrm else 0); return q.outputs[0]
SUND=Vector((math.cos(SUNAZ)*math.cos(SUNEL),math.sin(SUNAZ)*math.cos(SUNEL),math.sin(SUNEL)))
def fog_group():
    """air between the camera and things: bluish away from the sun, warm towards it, thinner high up"""
    t=bpy.data.node_groups.new('air','ShaderNodeTree'); t.interface.new_socket('Shader',in_out='INPUT',socket_type='NodeSocketShader'); t.interface.new_socket('Shader',in_out='OUTPUT',socket_type='NodeSocketShader')
    class M: pass
    m=M(); m.node_tree=t; s=G(m); i=t.nodes.new('NodeGroupInput'); o=t.nodes.new('NodeGroupOutput')
    d=s.n('ShaderNodeCameraData').outputs['View Distance']; geo=s.n('ShaderNodeNewGeometry'); sep=s.n('ShaderNodeSeparateXYZ'); s.set(sep.inputs[0],geo.outputs['Position'])
    dens=s.math('EXPONENT',s.math('MULTIPLY',s.math('MAXIMUM',sep.outputs[2],0),-1/150)); dens=s.math('ADD',s.math('MULTIPLY',dens,.75),.25)
    f=s.math('SUBTRACT',1,s.math('EXPONENT',s.math('MULTIPLY',s.math('MULTIPLY',s.math('MAXIMUM',s.math('SUBTRACT',d,60),0),dens),-1/3600))); f=s.math('MULTIPLY',f,.97)
    dot=s.n('ShaderNodeVectorMath',operation='DOT_PRODUCT'); s.set(dot.inputs[0],geo.outputs['Incoming']); dot.inputs[1].default_value=-SUND; k=s.math('POWER',s.math('MAXIMUM',dot.outputs['Value'],0),5)
    c=s.mix((.47,.62,.86),(1.0,.73,.51),k); e=s.n('ShaderNodeEmission'); s.set(e.inputs[0],c); e.inputs[1].default_value=.92
    lp=s.n('ShaderNodeLightPath'); f=s.math('MULTIPLY',f,lp.outputs['Is Camera Ray']); mx=s.n('ShaderNodeMixShader'); s.set(mx.inputs[0],f); t.links.new(i.outputs[0],mx.inputs[1]); t.links.new(e.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0]); return t
AIR=fog_group()
def mat(name,rough=.85,spec=.25):
    m=bpy.data.materials.new(name); m.use_nodes=True; s=G(m); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=spec; s.b=b
    a=s.n('ShaderNodeGroup'); a.node_tree=AIR; out=m.node_tree.nodes['Material Output']; m.node_tree.links.new(b.outputs[0],a.inputs[0]); m.node_tree.links.new(a.outputs[0],out.inputs[0]); s.air=a; return m,s
def mesh(name,v,f,mats,mi=None,smooth=False,link=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v],[],f); [me.materials.append(m) for m in mats]
    if mi is not None: me.polygons.foreach_set('material_index',np.array(mi,'i4'))
    me.polygons.foreach_set('use_smooth',np.full(len(me.polygons),smooth)); me.validate(); me.update(); o=bpy.data.objects.new(name,me); (col.objects.link(o) if link else 0); return o
def gridmesh(name,xs,ys,H,m,attrs={},keep=None):
    ny,nx=H.shape; X,Y=np.meshgrid(xs,ys); co=np.stack([X,Y,H],-1).reshape(-1,3).astype('f4'); a=(np.arange(ny-1)[:,None]*nx+np.arange(nx-1)); 
    if keep is not None: a=a[keep]
    a=a.reshape(-1); q=np.stack([a,a+1,a+nx+1,a+nx],1); me=bpy.data.meshes.new(name); me.vertices.add(len(co)); me.vertices.foreach_set('co',co.ravel()); me.loops.add(q.size); me.loops.foreach_set('vertex_index',q.ravel().astype('i4')); me.polygons.add(len(q)); me.polygons.foreach_set('loop_start',np.arange(0,q.size,4).astype('i4')); me.update(calc_edges=True); me.polygons.foreach_set('use_smooth',np.ones(len(q),bool))
    for k,v in attrs.items():
        if v.ndim==3: at=me.attributes.new(k,'FLOAT_COLOR','POINT'); at.data.foreach_set('color',np.c_[v.reshape(-1,3),np.ones(v.shape[0]*v.shape[1])].astype('f4').ravel())
        else: at=me.attributes.new(k,'FLOAT','POINT'); at.data.foreach_set('value',v.ravel().astype('f4'))
    me.materials.append(m); o=bpy.data.objects.new(name,me); col.objects.link(o); return o
# ---------- land ----------
near=np.load('cache/near.npz'); far=np.load('cache/far.npz')
def land_mat(name,fine=True):
    m,s=mat(name,.92,.15); p=s.pos(); at=s.n('ShaderNodeAttribute',attribute_name='tint').outputs['Color']; rk=s.n('ShaderNodeAttribute',attribute_name='rock').outputs['Fac']; c=at
    big=s.noise(p,.011,5); c=s.mix(c,s.mix((.62,.62,.62),(1.42,1.38,1.30),s.rng(big,.3,.7)),1,'MULTIPLY')
    if fine:
        th=HERE+'/textures/sparse_grass_2k.jpg'; gt=s.tex(th,s.scale(p,1/9),box=False) if os.path.exists(th) else s.noise(p,.9,6); 
        n1=s.noise(p,.45,8,.68); n2=s.noise(p,.10,6,.6); speck=s.mix((.50,.52,.46),(1.55,1.50,1.42),s.rng(n1,.32,.68)); c1=s.mix(c,speck,1,'MULTIPLY'); bw=s.n('ShaderNodeRGBToBW'); s.set(bw.inputs[0],gt); c1=s.mix(c1,s.mix((.55,.55,.55),(1.5,1.5,1.5),s.rng(bw.outputs[0],.03,.28)),.7,'MULTIPLY')
        st=s.noise(s.scale(p,(.035,.035,.62)),1,5,.6); cr=s.noise(s.scale(p,(.16,.16,.03)),1,5,.6); r=s.mix(c,s.mix((.42,.36,.34),(1.55,1.50,1.42),s.rng(st,.33,.66)),1,'MULTIPLY'); r=s.mix(r,s.mix((.30,.25,.24),(1.15,1.15,1.15),s.rng(cr,.34,.54)),1,'MULTIPLY'); c=s.mix(c1,r,rk)
        hb=s.math('ADD',s.math('MULTIPLY',st,2.2),s.math('ADD',s.math('MULTIPLY',cr,2.4),n1)); q=s.math('ADD',s.math('MULTIPLY',hb,rk),s.math('MULTIPLY',s.math('ADD',n1,n2),s.math('SUBTRACT',1,rk))); s.set(s.b.inputs['Normal'],s.bump(q,.75,1.6))
    s.set(s.b.inputs['Base Color'],c); return m
gridmesh('land',near['xs'],near['ys'],near['H'],land_mat('land'),dict(tint=near['A'],rock=near['rock'])); gridmesh('land_far',far['xs'],far['ys'],far['H'],land_mat('landfar',True),dict(tint=far['A'],rock=far['rock']))
# ---------- water ----------
def water(name,deep,shal,amp,scl,foam=True):
    m,s=mat(name,.06,.5); s.b.inputs['IOR'].default_value=1.33; p=s.pos(); oc_=s.n('ShaderNodeObjectInfo'); cs_=s.n('ShaderNodeSeparateColor'); s.set(cs_.inputs[0],oc_.outputs['Color']); tv=type('q',(),{})(); tv.outputs=[s.math('MULTIPLY',cs_.outputs[0],40)]; w=s.math('MULTIPLY',tv.outputs[0],.35)
    n=s.math('ADD',s.math('MULTIPLY',s.noise(p,scl,3,.5,w),1.0),s.math('MULTIPLY',s.noise(p,scl*4.5,4,.6,s.math('MULTIPLY',w,2.2)),.32)); d=s.n('ShaderNodeCameraData').outputs['View Distance']; s.set(s.b.inputs['Normal'],s.bump(n,1.0,amp)); s.set(s.b.inputs['Roughness'],s.rng(d,60,1800,.05,.20))
    dp=s.n('ShaderNodeAttribute',attribute_name='depth').outputs['Fac']; c=s.mix(shal,deep,s.rng(dp,0,7)); 
    if foam:
        ph=s.math('SINE',s.math('ADD',s.math('MULTIPLY',dp,3.4),s.math('ADD',s.math('MULTIPLY',tv.outputs[0],1.1),s.math('MULTIPLY',s.noise(p,.035,3),14)))); fm=s.math('MULTIPLY',s.rng(ph,.45,.95),s.rng(dp,3.2,.2)); fm=s.math('MAXIMUM',fm,s.rng(dp,.55,.05)); fm=s.math('MULTIPLY',fm,s.rng(s.noise(p,.55,5,.7),.36,.56),clamp=True); c=s.mix(c,(.78,.80,.78),fm); s.set(s.b.inputs['Roughness'],s.math('ADD',s.rng(d,60,1800,.05,.20),s.math('MULTIPLY',fm,.6)))
    s.set(s.b.inputs['Base Color'],c); return m
xs,ys,H=near['xs'],near['ys'],near['H']; sea=water('sea',(.004,.034,.060),(.030,.170,.175),.85,.085); 
cell=lambda M:M[:-1,:-1]|M[1:,:-1]|M[:-1,1:]|M[1:,1:]
X,Y=np.meshgrid(xs,ys); low=(H<.6)&(X<560); gridmesh('sea',xs,ys,np.zeros_like(H),sea,dict(depth=np.maximum(-H,0)),cell(low))
fx,fy=far['xs'],far['ys']; S=1; big=bpy.data.meshes.new('sea_far'); big.from_pydata([(-30000,-30000,0),(xs[0],-30000,0),(xs[0],30000,0),(-30000,30000,0)]+[(xs[0],-30000,0),(560,-30000,0),(560,ys[0],0),(xs[0],ys[0],0)]+[(xs[0],ys[-1],0),(300,ys[-1],0),(300,30000,0),(xs[0],30000,0)],[],[(0,1,2,3),(4,5,6,7),(8,9,10,11)]); at=big.attributes.new('depth','FLOAT','POINT'); at.data.foreach_set('value',np.full(12,16.,'f4')); big.materials.append(sea); col.objects.link(bpy.data.objects.new('sea_far',big))
lakem=water('lake',(.012,.050,.036),(.075,.115,.060),.22,.16,False); gridmesh('lake',xs,ys,np.full_like(H,30.0),lakem,dict(depth=np.maximum(30-H,0)),cell((near['lake']>.02)&(H<31.5)&(X>480)&(X<860))); gridmesh('river',xs,ys,np.full_like(H,30.0),lakem,dict(depth=np.maximum(30-H,0)),cell((near['riv']>.02)&(H<31.5)))
for nm in('sea','sea_far','lake','river'):     # the clock for the waves travels with the object, not the material
    o=bpy.data.objects[nm]
    for f in(0,NF): o.color=(f/FPS/40,0,0,1); o.keyframe_insert('color',frame=f)
    act=o.animation_data.action
    for fc in (act.fcurves if hasattr(act,'fcurves') else act.layers[0].strips[0].channelbags[0].fcurves):
        for k in fc.keyframe_points: k.interpolation='LINEAR'
# ---------- plants and boulders, copied across the land ----------
R=np.random.RandomState(5)
def leaf_mat(name,a,b,rough=.6):
    m,s=mat(name,rough,.3); h=s.n('ShaderNodeAttribute',attribute_name='hue',attribute_type='INSTANCER').outputs['Fac']; rp=s.n('ShaderNodeAttribute',attribute_name='lv').outputs['Fac']; c=s.mix(a,b,h); c=s.mix(s.mix(c,(.55,.55,.55),1,'MULTIPLY'),s.mix(c,(1.5,1.45,1.3),1,'MULTIPLY'),rp); s.set(s.b.inputs['Base Color'],c); s.b.inputs['Transmission Weight'].default_value=0
    tr=s.n('ShaderNodeBsdfTranslucent'); s.set(tr.inputs[0],s.mix(c,(1.6,1.7,.7),1,'MULTIPLY')); mx=s.n('ShaderNodeMixShader'); mx.inputs[0].default_value=.34; s.t.links.new(s.b.outputs[0],mx.inputs[1]); s.t.links.new(tr.outputs[0],mx.inputs[2]); s.t.links.new(mx.outputs[0],s.air.inputs[0]); return m
leaf=leaf_mat('leaf',(.040,.085,.016),(.125,.130,.030)); palmm=leaf_mat('palm',(.055,.105,.020),(.105,.125,.030)); bark,s=mat('bark',.9); s.b.inputs['Base Color'].default_value=(.10,.07,.045,1)
lib=bpy.data.collections.new('lib'); rlib=bpy.data.collections.new('rocks')
def leaves(cl,n,size):
    """little leaf sheets over the outside of soft clumps"""
    w=np.array([c[3]**2 for c in cl]); k=R.choice(len(cl),n,p=w/w.sum()); C=np.array(cl)[k]; d=R.normal(size=(n,3)); d/=np.linalg.norm(d,axis=1)[:,None]; d[:,2]=np.where(d[:,2]<-.35,-d[:,2],d[:,2]); rad=C[:,3]*R.uniform(.72,1.06,n); p=C[:,:3]+d*rad[:,None]*np.array([1,1,.78]); nn=d+R.normal(size=(n,3))*.55; nn/=np.linalg.norm(nn,axis=1)[:,None]; u=np.cross(nn,R.normal(size=(n,3))); u/=np.linalg.norm(u,axis=1)[:,None]; v=np.cross(nn,u); s_=size*R.uniform(.6,1.35,n)[:,None]
    V=np.stack([p-u*s_,p-v*s_*.55,p+u*s_,p+v*s_*.55],1).reshape(-1,3); F=np.arange(n*4).reshape(-1,4); lv=np.clip(.5+.35*d[:,2]+R.normal(0,.2,n),0,1); return V,F,np.repeat(lv,4)
def plant(name,V,F,lv,trunk,m):
    n=len(V); v=[tuple(p) for p in V]; f=[tuple(int(i) for i in q) for q in F]; mi=[0]*len(f)
    for (x0,y0,z0,r0),(x1,y1,z1,r1) in trunk:
        b=len(v); v+=[(x0+r0*math.cos(a),y0+r0*math.sin(a),z0) for a in np.linspace(0,2*math.pi,7)[:-1]]+[(x1+r1*math.cos(a),y1+r1*math.sin(a),z1) for a in np.linspace(0,2*math.pi,7)[:-1]]; f+=[(b+i,b+(i+1)%6,b+6+(i+1)%6,b+6+i) for i in range(6)]; mi+=[1]*6
    o=mesh(name,v,f,[m,bark],mi,False,False); at=o.data.attributes.new('lv','FLOAT','POINT'); a=np.full(len(o.data.vertices),.5,'f4'); a[:n]=lv; at.data.foreach_set('value',a); lib.objects.link(o)
for i in range(4):
    hh=[5.2,6.4,4.8,7.0][i]; sp=[4.2,4.6,4.4,3.7][i]; cl=[(0,0,hh,sp*.62)]+[(sp*.62*math.cos(a+i),sp*.62*math.sin(a+i),hh-1.7+R.uniform(-.9,.8),sp*R.uniform(.40,.56)) for a in np.linspace(0,2*math.pi,7)[:-1]]; V,F,lv=leaves(cl,2900,.34); tr=[((0,0,-.8,.38),(0,0,hh*.45,.26))]+[((0,0,hh*.42,.2),(c[0]*.8,c[1]*.8,c[2]-.4,.07)) for c in cl[1:]]; plant(f'p{i}',V,F,lv,tr,leaf)
for i in range(2):   # coconut palms
    hh=11+3*i; bx=1.6*(1 if i else -.8); V=[];F=[];lv=[]
    for k in range(19):
        a=k*2.4+i; el=.95-.085*k; q=[]
        for j in range(8): t=j/7; r=4.3*t; q.append(np.array([bx+math.cos(a)*r*math.cos(el*.6),math.sin(a)*r*math.cos(el*.6),hh+r*math.sin(el)*.8-2.9*t*t]))
        sd=np.array([-math.sin(a),math.cos(a),0])
        for j in range(7):
            w=[.55,.95,1.15,1.15,1.0,.75,.4][j]
            for sg in(-1,1):
                for h2 in(0,.5): p=q[j]*(1-h2)+q[j+1]*h2; e=q[j]*(1-h2-.36)+q[j+1]*(h2+.36); b=len(V); dn=np.array([0,0,-.42*w]); V+=[p,e,e+sd*sg*w+dn+(q[j+1]-q[j])*.5,p+sd*sg*w+dn+(q[j+1]-q[j])*.5]; F.append((b,b+1,b+2,b+3)); lv+=[.75-.03*k]*4
    tr=[((bx*(j/5)**1.6,0,hh*j/5-(.6 if j==0 else 0),.24-.018*j),(bx*((j+1)/5)**1.6,0,hh*(j+1)/5,.222-.018*j)) for j in range(5)]; plant(f'p{4+i}',np.array(V),np.array(F),np.array(lv),tr,palmm)
for i in range(2): cl=[(R.uniform(-.8,.8),R.uniform(-.8,.8),R.uniform(.5,1.0),R.uniform(.7,1.1)) for _ in range(5)]; V,F,lv=leaves(cl,420,.24); plant(f'p{6+i}',V,F,lv,[],leaf)
for i in range(2): cl=[(0,0,1.2+j*1.25,1.15*(1-j/8)) for j in range(7)]; V,F,lv=leaves(cl,1100,.24); plant(f'p{8+i}',V,F,lv,[((0,0,-.5,.14),(0,0,2,.1))],leaf)
rockm,s=mat('boulder',.88,.2); p=s.pos(); rd=s.n('ShaderNodeAttribute',attribute_name='hue',attribute_type='INSTANCER').outputs['Fac']; oc=s.n('ShaderNodeTexCoord').outputs['Object']; n=s.noise(p,.55,8,.65); c=s.mix(s.mix((.20,.135,.085),(.52,.40,.28),s.rng(n,.3,.7)),s.mix((.17,.065,.03),(.46,.23,.12),s.rng(n,.3,.7)),rd); st=s.noise(s.scale(p,(.8,.8,.12)),1,5); c=s.mix(c,(.35,.33,.33),s.rng(st,.60,.74,0,.8),'MULTIPLY'); s.set(s.b.inputs['Base Color'],c); s.set(s.b.inputs['Normal'],s.bump(n,.6,.7))
import bmesh
from mathutils import noise as MN
for i in range(5):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=4,radius=.5); ax=Vector((R.uniform(.9,1.35),R.uniform(.8,1.1),R.uniform(.62,.95)))
    for v in bm.verts: d=v.co.normalized(); k=1+.20*MN.noise(d*1.3+Vector((i*7,0,0)))+.07*MN.noise(d*3.7+Vector((0,i*5,0)))+.02*MN.noise(d*9); e=Vector([math.copysign(abs(q)**.78,q) for q in d]); v.co=Vector((e.x*ax.x,e.y*ax.y,e.z*ax.z))*.5*k
    me=bpy.data.meshes.new(f'r{i}'); bm.to_mesh(me); bm.free(); me.materials.append(rockm); me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); rlib.objects.link(bpy.data.objects.new(f'r{i}',me))
def scatter(name,co,kind,sc_,rot,hue,lib_):
    me=bpy.data.meshes.new(name); me.vertices.add(len(co)); me.vertices.foreach_set('co',co.astype('f4').ravel())
    for k,t,v in(('kind','INT',kind.astype('i4')),('sc','FLOAT',sc_.astype('f4')),('hue','FLOAT',hue.astype('f4'))): me.attributes.new(k,t,'POINT').data.foreach_set('value',v)
    me.attributes.new('rot','FLOAT_VECTOR','POINT').data.foreach_set('vector',rot.astype('f4').ravel()); o=bpy.data.objects.new(name,me); col.objects.link(o)
    t=bpy.data.node_groups.new(name,'GeometryNodeTree'); t.interface.new_socket('Geometry',in_out='INPUT',socket_type='NodeSocketGeometry'); t.interface.new_socket('Geometry',in_out='OUTPUT',socket_type='NodeSocketGeometry'); N=t.nodes.new; i,ou=N('NodeGroupInput'),N('NodeGroupOutput'); mp=N('GeometryNodeMeshToPoints'); ip=N('GeometryNodeInstanceOnPoints'); ci=N('GeometryNodeCollectionInfo'); ci.inputs[0].default_value=lib_; ci.inputs['Separate Children'].default_value=True; ci.inputs['Reset Children'].default_value=True
    def at(nm,ty): q=N('GeometryNodeInputNamedAttribute'); q.data_type=ty; q.inputs[0].default_value=nm; return q.outputs[0]
    L=t.links.new; L(i.outputs[0],mp.inputs[0]); L(mp.outputs[0],ip.inputs['Points']); L(ci.outputs[0],ip.inputs['Instance']); ip.inputs['Pick Instance'].default_value=True; L(at('kind','INT'),ip.inputs['Instance Index']); L(at('sc','FLOAT'),ip.inputs['Scale']); er=N('FunctionNodeEulerToRotation'); L(at('rot','FLOAT_VECTOR'),er.inputs[0]); L(er.outputs[0],ip.inputs['Rotation']); L(ip.outputs[0],ou.inputs[0]); md=o.modifiers.new('s','NODES'); md.node_group=t; return o
t=np.load('cache/trees.npz'); n=len(t['co']); scatter('trees',t['co'],t['kind'],t['sc'],np.c_[R.normal(0,.05,n),R.normal(0,.05,n),t['rot']],t['hue'],lib); r=np.load('cache/rocks.npz'); scatter('boulders',r['co'],r['kind'],r['sc'],r['rot']*np.array([.12,.12,1]),r['red'],rlib)
# ---------- stone of the four places ----------
def stone(name,a,b,course,bump=.5,moss=None,stain=.5,blk=(2.2,1)):
    m,s=mat(name,.88,.2); tc=s.n('ShaderNodeTexCoord').outputs['Object']; g_=s.n('ShaderNodeNewGeometry'); sx=s.n('ShaderNodeSeparateXYZ'); s.set(sx.inputs[0],tc); nz=s.n('ShaderNodeSeparateXYZ'); s.set(nz.inputs[0],g_.outputs['True Normal'])
    along=s.math('ADD',s.math('MULTIPLY',sx.outputs[0],.94),s.math('MULTIPLY',sx.outputs[1],1.03)); cv=s.n('ShaderNodeCombineXYZ'); s.set(cv.inputs[0],along); s.set(cv.inputs[1],sx.outputs[2]); br=s.n('ShaderNodeTexBrick'); s.set(br.inputs[0],cv.outputs[0]); br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=course*blk[0]; br.inputs['Row Height'].default_value=course; br.inputs['Mortar Size'].default_value=course*.035; br.inputs['Mortar Smooth'].default_value=.6; s.set(br.inputs['Color1'],(.72,.72,.72)); s.set(br.inputs['Color2'],(1.25,1.22,1.18)); s.set(br.inputs['Mortar'],(.42,.40,.38))
    n=s.noise(tc,.55,8,.65); big=s.noise(tc,.09,4); c=s.mix(a,b,s.rng(s.math('ADD',s.math('MULTIPLY',n,.6),s.math('MULTIPLY',big,.4)),.34,.64)); c=s.mix(c,br.outputs[0],.85,'MULTIPLY'); streak=s.noise(s.scale(tc,(.9,.9,.07)),1,5,.62); c=s.mix(c,(.30,.28,.27),s.rng(streak,.52,.72,0,stain),'MULTIPLY')
    if moss: k=s.math('MULTIPLY',s.rng(nz.outputs[2],.25,.8),s.rng(s.noise(tc,.35,5),.30,.55)); k=s.math('MAXIMUM',k,s.rng(s.math('ADD',s.noise(tc,.22,6,.65),s.math('MULTIPLY',sx.outputs[2],-.010)),.52,.66,0,.65)); c=s.mix(c,moss,k)
    s.set(s.b.inputs['Base Color'],c); s.set(s.b.inputs['Normal'],s.bump(s.math('ADD',s.math('MULTIPLY',br.outputs[1],-.6),n),bump,.35)); return m
def plain(name,c1,c2,rough=.9,sc_=.6,metal=0):
    m,s=mat(name,rough); s.b.inputs['Metallic'].default_value=metal; tc=s.n('ShaderNodeTexCoord').outputs['Object']; n=s.noise(tc,sc_,7,.65); s.set(s.b.inputs['Base Color'],s.mix(c1,c2,s.rng(n,.33,.67))); s.set(s.b.inputs['Normal'],s.bump(n,.5,.4)); return m
dark=plain('inside',(.012,.009,.007),(.03,.022,.016)); gold=plain('gold',(.60,.36,.10),(.80,.52,.18),.32,1,1.0); turf=plain('turf',(.052,.066,.022),(.118,.118,.045),.96,.9)
MAT=dict(mirjan=[stone('laterite',(.085,.050,.036),(.205,.118,.078),.62,.9,(.070,.092,.026),.8),dark,plain('steps',(.15,.085,.055),(.25,.15,.10)),turf,gold],
 badami=[stone('sandstone',(.36,.155,.070),(.56,.300,.155),.95,.6,None,.45),dark,stone('sand2',(.42,.20,.095),(.60,.34,.18),1.2,.4,None,.3),turf,gold],
 hampi=[stone('granite',(.27,.205,.145),(.46,.36,.255),1.0,.6,None,.5),dark,stone('limewash',(.52,.385,.205),(.74,.60,.37),.50,.7,None,.55),turf,gold],
 gumbaz=[stone('basalt',(.20,.155,.115),(.40,.32,.235),.85,.6,None,.6),dark,stone('plaster',(.44,.355,.255),(.62,.53,.40),3.0,.4,None,.55),stone('domeskin',(.40,.315,.225),(.60,.50,.375),6.0,.35,None,.75),gold])
# wide flat pieces would appear all at once when they break the ground, so they spread outwards from an anchor while surfacing
# name: (anchor x, anchor y (None = middle), scale x, scale y at first, frames, drop to use instead)
GROW={'gg_plinth':(0,0,.04,.04,15,3.6),'gg_gate':(None,None,.10,.35,10,None),'bd_ghat':(None,None,.05,.05,17,3.6),'hp_east_base':(0,0,.10,.10,11,None),'hp_baz1':(-23,-13,.9,.03,16,None),'hp_baz2':(23,-13,.9,.03,16,None)}
def spread(o,p,f0,f1):
    ax,ay,sx,sy,n,_=GROW[p.name]; v=np.array(p.v); ax=(v[:,0].min()+v[:,0].max())/2 if ax is None else ax; ay=(v[:,1].min()+v[:,1].max())/2 if ay is None else ay
    fe=f0+(f1-f0)*max(0,1-(min(p.drop,v[:,2].max())/p.drop)**(1/3)); fe=math.floor(fe)
    for k in range(-1,n+1):
        u=max(0,k)/n; w=1-(1-u)**2.2; qx,qy=sx+(1-sx)*w,sy+(1-sy)*w; o.scale=(qx,qy,1); o.keyframe_insert('scale',frame=fe+k); o.location=(ax*(1-qx),ay*(1-qy),0); [o.keyframe_insert('location',index=i,frame=fe+k) for i in(0,1)]
    print('SPREAD',p.name,'from',fe,'to',fe+n)
for name,(cx,cy,cz,t0) in SITES.items():
    e=bpy.data.objects.new(name,None); e.location=(cx,cy,cz); col.objects.link(e)
    for p in getattr(PT,name)(t0):
        if p.name in GROW and GROW[p.name][5]: p.drop=GROW[p.name][5]
        o=mesh(p.name,p.v,p.f,MAT[name],p.m); o.parent=e; f0=p.t*FPS; f1=(p.t+p.d)*FPS*1.0; o.location=(0,0,-p.drop); o.keyframe_insert('location',index=2,frame=f0); o.location=(0,0,0); o.keyframe_insert('location',index=2,frame=f1)
        o.hide_render=True; o.keyframe_insert('hide_render',frame=0); o.hide_render=False; o.keyframe_insert('hide_render',frame=math.ceil(f0))
        act=o.animation_data.action
        for fc in (act.fcurves if hasattr(act,'fcurves') else act.layers[0].strips[0].channelbags[0].fcurves): 
            if fc.data_path!='location' or fc.array_index!=2: continue
            fc.keyframe_points[0].interpolation='CUBIC'; fc.keyframe_points[0].easing='EASE_OUT'
        if p.name in GROW: spread(o,p,f0,f1)
        bv=o.modifiers.new('sm','WEIGHTED_NORMAL') if 0 else None
        if any(k in p.name for k in('dome','drum','_b','keep')) : 
            me=o.data; me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool)); me.set_sharp_from_angle(angle=math.radians(32))
# ---------- dust that is pushed up while things rise ----------
dm=bpy.data.materials.new('dust'); dm.use_nodes=True; s=G(dm); nt=dm.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF']); uv=s.n('ShaderNodeTexCoord'); ln=s.n('ShaderNodeVectorMath',operation='LENGTH'); s.set(ln.inputs[0],uv.outputs['Object']); oi=s.n('ShaderNodeObjectInfo'); ad=s.n('ShaderNodeVectorMath',operation='ADD'); s.set(ad.inputs[0],uv.outputs['Object']); s.set(ad.inputs[1],s.scale(oi.outputs['Location'],.137)); nn=s.noise(ad.outputs[0],1.5,5,.62); al=s.math('MULTIPLY',s.rng(ln.outputs['Value'],1.0,.10),s.rng(nn,.36,.72)); sp=s.n('ShaderNodeSeparateColor'); s.set(sp.inputs[0],oi.outputs['Color']); al=s.math('MULTIPLY',al,sp.outputs[0],clamp=True)
df=s.n('ShaderNodeBsdfTranslucent'); s.set(df.inputs[0],(.62,.47,.33)); d2=s.n('ShaderNodeBsdfDiffuse'); s.set(d2.inputs[0],(.62,.47,.33)); a1=s.n('ShaderNodeAddShader'); s.t.links.new(df.outputs[0],a1.inputs[0]); s.t.links.new(d2.outputs[0],a1.inputs[1]); tr=s.n('ShaderNodeBsdfTransparent'); mx=s.n('ShaderNodeMixShader'); s.set(mx.inputs[0],al); s.t.links.new(tr.outputs[0],mx.inputs[1]); s.t.links.new(a1.outputs[0],mx.inputs[2]); s.t.links.new(mx.outputs[0],nt.nodes['Material Output'].inputs[0])
DUST=[]; HY=lambda x,y:H[int(np.clip(round((y-ys[0])/2.5),0,len(ys)-1)),int(np.clip(round((x-xs[0])/2.5),0,len(xs)-1))]
qd=bpy.data.meshes.new('puff'); qd.from_pydata([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],[],[(0,1,2,3)]); qd.materials.append(dm)
for name,rx,ry,n,sz in(('mirjan',74,58,34,13),('badami',38,20,20,9),('hampi',40,30,30,13),('gumbaz',44,44,32,15)):
    cx,cy,cz,t0=SITES[name]
    for i in range(n): a=2*math.pi*(i+R.uniform(-.3,.3))/n; o=bpy.data.objects.new('puff',qd); col.objects.link(o); o.visible_shadow=False; o.visible_glossy=False; x,y=cx+rx*math.cos(a),cy+ry*math.sin(a); DUST.append((o,x,y,max(HY(x,y),30 if name=='badami' else 0),t0+R.uniform(0,1.3),R.uniform(1.5,2.6),sz*R.uniform(.7,1.3),math.cos(a),math.sin(a),R.uniform(0,6)))
# ---------- sky, sun ----------
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; s=G(wd); bg=wd.node_tree.nodes['Background']; HD='kloofendal_43d_clear_puresky_8k'; SKY=AS+'/hdri_hi/'+g('--sky','qwantani_late_afternoon_puresky_8k')+'.hdr'
alt=os.path.dirname(HERE)+'/blender_m01/cache/hdri/'+g('--sky','qwantani_late_afternoon_puresky_8k')+'_4k.hdr'; SKY=alt if os.path.exists(alt) else SKY
tc=s.n('ShaderNodeTexCoord'); mp=s.n('ShaderNodeMapping'); s.set(mp.inputs[0],tc.outputs['Generated']); A0=(1-.60040283)*2*math.pi; mp.inputs['Rotation'].default_value=(0,0,A0-SUNAZ); en=s.n('ShaderNodeTexEnvironment'); en.image=bpy.data.images.load(SKY) if os.path.exists(SKY) else None; s.set(en.inputs[0],mp.outputs[0]); cl=s.mix(en.outputs[0],(1,1,1),0); mn=s.n('ShaderNodeVectorMath',operation='MINIMUM'); s.set(mn.inputs[0],en.outputs[0]); mn.inputs[1].default_value=(9,9,9)
dot=s.n('ShaderNodeVectorMath',operation='DOT_PRODUCT'); s.set(dot.inputs[0],tc.outputs['Generated']); dot.inputs[1].default_value=SUND; gl=s.math('POWER',s.math('MAXIMUM',dot.outputs['Value'],0),40); sz_=s.n('ShaderNodeSeparateXYZ'); s.set(sz_.inputs[0],tc.outputs['Generated']); hz=s.math('POWER',s.math('SUBTRACT',1,s.math('ABSOLUTE',sz_.outputs[2]),clamp=True),14)
dv=s.n('ShaderNodeVectorMath',operation='DIVIDE'); s.set(dv.inputs[0],tc.outputs['Generated']); zc=s.n('ShaderNodeCombineXYZ'); zz=s.math('ADD',s.math('MAXIMUM',sz_.outputs[2],0),.10); [s.set(zc.inputs[i],zz) for i in range(3)]; s.set(dv.inputs[1],zc.outputs[0]); cv=s.scale(dv.outputs[0],(1.0,1.9,0)); cn=s.noise(cv,.62,9,.60); cm=s.math('MULTIPLY',s.rng(cn,.50,.74),s.rng(sz_.outputs[2],.03,.16),clamp=True); skb=s.mix((.17,.31,.60),(.40,.55,.82),hz); skb=s.mix(skb,(.70,.53,.42),s.math('MULTIPLY',s.math('POWER',s.math('MAXIMUM',dot.outputs['Value'],0),6),.55)); base=s.mix(skb,s.mix((.92,.90,.92),(1.02,.76,.54),s.math('POWER',s.math('MAXIMUM',dot.outputs['Value'],0),4)),s.math('MULTIPLY',cm,.85)); k5=s.math('POWER',s.math('MAXIMUM',dot.outputs['Value'],0),5); hazec=s.mix((.47*.92,.62*.92,.86*.92),(.92,.67,.47),k5); c=s.mix(base,hazec,s.math('MULTIPLY',hz,.92)); q=s.n('ShaderNodeVectorMath',operation='ADD'); s.set(q.inputs[0],c); s.set(q.inputs[1],s.mix((0,0,0),(1.7,1.05,.50),gl)); s.set(bg.inputs[0],q.outputs[0]); bg.inputs[1].default_value=1.0
sl=bpy.data.lights.new('sun','SUN'); sl.energy=float(g('--sun','6.2')); sl.color=(1,.80,.565); sl.angle=math.radians(.9); so=bpy.data.objects.new('sun',sl); col.objects.link(so); so.rotation_euler=SUND.to_track_quat('Z','Y').to_euler()
# ---------- camera ----------
cz=np.load('cache/cam.npz'); cam=bpy.data.cameras.new('c'); cam.sensor_fit='VERTICAL'; cam.angle=math.radians(56); cam.clip_start=1; cam.clip_end=60000; co=bpy.data.objects.new('c',cam); col.objects.link(co); sc.camera=co; co.rotation_mode='QUATERNION'; pq=None
for f in range(NF):
    q=(Vector(cz['q'][f])-Vector(cz['p'][f])).to_track_quat('-Z','Y'); q=q@Matrix.Rotation(float(cz['roll'][f]),4,'Z').to_quaternion(); 
    if pq and pq.dot(q)<0: q=-q
    pq=q; co.location=cz['p'][f]; co.rotation_quaternion=q; co.keyframe_insert('location',frame=f); co.keyframe_insert('rotation_quaternion',frame=f)
def fcs(o): act=o.animation_data.action; return act.fcurves if hasattr(act,'fcurves') else act.layers[0].strips[0].channelbags[0].fcurves
for o,x,y,z,t0,d,sz,dx,dy,rr in DUST:      # every puff is stored frame by frame beforehand
    f0=int(t0*FPS); f1=int((t0+d)*FPS)+1; o.rotation_mode='QUATERNION'; q0=None
    for f in range(f0,f1+1):
        k=min(max((f/FPS-t0)/d,0),1); e=1-(1-k)**2; o.location=(x+dx*sz*.7*e,y+dy*sz*.7*e,z+sz*(.10+.42*e)); s_=sz*(.45+.85*e); o.scale=(s_,s_*.72,s_); q=(Vector(cz['p'][min(f,NF-1)])-o.location).to_track_quat('Z','Y')
        if q0 and q0.dot(q)<0: q=-q
        q0=q; o.rotation_quaternion=q; a_=min(1,k*6)*(1-k)**1.4*.62; o.color=(a_,a_,a_,1); [o.keyframe_insert(c,frame=f) for c in('location','scale','rotation_quaternion','color')]
    for f,h in((f0-1,True),(f0,False),(f1,True)): o.hide_render=h; o.keyframe_insert('hide_render',frame=f)
# ---------- render ----------
sc.render.engine='CYCLES'; cy=sc.cycles; pf=bpy.context.preferences.addons['cycles'].preferences; GPU=False
if '--cpu' not in A:
    try: pf.compute_device_type='OPTIX'; pf.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pf.devices]; GPU=any(d.use for d in pf.devices)
    except Exception as e: print('no OptiX card:',e)
cy.device='GPU' if GPU else 'CPU'; print('RENDERING ON',cy.device)
cy.samples=int(g('--spp','32')); cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=True; cy.denoiser='OPTIX' if GPU else 'OPENIMAGEDENOISE'; cy.denoising_input_passes='RGB_ALBEDO_NORMAL'; cy.max_bounces=4; cy.diffuse_bounces=2; cy.glossy_bounces=2; cy.transmission_bounces=2; cy.transparent_max_bounces=24; cy.sample_clamp_indirect=4; cy.sample_clamp_direct=30; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.seed=7
sc.render.use_persistent_data='--keep' in A; sc.render.resolution_x=1080; sc.render.resolution_y=1920; sc.render.resolution_percentage=int(g('--scale','100')); sc.render.fps=FPS; sc.render.use_motion_blur='--noblur' not in A; sc.render.motion_blur_shutter=.42
sc.render.image_settings.file_format='HDR'; sc.view_settings.view_transform='Raw' if 'Raw' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
[setattr(m.cycles,'emission_sampling','NONE') for m in bpy.data.materials]; cy.use_light_tree=False
print('BUILT',round(time.time()-T0,1),'s'); OUT=g('--out','out/st'); os.makedirs(OUT,exist_ok=True); FR=[int(x) for x in g('--frames').split(',')] if g('--frames') else range(int(g('--from','0')),int(g('--to',str(NF))))
if '--from' in A or '--step' in A:      # one continuous run: the land stays in memory between frames
    ST=int(g('--step','1')); sc.frame_start=int(g('--from','0')); sc.frame_end=int(g('--to',str(NF)))-1; sc.frame_step=ST; sc.render.filepath=f'{HERE}/{OUT}/f####'; sc.render.use_overwrite=False; sc.render.use_placeholder=False; TT=[time.time()]
    def done(scene,dg=None): print('FRAME',scene.frame_current,round(time.time()-TT[0],1),flush=True); TT[0]=time.time()
    bpy.app.handlers.render_write.append(done); bpy.ops.render.render(animation=True)
else:
    for f in FR:
        fn=f'{HERE}/{OUT}/f{f:04d}.hdr'; t=time.time(); sc.frame_set(f); sc.render.filepath=fn; bpy.ops.render.render(write_still=True); print('FRAME',f,round(time.time()-t,1),flush=True)
