"""Extra board items for illustrated reels: photo prints with a drawn picture, cut-out objects with a soft shadow,
small kraft role cards, and common drawing helpers. No brands, no sizes, no numbers."""
from qd_kit import *
from engine import ease_out_back, ease_in_out, clamp

BLUE = (46, 104, 168)
COND = (84, 84, 90)
OUT = (44, 38, 36)             # outline ink
CREAMW = (238, 228, 208)       # painted wall
SKY = (186, 212, 228)
CONC = (164, 160, 154)
REDX = (196, 34, 28)


def R(l, t, w, h):
    return skia.Rect.MakeXYWH(l, t, w, h)


def grad(y0, y1, c0, c1, a=1.0, horiz=False):
    p = skia.Paint(AntiAlias=True)
    k = lambda q: skia.Color(int(q[0]), int(q[1]), int(q[2]), int(255 * clamp(a)))
    pts = [skia.Point(y0, 0), skia.Point(y1, 0)] if horiz else [skia.Point(0, y0), skia.Point(0, y1)]
    p.setShader(skia.GradientShader.MakeLinear(pts, [k(c0), k(c1)]))
    return p


def box(c, r, rgb, a, rad=0, sw=7, line=OUT):
    c.drawRoundRect(r, rad, rad, paint(rgb, a))
    if sw:
        c.drawRoundRect(r, rad, rad, paint(line, a, stroke=sw))


def poly(c, pts, rgb, a, sw=7, close=True, line=OUT):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    if close:
        p.close()
    if rgb is not None:
        c.drawPath(p, paint(rgb, a))
    if sw:
        c.drawPath(p, paint(line, a, stroke=sw))


def pipe(c, pts, rgb, wd, a, u=1.0, edge=(20, 20, 24), cap=False):
    """A pipe or wire along pts, drawn on by fraction u (dark edge + body + light stripe)."""
    if u <= 0:
        return
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    seg = partial_path(p, u)
    for (col, w, al) in ((edge, wd + 10, 1), (rgb, wd, 1), ((255, 255, 255), wd * 0.18, 0.35)):
        pp = paint(col, a * al, stroke=w)
        if not cap:
            pp.setStrokeCap(skia.Paint.kButt_Cap)
        c.drawPath(seg, pp)


def dashed(c, r, rgb, a, sw=12, rad=0, on=46, off=28):
    pp = paint(rgb, a, stroke=sw); pp.setPathEffect(skia.DashPathEffect.Make([on, off], 0))
    c.drawRoundRect(r, rad, rad, pp)


def bricks(c, r, a, bw=150, bh=62, rgb=(178, 112, 84), mort=(206, 192, 172), seed=3):
    """Brick courses filling rect r."""
    c.save(); c.clipRect(r)
    c.drawRect(r, paint(mort, a))
    rng = np.random.default_rng(seed)
    y = r.top(); k = 0
    while y < r.bottom():
        x = r.left() - (0 if k % 2 else bw / 2)
        while x < r.right():
            d = rng.uniform(0.86, 1.08)
            c.drawRect(R(x + 5, y + 5, bw - 10, bh - 10), paint(tuple(min(255, q * d) for q in rgb), a))
            x += bw
        y += bh; k += 1
    c.restore()


def hatch(c, r, a, rgb=(120, 116, 110), step=46, sw=5):
    c.save(); c.clipRect(r)
    x = r.left() - r.height()
    while x < r.right():
        c.drawLine(x, r.bottom(), x + r.height(), r.top(), paint(rgb, a, stroke=sw)); x += step
    c.restore()


def cross(c, s, u, a=1.0, rgb=REDX, wd=34):
    if u <= 0:
        return
    u1, u2 = clamp(u * 2), clamp(u * 2 - 1)
    pp = paint(rgb, a, stroke=wd)
    c.drawLine(-s, -s, -s + 2 * s * u1, -s + 2 * s * u1, pp)
    if u2 > 0:
        c.drawLine(s, -s, s - 2 * s * u2, -s + 2 * s * u2, pp)


def drop(c, x, y, s, a, rgb=BLUE):
    p = skia.Path(); p.moveTo(x, y - 1.5 * s); p.cubicTo(x + 0.3 * s, y - 0.8 * s, x + s, y - 0.2 * s, x + s, y + 0.3 * s)
    p.cubicTo(x + s, y + 1.1 * s, x - s, y + 1.1 * s, x - s, y + 0.3 * s); p.cubicTo(x - s, y - 0.2 * s, x - 0.3 * s, y - 0.8 * s, x, y - 1.5 * s)
    c.drawPath(p, paint(rgb, a)); c.drawCircle(x - 0.35 * s, y + 0.3 * s, 0.2 * s, paint((255, 255, 255), 0.7 * a))


def socket(c, x, y, s, a, live=None):
    """Indian 3-pin socket with a switch, front view, on a white plate (about 2s x 1.3s)."""
    box(c, R(x - s, y - 0.65 * s, 2 * s, 1.3 * s), (246, 244, 238), a, 0.14 * s, 0.05 * s)
    k = (52, 48, 48)
    c.drawCircle(x - 0.4 * s, y - 0.26 * s, 0.13 * s, paint(k, a))
    c.drawCircle(x - 0.62 * s, y + 0.2 * s, 0.1 * s, paint(k, a)); c.drawCircle(x - 0.18 * s, y + 0.2 * s, 0.1 * s, paint(k, a))
    box(c, R(x + 0.28 * s, y - 0.38 * s, 0.44 * s, 0.76 * s), (226, 222, 212), a, 0.06 * s, 0.04 * s)
    c.drawLine(x + 0.3 * s, y, x + 0.7 * s, y, paint(k, 0.5 * a, stroke=0.03 * s))
    if live is not None:
        c.drawCircle(x + 0.5 * s, y - 0.2 * s, 0.07 * s, paint((214, 40, 30) if live else (120, 112, 104), a))


def ac_indoor(c, a, W=1000, H=310):
    """Indoor split unit, front view, centred on the origin."""
    r = R(-W / 2, -H / 2, W, H)
    c.drawRoundRect(r, 60, 60, grad(-H / 2, H / 2, (255, 255, 255), (214, 218, 222), a))
    c.drawRoundRect(r, 60, 60, paint(OUT, a, stroke=10))
    c.drawLine(-W / 2 + 12, H * 0.12, W / 2 - 12, H * 0.12, paint((150, 154, 160), a, stroke=6))
    box(c, R(-W / 2 + 70, H * 0.27, W - 140, H * 0.13), (58, 62, 68), a, 16, 6)
    c.drawLine(-W / 2 + 90, H * 0.335, W / 2 - 90, H * 0.335, paint((170, 176, 184), a, stroke=8))
    c.drawCircle(W / 2 - 110, -H * 0.02, 11, paint((40, 170, 90), a)); c.drawCircle(W / 2 - 150, -H * 0.02, 9, paint((150, 154, 160), a))
    c.drawRoundRect(R(-W / 2 + 60, -H / 2 + 26, W - 120, 22), 11, 11, paint((255, 255, 255), 0.9 * a))


class Print(Sheet):
    """A printed picture with a white border. art(c, res, t, a, r) draws inside r (origin = picture centre)."""

    def __init__(self, x, y, w, h, rot, t_in, art, note=None, z=None, border=60, snd="pop"):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=False)
        self.art, self.note, self.border, self.snd = art, note, border, snd

    def cues(self):
        return [(self.snd, self.t_in, 0.8, {})] if self.t_in >= 0 else []

    def contents(self, c, res, t, a):
        b = self.border; nh = 190 if self.note else 0
        w, h = self.w - 2 * b, self.h - 2 * b - nh
        c.save(); c.translate(0, -nh / 2)
        r = R(-w / 2, -h / 2, w, h)
        c.save(); c.clipRect(r); self.art(c, res, t, a, r); c.restore()
        c.drawRect(r, paint((0, 0, 0), 0.3 * a, stroke=5))
        c.restore()
        if self.note:
            draw_text(c, res, self.note, 0, self.h / 2 - 80, 120, "marker", (40, 36, 40), 0.92 * a, 0.01, "center")


class Cut(Item):
    """A cut-out object lying on the desk (soft shadow). mode: drop | slam (lands big at t_land) | right | left | up (slides in)."""
    z = 30

    def __init__(self, x, y, w, h, rot, t_in, art, mode="drop", t_land=None, z=None, scale=1.0, snd=("pop", 0.8)):
        super().__init__(t_in, None, z)
        self.x, self.y, self.w, self.h, self.rot, self.art, self.mode, self.t_land, self.k, self.snd = x, y, w, h, rot, art, mode, t_land, scale, snd

    def bounds(self, res):
        r = max(self.w, self.h) * self.k * 2.5 + 2600
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        if self.mode == "slam":
            return [("paper_slide", self.t_in, 0.7, {}), ("slam", self.t_land, 1.0, {})]
        return [(self.snd[0], self.t_in, self.snd[1], {})] if self.snd and self.t_in >= 0 else []

    def shakes(self):
        return [(self.t_land, 26, 0.4)] if self.mode == "slam" else []

    def draw(self, c, res, t):
        dx = dy = 0.0; lift = 0.0; s = 1.0
        if self.mode == "slam":
            u = ramp(t, self.t_in, self.t_land - self.t_in); e = u ** 2.2
            a = ramp(t, self.t_in, 0.12); s = 1.0 + 1.5 * (1 - e); lift = 1 - e; dy = -500 * (1 - e)
        elif self.mode == "drop":
            s, a, lift = drop_anim(t, self.t_in, 0.45)
        else:
            u = ease_out_cubic(ramp(t, self.t_in, 0.5)); a = min(1.0, 3 * u); d = 1700 * (1 - u)
            dx, dy = {"right": (d, 0), "left": (-d, 0), "up": (0, d)}[self.mode]
        if a <= 0:
            return
        c.save(); c.translate(self.x + dx, self.y + dy); c.rotate(self.rot + 3 * lift); c.scale(s * self.k, s * self.k)
        lp = skia.Paint(); lp.setAlphaf(a)
        o = 22 + 90 * lift
        lp.setImageFilter(skia.ImageFilters.DropShadow(o * 0.4, o, 20 + 40 * lift, 20 + 40 * lift, skia.Color(0, 0, 0, 150)))
        c.saveLayer(R(-self.w / 2 - 200, -self.h / 2 - 200, self.w + 400, self.h + 400), lp)
        self.art(c, res, t, 1.0)
        c.restore(); c.restore()


def glyph_plug(c, a, ink):
    box(c, R(-110, -60, 220, 170), (52, 36, 22), a, 40, 0)
    for x in (-55, 55):
        c.drawLine(x, -60, x, -170, paint(ink, a, stroke=30))
    p = skia.Path(); p.moveTo(0, 110); p.cubicTo(0, 210, 130, 160, 150, 260)
    c.drawPath(p, paint(ink, a, stroke=26))
    b = skia.Path(); b.moveTo(20, -30); b.lineTo(-40, 40); b.lineTo(-2, 40); b.lineTo(-20, 95); b.lineTo(42, 15); b.lineTo(4, 15); b.close()
    c.drawPath(b, paint((214, 182, 142), a))


def glyph_tap(c, a, ink):
    c.drawRect(R(-200, -120, 46, 170), paint(ink, a)); c.drawRect(R(-160, -75, 260, 80), paint(ink, a))
    c.drawArc(R(10, -75, 180, 180), -90, 90, False, paint(ink, a, stroke=1))
    p = skia.Path(); p.moveTo(90, -35); p.quadTo(150, -35, 150, 40); p.lineTo(150, 80)
    q = paint(ink, a, stroke=80); q.setStrokeCap(skia.Paint.kButt_Cap); c.drawPath(p, q)
    c.drawLine(-30, -75, -30, -150, paint(ink, a, stroke=34)); c.drawLine(-120, -165, 60, -165, paint(ink, a, stroke=40))
    drop(c, 150, 170, 38, a, BLUE)


class Role(Item):
    """Kraft card with a glyph above a role name; tick lands at t_tick."""
    z = 13

    def __init__(self, x, y, w, h, rot, t_in, l1, l2, glyph, t_tick=None, sub=None):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot, self.l1, self.l2, self.g, self.tt, self.sub = x, y, w, h, rot, l1, l2, glyph, t_tick, sub

    def cues(self):
        return [("pop", self.t_in, 0.8, {})] + ([("tick", self.tt, 0.9, {})] if self.tt else [])

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        r = R(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(16, 30 + 60 * lift), paint((0, 0, 0), 0.5 * a, blur=24))
        paper_fill(c, res, r, a); c.drawRect(r, paint((190, 148, 98), 0.66 * a)); c.drawRect(r, paint((110, 82, 52), 0.8 * a, stroke=6))
        draw_pin(c, 0, -H / 2 + 60, r=36, rgb=(40, 80, 140), a=a)
        c.save(); c.translate(0, -H * 0.13); self.g(c, a, (52, 36, 22)); c.restore()
        draw_text(c, res, self.l1, 0, H / 2 - 200, 100, "cond", (52, 36, 22), 0.92 * a, 0.06, "center")
        draw_text(c, res, self.l2, 0, H / 2 - 70, 140, "cond", (52, 36, 22), 0.95 * a, 0.05, "center")
        if self.tt:
            u = ease_out_cubic(ramp(t, self.tt, 0.28))
            if u > 0:
                q = 170; p = skia.Path(); p.moveTo(-0.5 * q, 0); p.lineTo(-0.12 * q, 0.4 * q); p.quadTo(0.1 * q, -0.1 * q, 0.6 * q, -0.5 * q)
                c.save(); c.translate(W / 2 - 150, -H / 2 + 170); c.drawPath(partial_path(p, u), paint(GREEN, 0.95 * a, stroke=34)); c.restore()
        c.restore()


def save_card(film, shot, doc, ys, lines, t6, tsave):
    film.add(Sticky(0, ys, 1700, -2, t6 - 0.35, lines))
    film.add(Bookmark(690, ys - 900, 180, 470, tsave + 0.05))


# ------------------------------------------------------------- floor plan (schematic, no sizes)
PW = (58, 52, 50)
ROOMS = {"BEDROOM 1": (-645, -50), "BEDROOM 2": (640, -50), "BATH": (-10, -130), "HALL": (-300, 505), "KITCHEN": (612, 505)}


def plan_art(c, res, a, labels=True):
    """Two-bedroom sample plan, about 1800 x 1240 units, centred on the origin. Doors have swings, windows are blue."""
    c.drawRect(R(-900, -620, 1800, 1240), paint((250, 247, 240), a))
    th = 44
    def wall(x0, y0, x1, y1):
        c.drawRect(skia.Rect.MakeLTRB(min(x0, x1) - th / 2, min(y0, y1) - th / 2, max(x0, x1) + th / 2, max(y0, y1) + th / 2), paint(PW, a))
    X0, X1, Y0, Y1, M = -878, 878, -598, 598, 60
    # furniture first (light grey line work)
    fu = paint((150, 142, 132), a, stroke=7); ff = paint((228, 220, 206), a)
    def f(r, rad=14):
        c.drawRoundRect(r, rad, rad, ff); c.drawRoundRect(r, rad, rad, fu)
    f(R(-660, -500, 430, 330)); f(R(-320, -480, 80, 130)); f(R(-320, -320, 80, 130))        # bed 1, head at the bath wall
    f(R(220, -500, 430, 330)); f(R(230, -480, 80, 130)); f(R(230, -320, 80, 130))           # bed 2
    f(R(-150, -560, 110, 150), 40); f(R(30, -560, 120, 90), 20)                              # wc, basin
    f(R(-840, 160, 130, 380), 30); f(R(-560, 280, 240, 150))                                 # sofa, table
    f(R(790, 100, 66, 470), 6); c.drawCircle(823, 250, 22, fu); c.drawCircle(823, 320, 22, fu)   # kitchen counter + hob
    wall(X0, Y0, X1, Y0); wall(X0, Y1, X1, Y1); wall(X0, Y0, X0, Y1); wall(X1, Y0, X1, Y1)
    wall(X0, M, X1, M); wall(-200, Y0, -200, M); wall(180, Y0, 180, M); wall(440, M, 440, Y1)
    bg = paint((250, 247, 240), a)
    def door_h(x, y, w, up, hinge=1):       # opening in a horizontal wall; leaf swings up or down
        c.drawRect(R(x, y - th / 2 - 2, w, th + 4), bg)
        hx = x if hinge > 0 else x + w; s = -1 if up else 1
        c.drawLine(hx, y, hx, y + s * w, paint(PW, a, stroke=9))
        p = skia.Path(); p.moveTo(hx, y + s * w); p.quadTo(hx + hinge * w * 0.92, y + s * w * 0.92, hx + hinge * w, y)
        c.drawPath(p, paint((150, 142, 132), a, stroke=5))
    door_h(-420, M, 150, True, 1); door_h(-150, M, 120, True, 1); door_h(230, M, 150, True, -1); door_h(-120, Y1, 170, True, 1)
    c.drawRect(R(440 - th / 2 - 2, 240, th + 4, 170), bg)                                    # open passage to the kitchen
    def win(x, y, w, h):
        c.drawRect(R(x, y, w, h), paint((206, 226, 240), a)); c.drawRect(R(x, y, w, h), paint(BLUE, a, stroke=6))
        if w > h: c.drawLine(x, y + h / 2, x + w, y + h / 2, paint(BLUE, a, stroke=5))
        else: c.drawLine(x + w / 2, y, x + w / 2, y + h, paint(BLUE, a, stroke=5))
    win(-640, Y0 - 22, 280, 44); win(360, Y0 - 22, 280, 44); win(-60, Y0 - 22, 100, 44)
    win(X0 - 22, 240, 44, 220); win(560, Y1 - 22, 220, 44)
    if labels:
        for n, (x, y) in ROOMS.items():
            draw_text(c, res, n, x, y, {"BATH": 46, "KITCHEN": 50}.get(n, 60), "label", (70, 62, 54), a, 0.05, "center")
