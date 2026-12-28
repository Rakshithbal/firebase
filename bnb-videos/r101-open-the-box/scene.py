"""R101 · Finish Line · "Bathroom fittings: check before they are fixed". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after). One slam: the fittings box bursts open on "open".
Illustrated objects only: no brands, no model names, no prices, no warranty periods."""
import math
from board_bits import *

CARD = (206, 164, 112)
CARD2 = (182, 140, 92)
CHR = (188, 198, 208)


def chrome(c, pts, wd, a, curve=False):
    """A chrome tube along pts (or a quad curve through three points): dark edge, body, bright and dark reflections."""
    p = skia.Path(); p.moveTo(*pts[0])
    if curve:
        for i in range(1, len(pts) - 1, 2): p.quadTo(*pts[i], *pts[i + 1])
    else:
        for q in pts[1:]: p.lineTo(*q)
    for col, w, dx in ((OUT, wd + 20, 0), (CHR, wd, 0), ((120, 132, 146), wd * 0.24, wd * 0.26), ((252, 253, 255), wd * 0.2, -wd * 0.2)):
        q = paint(col, a, stroke=w); q.setStrokeCap(skia.Paint.kButt_Cap)
        if dx:
            c.save(); c.translate(dx * 0.6, dx * 0.6); c.drawPath(p, q); c.restore()
        else:
            c.drawPath(p, q)


def cbox(c, l, t_, w, h, a, rad=18):
    """Chrome block, shaded left to right."""
    r = R(l, t_, w, h); sh = skia.Paint(AntiAlias=True)
    k = [skia.Color(*q, int(255 * a)) for q in ((132, 144, 158), (250, 252, 255), (196, 206, 216), (120, 132, 146), (206, 214, 222))]
    sh.setShader(skia.GradientShader.MakeLinear([skia.Point(l, 0), skia.Point(l + w, 0)], k, [0, 0.25, 0.55, 0.85, 1]))
    c.drawRoundRect(r, rad, rad, sh); c.drawRoundRect(r, rad, rad, paint(OUT, a, stroke=9))


def tap(c, a):
    """Single-lever basin tap, side view, about 760 x 800, centred."""
    c.save(); c.translate(-150, 0)
    chrome(c, [(0, -90), (260, -190), (420, -60), (450, -20), (452, 60)], 104, a, True)
    cbox(c, 392, 40, 122, 62, a, 12)
    cbox(c, -95, -190, 190, 520, a, 40); cbox(c, -150, 316, 300, 56, a, 20)
    cbox(c, -84, -268, 168, 92, a, 34)
    p = skia.Path(); p.moveTo(-30, -262); p.lineTo(40, -262); p.lineTo(330, -388); p.quadTo(352, -420, 300, -424); p.lineTo(-10, -320); p.close()
    c.drawPath(p, grad(-420, -260, (250, 252, 255), (150, 162, 176), a)); c.drawPath(p, paint(OUT, a, stroke=9))
    c.restore()


def shower(c, a):
    """Hand shower, face up, about 480 x 1000."""
    c.save(); c.translate(0, -250)
    cbox(c, -46, 180, 92, 560, a, 40); cbox(c, -34, 720, 68, 66, a, 8)
    c.drawCircle(0, 0, 232, grad(-232, 232, (250, 252, 255), (140, 152, 166), a)); c.drawCircle(0, 0, 232, paint(OUT, a, stroke=10))
    c.drawCircle(0, 0, 182, paint((226, 230, 234), a)); c.drawCircle(0, 0, 182, paint((110, 120, 132), a, stroke=6))
    for rr, n in ((40, 6), (92, 12), (144, 18)):
        for i in range(n):
            th = 2 * math.pi * i / n; c.drawCircle(rr * math.cos(th), rr * math.sin(th), 12, paint((84, 92, 104), a))
    c.restore()


def hose(c, a, cx, cy, rr):
    for k in range(3):
        q = rr - k * 46; c.drawOval(R(cx - q, cy - q * 0.8, 2 * q, 1.6 * q), paint(OUT, a, stroke=36)); c.drawOval(R(cx - q, cy - q * 0.8, 2 * q, 1.6 * q), paint(CHR, a, stroke=24))
        d = paint((110, 120, 132), a, stroke=24); d.setStrokeCap(skia.Paint.kButt_Cap); d.setPathEffect(skia.DashPathEffect.Make([5, 13], 0)); c.drawOval(R(cx - q, cy - q * 0.8, 2 * q, 1.6 * q), d)


class FittingsBox(Item):
    """Cardboard box seen from above; the flaps swing out and it bursts open at t_open (the slam)."""
    z = 12

    def __init__(self, x, y, w, h, rot, t_open):
        super().__init__(-1)
        self.x, self.y, self.w, self.h, self.rot, self.to = x, y, w, h, rot, t_open

    def cues(self):
        return [("paper_slide", self.to - 0.55, 0.8, {}), ("slam", self.to, 1.0, {})]

    def shakes(self):
        return [(self.to, 26, 0.4)]

    def draw(self, c, res, t):
        W, H = self.w, self.h; a = 1.0
        f = ease_out_cubic(ramp(t, self.to - 0.1, 0.32)); wig = 9 * math.sin(t * 60) * ramp(t, self.to - 0.55, 0.3) * (1 - ramp(t, self.to - 0.1, 0.1))
        c.save(); c.translate(self.x + wig, self.y); c.rotate(self.rot)
        r = R(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(30, 70), paint((0, 0, 0), 0.6, blur=50))
        def side(sx, fl):                                 # small end flaps
            x0 = sx * W / 2; d = W * 0.27 * math.cos(math.pi * fl); d = d if d > 0 else d * 0.52
            sk = 60 * math.sin(math.pi * fl * 0.5)
            poly(c, [(x0, -H / 2), (x0 - sx * d, -H / 2 + 30 - (sk if d < 0 else 0)), (x0 - sx * d, H / 2 - 30 + (sk if d < 0 else 0)), (x0, H / 2)], CARD2 if d < 0 else CARD, a, 8)
        def lid(sy, fl):
            y0 = sy * H / 2; d = (H / 2) * math.cos(math.pi * fl); d = d if d > 0 else d * 0.5
            sk = 90 if d < 0 else 0; lift = 60 * math.sin(math.pi * fl)
            pts = [(-W / 2, y0), (-W / 2 - sk - lift, y0 - sy * d), (W / 2 + sk + lift, y0 - sy * d), (W / 2, y0)]
            poly(c, pts, CARD2 if d < 0 else CARD, a, 9)
            if d < 0:
                c.drawLine(-W / 2 - sk + 60, y0 - sy * d * 0.8, W / 2 + sk - 60, y0 - sy * d * 0.8, paint((150, 112, 70), 0.6, stroke=6))
        if f <= 0:
            c.drawRect(r, paint(CARD)); c.drawRect(r, paint(OUT, a, stroke=10))
            c.drawLine(-W / 2, 0, W / 2, 0, paint((120, 88, 54), 1, stroke=9))
            c.drawRect(R(-W / 2, -85, W, 170), paint((226, 206, 164), 0.92)); c.drawRect(R(-W / 2, -85, W, 170), paint((166, 134, 88), 1, stroke=5)); c.drawLine(-W / 2, 0, W / 2, 0, paint((186, 156, 110), 1, stroke=6))
            ink = (84, 58, 34)
            c.save(); c.translate(-W * 0.29, -H * 0.28); c.scale(1.5, 1.5); glyph_tap(c, a, ink); c.restore()
            draw_text(c, res, "BATH FITTINGS", W * 0.13, -H * 0.24, 230, "cond", ink, 0.95, 0.06, "center")
            draw_text(c, res, "TAPS  ·  SHOWERS", W * 0.13, -H * 0.15, 110, "mono", ink, 0.9, 0.02, "center")
            for k in (0, 1):                               # this-side-up arrows
                x = -W * 0.36 + k * 200; y = H * 0.3
                c.drawLine(x, y + 150, x, y - 100, paint(ink, 0.95, stroke=40)); poly(c, [(x - 80, y - 80), (x, y - 190), (x + 80, y - 80)], ink, 0.95, 0)
            c.drawLine(-W * 0.36 - 100, H * 0.3 + 200, -W * 0.36 + 300, H * 0.3 + 200, paint(ink, 0.95, stroke=24))
            b = R(W * 0.06, H * 0.17, W * 0.36, H * 0.24); c.drawRect(b, paint((244, 238, 224), 1)); c.drawRect(b, paint(ink, 0.9, stroke=7))
            draw_text(c, res, "HANDLE WITH", b.centerX(), b.top() + 150, 110, "cond", ink, 0.95, 0.05, "center"); draw_text(c, res, "CARE", b.centerX(), b.top() + 300, 150, "cond", (176, 40, 30), 0.95, 0.1, "center")
        else:
            c.drawRect(r, paint((120, 86, 52))); inn = R(-W / 2 + 60, -H / 2 + 60, W - 120, H - 120); c.drawRect(inn, paint((232, 224, 208)))
            rng = np.random.default_rng(8)                 # crumpled tissue
            c.save(); c.clipRect(inn)
            for _ in range(46):
                x, y = rng.uniform(-W / 2, W / 2), rng.uniform(-H / 2, H / 2); s = rng.uniform(120, 340); th = rng.uniform(0, 6.3)
                poly(c, [(x, y), (x + s * math.cos(th), y + s * math.sin(th)), (x + s * math.cos(th + 0.8), y + s * math.sin(th + 0.8))], (250, 246, 238) if rng.uniform() > .5 else (212, 202, 184), 0.55, 0)
            k = 0.92 + 0.08 * ease_out_back(ramp(t, self.to, 0.35))
            hose(c, a, 140, 300, 330)
            for fx, x, y, s, rt in ((tap, -W * 0.25, -20, 1.42 * k, -8), (shower, W * 0.29, 10, 1.22 * k, 14)):
                c.save(); c.translate(x, y); c.rotate(rt); c.scale(s, s)
                lp = skia.Paint(); lp.setImageFilter(skia.ImageFilters.DropShadow(14, 30, 18, 18, skia.Color(0, 0, 0, 130))); c.saveLayer(R(-600, -700, 1200, 1500), lp); fx(c, a); c.restore(); c.restore()
            c.restore(); c.drawRect(inn, paint((70, 48, 28), 1, stroke=10)); c.drawRect(r, paint(OUT, 1, stroke=10))
            for s in (-1, 1): side(s, f)
            for s in (-1, 1): lid(s, f)
        c.restore()


def tap_photo(kind):
    def art(c, res, t, a, r):
        if kind == 0:
            c.drawRect(r, grad(r.top(), r.bottom(), (214, 228, 234), (186, 204, 214), a)); c.drawOval(R(-330, r.bottom() - 175, 640, 90), paint((120, 140, 152), 0.5 * a, blur=16))
        else:
            c.drawRect(r, paint(CARD, a)); rng = np.random.default_rng(4)
            for _ in range(26):
                x, y = rng.uniform(r.left(), r.right()), rng.uniform(r.top(), r.bottom()); s = rng.uniform(150, 380); th = rng.uniform(0, 6.3)
                poly(c, [(x, y), (x + s * math.cos(th), y + s * math.sin(th)), (x + s * math.cos(th + 0.9), y + s * math.sin(th + 0.9))], (248, 243, 232) if rng.uniform() > .4 else (224, 214, 196), 0.75 * a, 0)
        c.save(); c.translate(0, 30); c.scale(0.98, 0.98); tap(c, a); c.restore()
    return art


def magnifier(c, res, t, a):
    c.drawLine(190, 190, 470, 470, paint(OUT, a, stroke=104)); c.drawLine(200, 200, 465, 465, paint((150, 96, 54), a, stroke=78))
    c.save(); q = skia.Path(); q.addCircle(0, 0, 250); c.clipPath(q, skia.ClipOp.kIntersect, True)      # enlarged view of the piece
    c.drawRect(R(-260, -260, 520, 520), paint((238, 228, 208), a)); c.translate(-60, 150); c.scale(1.75, 1.75); tap(c, a); c.restore()
    c.drawCircle(0, 0, 250, paint((214, 236, 246), 0.16 * a)); c.drawArc(R(-190, -190, 380, 380), 190, 70, False, paint((255, 255, 255), 0.85 * a, stroke=26))
    c.drawCircle(0, 0, 256, paint(OUT, a, stroke=60)); c.drawCircle(0, 0, 256, paint((206, 210, 216), a, stroke=40))


def ring(c, x, y, ro, ri, rgb, a):
    c.drawCircle(x, y, (ro + ri) / 2, paint(OUT, a, stroke=ro - ri + 16)); c.drawCircle(x, y, (ro + ri) / 2, paint(rgb, a, stroke=ro - ri))


def screw(c, x, y, a, s=1.0):
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(12)
    poly(c, [(-20, -60), (20, -60), (20, 90), (0, 130), (-20, 90)], (176, 182, 190), a, 7)
    for i in range(6): c.drawLine(-28, -36 + i * 24, 28, -48 + i * 24, paint(OUT, a, stroke=8))
    box(c, R(-58, -104, 116, 48), (206, 212, 218), a, 22, 7); c.restore()


def aerator(c, x, y, a, s=1.0):
    c.save(); c.translate(x, y); c.scale(s, s); cbox(c, -110, -80, 220, 130, a, 14)
    for i in range(9): c.drawLine(-92 + i * 23, -64, -92 + i * 23, 34, paint((110, 120, 132), 0.7 * a, stroke=6))
    box(c, R(-90, 50, 180, 40), (90, 98, 110), a, 8, 8); c.restore()


def cartridge(c, x, y, a, s=1.0):
    c.save(); c.translate(x, y); c.scale(s, s)
    box(c, R(-28, -190, 56, 110), (214, 206, 190), a, 8, 8); box(c, R(-105, -90, 210, 70), (232, 228, 220), a, 16, 8); box(c, R(-125, -20, 250, 170), (66, 116, 172), a, 20, 9)
    for xx in (-60, 60): c.drawCircle(xx, 150, 26, paint((40, 40, 44), a))
    c.drawRect(R(-110, 60, 220, 22), paint((40, 40, 44), a)); c.restore()


def parts_art(c, res, t, a, r, tm, tp):
    """Tray of small parts; one place is empty until it is found."""
    c.drawRect(r, paint((222, 212, 194), a)); W = r.width(); n = 5; w = W / n
    u = ease_out_back(ramp(t, tp, 0.35)) if t >= tp else 0; q = ramp(t, tm, 0.2)
    for i, nm in enumerate(("FLANGE", "WASHERS", "SCREWS", "AERATOR", "HOSE")):
        x = r.left() + (i + 0.5) * w; b = R(x - w / 2 + 22, r.top() + 24, w - 44, r.height() - 48); miss = i == 3
        box(c, b, (250, 246, 238), a, 26, 0 if miss else 7, (150, 138, 120)); y = b.centerY() - 45
        if i == 0: c.drawCircle(x, y, 135, grad(y - 135, y + 135, (252, 253, 255), (140, 152, 166), a)); c.drawCircle(x, y, 135, paint(OUT, a, stroke=9)); c.drawCircle(x, y, 55, paint((250, 246, 238), a)); c.drawCircle(x, y, 55, paint(OUT, a, stroke=9))
        elif i == 1: ring(c, x - 50, y - 60, 88, 44, (52, 50, 54), a); ring(c, x + 60, y + 70, 70, 32, (186, 60, 48), a)
        elif i == 2: screw(c, x - 75, y - 20, a, 1.2); screw(c, x + 70, y + 10, a, 1.2)
        elif i == 3:
            dashed(c, b, REDX if (q > 0 and u == 0) else (150, 138, 120), a, 14, 26)
            if u < 0.5: draw_text(c, res, "?", x, y + 110, 330, "cond", REDX if q > 0 else (150, 138, 120), a, 0, "center")
            if u > 0: c.save(); c.translate(x, y); c.scale(u, u); aerator(c, 0, 0, a, 1.25); c.restore()
        else: hose(c, a, x, y, 140)
        draw_text(c, res, nm, x, b.bottom() - 34, 76, "cond", OUT, 0.9 * a, 0.05, "center")


class FittingsFile(Item):
    """House file with a pocket: the bill and the warranty card drop in, then slide down together."""
    z = 14

    def __init__(self, x, y, t_in, tb, tw, tg):
        super().__init__(t_in); self.x, self.y, self.tb, self.tw, self.tg = x, y, tb, tw, tg

    def cues(self):
        return [("pop", self.t_in, 0.9, {}), ("tab", self.tb, 1.0, {}), ("tab", self.tw, 1.0, {}), ("slide", self.tg, 0.9, {}), ("pop", self.tg + 0.35, 0.8, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0: return
        c.save(); c.translate(self.x, self.y); c.rotate(-1 + 2 * lift); c.scale(s, s)
        bk = R(-1040, -260, 2080, 1480); c.drawRect(bk.makeOffset(24, 50), paint((0, 0, 0), 0.55 * a, blur=30)); box(c, R(-1000, -390, 640, 200), (190, 152, 104), a, 30, 6, (120, 92, 60)); box(c, bk, (190, 152, 104), a, 10, 6, (120, 92, 60))
        g = 400 * ease_in_out(ramp(t, self.tg, 0.5))
        for k, (tt, cx, rt) in enumerate(((self.tb, -480, -2.5), (self.tw, 490, 2.5))):
            u = ease_out_cubic(ramp(t, tt - 0.1, 0.4))
            if u <= 0: continue
            c.save(); c.translate(cx * (1 - 0.12 * g / 400), -470 + g - 900 * (1 - u)); c.rotate(rt); p = R(-440, -600, 880, 1250); b = a * min(1, 2 * u)
            c.drawRect(p.makeOffset(14, 26), paint((0, 0, 0), 0.4 * b, blur=20)); paper_fill(c, res, p, b, 1.0)
            if k == 0:
                draw_text(c, res, "BILL", -370, -420, 170, "label", INK, b, 0.03); draw_text(c, res, "(SAMPLE)", 370, -430, 84, "cond", RED, 0.85 * b, 0.06, "right"); c.drawLine(-370, -370, 370, -370, paint(INK, 0.8 * b, stroke=8))
                for i, nm in enumerate(("TAP", "SHOWER", "HOSE", "VALVE")):
                    y = -250 + i * 130; draw_text(c, res, nm, -370, y, 80, "mono", INK, 0.92 * b); blank(c, 110, 370, y + 8, b)
                c.drawLine(-370, 230, 370, 230, paint(INK, 0.6 * b, stroke=5))
            else:
                c.drawRect(p, paint((206, 224, 214), 0.6 * b)); c.drawRect(R(-440, -600, 880, 200), paint((44, 104, 84), b)); draw_text(c, res, "WARRANTY CARD", 0, -462, 118, "cond", (250, 246, 238), b, 0.06, "center")
                draw_text(c, res, "(SAMPLE)", 0, -310, 76, "cond", RED, 0.85 * b, 0.06, "center")
                c.drawCircle(0, -130, 118, paint((44, 104, 84), b)); q = skia.Path(); q.moveTo(-54, -132); q.lineTo(-14, -86); q.lineTo(62, -184); c.drawPath(q, paint((250, 246, 238), b, stroke=28))
                for i, nm in enumerate(("BOUGHT ON", "SHOP")): draw_text(c, res, nm, -370, 90 + i * 130, 62, "mono", INK, 0.92 * b); blank(c, 20, 370, 98 + i * 130, b)
            c.restore()
        fr = R(-1040, 20, 2080, 1200); c.drawRect(fr.makeOffset(0, -16), paint((0, 0, 0), 0.3 * a, blur=16)); box(c, fr, (214, 178, 128), a, 10, 7, (128, 98, 62))
        lb = R(-620, 330, 1240, 420); paper_fill(c, res, lb, a, 1.0); c.drawRect(lb, paint((120, 92, 60), a, stroke=7))
        draw_text(c, res, "BATH FITTINGS", 0, 520, 180, "cond", DARK, 0.95 * a, 0.05, "center"); draw_text(c, res, "BILLS + WARRANTY", 0, 670, 96, "mono", (90, 70, 50), 0.95 * a, 0.0, "center")
        c.restore()


def basin_art(c, res, t, a, r, T):
    """Basin with a centre spout and two handles: hot on the left, cold on the right."""
    x0, x1, y0, y1 = r.left(), r.right(), r.top(), r.bottom()
    c.drawRect(r, paint((214, 226, 226), a)); g = paint((248, 250, 250), a, stroke=8)
    for i in range(-5, 6): c.drawLine(i * 235, y0, i * 235, y1, g)
    for i in range(9): c.drawLine(x0, y0 + 60 + i * 235, x1, y0 + 60 + i * 235, g)
    ct = y1 - 330                                                            # counter top line
    c.drawRect(skia.Rect.MakeLTRB(x0, ct, x1, y1), paint((112, 82, 58), a)); box(c, R(x0 - 20, ct - 4, x1 - x0 + 40, 70), (236, 230, 220), a, 8, 9)
    c.drawLine(0, ct + 66, 0, y1, paint(OUT, a, stroke=8)); [c.drawCircle(s * 60, ct + 200, 20, paint((206, 212, 218), a)) for s in (-1, 1)]
    run1 = ramp(t, T["run"], 0.2) * (1 - ramp(t, T["drips"] - 0.15, 0.15)); hot = ramp(t, T["hot"], 0.2); cold = ramp(t, T["cold"], 0.25); water = max(run1, hot)
    # back rim, stream, front of the bowl
    c.drawOval(R(-560, ct - 420, 1120, 150), paint((226, 230, 232), a)); c.drawOval(R(-560, ct - 420, 1120, 150), paint(OUT, a, stroke=9)); c.drawOval(R(-500, ct - 398, 1000, 106), paint((176, 190, 198), a))
    # tap: spout in the middle, two handles, all on a back ledge
    ly = ct - 470
    c.save(); c.translate(0, ly)
    box(c, R(-740, -10, 1480, 60), (240, 240, 238), a, 16, 9)
    if water > 0:
        top, bot = -210, 100; w = 38 + 4 * math.sin(t * 40)
        col = (104, 168, 214) if hot <= 0 else tuple(q0 + (q1 - q0) * cold for q0, q1 in zip((222, 130, 104), (104, 168, 214)))
        c.drawRect(R(215 - w, top, 2 * w, (bot - top) * min(1, water * 1.5)), paint(col, 0.85 * a * water)); c.drawRect(R(215 - w * 0.4, top, w * 0.35, (bot - top) * min(1, water * 1.5)), paint((255, 255, 255), 0.75 * a * water))
        for i in range(3):
            f = (t * 1.8 + i / 3) % 1; c.drawOval(R(215 - 60 - 130 * f, bot - 12 - 18 * f, 120 + 260 * f, 24 + 36 * f), paint((255, 255, 255), 0.8 * a * water * (1 - f), stroke=8))
    chrome(c, [(0, -20), (0, -470), (110, -480), (215, -470), (215, -240)], 88, a, True); cbox(c, 158, -262, 114, 56, a, 10); cbox(c, -95, -70, 190, 66, a, 16)
    for sx, col, tt in ((-1, (206, 48, 38), T["hot"]), (1, (44, 104, 176), T["cold"])):
        hx = sx * 540; rot = 75 * ease_in_out(ramp(t, tt - 0.1, 0.35)) * -sx
        if sx < 0: rot += -60 * run1
        cbox(c, hx - 58, -170, 116, 164, a, 18); cbox(c, hx - 90, -50, 180, 46, a, 14)
        c.save(); c.translate(hx, -215); c.rotate(rot)
        for th in (0, 90): c.save(); c.rotate(th); cbox(c, -185, -34, 370, 68, a, 34); c.restore()
        c.restore()
        gl = ramp(t, tt - 0.05, 0.25)
        if gl > 0: c.drawCircle(hx, -215, 130, paint(col, 0.45 * a * gl, blur=34))
        c.drawCircle(hx, -215, 64, paint(col, a)); c.drawCircle(hx, -215, 64, paint(OUT, a, stroke=8))
        draw_text(c, res, "H" if sx < 0 else "C", hx, -181, 96, "cond", (255, 250, 244), a, 0, "center")
    # wobble test: two arrows push the spout, it stays put
    w = ramp(t, T["wobble"] - 0.25, 0.2) * (1 - ramp(t, T["hot"] - 0.05, 0.2))
    if w > 0:
        d = 26 * math.sin((t - T["wobble"]) * 16)
        for s in (-1, 1):
            bx = 108 + s * 330 + d; by = -560 + 20
            pp = paint((52, 48, 48), a * w, stroke=26); c.drawLine(bx + s * 100, by, bx - s * 60, by, pp); c.drawLine(bx - s * 60, by, bx - s * 6, by - 50, pp); c.drawLine(bx - s * 60, by, bx - s * 6, by + 50, pp)
    if hot > 0 and cold < 1:                                                  # steam while only hot runs
        for i in range(3):
            p = skia.Path(); x = 40 + i * 52; y = -90 - 20 * math.sin(t * 5 + i); p.moveTo(x, y); p.cubicTo(x - 30, y - 50, x + 34, y - 90, x, y - 150); c.drawPath(p, paint((255, 255, 255), 0.9 * a * hot * (1 - cold), stroke=16))
    c.restore()
    p = skia.Path(); p.moveTo(-566, ct - 345); p.cubicTo(-540, ct - 60, -360, ct - 2, -230, ct - 2); p.lineTo(230, ct - 2); p.cubicTo(360, ct - 2, 540, ct - 60, 566, ct - 345); p.cubicTo(400, ct - 250, -400, ct - 250, -566, ct - 345); p.close()
    c.drawPath(p, grad(ct - 345, ct, (255, 255, 255), (206, 212, 214), a)); c.drawPath(p, paint(OUT, a, stroke=9))


class CheckRow(Sheet):
    """Three boxes ticked on the words."""

    def __init__(self, x, y, w, h, rot, t_in, items):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False); self.items = items

    def cues(self):
        return super().cues() + [("tick", tt, 0.9, {}) for _, tt in self.items]

    def contents(self, c, res, t, a):
        n = len(self.items); w = self.w / n
        for i, (s, tt) in enumerate(self.items):
            x = -self.w / 2 + (i + 0.5) * w; b = R(x - 75, -self.h / 2 + 60, 150, 150); c.drawRect(b, paint(INK, 0.85 * a, stroke=12))
            if i: c.drawLine(x - w / 2, -self.h / 2 + 50, x - w / 2, self.h / 2 - 50, paint(GREY, 0.5 * a, stroke=6))
            u = ease_out_cubic(ramp(t, tt, 0.28))
            if u > 0:
                p = skia.Path(); p.moveTo(x - 70, b.centerY()); p.lineTo(x - 14, b.centerY() + 62); p.lineTo(x + 110, b.centerY() - 120); c.drawPath(partial_path(p, u), paint(GREEN, 0.95 * a, stroke=36))
            draw_text(c, res, s, x, self.h / 2 - 70, 118, "cond", INK, a, 0.05, "center")


def spares_art(c, res, t, a, r, tp):
    """The tap taken apart along one dashed axis: the parts that may need replacing later."""
    c.drawRect(r, grad(r.top(), r.bottom(), (222, 232, 236), (196, 210, 216), a)); y = -60
    ax = paint((90, 100, 112), 0.8 * a, stroke=8); ax.setPathEffect(skia.DashPathEffect.Make([40, 24], 0)); c.drawLine(r.left() + 40, y, r.right() - 40, y, ax)
    u = ease_out_cubic(ramp(t, tp - 0.9, 0.7)); sp = lambda x: x * (0.8 + 0.2 * u)
    c.save(); c.translate(sp(-700), y + 30); c.scale(0.6, 0.6); tap(c, a); c.restore()
    k = 1 + 0.1 * math.sin(math.pi * ramp(t, tp, 0.45))
    c.save(); c.translate(sp(-215), y + 10); c.scale(k, k); cartridge(c, 0, 0, a, 1.12); c.restore()
    c.save(); c.translate(sp(240), y); c.scale(k, k); ring(c, -42, -34, 104, 54, (52, 50, 54), a); ring(c, 70, 64, 80, 38, (186, 60, 48), a); c.restore()
    c.save(); c.translate(sp(690), y); c.scale(k, k); aerator(c, 0, 0, a, 1.35); c.restore()
    for x, nm in ((-700, "TAP"), (-215, "CARTRIDGE"), (240, "WASHERS"), (690, "AERATOR")):
        draw_text(c, res, nm, sp(x), r.bottom() - 60, 100, "cond", OUT, 0.95 * a, 0.05, "center")


class SpareNote(Sheet):
    """Handwritten note with blanks to fill in at the shop."""

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; L = -W / 2 + 130
        c.drawRect(R(-W / 2, -H / 2, W, H), paint((255, 246, 214), 0.6 * a)); tape(c, -W / 2 + 200, -H / 2 + 10, 340, 100, -8, a); tape(c, W / 2 - 200, -H / 2 + 10, 340, 100, 8, a)
        for i, nm in enumerate(("SPARES FROM", "PHONE", "PART NAME")):
            y = -H / 2 + 290 + i * 235; draw_text(c, res, nm, L, y, 142, "marker", INK, 0.95 * a); blank(c, L + 1160, W / 2 - 130, y + 14, a)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "open"); T_OUT = T_LAND + 0.1
    film.add(Headline("OPEN THE", 0, -2960, 250, -1.5, DARKT, t_out=T_OUT))
    film.add(Headline("BOX FIRST.", 40, -2560, 330, 1.2, ORANGE, t_out=T_OUT))
    film.add(FittingsBox(0, -600, 2440, 1640, -2, T_LAND))
    cuts = [(len(film.items), E(1) + 0.02)]

    # L02: matches the choice, no scratches, no missing parts
    Y2 = 4300; ts, tm = W(2, "scratches"), W(2, "missing")
    film.add(Print(-530, Y2 - 470, 1020, 1200, -1.5, L(2) - 0.15, tap_photo(0), note="YOUR CHOICE", z=12, border=44))
    film.add(Print(530, Y2 - 470, 1020, 1200, 1.5, L(2) - 0.02, tap_photo(1), note="IN THE BOX", z=12, border=44))
    film.add(Tag("CHECK EACH PIECE", 0, Y2 - 1330, 185, -1.5, W(2, "each") - 0.1, rgb=ORANGE))
    film.add(Tick(-140, Y2 - 900, 220, W(2, "matches"), width=44)); film.add(Tick(920, Y2 - 900, 220, W(2, "chose") - 0.1, width=44))
    film.add(Cut(500, Y2 - 560, 1100, 1100, 0, ts - 0.4, magnifier, mode="right", z=40, scale=0.95, snd=("slide", 0.8)))
    film.add(Print(0, Y2 + 610, 2080, 860, -0.6, L(2) + 0.12, lambda c, r_, t, a, r: parts_art(c, r_, t, a, r, tm, W(2, "parts") + 0.05), z=13, border=44))
    film.cue("tab", W(2, "parts") + 0.05, 1.0)
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: one file
    Y3 = 9300
    film.add(FittingsFile(0, Y3 + 20, L(3) - 0.15, W(3, "bills") - 0.05, W(3, "warranty") - 0.05, W(3, "together") - 0.05))
    film.add(Tag("ONE FILE", 0, Y3 - 1060, 250, -1.5, W(3, "one") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: run every tap
    Y4 = 14300; TT = {"run": W(4, "run"), "drips": W(4, "drips"), "wobble": W(4, "wobble"), "hot": W(4, "hot"), "cold": W(4, "cold")}
    film.add(Print(0, Y4 - 120, 2080, 1640, -0.8, L(4) - 0.15, lambda c, r_, t, a, r: basin_art(c, r_, t, a, r, TT), z=12))
    film.add(Tag("RUN EVERY TAP", 0, Y4 - 1210, 190, -1.5, W(4, "run") - 0.05, rgb=ORANGE))
    film.add(CheckRow(0, Y4 + 1000, 2080, 460, 0.6, L(4) + 0.05, [("NO DRIPS", TT["drips"] + 0.05), ("NO WOBBLE", TT["wobble"] + 0.1), ("HOT + COLD", W(4, "right"))]))
    film.add(Tag("HOT", -540, Y4 - 740, 120, 0, TT["hot"], rgb=REDX)); film.add(Tag("COLD", 545, Y4 - 740, 120, 0, TT["cold"], rgb=BLUE))
    film.cue("slide", TT["run"], 0.6)
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: where to get spares
    Y5 = 19300
    film.add(Print(0, Y5 - 470, 2080, 1080, -1, L(5) - 0.15, lambda c, r_, t, a, r: spares_art(c, r_, t, a, r, W(5, "spare")), z=12))
    film.add(SpareNote(0, Y5 + 610, 2080, 920, 0.8, L(5) + 0.05, 13, watermark=False))
    film.add(Tag("ASK FOR SPARES", 0, Y5 - 1290, 190, -1.5, W(5, "where") - 0.05, rgb=ORANGE))
    film.add(PenMark("underline", 540, Y5 + 505, 820, 30, t_in=W(5, "found") - 0.2, dur=0.45, width=30, seed=6, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, shot, doc, YS, [("SAVE THIS", -260, 215), ("BEFORE THE", 20, 180), ("FITTINGS GO IN", 270, 158)], L(6), W(6, "save"))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(E(1) - 0.1, 0, -1220, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.4, 0, Y2 - 60, 1.42, rad=3300, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 50, 1.44, rad=3300, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 20, 1.42, rad=3300, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 10, 1.44, rad=3300, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 10, 1.46, rad=3200, st=0.35)
    shot(E(4) + 0.05, 0, Y4, 1.48, rad=3200, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 110, 1.46, rad=3200, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 100, 1.48, rad=3200, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
