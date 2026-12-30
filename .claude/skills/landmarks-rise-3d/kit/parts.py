"""The four landmarks, each a list of pieces that rise. A piece = verts, faces, face material, how far it starts below, when, how long."""
import math, numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
from math import sin,cos,pi,radians
class Piece:
    def __init__(s,name,drop,t,d): s.name=name; s.v=[]; s.f=[]; s.m=[]; s.drop=drop; s.t=t; s.d=d; s.tf=None
    def add(s,vs,fs,m=0):
        n=len(s.v); s.v+=[(s.tf(p) if s.tf else tuple(p)) for p in vs]; s.f+=[tuple(i+n for i in f) for f in fs]; s.m+=[m]*len(fs); return s
    def box(s,x,y,z,w,d,h,m=0,r=0,tw=1,td=None):
        """centre x,y, bottom z, tw/td = top size against bottom"""
        td=tw if td is None else td; c,q=cos(r),sin(r); V=[]
        for zz,kw,kd in((0,1,1),(h,tw,td)):
            for a,b in((-1,-1),(1,-1),(1,1),(-1,1)): X,Y=a*w/2*kw,b*d/2*kd; V.append((x+X*c-Y*q,y+X*q+Y*c,z+zz))
        return s.add(V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    def lathe(s,x,y,prof,m=0,n=16,rot=0,sq=0,rib=0):
        V=[];F=[]
        for r,z in prof:
            for j in range(n): a=2*pi*j/n+rot; k=1+(rib*(abs(cos(a*n/4))) if rib else 0); V.append((x+r*k*cos(a),y+r*k*sin(a),z))
        for i in range(len(prof)-1):
            for j in range(n): F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        F.append(tuple(range(n))[::-1]); F.append(tuple((len(prof)-1)*n+j for j in range(n))); return s.add(V,F,m)
    def panel(s,o,u,W,H,holes,th,m=0,md=1,back=.0):
        """wall sheet from corner o along unit u (outward normal = u x z), with real openings th deep and a dark back"""
        u=Vector(u); nrm=Vector((u.y,-u.x,0)); o=Vector(o); P=lambda a,b,d=0:tuple(o+u*a+Vector((0,0,b))-nrm*d)
        outer=[(0,0),(W,0),(W,H),(0,H)]; loops=[outer]+[h[::-1] for h in holes]; flat=[p for l in loops for p in l]
        tri=tessellate_polygon([[Vector((a,b,0)) for a,b in l] for l in loops]); s.add([P(*p) for p in flat],[t for t in tri],m)
        for h in holes:
            k=len(h); s.add([P(*p) for p in h]+[P(a,b,th) for a,b in h],[(i,(i+1)%k,(i+1)%k+k,i+k) for i in range(k)],m); s.add([P(a,b,th-back) for a,b in h],[tuple(range(k))],md)
        return s
def arch(cx,z,w,h,n=7,point=1.18):
    """pointed arch opening, counter-clockwise"""
    sp=h-w*.5*point; r=[(cx+w/2,z),(cx+w/2,z+sp)]; L=[]
    for i in range(1,n+1): t=i/n; L.append((w/2*(1-t**1.0)*(1+.55*t*(1-t)*1.3),sp+w*.5*point*sin(t*pi/2)))
    r+= [(cx+a,z+b) for a,b in L]+[(cx-a,z+b) for a,b in L[:-1][::-1]]+[(cx-w/2,z+sp),(cx-w/2,z)]; return r
def rect(cx,z,w,h): return [(cx+w/2,z),(cx+w/2,z+h),(cx-w/2,z+h),(cx-w/2,z)]
SQ=((1,0,0),(0,1,0),(-1,0,0),(0,-1,0))
def four(p,x,y,z,W,D,H,holesW,holesD,th,m=0,md=1,sides=(0,1,2,3)):
    for i in sides:
        u=SQ[i]; L=(W,D)[i%2]; o={0:(x-W/2,y-D/2,z),1:(x+W/2,y-D/2,z),2:(x+W/2,y+D/2,z),3:(x-W/2,y+D/2,z)}[i]; p.panel(o,u,L,H,(holesW,holesD)[i%2],th,m,md)
# materials by slot: 0 stone, 1 dark inside, 2 trim / plaster, 3 grass or roof, 4 gold / white
# ============ 1. Mirjan: laterite sea-trade fort, double wall, round bastions on grass skirts ============
def mirjan(t0):
    R=np.random.RandomState(3); O=[]; N=12; A=[(68*(1+.05*sin(3*a+1)),52*(1+.06*cos(2*a)),a) for a in [2*pi*i/N+.13 for i in range(N)]]; P=[(rx*cos(a),ry*sin(a)) for rx,ry,a in A]; start=8; gate=8
    def merlons(p,x0,y0,x1,y1,z,step=1.9,m=0):
        L=math.hypot(x1-x0,y1-y0); n=max(1,int(L/step)); r=math.atan2(y1-y0,x1-x0)
        for i in range(n):
            k=(i+.5)/n; x,y=x0+(x1-x0)*k,y0+(y1-y0)*k; p.box(x,y,z,1.15,.85,1.0,m,r); p.box(x,y,z+1.0,1.15,.85,.55,m,r,.45,.9)
    def bastion(p,x,y,r,h,n=22):
        p.lathe(x,y,[(r*1.62,-1.2),(r*1.36,h*.22),(r*1.17,h*.42)],3,n); p.lathe(x,y,[(r*1.18,h*.38),(r*1.03,h*.55),(r,h*.97),(r*1.06,h*.98),(r*1.06,h*1.03),(r*.86,h*1.03),(r*.84,h*.94)],0,n); p.lathe(x,y,[(r*.86,h*.90),(r*.85,h*.95)],3,n)
        k=int(2*pi*r/1.9)
        for i in range(k): a=2*pi*i/k; p.box(x+r*.96*cos(a),y+r*.96*sin(a),h*1.03,.8,1.15,1.0,0,a); p.box(x+r*.96*cos(a),y+r*.96*sin(a),h*1.03+1,.8,1.15,.55,0,a,.9,.45)
        for i in range(k//2):
            a=2*pi*(i+.5)/(k//2); p.box(x+r*1.0*cos(a),y+r*1.0*sin(a),h*.80,.5,.42,.95,1,a)
    for j in range(N):
        i=(start+j)%N; x,y=P[i]; big=1.18 if i in(gate,gate+1) else 1+.08*R.rand(); q=Piece(f'mj_b{i}',19,t0+.05+j*.085,1.15); bastion(q,x,y,6.6*big,11.5*big); O.append(q)
        a,b=P[i],P[(i+1)%N]; L=math.hypot(b[0]-a[0],b[1]-a[1]); r=math.atan2(b[1]-a[1],b[0]-a[0]); q=Piece(f'mj_w{i}',16,t0+.14+j*.085,1.1); mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2; nx,ny=sin(r),-cos(r)
        if i!=gate:
            q.box(mx,my,-1,L,4.2,10.2,0,r,1,.86); q.box(mx+nx*1.55,my+ny*1.55,9.2,L,.9,.55,0,r); merlons(q,a[0]+nx*1.5,a[1]+ny*1.5,b[0]+nx*1.5,b[1]+ny*1.5,9.7); q.box(mx-nx*.6,my-ny*.6,9.2,L,2.4,.12,3,r)
            q.box(mx+nx*4.2,my+ny*4.2,-1.4,L,6,5.0,3,r,1,.35)
        else:   # gateway between two big bastions, arch and steps
            u=Vector((cos(r),sin(r),0)); o=Vector((a[0],a[1],-1))+Vector((nx,ny,0))*2; q.panel(o,u,L,11.4,[arch(L/2,1,4.6,7.2)],3.2,0,1); o2=o-Vector((nx,ny,0))*4; q.box(mx,my,8.4,L,4.1,2.0,0,r); merlons(q,a[0]+nx*1.5,a[1]+ny*1.5,b[0]+nx*1.5,b[1]+ny*1.5,10.4); q.box(mx-nx*3.6,my-ny*3.6,-1,L,3.0,11,0,r)
            for k in range(7): q.box(mx+nx*(3+k*1.1),my+ny*(3+k*1.1),-1.2,8+k*1.2,1.12,1.25+(6-k)*.0+.0,2,r); 
            q.box(mx+nx*14,my+ny*14,-1.2,5,14,1.32,2,r)
        O.append(q)
    N2=9; P2=[(37*cos(2*pi*i/N2+.5),27*sin(2*pi*i/N2+.5)) for i in range(N2)]   # inner wall
    for j in range(N2):
        i=(6+j)%N2; a,b=P2[i],P2[(i+1)%N2]; L=math.hypot(b[0]-a[0],b[1]-a[1]); r=math.atan2(b[1]-a[1],b[0]-a[0]); nx,ny=sin(r),-cos(r); q=Piece(f'mj_i{i}',19,t0+.95+j*.05,1.0); q.box((a[0]+b[0])/2,(a[1]+b[1])/2,-1,L,2.6,9.4,0,r,1,.9); merlons(q,a[0]+nx*.8,a[1]+ny*.8,b[0]+nx*.8,b[1]+ny*.8,8.4); bastion(q,a[0],a[1],3.5,11); O.append(q)
    q=Piece('mj_keep',26,t0+1.5,1.15); bastion(q,8,6,7.6,17,26); O.append(q); q=Piece('mj_mast',40,t0+2.0,1.0); q.lathe(8,6,[(.22,14),(.16,31)],2,8); q.lathe(8,6,[(.42,31),(.42,31.6)],4,8); O.append(q)
    q=Piece('mj_rooms',10,t0+1.35,1.0)   # low ruined rooms, plinths and the well inside
    for cx,cy,w,d,rr in((-14,-5,14,10,.1),(-9,10,11,7,.1),(20,-9,11,8,-.2),(-46,8,9,12,.3),(50,4,9,13,-.1),(28,30,12,7,.35),(-30,-31,12,6,-.35)):
        for k in range(4):
            a=rr+k*pi/2; ln,o=((w,d) if k%2==0 else (d,w)); hh=1.6+2.2*R.rand(); q.box(cx+sin(a)*o/2,cy-cos(a)*o/2,-.5,ln+.8,.8,hh+.5,0,a)
        q.box(cx,cy,-.5,w,d,.75,3,rr)
    q.lathe(0,-14,[(3.4,-1),(3.4,1.5),(2.6,1.5),(2.6,-.6)],0,20); O.append(q); return O
# ============ 2. Badami: Bhutanatha temple on its stepped platform at the lake ============
def badami(t0):
    O=[]; S=1.9; rot=radians(208)+pi/2; 
    def T(p): x,y,z=p; x*=S;y*=S;z*=S; c,q=cos(rot),sin(rot); return (x*c-y*q,x*q+y*c,z)
    def P(n,drop,t,d=1.05): q=Piece('bd_'+n,drop*S,t0+t,d); q.tf=T; O.append(q); return q
    # local: -y looks over the lake
    q=P('ghat',9,0,1.2)
    for k in range(9): q.box(0,-6.5-k*.62-.31,-5.5,38-k*.2,.64,5.5+1.5-k*.44,0)
    q.box(0,2.6,-5.5,38,18.2,7.0,0); q.box(0,-6.1,1.5,38,.5,.18,2)
    def pillar(p,x,y,z,h,w=.62):
        p.box(x,y,z,w*1.45,w*1.45,h*.13); p.box(x,y,z+h*.13,w,w,h*.34); p.lathe(x,y,[(w*.52,z+h*.47),(w*.40,z+h*.56),(w*.55,z+h*.62),(w*.40,z+h*.68),(w*.62,z+h*.75),(w*.72,z+h*.80),(w*.45,z+h*.84)],0,10); p.box(x,y,z+h*.84,w*1.7,w*1.7,h*.07); p.box(x,y,z+h*.91,w*2.3,w*.95,h*.09); p.box(x,y,z+h*.91,w*.95,w*2.3,h*.09)
    def hall(n,cx,cy,nx,ny,sp,h,t,z=1.5,wallback=False):
        q=P(n+'_floor',5,t); W,D=(nx-1)*sp+1.9,(ny-1)*sp+1.9; q.box(cx,cy,z,W+.7,D+.7,.35); q.box(cx,cy,z+.35,W+.3,D+.3,.45,0); z+=.8
        q=P(n+'_pillars',8,t+.18)
        for i in range(nx):
            for j in range(ny): pillar(q,cx+(i-(nx-1)/2)*sp,cy+(j-(ny-1)/2)*sp,z,h)
        for i in range(nx-1):       # low seat wall between outer pillars
            if i!=(nx-1)//2 or nx%2: q.box(cx+(i-(nx-2)/2)*sp,cy-(ny-1)/2*sp,z,sp-.7,.35,h*.30)
        for j in range(ny-1):
            for sx in(-1,1): q.box(cx+sx*(nx-1)/2*sp,cy+(j-(ny-2)/2)*sp,z,.35,sp-.7,h*.30)
        if wallback: q.box(cx,cy+(ny-1)/2*sp+.5,z,W-.6,.5,h)
        q=P(n+'_roof',10,t+.42); z+=h; q.box(cx,cy,z,W+.1,D+.1,.40); q.box(cx,cy,z+.40,W+1.7,D+1.7,.28,0,0,.93); q.box(cx,cy,z+.68,W+.6,D+.6,.34); 
        k=int((W+.2)/.8)
        for i in range(k):
            for sy in(-1,1): q.box(cx+(i-(k-1)/2)*.8,cy+sy*(D/2+.15),z+1.02,.46,.3,.42,0,0,.6)
        k=int((D+.2)/.8)
        for i in range(k):
            for sx in(-1,1): q.box(cx+sx*(W/2+.15),cy+(i-(k-1)/2)*.8,z+1.02,.3,.46,.42,0,0,.6)
        q.box(cx,cy,z+1.02,W-1.2,D-1.2,.22); return z+1.02
    def tower(n,cx,cy,W,h,t,tiers=4,z=1.5):
        q=P(n+'_cella',h+3,t); q.box(cx,cy,z,W+1.0,W+1.0,.4); q.box(cx,cy,z+.4,W+.5,W+.5,.45,0,0,.94); q.box(cx,cy,z+.85,W,W,h-.85)
        for i in range(4):
            a=i*pi/2; c,s=cos(a),sin(a)
            for k in(-.42,-.16,.16,.42): q.box(cx+W*k*c+W/2*s,cy+W*k*s-W/2*c,z+.85,W*.075,.30,h-1.2,0,a)
            q.box(cx+(W/2+.12)*s,cy-(W/2+.12)*c,z+1.3,W*.2,.5,h*.52,2,a); q.box(cx+(W/2+.20)*s,cy-(W/2+.20)*c,z+1.5,W*.12,.5,h*.40,1,a); q.box(cx+(W/2+.2)*s,cy-(W/2+.2)*c,z+1.3+h*.52,W*.30,.6,.35,2,a,.5)
        q.box(cx,cy,z+h-.35,W+1.3,W+1.3,.35,0,0,.92); z+=h; w=W*.96
        for k in range(tiers):
            hh=h*.36*(1-.10*k); q=P(f'{n}_t{k}',hh*2.2+1,t+.45+k*.17,.9); q.box(cx,cy,z,w,w,hh*.52); q.box(cx,cy,z+hh*.52,w*1.12,w*1.12,hh*.16,0,0,.93); nk=5 if k<2 else 3
            for i in range(4):
                a=i*pi/2; c,s=cos(a),sin(a)
                for j in range(nk):
                    e=(j-(nk-1)/2)/((nk-1)/2)*.42*w; ww=w*(.17 if j!=nk//2 else .24); q.box(cx+e*c+w*.47*s,cy+e*s-w*.47*c,z+hh*.66,ww,w*.13,hh*.30,0,a); q.box(cx+e*c+w*.47*s,cy+e*s-w*.47*c,z+hh*.96,ww*1.12,w*.15,hh*.24,0,a,.45,.5); q.box(cx+e*c+w*.505*s,cy+e*s-w*.505*c,z+hh*.08,ww*.8,.16,hh*.40,2 if j==nk//2 else 0,a)
            z+=hh; w*=.76
        q=P(n+'_dome',h*1.3,t+.45+tiers*.17,.95); w*=1.02; q.box(cx,cy,z,w*.72,w*.72,h*.16); z+=h*.16; q.lathe(cx,cy,[(w*.70,z),(w*.78,z+w*.10),(w*.76,z+w*.26),(w*.60,z+w*.46),(w*.30,z+w*.60),(w*.12,z+w*.66)],0,4,pi/4); z+=w*.66; q.lathe(cx,cy,[(.16*w,z),(.10*w,z+.05*w),(.20*w,z+.16*w),(.16*w,z+.26*w),(.05*w,z+.32*w),(.07*w,z+.38*w),(.01,z+.56*w)],4,12)
    tower('main',0,6.2,6.6,5.2,.75); hall('mid',0,-.1,4,2,2.15,3.5,.55,wallback=False); hall('front',0,-4.1,6,2,1.9,2.9,.35)
    tower('nw',-13.2,3.6,3.7,3.3,.95,3); hall('nwh',-13.2,-.6,3,2,1.7,2.5,.6); tower('ne',13.6,4.2,3.4,3.0,1.05,3); hall('neh',13.6,.6,3,2,1.6,2.3,.7)
    q=P('lamp',9,1.7); q.lathe(8.2,-5.2,[(.55,1.5),(.5,2.0),(.24,2.2),(.20,6.0),(.42,6.3),(.42,6.6),(.1,7.0)],0,10); q.lathe(-8.2,-5.2,[(.55,1.5),(.5,2.0),(.24,2.2),(.20,6.0),(.42,6.3),(.42,6.6),(.1,7.0)],0,10); return O
# ============ 3. Hampi: Virupaksha's nine-storey east tower with court, colonnades and the smaller towers ============
def gopuram(O,n,cx,cy,W,D,tiers,base,H,t,rot,S=1):
    def T(p): x,y,z=p; c,q=cos(rot),sin(rot); return (cx+x*c-y*q,cy+x*q+y*c,z)
    def P(nm,drop,tt,d=1.05): q=Piece(f'hp_{n}_{nm}',drop,tt,d); q.tf=T; O.append(q); return q
    q=P('base',base+8,t,1.25); b1=base*.46
    q.box(0,0,-1,W*1.10,D*1.12,1.9,0); 
    for z,h,kw,kd in((.9,b1-.9,1.02,1.03),(b1+.5,base-b1-.9,.97,.97)):
        w,d=W*kw,D*kd; dw=W*.17; four(q,0,0,z,w,d,h,[rect(w/2,0.02,dw,h*(.97 if z<2 else .93))],[],D*.25,0,1); 
        for i in range(4):
            a=i*pi/2; c,s=cos(a),sin(a); L,o=((w,d) if i%2==0 else (d,w)); m=int(L/2.9)
            for k in range(m+1):
                e=(k/m-.5)*L*.97
                if i%2==0 and abs(e)<dw*.62: continue
                q.box(e*c+(o/2+.12)*s,e*s-(o/2+.12)*c,z,.62,.55,h,0,a); 
                if k<m and not(i%2==0 and abs(e+L/m/2)<dw*.75): x=e+L/m*.485; q.box(x*c+(o/2+.05)*s,x*s-(o/2+.05)*c,z+h*.22,1.0,.45,h*.46,2,a); q.box(x*c+(o/2+.1)*s,x*s-(o/2+.1)*c,z+h*.68,1.5,.6,h*.09,0,a,.5)
        for k,(e,hh) in enumerate(((.5,.22),(1.1,.26),(.6,.2))): q.box(0,0,z+h-.1+k*.2,w+e*2,d+e*2,hh,0,0,.98)
    z=base; hh=(H-base)*.86; hs=np.array([1-.055*k for k in range(tiers)]); hs=hs/hs.sum()*hh; R=np.random.RandomState(len(n))
    for k in range(tiers):
        f=1-.56*(k/(tiers-1))**.93; w,d=W*.93*f,D*.90*(1-.50*(k/(tiers-1))**.95); h=hs[k]; q=P(f't{k}',h*2.4+2,t+.55+k*.135,.95); ow=W*.105*(1-.35*k/tiers)
        four(q,0,0,z,w,d,h*.60,[rect(w/2,h*.05,ow,h*.50)],[],d*.3,2,1)
        for i in range(4):
            a=i*pi/2; c,s=cos(a),sin(a); L,o=((w,d) if i%2==0 else (d,w)); m=max(3,int(L/1.9))
            for j in range(m+1):
                e=(j/m-.5)*L*.98
                if i%2==0 and abs(e)<ow*.75: continue
                q.box(e*c+(o/2+.10)*s,e*s-(o/2+.10)*c,z,.36,.46,h*.60,2,a)
                if j<m:      # a figure standing in each bay
                    x=e+L/m*.49
                    if i%2==0 and abs(x)<ow*.8: continue
                    fh=h*.40*(.86+.2*R.rand()); q.box(x*c+(o/2+.22)*s,x*s-(o/2+.22)*c,z+h*.05,.52,.5,fh*.72,2,a,.7); q.lathe(x*c+(o/2+.26)*s,x*s-(o/2+.26)*c,[(.17,z+h*.05+fh*.72),(.25,z+h*.05+fh*.82),(.17,z+h*.05+fh*.94),(.05,z+h*.05+fh*1.08)],2,7)
            if i%2==0: q.box((o/2+.35)*s,-(o/2+.35)*c,z,ow*1.75,.9,h*.07,2,a); [q.box(g*ow*.68*c+(o/2+.35)*s,g*ow*.68*s-(o/2+.35)*c,z,.42,.9,h*.56,2,a) for g in(-1,1)]; q.box((o/2+.35)*s,-(o/2+.35)*c,z+h*.56,ow*2.0,1.1,h*.10,2,a,.7)
        q.box(0,0,z+h*.60,w+1.5,d+1.5,h*.07,2,0,.97); q.box(0,0,z+h*.67,w+.5,d+.5,h*.05,2)
        for i in range(4):     # parapet of little shrines
            a=i*pi/2; c,s=cos(a),sin(a); L,o=((w,d) if i%2==0 else (d,w)); m=max(3,int(L/2.7))|1
            for j in range(m):
                e=(j-(m-1)/2)/((m-1)/2)*.455*L; ww=L/m*(.62 if j!=m//2 else .82); y=o/2+.02; q.box(e*c+y*s,e*s-y*c,z+h*.72,ww,1.05,h*.16,2,a)
                if j in(0,m-1): q.lathe(e*c+y*s,e*s-y*c,[(ww*.56,z+h*.88),(ww*.62,z+h*.94),(ww*.46,z+h*1.04),(ww*.14,z+h*1.12),(.03,z+h*1.24)],2,8)
                else:
                    n0=len(q.v); V=[];r_=min(.62,h*.17)
                    for sx in(-1,1):
                        for g in range(7): b=pi*g/6; V.append((e*c+(y+cos(b)*r_)*s+sx*ww*.55*c,e*s-(y+cos(b)*r_)*c+sx*ww*.55*s,z+h*.88+sin(b)*r_*1.15))
                    q.add(V,[(g,g+1,g+8,g+7) for g in range(6)]+[tuple(range(7)),tuple(range(13,6,-1))],2)
        z+=h
    # barrel crown with horned ends and a row of finials
    w,d=W*.93*.44*1.02,D*.90*.50*1.0; h=H-z; q=P('crown',h*3+4,t+.55+tiers*.135+.05,1.05); q.box(0,0,z,w*.94,d*.80,h*.30,2); 
    for sx in(-1,1): 
        for g in(-.3,0,.3): q.box(sx*0+w*g,-d*.40*1,z,.4,.4,h*.30,2); q.box(w*g,d*.40,z,.4,.4,h*.30,2)
    q.box(0,0,z+h*.30,w*1.08,d*1.02,h*.06,2,0,.95); V=[]; st=18; rr=[(-.56,.92),(-.50,.96),(-.46,.90),(.46,.90),(.50,.96),(.56,.92)]
    for e,k in rr:
        for g in range(st+1): b=-.25+(pi+.5)*g/st; V.append((w*e,cos(b)*d*.52*k,z+h*.44+(sin(b))*h*.52*k))
    n1=st+1; q.add(V,[(i*n1+g,i*n1+g+1,(i+1)*n1+g+1,(i+1)*n1+g) for i in range(len(rr)-1) for g in range(st)]+[tuple(range(n1)),tuple(range(len(rr)*n1-1,(len(rr)-1)*n1-1,-1))],2)
    for sx in(-1,1):
        x=sx*w*.575; q.add([(x+sx*.12*0,cos(b)*d*.30,z+h*.50+sin(b)*h*.30) for b in np.linspace(0,2*pi,14)[:-1]],[tuple(range(13))[::-sx]],1); q.lathe(x*.97,0,[(.30,z+h*.92),(.42,z+h*1.05),(.22,z+h*1.18),(.05,z+h*1.36)],2,8)
    for k in range(5 if W>20 else 3):
        x=(k-(2 if W>20 else 1))*w*.19; q.lathe(x,0,[(.18,z+h*.93),(.42,z+h*1.02),(.36,z+h*1.12),(.10,z+h*1.17),(.17,z+h*1.24),(.02,z+h*1.48)],4,10)
def hampi(t0):
    O=[]; rot=radians(0)
    gopuram(O,'east',0,0,35,23,9,11.5,53,t0,rot); gopuram(O,'inner',2,58,17,12,3,6.5,20,t0+1.25,0); gopuram(O,'north',-44,72,17,12,5,6.5,29,t0+1.45,pi/2)
    def P(n,drop,t,d=1.05): q=Piece('hp_'+n,drop,t0+t,d); O.append(q); return q
    def wall(q,x0,y0,x1,y1,h=6.2):
        L=math.hypot(x1-x0,y1-y0); r=math.atan2(y1-y0,x1-x0); q.box((x0+x1)/2,(y0+y1)/2,-1,L,1.5,h+1,0,r); q.box((x0+x1)/2,(y0+y1)/2,h,L,2.1,.4,0,r); n=int(L/2.2)
        for i in range(n): k=(i+.5)/n; q.box(x0+(x1-x0)*k,y0+(y1-y0)*k,h+.4,1.0,1.0,1.0,0,r,.5)
    for i,(a,b,c,d) in enumerate(((-17.5,0,-46,0),(17.5,0,46,0),(-46,0,-46,62),(46,0,46,100),(-46,82,-46,100),(-46,100,46,100),(-46,46,-7,46),(12,46,46,46))): q=P(f'wall{i}',10,.55+i*.09); wall(q,a,b,c,d,6.2)
    def colon(nm,x,y,L,D,r,t,h=4.2):
        q=P(nm,8,t); c,s=cos(r),sin(r); n=int(L/3.1)
        for i in range(n+1):
            for j in range(int(D/3)+1): e=(i/n-.5)*L; o=(j/max(1,int(D/3))-.5)*D; q.box(x+e*c-o*s,y+e*s+o*c,-1,.62,.62,h+1,0,r); q.box(x+e*c-o*s,y+e*s+o*c,h-.5,1.3,.9,.5,0,r)
        q.box(x,y,-1,L+1.4,D+1.4,1.6,0,r); q.box(x,y,h,L+1.6,D+1.6,.5,0,r); q.box(x,y,h+.5,L+2.6,D+2.6,.28,0,r,.98); q.box(x,y,h+.78,L+1.2,D+1.2,.7,2,r)
    colon('c1',-40,23,38,6,pi/2,.8); colon('c2',40,23,38,6,pi/2,.9); colon('c3',28,37,26,8,0,1.0); colon('c4',-27,38,24,8,0,1.05); colon('hall',2,80,24,18,0,1.35,5.5); colon('baz1',-23,-36,44,5,pi/2,.35,3.6); colon('baz2',23,-36,44,5,pi/2,.45,3.6)
    q=P('sanctum',22,1.6); q.box(2,93,-1,11,9,9,0); z=8; w=9
    for k in range(4): q.box(2,93,z,w,w*.85,1.7,2); q.box(2,93,z+1.7,w*1.1,w*.94,.4,2,0,.95); z+=2.1; w*=.78
    q.lathe(2,93,[(w*.5,z),(w*.62,z+.8),(w*.5,z+2.2),(w*.2,z+3),(.3,z+3.4),(.05,z+5)],4,12); return O
# ============ 4. Gol Gumbaz: 47.5 m cube, seven-storey corner towers, one great dome ============
def gumbaz(t0):
    O=[]
    def P(n,drop,t,d=1.1): q=Piece('gg_'+n,drop,t0+t,d); O.append(q); return q
    W=47.5; H=33.5; z0=3.2; q=P('plinth',9,0,1.2); q.box(0,0,-1,W+38,W+38,1.9,0); q.box(0,0,.9,W+24,W+24,2.3,0,0,.992); q.box(0,0,3.05,W+24.4,W+24.4,.22,2)
    for k in range(9): q.box(0,-(W+24)/2-3.6+k*.42,-.6,16,.9+(9-k)*.0+1.0,.95+k*.36,2)
    q=P('cube',H+9,.35,1.7)
    hs=[arch(W/2,.3,15.5,23.5,10,1.12),arch(W*.165,3,6.2,17.5,8),arch(W*.835,3,6.2,17.5,8)]; four(q,0,0,z0,W,W,H,hs,hs,1.5,0,2)
    for i in range(4):
        a=i*pi/2; c,s=cos(a),sin(a); o=W/2-1.35; u=(c,s,0); f=lambda e,dp:(e*c+(W/2-dp)*s,e*s-(W/2-dp)*c)
        org=(-7.0*c+(W/2-1.2)*s,-7.0*s-(W/2-1.2)*c,z0+.3); q.panel(org,u,14.0,17.5,[arch(7.0,0,3.6,6.4,6),rect(2.6,1.2,1.9,3.4),rect(11.4,1.2,1.9,3.4),rect(2.6,6.2,1.9,3.0),rect(11.4,6.2,1.9,3.0),arch(7,8.2,3.2,4.4,6),rect(2.6,10.8,1.9,2.8),rect(11.4,10.8,1.9,2.8)],1.1,0,1)
        for e in(-W*.335,W*.335):
            x,y=f(e,1.2); q.box(x,y,z0+3.2,3.0,.5,4.6,1,a); x,y=f(e,1.1); q.box(x,y,z0+8.6,4.4,.7,.5,0,a)
        for e in(-W*.215,W*.215,-W*.455,W*.455): x,y=f(e,-.12); q.box(x,y,z0,.9,.5,H-3.2,2,a)
        x,y=f(0,-.1); q.box(x,y,z0+25.4,W*.9,.5,.5,2,a); 
        for e in(-W*.335,W*.335):    # round medallions above the side arches
            x,y=f(e,-.12); V=[(x+cos(b)*1.35*c,y+cos(b)*1.35*s,z0+23+sin(b)*1.35) for b in np.linspace(0,2*pi,17)[:-1]]; q.add(V,[tuple(range(16))],2)
        # the deep bracketed cornice
        for k in range(44): x,y=f((k-21.5)*1.06,-1.5); q.box(x,y,z0+H-3.6,.42,3.0,2.5,0,a,1,1.0); 
    q.box(0,0,z0+H-1.2,W+7.4,W+7.4,.55,0); q.box(0,0,z0+H-.65,W+8.4,W+8.4,.35,2,0,.985); q.box(0,0,z0+H-.4,W-1,W-1,.5,0)
    q=P('parapet',16,1.35,1.0); z=z0+H-.3
    for i in range(4):
        a=i*pi/2; c,s=cos(a),sin(a); u=(c,s,0); org=(-W/2*c+(W/2+.3)*s,-W/2*s-(W/2+.3)*c,z); q.panel(org,u,W,4.6,[arch((k+.5)*W/17,.5,1.75,3.1,5) for k in range(17)],.9,0,1); q.box((W/2-.4)*s,-(W/2-.4)*c,z,W,1.3,4.6,0,a)
        for k in range(18): e=(k/17-.5)*W*.97; x,y=e*c+W/2*s,e*s-W/2*c; q.box(x,y,z+4.6,1.0,1.0,.7,2,a); q.lathe(x,y,[(.42,z+5.3),(.62,z+5.8),(.42,z+6.4),(.08,z+7.1)],2,8)
        q.box(W/2*s,-W/2*c,z+4.4,W+.9,1.5,.35,2,a)
    for i,(sx,sy) in enumerate(((-1,-1),(1,-1),(1,1),(-1,1))):
        cx,cy=sx*(W/2+1.2),sy*(W/2+1.2); r=5.3; z=z0; q=P(f'tw{i}_0',9,.5+i*.09,1.0); q.lathe(cx,cy,[(r*1.12,-1),(r*1.12,z0+.8),(r,z0+1.0)],0,8,pi/8); fh=5.05
        for k in range(7):
            q=P(f'tw{i}_{k+1}',fh*1.7+3,.62+i*.09+k*.14,.9); rr=r*(1-.022*k); zz=z0+k*fh+.6; f8=rr*cos(pi/8)
            for j in range(8):
                a=j*pi/4; c,s=cos(a),sin(a); L=2*rr*sin(pi/8); q.panel((cx-L/2*c+f8*s,cy-L/2*s-f8*c,zz),(c,s,0),L,fh-.9,[arch(L/2,.5,L*.52,fh*.66,5)],.8,2,1); q.box(cx+(f8+.05)*s,cy-(f8+.05)*c,zz+.05,L*.98,.5,.4,0,a)
            q.lathe(cx,cy,[(rr*.99,zz+fh-.92),(rr*1.27,zz+fh-.62),(rr*1.29,zz+fh-.45),(rr*.98,zz+fh-.3)],0,8,pi/8)
        zz=z0+7*fh+.5; q=P(f'tw{i}_dome',15,1.75+i*.09,1.0); q.lathe(cx,cy,[(r*.80,zz-.5),(r*.80,zz+1.2),(r*.95,zz+1.5),(r*.93,zz+1.9)],0,16,0); q.lathe(cx,cy,[(r*.80,zz+1.7),(r*.93,zz+3.0),(r*.96,zz+4.4),(r*.86,zz+6.2),(r*.62,zz+7.8),(r*.28,zz+9.0),(r*.05,zz+9.6)],3,24); q.lathe(cx,cy,[(.35,zz+9.3),(.55,zz+10),(.2,zz+10.6),(.05,zz+12)],4,8)
    q=P('drum',30,1.55,1.2); z=z0+H-.2; Rr=22.0; q.lathe(0,0,[(Rr*1.0,z),(Rr*1.0,z+5.4)],0,72)
    for k in range(40):       # ring of petals the dome sits in
        a=2*pi*k/40; r=Rr*1.015; V=[]
        for g,(w,dz,dr) in enumerate(((1.45,0,0),(1.75,1.7,.75),(1.35,3.4,1.15),(.05,5.0,.75))): V+=[((r+dr)*cos(a)-w*sin(a)*sg,(r+dr)*sin(a)+w*cos(a)*sg,z+4.0+dz) for sg in(-1,1)]
        q.add(V,[(0,1,3,2),(2,3,5,4),(4,5,7,6)],2)
    q=P('dome',38,1.75,1.75); pr=[(Rr*cos(b),z+5.2+Rr*.98*sin(b)) for b in np.linspace(0,pi/2*.985,34)]; q.lathe(0,0,pr,3,110); q.lathe(0,0,[(1.6,z+5+Rr*.975),(1.9,z+5.9+Rr*.98),(1.2,z+7+Rr*.98),(.35,z+7.6+Rr*.98),(.7,z+8.4+Rr*.98),(.1,z+10.4+Rr*.98)],4,16)
    # gate house on the garden path
    q=P('gate',17,.45,1.2); gy=-66; q.box(0,gy,-1,34,13,1.8,0); hs=[arch(16,.1,5,8.2,8),arch(6,.1,4,6.6,7),arch(26,.1,4,6.6,7)]; four(q,0,gy,.8,32,11,10.4,hs,[arch(5.5,.1,4,6.6,7)],3.0,0,1); q.box(0,gy,11.2,34.4,13.4,.5,2); 
    for k in range(20): 
        for sy in(-1,1): q.box((k-9.5)*1.62,gy+sy*5.6,11.7,.9,.5,1.1,0,0,.6)
    for sx in(-1,1): 
        for sy in(-1,1): q.lathe(sx*16,gy+sy*5.5,[(.9,0),(.8,14),(1.1,14.2),(.9,14.6),(1.0,15.4),(.5,16.6),(.05,17.6)],2,10)
    return O
