"""X6 count-up counter inside the scene. Every cup that passes under the board adds exactly one.
Change: START, GOAL, HEAD, PAYOFF."""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
D=10.0; N=int(D*FPS); START,GOAL=974,1000; HEAD,PAYOFF='CUPS TODAY','NEW RECORD'; END=7.4; GAP=1.75
n=GOAL-START
def passed(t):      # cups that have passed the gate: slow start, faster and faster, then a soft stop
    k=1.55; f=lambda x:(.32*x+.68*x**k); 
    if t<=END: return n*f(t/END)
    v=n*(.32+.68*k)/END; return n+.42*(1-math.exp(-(t-END)*v/.42))
if __name__=='__main__' or True:
    wood=Mat(rough=.38,coat=.25); v=wood.coord('Object',(1,.09,1)); g=wood.noise(v,2.4,8,.6,.6); g2=wood.noise(wood.coord('Object',(9,.25,9)),6,4); wood.set(color=wood.mix((.055,.021,.009),(.24,.105,.042),wood.math('ADD',wood.math('MULTIPLY',g,.75),wood.math('MULTIPLY',g2,.3)))); wood.bump(g2,.12,.02)
    tile=Mat(rough=.13,coat=.4); tv=tile.coord('Object'); sp=tile.n('CombineXYZ',{0:tile.n('SeparateXYZ',{0:tv},0),1:tile.n('SeparateXYZ',{0:tv},2)}); br=tile.t.nodes.new('ShaderNodeTexBrick'); tile.put(br.inputs['Vector'],sp); [tile.put(br.inputs[k],q) for k,q in (('Color1',(.02,.15,.11)),('Color2',(.035,.24,.17)),('Mortar',(.12,.12,.10)),('Scale',.8),('Mortar Size',.012),('Brick Width',1.0),('Row Height',.5))]; tile.set(color=br.outputs[0]); tile.bump(tile.math('SUBTRACT',tile.noise(sp,.7,2),tile.math('MULTIPLY',br.outputs[1],1.5)),.35,.08)
    brass=Mat(color=(.72,.42,.14),metal=1,rough=.24); brass.bump(brass.noise(brass.coord('Object',(1,1,30)),6,3),.04,.01); brass=brass.m; steel=flat((.5,.5,.5),.28,1); black=flat((.008,.009,.010),.32,coat=.5); rubber=Mat(color=(.012,.012,.013),rough=.55)
    # counter, belt
    box((30,60,1),(0,14,-.66),wood.m,.08); box((2.7,60,.3),(0,14,-.10),black,.06); [box((.13,60,.42),(x,14,-.02),brass,.05) for x in(-1.36,1.36)]
    bt=sheet(2.5,60,(0,14,.062),rubber.m); sp2=rubber.n('SeparateXYZ',{0:rubber.n('TexCoord',out='UV')},1); y=rubber.math('ADD',sp2,rubber.val(lambda t:passed(t)*GAP,N)); rib=rubber.math('PINGPONG',rubber.math('MULTIPLY',y,3),.5); rubber.bump(rubber.ramp(rib,.12,.2),.8,.05); rubber.set(color=rubber.mix((.05,.05,.052),(.012,.012,.013),rubber.ramp(rib,.1,.2)))
    # cups
    cof=Mat(rough=.22,coat=.6); cv=cof.coord('Object'); xy=cof.n('SeparateXYZ',{0:cv},0),cof.n('SeparateXYZ',{0:cv},1); rad=cof.math('SQRT',cof.math('ADD',cof.math('MULTIPLY',xy[0],xy[0]),cof.math('MULTIPLY',xy[1],xy[1])))
    ax=cof.math('ABSOLUTE',xy[0]); leaf=cof.math('ADD',cof.math('MULTIPLY',xy[1],1),cof.math('MULTIPLY',ax,-1.0)); wav=cof.math('SINE',cof.math('MULTIPLY',leaf,32)); env=cof.math('ADD',rad,cof.math('MULTIPLY',ax,.35)); art=cof.math('MULTIPLY',cof.ramp(wav,-.25,.35),cof.ramp(env,.345,.31)); stem=cof.ramp(ax,.018,.008); art=cof.math('MULTIPLY',art,cof.math('SUBTRACT',1,cof.math('MULTIPLY',stem,0)))
    cof.set(color=cof.mix(cof.mix((.30,.125,.035),(.13,.045,.012),cof.ramp(rad,.25,.47)),(.86,.70,.50),art)); 
    CUPC=[(.80,.74,.62),(.46,.13,.055),(.035,.19,.19),(.80,.74,.62),(.62,.40,.10),(.80,.74,.62)]; cups=[]
    prof=[(0,.03),(.24,.03),(.25,.0),(.29,.0),(.31,.05),(.45,.22),(.53,.48),(.56,.80),(.548,.822),(.53,.80),(.505,.70),(.0,.70)]
    glz=[Mat(color=c,rough=.16,coat=.7).m for c in CUPC]; cm=[lathe([p for p in prof[:-1]],m,me_only=True,seg=72) for m in glz]
    sau=[lathe([(0,.0),(.42,.0),(.46,.03),(.82,.13),(.85,.155),(.82,.17),(.44,.075),(0,.07)],m,me_only=True,seg=72) for m in glz]; cfm=lathe([(0,.70),(.507,.70)],cof.m,me_only=True,seg=48)
    steam=Mat(); 
    for i in range(-9,n+17):       # cup i reaches the gate when passed(t)=i
        e=bpy.data.objects.new('cup',None); col.objects.link(e); k=(i*5+3)%6; link('s',sau[k],parent=e,loc=(0,0,.07)); a=R.uniform(-.5,.5); link('c',cm[k],parent=e,loc=(0,0,.15)); link('k',cfm,parent=e,loc=(0,0,.15),rot=(0,0,a*.5+math.pi))
        h=[(.50+.36*math.sin(q)*1.0,0,.47-.25*math.cos(q)) for q in [math.pi*j/14 for j in range(15)]]; ho=tube(h,.052,glz[k],parent=e,loc=(0,0,.15)); ho.rotation_euler=(0,0,.55+a*.4); ho.location=(0,0,.15)
        key(e,'location',lambda t,i=i:(0,(i-passed(t))*GAP,0),N)
    # gate and board
    bz=5.55; [cyl(.12,4.5,(x,.1,1.95),brass) for x in(-2.35,2.35)]; [cyl(.26,.12,(x,0,-.1),brass) for x in(-2.35,2.35)]
    B=bpy.data.objects.new('board',None); col.objects.link(B); B.location=(0,0,bz)
    box((6.5,.6,2.25),(0,.27,-.25),black,.10,parent=B); 
    for z,h in((-1.40,.1),(.90,.1)): box((6.62,1.08,h),(0,0,z),brass,.04,parent=B)
    for x in(-3.27,3.27): box((.1,1.08,2.4),(x,0,-.25),brass,.04,parent=B)
    # digit drums: a real wheel for each figure, amber figures lit from inside
    dm=Mat(color=(.006,.006,.007),rough=.35); q=dm.image(HERE+'/tex/digits.png',dm.n('TexCoord',out='UV'),'REPEAT',True); wz=dm.n('SeparateXYZ',{0:dm.n('NewGeometry')},2); dm.set(alpha=dm.math('MULTIPLY',dm.math('GREATER_THAN',wz,bz-1.18),dm.math('LESS_THAN',wz,bz+.44))); pw=dm.val(lambda t:1.25+3*math.exp(-max(0,t-END)*3)*(t>=END),N); dm.set(emit=(1,.20,.0),power=dm.math('MULTIPLY',dm.ramp(q.outputs[0],.3,.7),pw))
    r=1.55; W=1.12; seg=80
    def drum(x):
        v=[(xx,-r*math.cos(2*math.pi*j/seg),r*math.sin(2*math.pi*j/seg)) for j in range(seg+1) for xx in(-W/2,W/2)]; me=mesh(v,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(seg)]); uv=me.uv_layers.new()
        for l in me.loops: j,s=divmod(l.vertex_index,2); uv.data[l.index].uv=(s,j/seg+.05)
        return link('drum',me,dm.m,(x,1.22,-.35),smooth=True,parent=B)
    def roll(p,t):      # figure shown by wheel p (0 = units), with the carry of a real counter
        c=START+min(n,passed(t)); w=math.floor(c); u=w+io(0,.62,c-w,2) if c<GOAL else GOAL
        if p==0: return u
        b=10**p; lo=math.floor(u/b); fr=u/b-lo; s=1/b; return lo+max(0,(fr-(1-s))/s)
    B2=[]; xs=[2.25,1.0,-.25,-1.95]
    for p,x in enumerate(xs): d=drum(x); key(d,'rotation_euler',lambda t,p=p:(roll(p,t)/10*2*math.pi,0,0),N)
    # front plate with windows: bars between the wheels
    fy=-.52; edge=[-3.2]+[e for x in sorted(xs) for e in(x-W/2+.03,x+W/2-.03)]+[3.2]
    for a,b in zip(edge[::2],edge[1::2]): box((b-a,.10,1.62),((a+b)/2,fy,-.38),black,.03,parent=B)
    for z,h in((.47,.22),(-1.22,.20)): box((6.4,.12,h),(0,fy-.01,z),black,.03,parent=B)
    com=letters(',','Poppins-SemiBold',1.25,glow((1,.20,.0),1.25),(-1.10,fy-.07,-.80),(math.pi/2,0,0),.01,.002,parent=B)
    # header: a box that turns over to show the second message
    H=bpy.data.objects.new('head',None); col.objects.link(H); H.parent=B; H.location=(0,-.02,1.42)
    box((6.4,.86,.86),(0,0,0),black,.06,parent=H); gm,am=Mat(rough=.25,coat=.5),Mat(rough=.25,coat=.5); up=lambda t:.55+.45*math.exp(-max(0,t-7.9)*3)*(t>7.9); gm.set(color=(.0,.22,.07),emit=(.0,.42,.12),power=.9); am.set(color=(.5,.17,.0),emit=(1,.22,.0),power=.75)
    for m,s,rx in((gm.m,HEAD,0),(am.m,PAYOFF,-math.pi/2)):
        P=bpy.data.objects.new('face',None); col.objects.link(P); P.parent=H; P.rotation_euler=(rx,0,0); box((6.2,.04,.70),(0,-.43,0),m,.04,parent=P); letters(s,'Poppins-Bold',.74,glow((1,.93,.80),3.2),(0,-.455,-.26),(math.pi/2,0,0),.008,.002,parent=P,space=1.10)
    key(H,'rotation_euler',lambda t:(math.pi/2*back(7.75,8.25,t,2.2),0,0),N)
    # sensor lamps on the posts blink as a cup passes
    sm=Mat(color=(.02,.02,.02),emit=(.1,1,.35)); sm.set(power=sm.val(lambda t:1+26*max(0,1-abs((passed(t)-round(passed(t))))*4)*(passed(t)<=n+.2),N)); [ball(.10,(x,-.13,.85),sm.m) for x in(-2.35,2.35)]; bl=lamp('POINT',(0,-.1,2.6),0,(.35,1,.5),.3); 
    # board light falls on belt and cups
    al=lamp('AREA',(0,-.62,bz-.35),1,(1,.42,.08),5,rot=(math.radians(62),0,0),sy=1.2); al.visible_camera=False; al.visible_glossy=False; key(al.data,'energy',lambda t:150+650*math.exp(-max(0,t-END)*2.2)*(t>=END),N)
    # room
    sheet(44,34,(0,19,9),tile.m,(math.pi/2,0,0)); bulb=Mat(color=(0,0,0),emit=(1,.55,.20)); bulb.set(power=bulb.val(lambda t:34*(1+.9*ss(7.4,7.8,t)),N)); shade=Mat(color=(.02,.09,.07),rough=.25,coat=.6).m
    for y in(3.2,8.2,13.2):
        for x in(-3.5,3.5):
            z=10.2; cyl(.03,14,(x,y,z+8),black); lathe([(.16,1.15),(.30,1.10),(.55,.8),(1.25,.05),(1.29,0),(1.24,.03),(.5,.72),(.2,.95)],shade,(x,y,z)); ball(.34,(x,y,z+.18),bulb.m); l=lamp('POINT',(x,y,z-.35),1,(1,.60,.28),.35); key(l.data,'energy',lambda t:640*(1+.7*ss(7.4,7.8,t)),N,2)
    jar=Mat(color=(.7,.8,.75),rough=.05,alpha=.13,coat=1).m; bean=Mat(color=(.05,.018,.008),rough=.4); bean.bump(bean.n('TexVoronoi',{'Vector':bean.coord('Object'),'Scale':7}),1,.1); clay=[glz[0],glz[1],glz[2],glz[4]]
    for sz in(3.4,7.2,11.0):
        box((26,2.2,.28),(0,17.8,sz),wood.m,.05); x=-11.5
        while x<11.5:
            w=R.uniform(.75,1.0); k=R.random()
            if k<.45: h=R.uniform(1.6,2.4); lathe([(0,0),(w*.8,0),(w*.86,.1),(w*.86,h*.72)],bean.m,(x,17.6,sz+.15)); lathe([(w*.9,0),(w*.9,h),(w*.6,h+.15)],jar,(x,17.6,sz+.14)); cyl(w*.64,.22,(x,17.6,sz+h+.36),brass)
            elif k<.85: m=R.choice(cm); q_=[link('st',m,loc=(x,17.6,sz+.14+j*.55),rot=(0,0,0)) for j in range(R.randint(2,3))]; [setattr(z_,'scale',(1.35,1.35,1.35)) for z_ in q_]
            else: lathe([(0,0),(w*.5,0),(w*.75,.5),(w*.6,1.2),(w*.25,1.7),(w*.3,2.0)],R.choice(clay),(x,17.6,sz+.14))
            x+=R.uniform(2.0,2.7)
    for L_ in(lamp('AREA',(0,13,16),2600,(1,.62,.32),10,(0,19,6),sy=3),): L_.visible_glossy=False
    lamp('AREA',(-14,-4,12),900,(.45,.62,1),8,(0,6,2)); lamp('AREA',(6,-9,9),420,(1,.74,.5),6,(0,2,2));
    world(lambda w:w.put(w.bg.inputs[0],(.010,.014,.02)))
    P=[(0,(2.6,-5.2,2.7)),(1.35,(2.2,-5.7,3.0)),(2.3,(.75,-16.4,5.6)),(7.3,(-.7,-19.0,6.0)),(8.0,(-.6,-17.5,6.1)),(D,(-.4,-16.9,6.15))]; L=[(0,(-.1,.6,1.75)),(1.35,(0,.4,2.1)),(2.3,(0,0,4.5)),(7.3,(0,0,4.45)),(8.0,(0,0,4.85)),(D,(0,0,4.9))]
    camera(lambda t:track(P,t,2),lambda t:track(L,t,2),N,fov=44,focus=lambda t:(0,lerp(-.6,0,ss(1.4,2.2,t)),1),fstop=.16,shake=.02,roll=lambda t:.02*math.sin(t*.9))
    render(N,'x6',spp=72,exposure=-.1)
