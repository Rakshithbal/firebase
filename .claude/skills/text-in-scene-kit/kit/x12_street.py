"""X12 words built into the place. Each word is a real thing: paint, neon board, flags, roof letters, road marking.
Line: MEET ME TONIGHT under the LIGHTS, DON'T BE LATE. Change the words in tex.py and in SIGN, FLAGS, ROOF."""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
D=10.5; N=int(D*FPS); SIGN,FLAGS,ROOF='TONIGHT',('under','the'),'LIGHTS'
T_MEET,T_ME,T_SIGN,T_FLAG,T_ROOF,T_DONT,T_LATE=.05,.6,1.45,3.75,4.35,6.95,7.5
T=os.path.join(HERE,'tex')
def paint(m,name,u0,v0,w,h,t0,t1,base,colr,wear=.35,uv=None):
    """paint a word picture on a surface (metres), wiped on from left to right between t0 and t1"""
    uv=uv or m.n('TexCoord',out='UV'); loc=m.n('Mapping',{0:uv,1:(-u0/w,-v0/h,0),3:(1/w,1/h,1)}); im=m.image(f'{T}/{name}.png',loc,'CLIP',True); x=m.n('SeparateXYZ',{0:loc},0)
    e=m.val(lambda t:-.1+1.25*io(t0,t1,t,1.6),N); wipe=m.ramp(m.math('ADD',x,m.math('MULTIPLY',m.noise(uv,3,3),.12)),e,m.math('SUBTRACT',e,.05)); 
    ins=m.math('MULTIPLY',m.math('GREATER_THAN',x,0),m.math('LESS_THAN',x,1)); wn=m.ramp(m.noise(uv,7,8,.7),wear-.06,wear+.06)
    k=m.math('MULTIPLY',m.math('MULTIPLY',m.ramp(im.outputs[0],.35,.65),wipe),m.math('MULTIPLY',ins,wn)); return m.mix(base,colr,k),k
# ---------- brick wall (left), 16 m long ----------
WX=-3.0; W=Mat(rough=.8); uv=W.n('TexCoord',out='UV'); wob=W.n('VectorMath',{0:uv,1:W.n('VectorMath',{0:W.n('TexNoise',{'Vector':uv,'Scale':9.0},out=1),1:(.012,.012,0)},operation='MULTIPLY')},operation='ADD'); br=W.t.nodes.new('ShaderNodeTexBrick'); W.put(br.inputs['Vector'],wob); [W.put(br.inputs[k],q) for k,q in(('Color1',(.20,.052,.026)),('Color2',(.095,.026,.017)),('Mortar',(.10,.075,.06)),('Scale',1.0),('Mortar Size',.011),('Mortar Smooth',.25),('Brick Width',.27),('Row Height',.095),('Bias',-.1))]
base=W.mix(br.outputs[0],(.045,.018,.014),W.ramp(W.noise(uv,.55,8,.65),.45,.75)); cream=(.80,.72,.56)
c,k1=paint(W,'meet',6.25,3.75,4.7,2.35,T_MEET,T_MEET+.45,base,cream,.30,uv); c,k2=paint(W,'me',6.25,1.15,3.0,2.35,T_ME,T_ME+.35,c,cream,.30,uv)
W.set(color=c,rough=W.ramp(br.outputs[1],0,1,.72,.95)); W.bump(W.math('ADD',W.math('MULTIPLY',W.math('SUBTRACT',1,br.outputs[1]),1.0),W.math('MULTIPLY',W.noise(uv,38,5),.35)),.75,.018)
sheet(16,9,(WX,4,4.5),W.m,(math.pi/2,0,math.pi/2))      # uv x runs from y=-4 to y=12
stone=Mat(rough=.75); sv=stone.coord('Object'); stone.set(color=stone.mix((.10,.082,.07),(.20,.165,.13),stone.noise(sv,1.3,8,.6))); stone.bump(stone.noise(sv,14,6),.35,.02); stone=stone.m
iron=flat((.010,.011,.013),.42,.6); darkw=flat((.02,.045,.04),.45,coat=.3)
box((.34,16,.30),(WX+.02,4,9.05),stone,.03); box((.2,16,.35),(WX+.03,4,.12),stone,.02)
# posters on the wall: plain shapes, no words
def poster(y,z,w,h,bg,sh):
    m=Mat(rough=.7); v=m.n('TexCoord',out='UV'); x,y_=m.n('SeparateXYZ',{0:v},0),m.n('SeparateXYZ',{0:v},1); d=lambda cx,cy:m.math('SQRT',m.math('ADD',m.math('POWER',m.math('SUBTRACT',x,cx),2),m.math('POWER',m.math('SUBTRACT',y_,cy),2)))
    if sh=='moon': k=m.math('MULTIPLY',m.ramp(d(w*.48,h*.6),w*.29,w*.28),m.ramp(d(w*.60,h*.65),w*.25,w*.26)); fg=(.75,.40,.09)
    else: q=d(w*.5,h*.35); k=m.math('MULTIPLY',m.ramp(m.math('PINGPONG',q,.055),.022,.028),m.math('MULTIPLY',m.ramp(q,w*.42,w*.41),m.math('GREATER_THAN',y_,h*.35))); fg=(.65,.10,.06)
    m.set(color=m.mix(m.mix(bg,fg,k),(.02,.015,.01),m.ramp(m.noise(v,6,8,.7),.58,.8))); m.bump(m.noise(v,5,4),.3,.02); sheet(w,h,(WX+.012,y,z),m.m,(math.pi/2,0,math.pi/2))
poster(-1.35,1.75,.95,1.45,(.018,.06,.12),'moon'); poster(-2.5,1.85,.9,1.3,(.55,.42,.24),'arc'); poster(6.3,1.7,.85,1.25,(.018,.06,.12),'moon')
# ---------- wet road + pavement ----------
RD=Mat(rough=.6); ruv=RD.n('TexCoord',out='UV'); pud=RD.ramp(RD.noise(ruv,.42,5,.55),.44,.60); ag=RD.n('TexVoronoi',{'Vector':ruv,'Scale':42.0}); rb=RD.mix((.016,.017,.020),(.042,.042,.046),RD.noise(ruv,24,6,.7)); 
c,k3=paint(RD,'dont',4.65,8.7,4.7,3.0,T_DONT,T_DONT+.5,rb,(.78,.76,.68),.36,ruv); c,k4=paint(RD,'late',4.65,3.1,4.7,5.0,T_LATE,T_LATE+.4,c,(.95,.55,.08),.36,ruv)
RD.set(color=RD.mix(c,RD.mix(c,(.0,.0,.0),.45),pud),rough=RD.n('MapRange',{0:pud,3:.55,4:.045}),spec=.6); RD.bump(RD.math('MULTIPLY',RD.math('ADD',ag.node.outputs[0],RD.noise(ruv,55,3)),RD.math('SUBTRACT',1,RD.math('MULTIPLY',pud,.93))),.45,.012)
road=sheet(13,60,(.5,22,0),RD.m); 
box((1.2,60,.16),(WX+.6,22,.06),stone,.03); box((1.2,60,.16),(4.6,22,.06),stone,.03)
# ---------- houses ----------
winw=Mat(color=(.02,.02,.02),rough=.1); 
def facade(x,y0,y1,h,face,colr,seed):
    q=random.Random(seed); m=Mat(rough=.85); v=m.coord('Object'); m.set(color=m.mix(colr,tuple(a*.5 for a in colr),m.noise(v,.9,8,.65))); m.bump(m.noise(v,9,6),.25,.02); L=y1-y0; box((4,L,h),(x-2*face*-1 if 0 else x+2*(-face),(y0+y1)/2,h/2),m.m)
    box((4.3,L+.1,.28),(x-2*face,(y0+y1)/2,h),stone,.03); box((4.16,L+.04,.14),(x-2*face,(y0+y1)/2,3.35),stone,.02)
    nw=max(1,int(L/1.75))
    for fl in range(int((h-3.4)//2.6)+1):
        for i in range(nw):
            y=y0+L*(i+.5)/nw; z=1.55 if fl==0 else 3.6+1.15+(fl-1)*2.6; w,hh=(1.0,1.9) if fl==0 else(.85,1.55)
            if z+hh/2>h-.2: continue
            on=q.random()<.5; col_=q.choice([(1,.42,.10),(1,.52,.18),(1,.33,.06)]); gm=Mat(color=(.012,.016,.022),rough=.08); 
            if on: wv=gm.n('TexCoord',out='UV'); gm.set(emit=gm.mix(tuple(a*.35 for a in col_),col_,gm.noise(wv,1.6,3)),power=q.uniform(.45,1.3))
            sheet(w,hh,(x+.02*face,y,z),gm.m,(math.pi/2,0,math.pi/2*face)); 
            for a,b,c_,d_ in((0,hh/2+.06,w+.24,.12),(0,-hh/2-.05,w+.34,.10)): box((.18,c_,d_),(x+.06*face,y+a,z+b),stone,.015)
            [box((.09,.07,hh),(x+.03*face,y+s*(w/2+.03),z),stone) for s in(-1,1)]; box((.05,.035,hh),(x+.03*face,y,z),darkw); box((.05,w,.035),(x+.03*face,y,z+hh*.12),darkw)
            if q.random()<.35 and fl: box((.32,w+.2,.05),(x+.2*face,y,z-hh/2-.12),iron); [ball(.09,(x+.22*face+q.uniform(-.06,.06),y+q.uniform(-w/2,w/2),z-hh/2-.02+q.uniform(0,.1)),leaf) for _ in range(12)]; [ball(.035,(x+.27*face,y+q.uniform(-w/2,w/2),z-hh/2+.06),petal) for _ in range(9)]
leaf=flat((.02,.07,.018),.6); petal=Mat(color=(.75,.06,.16),rough=.6).m
facade(WX,12,18,8.2,1,(.20,.12,.075),1); facade(WX,18,25,10.5,1,(.085,.10,.10),2); facade(5.2,-6,3,8.8,-1,(.11,.10,.085),3); facade(5.2,3,10,7.6,-1,(.17,.085,.06),4); facade(5.2,10,17,9.6,-1,(.13,.12,.10),5); facade(5.2,17,25,8.4,-1,(.09,.075,.075),6)
# end house, faces the camera, carries the roof letters
EY=26; em=Mat(rough=.85); ev=em.coord('Object'); em.set(color=em.mix((.19,.115,.07),(.09,.055,.04),em.noise(ev,.8,8))); box((12,4,9.0),(1,EY+2,4.5),em.m); box((12.3,4.4,.35),(1,EY+2,9.0),stone,.04); box((12.1,4.2,.16),(1,EY+2,3.6),stone,.02)
for fl,z in((0,1.7),(1,5.2),(2,7.6)):
    for i in range(5):
        x=-3.0+i*2.0; gm=Mat(color=(.01,.01,.012),rough=.1,emit=(1,.42,.10),power=1.1 if (i+fl)%4!=2 else .1); sheet(1.05,1.75,(x,EY-.02,z),gm.m,(math.pi/2,0,0)); box((1.4,.2,.14),(x,EY-.06,z+1.1),stone,.015); box((1.5,.24,.10),(x,EY-.06,z-1.06),stone,.015); box((.04,.06,2.0),(x,EY-.04,z),darkw); box((1.05,.06,.04),(x,EY-.04,z+.3),darkw)
# ---------- roof letters with bulbs ----------
face=Mat(color=(.62,.10,.035),rough=.4,coat=.3); cor=Mat(color=(.82,.70,.50),rough=.45).m; LX=[]; fnt='Poppins-Black'; size=3.1
probe=[]; x=0
for ch in ROOF:
    o=letters(ch,fnt,size,cor,align='LEFT',extrude=.17,bevel=.03); bpy.context.view_layer.update(); lo,hi=[min(c_[0] for c_ in o.bound_box),max(c_[0] for c_ in o.bound_box)]; probe.append((o,x-lo,hi-lo)); x+=hi-lo+.20
tot=x-.20; LI=[]
import bmesh
for i,(o,dx,w) in enumerate(probe):
    X=1-tot/2+dx; t0=T_ROOF+i*.13; key(o,'location',lambda t,X=X,t0=t0,i=i:(X,EY-.1,9.32+9*(1-min(1,((t-t0+.30)/.30)**2 if t>t0-.30 else 0))+(.34*abs(math.sin((t-t0)*9))*math.exp(-(t-t0)*6) if t>t0 else 0)),N); key(o,'rotation_euler',lambda t,t0=t0,i=i:(math.pi/2,(.16*(-1)**i)*(math.exp(-max(0,t-t0)*5)*math.cos(max(0,t-t0)*14)),0),N)
    # bulbs along the middle of the letter strokes: points well inside the outline
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); ev_=[v.co for v in me.vertices if v.co.z>.12]; ed=[(me.vertices[e.vertices[0]].co,me.vertices[e.vertices[1]].co) for e in me.edges]
    from mathutils.bvhtree import BVHTree
    bvh=BVHTree.FromPolygons([v.co for v in me.vertices],[p.vertices for p in me.polygons]); xs=[v.co.x for v in me.vertices]; ys=[v.co.y for v in me.vertices]; pts=[]; hitf=lambda a,b:(lambda h:h[0] is not None and h[0].z>.1)(bvh.ray_cast(Vector((a,b,5)),Vector((0,0,-1))))
    cand=[]; g=.05; a=min(xs)
    while a<max(xs):
        b=min(ys)
        while b<max(ys):
            if hitf(a,b):
                r=0.05
                while r<.5 and all(hitf(a+r*math.cos(q),b+r*math.sin(q)) for q in[k*math.pi/6 for k in range(12)]): r+=.025
                cand.append((r,a,b))
            b+=g
        a+=g
    cand.sort(reverse=True)
    for r,a,b in cand:
        if r>.13 and all((a-p)**2+(b-q)**2>.255**2 for p,q in pts): pts.append((a,b))
    bm_=Mat(color=(.3,.2,.1),rough=.3,emit=(1,.60,.22)); on=T_ROOF+.85+i*.075; bm_.set(power=bm_.val(lambda t,on=on:.0+9*ss(on,on+.05,t)*(1 if t>on+.22 else .35+.65*(int(t*30)%4<2)),N)); BM=lathe([(.075*math.sin(math.pi*j/8),-.075*math.cos(math.pi*j/8)) for j in range(9)],bm_.m,me_only=True,seg=14)
    [link('b',BM,parent=o,loc=(a,b,.245)) for a,b in pts]
    l=lamp('POINT',(X+w/2,EY-1.5,10.6),0,(1,.58,.24),.5); key(l.data,'energy',lambda t,on=on:110*ss(on,on+.08,t),N)
    [cyl(.035,1.6,(X+w*q,EY+.35,10.0),iron,rot=(.32,0,0)) for q in(.25,.75)]
box((tot+.8,.5,.14),(1,EY,9.26),iron)
# ---------- hanging bulb sign ----------
SY=8.6; P=bpy.data.objects.new('sign',None); col.objects.link(P); P.location=(WX,SY,5.95); tube([(0,0,0),(3.2,0,0)],.035,iron,parent=P); tube([(0,0,.75),(2.6,0,0)],.018,iron,parent=P)
S=bpy.data.objects.new('swing',None); col.objects.link(S); S.parent=P; S.location=(1.75,0,0); SW,SH=2.7,1.0
box((SW,.22,SH),(0,0,-.75),flat((.012,.022,.05),.35,coat=.6),.05,parent=S); [cyl(.014,.24,(x,0,-.12),iron,parent=S) for x in(-1.1,1.1)]
fl=lambda t:0 if t<T_SIGN+.38 else (.25+.75*(int((t)*30)%5<3) if t<T_SIGN+.62 else 1); neon=Mat(color=(.25,.02,.02),emit=(1,.03,.035)); nv=neon.val(lambda t:.03+2.6*fl(t),N); neon.set(power=nv); 
letters(SIGN,'Poppins-Black',.50,neon.m,(0,-.135,-.94),(math.pi/2,0,0),.03,.012,parent=S,space=1.13)
sb=[Mat(color=(.4,.3,.2),emit=(1,.72,.38)) for _ in(0,1)]; [m.set(power=m.val(lambda t,i=i:fl(t)*(16 if (int(t*5)+i)%2 else 5),N)) for i,m in enumerate(sb)]; bms=[lathe([(.038*math.sin(math.pi*j/8),-.038*math.cos(math.pi*j/8)) for j in range(9)],m.m,me_only=True,seg=12) for m in sb]; per=[]; nx,nz=20,6
per=[(-SW/2+.09+(SW-.18)*i/nx,-.75+SH/2-.09) for i in range(nx)]+[(SW/2-.09,-.75+SH/2-.09-(SH-.18)*i/nz) for i in range(nz)]+[(SW/2-.09-(SW-.18)*i/nx,-.75-SH/2+.09) for i in range(nx)]+[(-SW/2+.09,-.75-SH/2+.09+(SH-.18)*i/nz) for i in range(nz)]
[link('b',bms[i%2],parent=S,loc=(a,-.13,b)) for i,(a,b) in enumerate(per)]
key(P,'location',lambda t:(WX,SY,5.95+4.2*(1-out(T_SIGN,T_SIGN+.3,t,2))),N); key(S,'rotation_euler',lambda t:(0 if t<T_SIGN else .75*math.exp(-(t-T_SIGN)*1.7)*math.sin((t-T_SIGN)*7.5),0,0),N)
rl=lamp('AREA',(WX+1.9,SY-.35,5.1),0,(1,.10,.07),2.6,(WX+.6,SY-4.5,3.2),sy=.9); rl.visible_camera=False; key(rl.data,'energy',lambda t:420*fl(t),N)
# ---------- bunting ----------
FY=15.0; A0,A1=Vector((WX+.1,FY,5.9)),Vector((5.1,FY-.3,5.7)); cat=lambda u:A0.lerp(A1,u)+Vector((0,0,-1.05*4*u*(1-u))); tube([cat(i/40) for i in range(41)],.014,iron); fc=[(.02,.13,.11),(.60,.24,.04),(.80,.72,.58),(.80,.72,.58),(.02,.13,.11),(.45,.05,.05)]
fu=[.10,.22,.465,.69,.84,.93]; big=[.62,.62,1.62,1.36,.5,.4]
for i,u in enumerate(fu):
    p=cat(u); w=big[i]; h=1.0 if w>1 else .8; d=(cat(u+.02)-cat(u-.02)).normalized(); piv=bpy.data.objects.new('f',None); col.objects.link(piv); piv.location=p; an=math.atan2(-d.z,d.x); fm=Mat(rough=.85,sheen=.3); fm.set(color=fc[i]); fm.set(emit=fc[i],power=.10 if w<1 else .22)
    if w>1: fm.set(power=fm.val(lambda t:.12+.75*ss(T_FLAG,T_FLAG+.25,t)*(1-.45*ss(5.6,6.4,t)),N))
    v=[(-w/2,0,0),(w/2,0,0),(w/2,0,-h*.74),(0,0,-h),(-w/2,0,-h*.74)]; link('flag',mesh(v,[(0,1,2,3,4)]),fm.m,parent=piv)
    if w>1: letters(FLAGS[0 if i==2 else 1],'LibreCaslonText-Italic',.60,flat((.03,.022,.02),.7),(0,-.02,-.60),(math.pi/2,0,0),.004,0,parent=piv)
    key(piv,'rotation_euler',lambda t,i=i,an=an:((.13*math.sin(t*2.2+i*.7)+.05*math.sin(t*4.7+i))*1.2+.8*math.exp(-abs(t-T_FLAG+.1)*3.5)*math.sin((t-T_FLAG)*9)*(t>T_FLAG-.1),an+.02*math.sin(t*2+i),.05*math.sin(t*1.3+i)),N)
wb=glow((1,.62,.25),22); wme=lathe([(.045*math.sin(math.pi*j/8),-.045*math.cos(math.pi*j/8)) for j in range(9)],wb,me_only=True,seg=12)
for y,z,s in((11.5,7.2,1.0),(18.5,7.0,1.2),(21.5,6.6,.9)):
    a,b=Vector((WX,y,z)),Vector((5.2,y+1.2,z-.2)); pt=[a.lerp(b,i/36)+Vector((0,0,-s*4*(i/36)*(1-i/36))) for i in range(37)]; tube(pt,.010,iron); [link('b',wme,loc=p-Vector((0,0,.06))) for p in pt[1::2]]
# ---------- street lamps ----------
def slamp(x,y,dirx):
    z=3.9; tube([(x,y,z+.35),(x+.32*dirx,y,z+.5),(x+.55*dirx,y,z+.36)],.025,iron); c=(x+.55*dirx,y,z); lathe([(.02,.36),(.15,.24),(.17,.20)],iron,c,seg=6); lathe([(.10,-.22),(.15,.20)],glow((1,.55,.18),16),c,seg=6); lathe([(0,-.25),(.11,-.22)],iron,c,seg=6); lamp('POINT',(c[0]+.12*dirx,y,z-.05),190,(1,.52,.20),.12)
slamp(WX,11.0,1); slamp(5.2,6.2,-1); slamp(WX,19.5,1); slamp(5.2,15.5,-1); slamp(WX,-3.4,1)
key_=lamp('SPOT',(4.6,-1.5,6.5),1700,(1,.72,.45),.5,(WX,4.6,3.4),spot=68); lamp('AREA',(1,EY-6,.6),110,(1,.52,.22),6,(1,EY,4.5),sy=1.5)
rs=lamp('SPOT',(1.0,-1.0,9.5),0,(1,.80,.55),.5,(1,-1.2,0),spot=72); key(rs.data,'energy',lambda t:2200*ss(T_DONT-.15,T_DONT+.25,t),N)
# ---------- petals on the wind ----------
pm=[Mat(color=c_,rough=.6).m for c_ in((.80,.10,.22),(.85,.30,.32),(.75,.06,.16))]; pme=[mesh([(-.024,0,0),(-.012,-.014,.006),(.010,-.015,.008),(.024,0,.002),(.010,.015,.008),(-.012,.014,.006)],[(0,1,2,3,4,5)]) for _ in pm]; [q.materials.append(m) for q,m in zip(pme,pm)]
for i in range(150):
    o=link('p',pme[i%3]); u0=R.random(); sp=R.uniform(.8,1.5); a=R.uniform(0,6); zz=R.uniform(.3,5.5); xx=R.uniform(-2.6,3.8); s=R.uniform(.8,1.7); o.scale=(s,s,s); fr=R.uniform(3,7); f0=lambda t,u0=u0,sp=sp:((u0+t*sp/9)%1)
    key(o,'location',lambda t,f0=f0,a=a,zz=zz,xx=xx:(xx+.5*math.sin(t*1.4+a),-8+26*f0(t),zz+.45*math.sin(t*1.9+a*2)-1.2*(f0(t)-.5)),N,2); o.rotation_euler=(a,a*2,a*3); key(o,'rotation_euler',lambda t,a=a,fr=fr:(a+t*fr,a*2+t*fr*.7,a*3),N,2); hide_wraps(o,f0,N,2)
# ---------- dusk sky ----------
def sky(w):
    d=w.n('TexCoord',out='Generated'); z=w.n('SeparateXYZ',{0:d},2); c=w.mix((.95,.30,.09),(.24,.10,.20),w.ramp(z,.0,.13)); c=w.mix(c,(.020,.060,.150),w.ramp(z,.08,.34)); c=w.mix(c,(.006,.016,.050),w.ramp(z,.3,.95)); cl_=w.ramp(w.noise(w.n('Mapping',{0:d,3:(1,1,3.5)}),2.2,7,.6),.50,.72); c=w.mix(c,w.mix((.35,.13,.14),(.05,.07,.13),w.ramp(z,.1,.4)),w.math('MULTIPLY',cl_,.55)); w.put(w.bg.inputs[0],c); w.bg.inputs[1].default_value=1.0
world(sky)
# ---------- one camera, no cut ----------
P_=[(0,(3.6,-3.6,1.55)),(3.05,(3.4,-3.2,1.7)),(3.75,(1.8,5.0,2.6)),(6.05,(1.7,6.6,2.9)),(6.85,(1.0,-9.2,4.5)),(8.3,(1.0,-11.2,4.9)),(D,(1.0,-13.6,5.0))]
L_=[(0,(-2.4,4.5,3.7)),(3.05,(-2.2,5.3,4.0)),(3.75,(1.55,18,7.2)),(6.05,(1.5,20,7.7)),(6.85,(1.0,-2.2,.9)),(8.3,(1.0,2.5,2.4)),(D,(.95,4.5,3.35))]
FO=[(0,58),(3.05,58),(3.75,56),(5.95,52),(6.75,56),(D,56)]; F_=[(0,(-3,4,3)),(3.05,(-2,7,4)),(3.75,(1,20,7)),(5.95,(1,22,8)),(6.75,(1,-5,0)),(8.3,(1,0,1)),(D,(1,4,2))]
camera(lambda t:track(P_,t,2),lambda t:track(L_,t,2),N,fov=lambda t:track(FO,t,2),focus=lambda t:track(F_,t,2),fstop=1.6,shake=.02,roll=lambda t:.09*math.exp(-((t-3.4)/.22)**2)-.05*math.exp(-((t-6.35)/.25)**2))
render(N,'x12',spp=72,exposure=.25)
