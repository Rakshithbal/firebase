"""X9 hero: a flower made of light. It stays half closed until the word is sent, then opens. The words and the box are added by overlay.py."""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
D=9.5; N=int(D*FPS); SEND=5.35
def opening(t): return .10+.20*ss(0,2.2,t)+.025*math.sin(t*2.1)-.05*math.exp(-((t-SEND)/.13)**2)+.72*back(SEND+.03,SEND+1.5,t,.9)
def flash(t): return math.exp(-max(0,t-SEND)*1.9)*(t>=SEND)*min(1,(t-SEND)*9)
C=(0,0,0)
def petal(L,W,curl,nu=30,nv=14):
    v=[];f=[]
    for i in range(nu+1):
        u=i/nu; w=W*(math.sin(math.pi*min(1,u**.80*.985+.015))**.62)*(.35+.65*ss(0,.35,u)); a=0
        x=L*u; z=curl*(.55*u-1.15*u*u+.95*u**3)*L
        for j in range(nv+1): q=2*j/nv-1; v.append((x-.03*L*q*q*u,q*w,z+.30*w*q*q+.018*L*math.sin(q*9+u*3)*u*u))
    for i in range(nu):
        for j in range(nv): a=i*(nv+1)+j; f.append((a,a+1,a+nv+2,a+nv+1))
    me=mesh(v,f); uv=me.uv_layers.new(); [setattr(uv.data[l.index],'uv',((l.vertex_index//(nv+1))/nu,(l.vertex_index%(nv+1))/nv)) for l in me.loops]; me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return me
def lit(cols,gain,alpha):
    """petal skin: light body, bright edge, fine veins, partly see-through"""
    m=Mat(); t=m.t; u=m.n('SeparateXYZ',{0:m.n('TexCoord',out='UV')},0); v=m.n('SeparateXYZ',{0:m.n('TexCoord',out='UV')},1); e=m.math('ABSOLUTE',m.math('SUBTRACT',m.math('MULTIPLY',v,2),1))
    c=m.mix(m.mix(cols[0],cols[1],m.ramp(u,.05,.45)),cols[2],m.ramp(u,.40,1.0)); vein=m.math('ABSOLUTE',m.math('SINE',m.math('ADD',m.math('MULTIPLY',m.math('MULTIPLY',e,m.math('SUBTRACT',1.35,u)),17),m.math('MULTIPLY',u,2.0)))); vk=m.ramp(vein,.22,.0); edge=m.ramp(e,.86,1.0); mid=m.ramp(e,.10,.0)
    base=m.n('MapRange',{0:u,1:0,2:.55,3:2.3,4:.42}); lw=m.n('LayerWeight',{0:.35},1); p=m.math('ADD',m.math('MULTIPLY',base,m.math('ADD',.42,m.math('MULTIPLY',lw,.7))),m.math('ADD',m.math('MULTIPLY',edge,1.1),m.math('ADD',m.math('MULTIPLY',vk,.38),m.math('MULTIPLY',mid,.5))))
    br=m.val(lambda t:gain*(1+.10*math.sin(t*2.1)+1.5*flash(t)),N); em=m.n('Emission',{0:c,1:m.math('MULTIPLY',p,br)}); a=m.math('ADD',alpha,m.math('ADD',m.math('MULTIPLY',edge,.35),m.math('ADD',m.math('MULTIPLY',vk,.12),m.math('MULTIPLY',lw,.25))),clamp=True); t.links.new(m.n('MixShader',{0:a,1:m.n('BsdfTransparent'),2:em}),m.o.inputs[0]); m.m.cycles.emission_sampling='NONE'; return m.m
F=bpy.data.objects.new('flower',None); col.objects.link(F); TL=bpy.data.objects.new('tilt',None); col.objects.link(TL); TL.location=(0,0,-.22); TL.scale=(.90,)*3; F.parent=TL; key(TL,'rotation_euler',lambda t:(math.radians(14+31*ss(SEND,SEND+1.6,t))+.02*math.sin(t*1.1),.035*math.sin(t*.8),0),N); key(F,'rotation_euler',lambda t:(0,0,.15*t+.6*ss(SEND,SEND+1.9,t)),N)
gold,cor,rose=(1,.50,.10),(1,.16,.14),(.80,.025,.16)
RG=[(7,.62,.23,1.0,8,30,.0,.62,.62),(8,.92,.31,1.0,14,48,.22,.50,.52),(10,1.24,.37,1.1,20,64,.05,.42,.46),(12,1.52,.40,1.2,27,79,.13,.36,.40),(12,1.74,.40,1.25,34,92,.0,.30,.34)]
for r,(cnt,L,W,cu,a0,a1,of,g,al) in enumerate(RG):       # count, length, half width, curl, closed angle, open angle (from straight up)
    me=petal(L,W,cu); me.materials.append(lit((gold,cor,rose) if r<3 else ((1,.28,.10),(.95,.06,.13),(.62,.015,.20)),g*2.0,al+.08))
    for i in range(cnt):
        az=2*math.pi*(i/cnt)+of; o=link('pet',me,None,parent=F); jj=R.uniform(-3,3); d=.035*(4-r)+.02*(i%3); key(o,'rotation_euler',lambda t,az=az,jj=jj,d=d:(0,-math.radians(90-(lerp(a0,a1,opening(t-d))+jj*opening(t))),az),N); s=R.uniform(.95,1.04); o.scale=(s,s,s)
# heart and threads
hm=glow((1,.45,.08),1.3); ball(.085,(0,0,.09),hm,parent=F); tm=glow((1,.62,.18),4.5); 
for i in range(34):
    az=i*2.39996; k=.35+.65*(i/34); P=bpy.data.objects.new('st',None); col.objects.link(P); P.parent=F; L=.40+.10*R.random(); tube([(0,0,0),(0,0,L*.6),(.02,0,L)],.0045,hm,parent=P); ball(.019,(.02,0,L),tm,parent=P,seg=10); key(P,'rotation_euler',lambda t,az=az,k=k:(0,math.radians(4+34*k*opening(t-.05)),az),N)
# stem of light and two leaves
lm=Mat(); lm.t.links.new(lm.n('MixShader',{0:lm.math('ADD',.10,lm.math('MULTIPLY',lm.n('LayerWeight',{0:.4},1),.7)),1:lm.n('BsdfTransparent'),2:lm.n('Emission',{0:(.10,.42,.20),1:.55})}),lm.o.inputs[0]); tube([(.05*math.sin(q*.13),.1*min(1,q/20),-.22-.05*q) for q in range(80)],.032,lm.m); ball(.10,(0,0,-.24),lm.m)
for s_,z,rz in((1,-2.05,.25),(-1,-2.5,math.pi-.3)): o=link('leaf',petal(1.35,.30,1.4),lm.m,(0,.1,z),(0,-.55,rz))
# pollen: slow motes all the time, a burst when the word is sent
pm=[lathe([(0,-1),(.7,-.7),(1,0),(.7,.7),(0,1)],glow(c,p),me_only=True,seg=8) for c,p in(((1,.60,.20),5),((1,.30,.22),3.5),((1,.75,.40),7))]
for i in range(110):
    o=link('mote',pm[i%3]); a,b,c_=R.uniform(-2.3,2.3),R.uniform(-1.6,2.2),R.uniform(-2.6,3.2); sp=R.uniform(.08,.28); ph=R.uniform(0,6); s=R.uniform(.004,.0095)
    key(o,'location',lambda t,a=a,b=b,c_=c_,sp=sp,ph=ph:(a+.16*math.sin(t*.7+ph),b,((c_+2.6+sp*t)%5.8)-2.6),N,3); key(o,'scale',lambda t,s=s,ph=ph:(s*(1+.5*math.sin(t*2.3+ph)),)*3,N,3)
    hide_wraps(o,lambda t,c_=c_,sp=sp:(c_+2.6+sp*t)%5.8,N,3)
if '--wraps' in sys.argv: print('WRAPS',*sorted(WRAPS)); sys.exit()
for i in range(240):
    o=link('burst',pm[i%3]); th=R.uniform(0,6.283); el=R.uniform(-.1,1.35); v=R.uniform(.9,3.1); s=R.uniform(.006,.018); L=R.uniform(1.4,3.2); d=Vector((math.cos(th)*math.cos(el),math.sin(th)*math.cos(el)*.7,math.sin(el))); ph=R.uniform(0,6); f0=int(SEND*FPS)
    for f in range(f0,N+1): u=f/FPS-SEND; q=v*(1-math.exp(-u*1.7))/1.7; o.location=d*q*1.5+Vector((.07*math.sin(u*2+ph),0,.25-.05*u*u)); k=s*max(.001,(1-cl(u/L))**.7)*(.75+.25*math.sin(u*11+ph)); o.scale=(k,)*3; o.keyframe_insert('location',frame=f); o.keyframe_insert('scale',frame=f)
    for f,h in((-1,True),(f0+1,False),(int((SEND+L)*FPS),True)): o.hide_render=h; o.keyframe_insert('hide_render',frame=f)
world(lambda w:w.put(w.bg.inputs[0],(0,0,0)))
camera(lambda t:(0,-9.4+.9*ss(SEND,SEND+1.6,t)*0-.02*t,2.5),lambda t:(0,0,.62),N,fov=36,focus=lambda t:(0,-.5,.4),fstop=.9)
render(N,'x9',spp=40,exposure=.1,look='AgX - Medium High Contrast',bounces=2)
