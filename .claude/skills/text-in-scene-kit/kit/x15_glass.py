"""X15 backgrounds: three short material shots. The plates are added by overlay.py.   -- --shot sand|fire|glass"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
SHOT=arg('--shot','sand'); D=3.3; N=int(D*FPS)
if SHOT=='sand':
    from mathutils import noise as nz
    pk=Vector((0,0)); H=1.55
    def hgt(x,y,rip=True):
        d=math.hypot(x,y); n=nz.noise(Vector((x*.55,y*.55,2))); cone=H-d*.60; cone=cone if d>.35 else H-.105-d*d*.30/.35*1.0; dune=.10*nz.noise(Vector((x*.30+4,y*.22,0)))+.03; base=dune+(.026*math.sin((x*.75+y*1.0+1.5*n)*13)*(1-ss(-.1,.5,cone)) if rip else 0); k=.10; q=max(0,min(1,.5+.5*(cone-base)/k)); return base*(1-q)+cone*q+k*q*(1-q)
    n=520; X=[-5+10*i/n for i in range(n+1)]; Y=[-4.2+12*(j/n)**1.35 for j in range(n+1)]; v=[(x,y,hgt(x,y)) for y in Y for x in X]; f=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]
    S=Mat(rough=.85); c=S.coord('Object'); g=S.noise(c,150,2,.7); S.set(color=S.mix(S.mix((.50,.30,.135),(.66,.43,.21),S.noise(c,1.2,6)),S.mix((.20,.10,.045),(.95,.78,.52),S.ramp(g,.35,.65)),.42),sheen=.15); S.bump(S.math('ADD',g,S.math('MULTIPLY',S.noise(c,45,3),.7)),.55,.012); link('sand',mesh(v,f),S.m,smooth=True)
    # falling stream: thousands of real grains
    GM=[Mat(color=q,rough=.5).m for q in((.85,.58,.28),(.95,.74,.45),(.60,.36,.15))]; ico=[mesh([(a*.0065,0,0) for a in(1,-1)]+[(0,a*.0065,0) for a in(1,-1)]+[(0,0,a*.0065) for a in(1,-1)],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)]) for _ in GM]; [q.materials.append(m) for q,m in zip(ico,GM)]
    top=4.6; g_=5.2; T0=math.sqrt(2*(top-H)/g_)
    for b in range(24):      # 24 bunches of grains fall one after another, so the stream never repeats visibly
        vs=[];fs=[]
        for k in range(420):
            a=R.uniform(0,6.283); rr=.050*math.sqrt(R.random())*(1 if R.random()<.93 else 2.3); s_=R.uniform(.005,.0105); zz=R.uniform(-.2,.2); x,y=rr*math.cos(a),rr*math.sin(a); i0=len(vs); vs+=[(x+p*s_,y+q*s_,zz+w*s_) for p,q,w in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1))]; fs+=[tuple(i0+z for z in t_) for t_ in((0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5))]
        o=link('bunch',mesh(vs,fs),GM[b%3]); per=T0*1.15; ph=b/24
        def z(t,ph=ph): u=((t/per+ph)%1)*per; return top-.5*g_*u*u
        for fr in range(N+1):
            t=fr/FPS; zz=z(t); o.location=(0,0,zz); o.scale=(1,1,1+.55*(top-zz)); o.keyframe_insert('location',frame=fr); o.keyframe_insert('scale',frame=fr); h=z(t+1/FPS)>zz or z(t-1/FPS)<zz or zz<H-.4; o.hide_render=h; o.keyframe_insert('hide_render',frame=fr)
    for i in range(420):     # grains that bounce and roll down the cone
        o=link('roll',ico[i%3]); a=R.uniform(0,6.283); t0=R.uniform(-1,D); L=R.uniform(.7,1.7); sp=R.uniform(.5,1.1); sc_=R.uniform(.8,1.5); o.scale=(sc_,)*3
        def p(t,a=a,t0=t0,L=L,sp=sp):
            u=cl((t-t0)/L); d=.05+sp*u**1.15*1.5; q=max(0,math.sin(u*9.4))*.12*(1-u)**2; x,y=d*math.cos(a),d*math.sin(a); return (x,y,hgt(x,y,False)+q+.006)
        f0,f1=max(0,int(t0*FPS)),min(N,int((t0+L)*FPS)); 
        for fr in range(f0,f1+1): o.location=p(fr/FPS); o.keyframe_insert('location',frame=fr)
        for fr,h in((-1,True),(f0,False),(f1+1,True)): o.hide_render=h; o.keyframe_insert('hide_render',frame=fr)
    lamp('SUN',(0,0,5),6.5,(1,.66,.34),.012,rot=(math.radians(74),0,math.radians(-104))); 
    def sky(w): z=w.n('SeparateXYZ',{0:w.n('TexCoord',out='Generated')},2); w.put(w.bg.inputs[0],w.mix((.95,.60,.33),(.20,.27,.42),w.ramp(z,-.05,.55))); w.bg.inputs[1].default_value=.55
    world(sky); camera(lambda t:(-.55+.24*t,-4.35+.16*t,1.72-.05*t),lambda t:(-.36,0,1.66-.03*t),N,fov=44,focus=lambda t:(0,-.15,1.3),fstop=.55,shake=.006); render(N,'x15_sand',spp=56,exposure=.15,bounces=4)
elif SHOT=='fire':
    B=Mat(rough=.9); v=B.coord('Object'); sp=B.n('CombineXYZ',{0:B.n('SeparateXYZ',{0:v},0),1:B.n('SeparateXYZ',{0:v},2)}); br=B.t.nodes.new('ShaderNodeTexBrick'); B.put(br.inputs['Vector'],sp); [B.put(br.inputs[k],q) for k,q in(('Color1',(.16,.075,.045)),('Color2',(.07,.040,.032)),('Mortar',(.035,.03,.028)),('Scale',1.),('Mortar Size',.014),('Mortar Smooth',.3),('Brick Width',.52),('Row Height',.17))]
    so=B.math('SQRT',B.math('ADD',B.math('POWER',B.n('SeparateXYZ',{0:v},0),2),B.math('POWER',B.n('SeparateXYZ',{0:v},2),2))); B.set(color=B.mix(B.mix((.012,.010,.009),br.outputs[0],B.ramp(so,1.0,2.2)),(.02,.017,.015),B.ramp(B.noise(v,1.6,7,.65),.52,.8))); B.bump(B.math('ADD',B.math('SUBTRACT',1,br.outputs[1]),B.math('MULTIPLY',B.noise(v,12,6),.7)),.8,.03)
    # wall with a round furnace mouth
    seg=96; Rm=1.02; ring=[(Rm*math.cos(2*math.pi*i/seg),0,Rm*math.sin(2*math.pi*i/seg)) for i in range(seg)]; far=[(7*math.cos(2*math.pi*i/seg),0,7*math.sin(2*math.pi*i/seg)) for i in range(seg)]; dp=[(x,1.1,z) for x,_,z in ring]; link('wall',mesh(ring+far+dp,[(i,(i+1)%seg,seg+(i+1)%seg,seg+i) for i in range(seg)]+[((i+1)%seg,i,2*seg+i,2*seg+(i+1)%seg) for i in range(seg)]),B.m,(0,0,1.7))
    irn=Mat(color=(.05,.045,.042),metal=.85,rough=.5); irn.bump(irn.noise(irn.coord('Object'),9,6),.35,.02); [lathe([(Rm+.02,-.05),(Rm+.02,-.13),(Rm+.30,-.13),(Rm+.32,-.10),(Rm+.32,.0)],irn.m,(0,0,1.7),96,(-math.pi/2,0,0))]; [ball(.045,((Rm+.17)*math.cos(q),-.13,1.7+(Rm+.17)*math.sin(q)),irn.m) for q in[2*math.pi*(k+.5)/12 for k in range(12)]]
    heat=Mat(color=(0,0,0)); hv=heat.coord('Object'); hn=heat.n('TexNoise',{'Vector':hv,'Scale':1.5,'Detail':5,'W':heat.val(lambda t:t*.8,N)},noise_dimensions='4D'); heat.set(emit=heat.mix((1,.13,.008),(1,.50,.10),heat.ramp(hn,.35,.68)),power=heat.n('MapRange',{0:hn,1:.3,2:.72,3:.10,4:1.15}))
    lathe([(0,0),(1.0,0),(1.7,-.5),(1.75,-1.6)],heat.m,(0,2.5,1.7),64,(-math.pi/2,0,0)); lamp('AREA',(0,.9,1.7),200,(1,.36,.09),1.7,(0,-6,1.3)); 
    # blowpipe and the glowing lump
    W=bpy.data.objects.new('pipe',None); col.objects.link(W); W.rotation_mode='XYZ'; Q=bpy.data.objects.new('spin',None); col.objects.link(Q); Q.parent=W
    pp=Mat(color=(.32,.30,.29),metal=1,rough=.33); pz=pp.n('SeparateXYZ',{0:pp.coord('Object')},2); pp.set(emit=(1,.16,.01),power=pp.math('MULTIPLY',pp.ramp(pz,2.75,3.40),1.0)); cyl(.024,7,(0,0,-3.45),pp.m,parent=Q)
    G_=Mat(color=(1,.35,.08),rough=.07,coat=1); gv=G_.coord('Object'); lw=G_.n('LayerWeight',{0:.38},1); gn=G_.noise(gv,2.4,3); ax=G_.n('SeparateXYZ',{0:gv},2); hot=G_.ramp(G_.math('ADD',ax,G_.math('MULTIPLY',G_.math('SUBTRACT',gn,.5),.55)),-.12,.72); st_=G_.ramp(G_.noise(G_.n('Mapping',{0:gv,3:(5,5,1.1)}),1.6,4),.40,.66); body=G_.mix(G_.mix((.75,.020,.001),(1,.20,.006),G_.ramp(hot,0,.5)),(1,.52,.075),G_.ramp(hot,.45,1)); G_.set(color=(.25,.05,.01),rough=.04,emit=G_.mix(body,(.62,.018,.001),G_.ramp(lw,.35,.95)),power=G_.math('MULTIPLY',G_.n('MapRange',{0:hot,3:.45,4:2.1}),G_.math('MULTIPLY',G_.n('MapRange',{0:st_,3:1.0,4:.62}),G_.n('MapRange',{0:lw,1:.2,2:.95,3:1.0,4:.35})))); prof=[(.025,-.30),(.040,-.22),(.065,-.10),(.115,.05),(.19,.22),(.255,.42),(.275,.60),(.235,.78),(.13,.90),(0,.94)]
    def cr(P,k=7):
        o=[]
        for i in range(len(P)-1):
            a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
            for j in range(k): u=j/k; o.append(tuple(.5*((2*b[q])+(-a[q]+c[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(-a[q]+3*b[q]-3*c[q]+d[q])*u**3) for q in(0,1)))
        return o+[P[-1]]
    g=lathe([(max(0,a),b) for a,b in cr(prof)],G_.m,parent=Q,seg=72); tx=bpy.data.textures.new('w','CLOUDS'); tx.noise_scale=.55; dm=g.modifiers.new('d','DISPLACE'); dm.texture=tx; dm.strength=.035; dm.mid_level=.5
    key(Q,'rotation_euler',lambda t:(0,0,t*2.6),N); key(W,'location',lambda t:(.12-.10*t*.3,-1.55-.18*t,1.30+.02*math.sin(t*2)),N); key(W,'rotation_euler',lambda t:(math.radians(-62),0,math.radians(-22+1.2*math.sin(t*1.5))),N); key(g,'scale',lambda t:(1+.05*t,1+.05*t,1+.02*t),N)
    gl=lamp('POINT',(0,0,.45),30,(1,.30,.06),.3,parent=Q); gl.visible_camera=False
    # bench, sparks
    fl_=Mat(rough=.6); fl_.set(color=(.05,.045,.042)); fl_.bump(fl_.noise(fl_.coord('Object'),6,8),.4,.03); sheet(20,16,(0,-6,-.35),fl_.m); sm=glow((1,.30,.03),7); qm=lathe([(0,-.007),(.006,0),(0,.007)],sm,me_only=True,seg=6)
    for i in range(150):
        o=link('sp',qm); t0=R.uniform(-1.2,D); L=R.uniform(.7,1.5); vx,vy,vz=R.uniform(-.8,.8),R.uniform(-1.9,-.5),R.uniform(.1,1.6); x0,z0=R.uniform(-.7,.7),1.7+R.uniform(-.7,.7); s0=R.uniform(.7,1.7); w1=R.uniform(0,6)
        for fr in range(max(0,int(t0*FPS)),min(N,int((t0+L)*FPS))+1): u=fr/FPS-t0; o.location=(x0+vx*u+.06*math.sin(u*8+w1),.4+vy*u,z0+vz*u-.35*u*u); k=s0*(1-cl(u/L))**.6+.001; o.scale=(k,k,k); o.keyframe_insert('location',frame=fr); o.keyframe_insert('scale',frame=fr)
        for fr,h in((-1,True),(max(0,int(t0*FPS)),False),(int((t0+L)*FPS),True)): o.hide_render=h; o.keyframe_insert('hide_render',frame=fr)
    lamp('AREA',(-3.2,-5,4.2),260,(.55,.70,1),1.1,(0,-1.5,1.2),sy=3.6); world(lambda w:w.put(w.bg.inputs[0],(.012,.015,.022)))
    camera(lambda t:(-1.25+.20*t,-5.4+.12*t,1.75+.03*t),lambda t:(-.03,-1,1.78),N,fov=40,focus=lambda t:(.05,-1.75,1.5),fstop=.55,shake=.008); render(N,'x15_fire',spp=64,exposure=.15)
else:
    st=Mat(rough=.32); v=st.coord('Object'); st.set(color=st.mix((.42,.36,.29),(.62,.55,.46),st.noise(v,2.2,8,.65)),coat=.15); st.bump(st.noise(v,18,6),.12,.01); box((9,3.2,.3),(0,.3,-.15),st.m,.04)
    wl=Mat(rough=.95); wv=wl.coord('Object'); wl.set(color=wl.mix((.23,.155,.105),(.33,.235,.165),wl.noise(wv,.8,8,.6))); wl.bump(wl.noise(wv,5,8),.25,.03); sheet(16,12,(0,2.6,3),wl.m,(math.pi/2,0,0))
    G_=Mat(color=(.80,.95,.93),rough=.0,trans=1,ior=1.46); hg=[(0,.0),(.36,0),(.43,.03),(.47,.12),(.60,.42),(.70,.78),(.69,1.10),(.55,1.42),(.36,1.68),(.285,1.90),(.31,2.10),(.42,2.27)]
    def cr(P,k=8):
        o=[]
        for i in range(len(P)-1):
            a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
            for j in range(k): u=j/k; o.append(tuple(.5*((2*b[q])+(-a[q]+c[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(-a[q]+3*b[q]-3*c[q]+d[q])*u**3) for q in(0,1)))
        return o+[P[-1]]
    ou=cr(hg); inn=[(max(0,r-.045),max(.13,z)) for r,z in ou if z>.10]; pr=ou+[(.40,2.285)]+inn[::-1][1:]+[(0,.13)]; seg=192; V=[];n=len(pr)
    for r,z in pr:
        for i in range(seg): a=2*math.pi*i/seg; tw=a*14+z*2.2; k=1+.022*math.cos(tw)*ss(.05,.35,z)*(1-ss(1.55,2.0,z)); V.append((r*k*math.cos(a),r*k*math.sin(a),z))
    vs=link('vase',mesh(V,[(j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i) for j in range(n-1) for i in range(seg)]),G_.m,smooth=True); key(vs,'rotation_euler',lambda t:(0,0,t*.30),N)
    wa=Mat(color=(.93,.99,1),rough=0,trans=1,ior=1.33); wi=[(r-.004,z) for r,z in inn if z<=.98]; lathe([(0,.135)]+wi+[(0,.98)],wa.m,seg=96)
    sg=Mat(color=(.09,.20,.05),rough=.5).m; pt=Mat(color=(.93,.90,.80),rough=.6,sheen=.3); pt=pt.m; yl=Mat(color=(.90,.50,.06),rough=.8).m
    pm=mesh([(0,0,0),(.10,-.045,.02),(.24,-.075,.035),(.36,-.05,.02),(.40,0,.0),(.36,.05,.02),(.24,.075,.035),(.10,.045,.02),(.22,0,.012)],[(0,1,8),(1,2,8),(2,3,8),(3,4,8),(4,5,8),(5,6,8),(6,7,8),(7,0,8)]); pm.materials.append(pt); pm.polygons.foreach_set('use_smooth',[True]*len(pm.polygons))
    for hx,hy,hz,bx,rz in((-.46,-.22,3.12,.12,.4),(.50,-.10,2.86,-.10,1.6),(.10,.30,3.42,.0,2.7)):
        pts=[(bx*(1-u)**2+hx*u*u+.0*u,hy*u*u*1.0,.2+(hz-.2)*u) for u in[i/24 for i in range(25)]]; tube(pts,.017,sg); F=bpy.data.objects.new('fl',None); col.objects.link(F); F.location=(hx,hy,hz); F.rotation_euler=(.85+.25*hx,.45*hx,rz*.2)
        for ring,(cnt,tl,sc_) in enumerate(((16,.12,1.0),(13,.30,.86))):
            for i in range(cnt): q=link('pe',pm,parent=F,rot=(R.uniform(-.12,.12),-tl-R.uniform(0,.1),2*math.pi*i/cnt+ring*.2)); q.scale=(sc_*R.uniform(.92,1.05),)*3
        lathe([(0,.10),(.07,.09),(.115,.05),(.12,0)],yl,parent=F,loc=(0,0,.01)); key(F,'location',lambda t,hx=hx,hy=hy,hz=hz:(hx+.012*math.sin(t*1.6+hx*5),hy,hz+.006*math.sin(t*2)),N)
    # window light with bars: gives the wall its shape
    sun=lamp('SUN',(0,0,5),6.5,(1,.76,.50),.018,rot=(math.radians(58),0,math.radians(-50))); fr=flat((.05,.04,.03),.6); S=Vector((0,0,1)); S.rotate(sun.rotation_euler); u=S.cross(Vector((0,0,1))).normalized(); w_=S.cross(u).normalized(); C=Vector((.2,1.0,2.0))+S*7
    def bar(a,b,lx,lz): o=box((lx,.12,lz),(0,0,0),fr); o.matrix_world=Matrix.Translation(C+u*a+w_*b)@Matrix((u,S,w_)).transposed().to_4x4()
    for a in(-2.3,-.75,.80,2.35): bar(a,0,.16,7.5)
    for b in(-3.5,-1.9,-.3,1.3,2.9): bar(0,b,4.8,.13)
    bar(-6.3,0,8,14); bar(6.35,0,8,14); bar(0,-7.6,9,8); bar(0,7.0,9,8)
    # soft light spots that clear glass throws on the table (drawn, because true caustics are too slow)
    cs=Mat(color=(0,0,0),alpha=0); cu=cs.n('TexCoord',out='UV'); x_=cs.math('SUBTRACT',cs.math('MULTIPLY',cs.n('SeparateXYZ',{0:cu},0),.5),1); y_=cs.math('SUBTRACT',cs.math('MULTIPLY',cs.n('SeparateXYZ',{0:cu},1),1.25),1); rr=cs.math('SQRT',cs.math('ADD',cs.math('POWER',x_,2),cs.math('POWER',y_,2))); w1=cs.n('TexNoise',{'Vector':cu,'Scale':1.5,'Detail':1,'W':cs.val(lambda t:t*.10,N)},noise_dimensions='4D'); ln=cs.ramp(cs.math('ABSOLUTE',cs.math('SUBTRACT',cs.math('FRACT',cs.math('MULTIPLY',w1,7)),.5)),.30,.02); k=cs.math('MULTIPLY',ln,cs.ramp(rr,.95,.25)); cs.set(emit=(1,.80,.52),power=cs.math('MULTIPLY',k,.75),alpha=cs.math('MULTIPLY',k,.35)); sd=Vector((-S.x,-S.y,0)).normalized(); c_=sheet(4,1.6,tuple(sd*1.75+Vector((0,0,.004))),cs.m,(0,0,math.atan2(sd.y,sd.x)))
    lamp('AREA',(-4.5,-3.5,4),130,(.62,.76,1),3.5,(0,0,1.4)); world(lambda w:w.put(w.bg.inputs[0],(.14,.12,.11)))
    camera(lambda t:(-1.0+.34*t,-7.4+.13*t,2.35-.03*t),lambda t:(-.05,0,2.36),N,fov=41,focus=lambda t:(0,-.6,1.6),fstop=.35,shake=.008); render(N,'x15_glass',spp=72,exposure=.1,bounces=18,trans=16)
