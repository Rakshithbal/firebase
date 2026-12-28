"""R94 · Plot to Plan · "Where will the inverter live?". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after). One slam: the inverter and battery land on "inverter".
Illustrated prints only: no brands, no ratings, no sizes, no backup hours."""
import math
from board_bits import *

GLOW = (255, 214, 110)
OFFC = (170, 166, 160)
INV = (60, 66, 76)


def bulb(c, x, y, s, a, on):
    if on > 0:
        c.drawCircle(x, y, 2.3 * s, paint(GLOW, 0.4 * a * on, blur=0.8 * s))
    g = tuple(q0 + (q1 - q0) * on for q0, q1 in zip((214, 210, 200), GLOW))
    c.drawCircle(x, y, s, paint(g, a)); c.drawCircle(x, y, s, paint(OUT, a, stroke=0.09 * s))
    p = skia.Path(); p.moveTo(x - 0.35 * s, y + 0.1 * s); p.lineTo(x - 0.15 * s, y - 0.25 * s); p.lineTo(x + 0.15 * s, y - 0.25 * s); p.lineTo(x + 0.35 * s, y + 0.1 * s)
    c.drawPath(p, paint(OUT, 0.7 * a, stroke=0.07 * s))
    box(c, R(x - 0.42 * s, y + 0.86 * s, 0.84 * s, 0.55 * s), (120, 116, 112), a, 0.1 * s, 0.08 * s)


def fan(c, x, y, s, a, rot, rgb=(112, 84, 62)):
    """Ceiling fan seen from below."""
    c.save(); c.translate(x, y); c.rotate(rot)
    for i in range(3):
        c.rotate(120); q = skia.Path(); q.moveTo(-0.1 * s, 0.1 * s); q.lineTo(-0.2 * s, 1.0 * s); q.quadTo(0, 1.14 * s, 0.2 * s, 1.0 * s); q.lineTo(0.1 * s, 0.1 * s); q.close()
        c.drawPath(q, paint(rgb, a)); c.drawPath(q, paint(OUT, a, stroke=0.06 * s))
    c.restore()
    c.drawCircle(x, y, 0.27 * s, paint((230, 224, 212), a)); c.drawCircle(x, y, 0.27 * s, paint(OUT, a, stroke=0.06 * s))


def unit(c, res, a, led=1.0, trolley=True):
    """Home inverter standing on a trolley above its battery, front view, about 1000 x 1400, centred."""
    if trolley:
        for x in (-470, 470): c.drawLine(x, -170, x, 640, paint((44, 44, 48), a, stroke=36))
        box(c, R(-500, -190, 1000, 44), (74, 74, 80), a, 8, 8); box(c, R(-500, 590, 1000, 44), (74, 74, 80), a, 8, 8)
        for x in (-400, 400): c.drawCircle(x, 672, 46, paint((36, 34, 36), a)); c.drawCircle(x, 672, 18, paint((170, 166, 160), a))
    # inverter
    r = R(-410, -690, 820, 500); c.drawRoundRect(r, 50, 50, grad(-690, -190, (84, 92, 106), (46, 50, 60), a)); c.drawRoundRect(r, 50, 50, paint(OUT, a, stroke=11))
    box(c, R(-330, -610, 330, 170), (26, 32, 38), a, 18, 8)
    draw_text(c, res, "INVERTER", -165, -500, 74, "cond", (150, 226, 170) if led else (120, 126, 130), a * (0.5 + 0.5 * led), 0.05, "center")
    if led: c.drawCircle(130, -525, 60, paint((60, 220, 120), 0.35 * a * led, blur=22))
    c.drawCircle(130, -525, 26, paint((60, 210, 110) if led else (110, 116, 120), a)); c.drawCircle(130, -525, 26, paint((20, 24, 28), a, stroke=7))
    c.drawCircle(270, -525, 48, paint((206, 206, 208), a)); c.drawCircle(270, -525, 48, paint(OUT, a, stroke=8)); c.drawLine(270, -525, 270, -560, paint(OUT, a, stroke=10))
    for i in range(5): c.drawLine(-320, -370 + i * 32, 320, -370 + i * 32, paint((30, 32, 38), 0.85 * a, stroke=13))
    # battery
    for x, col in ((-270, (198, 44, 34)), (270, (40, 40, 44))):
        box(c, R(x - 44, -20, 88, 70), (150, 152, 158), a, 10, 8)
        p = skia.Path(); p.moveTo(x, -20); p.cubicTo(x, -120, x * 1.55, -60, x * 1.62, -200); p.cubicTo(x * 1.66, -300, x * 1.6, -330, x * 1.5, -330)
        c.drawPath(p, paint(OUT, a, stroke=34)); c.drawPath(p, paint(col, a, stroke=22))
    b = R(-400, 46, 800, 544); c.drawRoundRect(b, 26, 26, grad(46, 590, (214, 218, 222), (166, 172, 180), a)); c.drawRoundRect(b, 26, 26, paint(OUT, a, stroke=11))
    c.drawRect(R(-394, 52, 788, 90), paint((52, 74, 110), a)); c.drawLine(-394, 142, 394, 142, paint(OUT, a, stroke=7))
    for i in range(6): box(c, R(-330 + i * 118, 66, 66, 48), (232, 230, 224), a, 12, 5)
    draw_text(c, res, "BATTERY", 0, 360, 170, "cond", (40, 50, 70), a, 0.08, "center")
    draw_text(c, res, "+", -300, 520, 150, "label", (198, 44, 34), a, 0, "center"); draw_text(c, res, "-", 300, 510, 170, "label", (40, 40, 44), a, 0, "center")


def room_art(c, res, t, a, r, tcut):
    """Living room at night: light and fan on, until the power goes."""
    W, H = r.width(), r.height(); fl = H / 2 - 230
    on = 1.0 if t < tcut else (0.55 if tcut + 0.07 < t < tcut + 0.12 else 0.0)
    c.drawRect(r, grad(-H / 2, H / 2, (236, 220, 186), (214, 194, 156), a))
    c.drawRect(R(-W / 2, -H / 2, W, 70), paint((250, 246, 236), a)); c.drawLine(-W / 2, -H / 2 + 70, W / 2, -H / 2 + 70, paint((150, 138, 118), a, stroke=7))
    c.drawRect(R(-W / 2, fl, W, 230), paint((172, 130, 94), a)); c.drawRect(R(-W / 2, fl - 44, W, 44), paint((248, 242, 230), a)); c.drawLine(-W / 2, fl, W / 2, fl, paint(OUT, 0.7 * a, stroke=7))
    # window: night outside
    w = R(-W / 2 + 200, -H / 2 + 420, 640, 700); box(c, w, (34, 46, 78), a, 0, 24, (250, 246, 238))
    c.drawCircle(w.right() - 170, w.top() + 180, 66, paint((244, 238, 214), a)); c.drawCircle(w.right() - 140, w.top() + 160, 58, paint((34, 46, 78), a))
    c.drawLine(w.centerX(), w.top(), w.centerX(), w.bottom(), paint((250, 246, 238), a, stroke=20)); c.drawLine(w.left(), w.centerY(), w.right(), w.centerY(), paint((250, 246, 238), a, stroke=20))
    # hanging lamp + side view fan
    c.drawLine(760, -H / 2 + 70, 760, -H / 2 + 330, paint(OUT, a, stroke=14))
    fx, fy = -60, -H / 2 + 330; ph = min(t, tcut) * 9 + (max(0, min(1.2, t - tcut)) * 9 * 0.45 if t > tcut else 0); sw = math.cos(ph)
    c.drawLine(fx, -H / 2 + 70, fx, fy - 40, paint((120, 92, 68), a, stroke=26))
    for s in (-1, 1):
        ln = s * (330 + 170 * abs(sw)); poly(c, [(fx, fy - 22), (fx + ln, fy - 34 + 16 * sw * s), (fx + ln, fy + 10 + 16 * sw * s), (fx, fy + 22)], (120, 92, 68), a, 8)
    box(c, R(fx - 95, fy - 60, 190, 100), (150, 118, 88), a, 40, 9)
    # sofa
    sx = 60; box(c, R(sx - 680, fl - 500, 1360, 380), (92, 122, 128), a, 70, 10); box(c, R(sx - 760, fl - 370, 210, 380), (78, 106, 112), a, 60, 10); box(c, R(sx + 550, fl - 370, 210, 380), (78, 106, 112), a, 60, 10)
    for s in (-1, 1): box(c, R(sx + (-555 if s < 0 else 5), fl - 230, 550, 150), (112, 142, 148), a, 40, 8)
    c.drawRect(R(sx - 550, fl - 80, 1100, 80), paint((70, 96, 102), a))
    # cone of light and lamp
    lx, ly = 760, -H / 2 + 420
    if on > 0:
        c.drawCircle(lx, ly, 900, paint((255, 226, 140), 0.32 * a * on, blur=260))
    else:
        c.drawRect(r, paint((8, 12, 30), 0.80 * a)); c.drawRect(R(w.left(), w.top(), w.width(), w.height()), paint((90, 116, 170), 0.18 * a))
    poly(c, [(lx - 90, ly - 100), (lx + 90, ly - 100), (lx + 210, ly + 40), (lx - 210, ly + 40)], (198, 92, 50) if on else (54, 36, 34), a, 9)
    bulb(c, lx, ly + 66, 62, a, on) if on else c.drawCircle(lx, ly + 66, 58, paint((70, 70, 80), a))


def corner_art(c, res, t, a, r, tv):
    """Dry utility corner: unit on its trolley, a louvred vent and a window, air moving through."""
    W, H = r.width(), r.height(); fl = H / 2 - 170; x0, x1, y0 = r.left(), r.right(), r.top()
    c.drawRect(r, grad(y0, fl, (240, 234, 218), (222, 212, 190), a))
    c.drawRect(skia.Rect.MakeLTRB(x0, fl, x1, r.bottom()), paint((190, 176, 158), a))
    for k in range(-6, 7): c.drawLine(k * 190, fl, k * 300, r.bottom(), paint((156, 142, 124), a, stroke=6))
    c.drawLine(x0, fl + 70, x1, fl + 70, paint((156, 142, 124), a, stroke=6)); c.drawRect(skia.Rect.MakeLTRB(x0, fl - 36, x1, fl), paint((250, 246, 238), a)); c.drawLine(x0, fl, x1, fl, paint(OUT, a, stroke=8))
    # louvred vent, high right; open window, left
    v = R(470, y0 + 100, 400, 300); box(c, v, (120, 124, 128), a, 6, 14)
    for i in range(5): poly(c, [(v.left() + 20, v.top() + 46 + i * 52), (v.right() - 20, v.top() + 46 + i * 52), (v.right() - 20, v.top() + 22 + i * 52), (v.left() + 20, v.top() + 22 + i * 52)], (214, 220, 224), a, 5)
    w = R(x0 + 90, y0 + 150, 440, 560); box(c, w, SKY, a, 0, 22, (250, 246, 238)); c.drawRect(w, paint(OUT, a, stroke=6))
    for i in range(1, 5): c.drawLine(w.left() + i * 88, w.top(), w.left() + i * 88, w.bottom(), paint((110, 104, 98), a, stroke=11))
    c.save(); c.translate(-10, fl - 555); c.scale(0.76, 0.76); unit(c, res, a); c.restore()
    # air
    u = ease_in_out(ramp(t, tv, 0.7))
    for k, (dy, ph) in enumerate(((0, 0), (120, 0.12), (240, 0.24))):
        for seg in (0, 1):
            p = skia.Path(); yy = y0 + 250 + dy
            if seg == 0: p.moveTo(x0 + 300, yy + 60); p.cubicTo(x0 + 440, yy + 10, x0 + 520, yy + 120, x0 + 640, yy + 60)
            else: x = 400 + k * 135; p.moveTo(x, y0 + 780); p.cubicTo(x + 20, y0 + 690, x + 110, y0 + 640, x + 130, y0 + 450)
            q = clamp(u * 1.4 - ph)
            if q <= 0: continue
            s = partial_path(p, q); c.drawPath(s, paint((250, 252, 255), a, stroke=34)); c.drawPath(s, paint(BLUE, a, stroke=20))
            if q >= 1:
                pm = skia.PathMeasure(p, False); pos, tan = pm.getPosTan(pm.getLength()); th = math.atan2(tan.y(), tan.x())
                for sg in (-1, 1): c.drawLine(pos.x(), pos.y(), pos.x() - 62 * math.cos(th + sg * 0.6), pos.y() - 62 * math.sin(th + sg * 0.6), paint(BLUE, a, stroke=20))


def water_art(c, res, t, a, r, tx):
    c.drawRect(r, paint((206, 224, 232), a)); y1 = r.bottom()
    c.drawOval(R(-210, y1 - 110, 460, 90), paint(BLUE, 0.75 * a))
    c.save(); c.translate(-40, -90); c.scale(1.15, 1.15)
    ink = (120, 128, 138)
    box(c, R(-215, -125, 50, 180), ink, a, 8, 7); box(c, R(-165, -75, 250, 80), ink, a, 10, 7)
    p = skia.Path(); p.moveTo(80, -35); p.quadTo(140, -35, 140, 30); p.lineTo(140, 70); q = paint(OUT, a, stroke=92); q.setStrokeCap(skia.Paint.kButt_Cap); c.drawPath(p, q); q = paint(ink, a, stroke=78); q.setStrokeCap(skia.Paint.kButt_Cap); c.drawPath(p, q)
    c.drawLine(-40, -75, -40, -140, paint(OUT, a, stroke=40)); box(c, R(-140, -180, 200, 50), (198, 44, 34), a, 24, 7); c.restore()
    for i in range(3): drop(c, 122, 60 + i * 95, 30, a, BLUE)
    c.save(); cross(c, 230, ramp(t, tx, 0.3), 0.95 * a, wd=44); c.restore()


def kids_art(c, res, t, a, r, tx):
    """Toys on the floor (no children shown): blocks and a ball."""
    c.drawRect(r, paint((246, 226, 190), a)); y1 = r.bottom(); c.drawRect(R(r.left(), y1 - 120, r.width(), 120), paint((206, 170, 128), a))
    for x, y, col, ch in ((-230, y1 - 260, (74, 124, 176), "A"), (-60, y1 - 260, (212, 160, 52), "B"), (-145, y1 - 430, (92, 150, 96), "C")):
        box(c, R(x, y, 165, 165), col, a, 16, 9); draw_text(c, res, ch, x + 82, y + 126, 130, "label", (252, 248, 240), a, 0, "center")
    bx, by, q = 190, y1 - 190, 118
    c.drawCircle(bx, by, q, paint((208, 92, 84), a)); c.drawArc(R(bx - q, by - q, 2 * q, 2 * q), 20, 140, False, paint((250, 244, 232), a, stroke=26)); c.drawArc(R(bx - q, by - q, 2 * q, 2 * q), 0, 360, False, paint(OUT, a, stroke=9))
    cross(c, 230, ramp(t, tx, 0.3), 0.95 * a, wd=44)


def heat_art(c, res, t, a, r, tx):
    c.drawRect(r, paint((250, 222, 200), a)); y1 = r.bottom()
    box(c, R(-270, y1 - 190, 540, 130), (150, 154, 160), a, 18, 9); c.drawCircle(-150, y1 - 125, 34, paint(OUT, a)); c.drawCircle(150, y1 - 125, 34, paint(OUT, a))
    for i in range(5):
        x = -160 + i * 80; h = 150 + 26 * math.sin(t * 9 + i * 1.7)
        for col, k in (((228, 106, 40), 1.0), ((250, 196, 70), 0.55)):
            p = skia.Path(); b = y1 - 200; p.moveTo(x - 44 * k, b); p.quadTo(x - 50 * k, b - h * 0.5 * k, x, b - h * k); p.quadTo(x + 50 * k, b - h * 0.5 * k, x + 44 * k, b); p.close(); c.drawPath(p, paint(col, a))
    box(c, R(-190, y1 - 400, 380, 40), (70, 70, 76), a, 14, 8); box(c, R(-170, y1 - 530, 340, 130), (120, 124, 130), a, 20, 9)
    cross(c, 230, ramp(t, tx, 0.3), 0.95 * a, wd=44)


def wiring_art(c, res, t, a, r, tw, tp, tcut):
    """Idea diagram: mains feeds the inverter and a mains-only group; the inverter feeds the backup group."""
    y0 = r.top(); c.drawRect(r, paint((248, 244, 236), 0.7 * a))
    for i in range(1, 22): c.drawLine(r.left(), y0 + i * 95, r.right(), y0 + i * 95, paint((150, 170, 190), 0.25 * a, stroke=4))
    cut = ramp(t, tcut, 0.12); live = 1 - cut
    # mains box
    m = R(-250, y0 + 70, 500, 270)
    ul, ur = ease_in_out(ramp(t, tw, 0.8)), ease_in_out(ramp(t, tw + 0.25, 0.8))
    red = tuple(int(q0 + (q1 - q0) * cut) for q0, q1 in zip((92, 84, 78), OFFC))
    p1 = [(-250, m.centerY()), (-480, m.centerY()), (-480, y0 + 520)]; p2 = [(250, m.centerY()), (480, m.centerY()), (480, y0 + 1180)]
    pipe(c, p1, red, 26, a, ul); pipe(c, p2, red, 26, a, ur)
    pipe(c, [(-480, y0 + 1000), (-480, y0 + 1180)], ORANGE, 30, a, ease_in_out(ramp(t, tw + 0.7, 0.4)))
    box(c, m, (222, 226, 230), a, 24, 10); draw_text(c, res, "MAINS", 0, m.centerY() + 44, 130, "cond", OUT, a, 0.08, "center")
    if cut > 0:
        c.save(); c.translate(0, m.centerY()); cross(c, 120, cut, 0.95 * a, wd=36); c.restore()
    c.save(); c.translate(-480, y0 + 765); c.scale(0.36, 0.36); unit(c, res, a, 1.0); c.restore()
    if live > 0 and ul >= 1:                                        # current moving
        for pts, n in ((p1, 3), (p2, 5)):
            q = skia.Path(); q.moveTo(*pts[0]); [q.lineTo(*z) for z in pts[1:]]
            pm = skia.PathMeasure(q, False)
            for i in range(n):
                pos, _ = pm.getPosTan(pm.getLength() * ((t * 0.7 + i / n) % 1)); c.drawCircle(pos.x(), pos.y(), 17, paint((255, 232, 150), a * live))
    # two groups of points
    for gx, ttl, bk in ((-480, "ON BACKUP", True), (480, "MAINS ONLY", False)):
        g = R(gx - 430, y0 + 1180, 860, 780); u = ramp(t, tw - 0.3, 0.3)
        on = 1.0 if bk else live
        box(c, g, tuple(int(q * (0.55 + 0.45 * on)) for q in ((255, 238, 220) if bk else (232, 230, 224))), a, 30, 14, ORANGE if bk else (120, 114, 106))
        draw_text(c, res, ttl, gx, g.top() + 150, 118, "cond", ORANGE if bk else (96, 88, 80), a, 0.06, "center")
        k = [ease_out_back(ramp(t, tp - 0.15 + 0.1 * i, 0.3)) * 0.25 + 0.75 for i in range(3)]
        c.save(); c.translate(gx - 210, g.top() + 340); c.scale(k[0], k[0]); bulb(c, 0, 0, 104, a, on); c.restore()
        c.save(); c.translate(gx + 200, g.top() + 360); c.scale(k[1], k[1]); fan(c, 0, 0, 150, a, (t * 320 if on else tcut * 320 + 60 * min(1, 2 * (t - tcut))) % 360); c.restore()
        c.save(); c.translate(gx, g.top() + 640); c.scale(k[2], k[2]); socket(c, 0, 0, 150, a, live=on > 0.5); c.restore()


# backup symbols on the plan: (x, y, on_backup)
LIGHTS = [(-770, -455, 1), (770, -455, 1), (-300, 180, 1), (640, 170, 1), (-60, -300, 0)]
FANS = [(-430, -335, 1), (430, -335, 1), (-60, 330, 1)]
SOCKS = [(-790, -215, 0), (790, -215, 0), (-790, 420, 1), (640, 345, 0)]


def ring_sym(c, x, y, kind, bk, u, uo, a):
    if u <= 0: return
    k = ease_out_back(u); f = uo if bk else 0
    c.save(); c.translate(x, y); c.scale(k, k)
    c.drawCircle(0, 0, 66, paint(tuple(q0 + (q1 - q0) * f for q0, q1 in zip((236, 232, 224), ORANGE)), a)); c.drawCircle(0, 0, 66, paint(OUT, a, stroke=8))
    ink = (255, 250, 242) if f > 0.5 else (70, 62, 56)
    if kind == 0:
        for th in (45, 135): c.drawLine(44 * math.cos(math.radians(th)), 44 * math.sin(math.radians(th)), -44 * math.cos(math.radians(th)), -44 * math.sin(math.radians(th)), paint(ink, a, stroke=12))
        c.drawCircle(0, 0, 44, paint(ink, a, stroke=10))
    elif kind == 1:
        for i in range(3):
            c.save(); c.rotate(120 * i); q = skia.Path(); q.moveTo(0, 0); q.lineTo(-16, 48); q.lineTo(16, 48); q.close(); c.drawPath(q, paint(ink, a)); c.restore()
        c.drawCircle(0, 0, 13, paint(ink, a))
    else:
        c.drawCircle(0, -24, 12, paint(ink, a)); c.drawCircle(-24, 18, 11, paint(ink, a)); c.drawCircle(24, 18, 11, paint(ink, a))
    c.restore()


def plan_pts(c, res, t, a, r, tl, tf, ts, tb, rooms):
    c.drawRect(r, paint((250, 247, 240), a)); k = min(r.width() / 1900, r.height() / 1300); c.scale(k, k)
    plan_art(c, res, a)
    for (rc, tt) in rooms:
        u = ramp(t, tt, 0.25)
        if u > 0: c.drawRect(R(*rc), paint(ORANGE, 0.16 * a * u))
    uo = ease_out_cubic(ramp(t, tb, 0.35))
    for i, (x, y, b) in enumerate(LIGHTS): ring_sym(c, x, y, 0, b, ramp(t, tl + 0.05 * i, 0.3), uo, a)
    for i, (x, y, b) in enumerate(FANS): ring_sym(c, x, y, 1, b, ramp(t, tf + 0.05 * i, 0.3), uo, a)
    for i, (x, y, b) in enumerate(SOCKS): ring_sym(c, x, y, 2, b, ramp(t, ts + 0.05 * i, 0.3), uo, a)


def legend(kind, tt):
    def art(c, res, t, a, r):
        u = ramp(t, tt - 0.05, 0.3); k = 0.72 + 0.28 * ease_out_back(u)
        c.drawRect(r, paint((236, 230, 220), a)); c.drawRect(r, paint((255, 236, 208), a * u))
        c.save(); c.translate(0, -60); c.scale(k, k)
        if kind == 0: bulb(c, 0, -30, 108, a, u)
        elif kind == 1: fan(c, 0, 0, 165, a, max(0, t - tt) * 300 % 360)
        else: socket(c, 0, 10, 170, a, u > 0.5)
        c.restore()
        draw_text(c, res, ("LIGHTS", "FANS", "SOCKETS")[kind], 0, r.bottom() - 36, 112, "cond", OUT, a, 0.06, "center")
    return art


class BackupList(Sheet):
    """Hand-made list of what goes on backup, room by room (sample ticks only)."""

    def __init__(self, x, y, w, h, rot, t_in, times):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False); self.times = times

    def cues(self):
        return super().cues() + [("tick", tt, 0.6, {}) for tt in self.times]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; L, T = -W / 2 + 90, -H / 2
        box(c, R(-170, T - 60, 340, 120), (110, 112, 118), a, 24, 8)
        draw_text(c, res, "BACKUP LIST", 0, T + 225, 122, "marker", INK, 0.95 * a, 0.0, "center"); c.drawLine(L, T + 285, W / 2 - 90, T + 285, paint(INK, 0.7 * a, stroke=9))
        cols = (W / 2 - 440, W / 2 - 290, W / 2 - 140)
        bulb(c, cols[0], T + 375, 38, a, 1.0); fan(c, cols[1], T + 385, 62, a, 20); socket(c, cols[2], T + 385, 62, a)
        rows = [("HALL", (1, 1, 1)), ("BED 1", (1, 1, 0)), ("BED 2", (1, 1, 0)), ("KITCHEN", (1, 0, 0)), ("BATH", (0, 0, 0))]
        for i, (n, v) in enumerate(rows):
            y = T + 600 + i * 190; draw_text(c, res, n, L, y, 92, "marker", INK, 0.92 * a, 0.0); c.drawLine(L, y + 52, W / 2 - 90, y + 52, paint(GREY, 0.45 * a, stroke=5))
            for j, x in enumerate(cols):
                c.drawRect(R(x - 42, y - 74, 84, 84), paint(INK, 0.75 * a, stroke=8))
                u = ease_out_cubic(ramp(t, self.times[min(i, len(self.times) - 1)] + 0.08 * j, 0.22)) if v[j] else 0
                if u > 0:
                    p = skia.Path(); p.moveTo(x - 34, y - 36); p.lineTo(x - 6, y - 4); p.lineTo(x + 52, y - 92); c.drawPath(partial_path(p, u), paint(GREEN, 0.95 * a, stroke=20))


def coil(c, res, t, a):
    """Three coils of house wire."""
    for x, y, col in ((-250, 60, (196, 48, 40)), (250, 60, (52, 104, 176)), (0, -90, (60, 140, 84))):
        for k, rr in enumerate((230, 196, 162, 128)):
            c.drawOval(R(x - rr, y - rr * 0.92, 2 * rr, 2 * rr * 0.92), paint(OUT, a, stroke=36)); c.drawOval(R(x - rr, y - rr * 0.92, 2 * rr, 2 * rr * 0.92), paint(tuple(int(q * (1 - 0.07 * (k % 2))) for q in col), a, stroke=26))
        for th in (30, 150, 270):
            c.save(); c.translate(x, y); c.rotate(th); box(c, R(110, -24, 146, 48), (238, 234, 224), a, 10, 6); c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "inverter"); T_OUT = T_LAND + 0.1; T_CUT = W(1, "cuts") + 0.05
    film.add(Headline("GIVE IT", 0, -2960, 250, -1.5, DARKT, t_out=T_OUT))
    film.add(Headline("A SPOT.", 40, -2560, 330, 1.2, ORANGE, t_out=T_OUT))
    film.add(Print(0, -470, 2940, 2300, -2.5, -1, lambda c, r_, t, a, r: room_art(c, r_, t, a, r, T_CUT), z=9))
    film.cue("tick", T_CUT, 0.9)
    film.add(Cut(620, -130, 1040, 1420, 4, T_LAND - 0.5, lambda c, r_, t, a: unit(c, r_, a), mode="slam", t_land=T_LAND, scale=1.18))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: dry, ventilated; away from water, kids, heat
    Y2 = 4300; aw = W(2, "away")
    film.add(Print(0, Y2 - 330, 2080, 1520, -1, L(2) - 0.15, lambda c, r_, t, a, r: corner_art(c, r_, t, a, r, W(2, "ventilated")), z=12))
    film.add(Tag("DRY + VENTILATED", 0, Y2 - 1400, 190, -1.5, W(2, "dry") - 0.05, rgb=ORANGE))
    for i, (art, wd) in enumerate(((water_art, "water"), (kids_art, "kids"), (heat_art, "heat"))):
        film.add(Print(-712 + 712 * i, Y2 + 880, 670, 800, (-1.5, 1, -1)[i], aw - 0.15 + 0.12 * i, (lambda f, tx: lambda c, r_, t, a, r: f(c, r_, t, a, r, tx))(art, W(2, wd) + 0.05), z=13, border=40))
        film.cue("pencil", W(2, wd) + 0.05, 0.7, dur=0.3)
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: the right points on backup
    Y3 = 9300; tc = W(3, "run") - 0.05
    film.add(Print(0, Y3 + 175, 2080, 2150, 0.8, L(3) - 0.15, lambda c, r_, t, a, r: wiring_art(c, r_, t, a, r, W(3, "wiring") - 0.1, W(3, "points"), tc), z=12))
    film.add(Tag("PLAN THE BACKUP POINTS", 0, Y3 - 1200, 165, -1.5, W(3, "planned") - 0.05, rgb=ORANGE))
    film.cue("tick", tc, 0.9)
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: lights, fans, sockets, room by room
    Y4 = 14300
    rooms = [((-856, -576, 634, 614), W(4, "room") - 0.05), ((202, -576, 654, 614), W(4, "room") + 0.12), ((-856, 82, 1274, 494), W(4, "by") + 0.02), ((462, 82, 394, 494), W(4, "room", 1))]
    film.add(Print(0, Y4 - 330, 2120, 1520, -0.8, L(4) - 0.15, lambda c, r_, t, a, r: plan_pts(c, r_, t, a, r, W(4, "lights") - 0.05, W(4, "fans") - 0.05, W(4, "sockets") - 0.05, W(4, "backup") - 0.05, rooms), z=12))
    film.add(Tag("ORANGE = ON BACKUP", 0, Y4 - 1390, 165, -1.5, W(4, "backup") - 0.05, rgb=ORANGE))
    for i, wd in enumerate(("lights", "fans", "sockets")):
        film.add(Print(-712 + 712 * i, Y4 + 880, 670, 720, (-1.5, 1, -1)[i], L(4) - 0.05 + 0.12 * i, legend(i, W(4, wd)), z=13, border=40))
    for k, (_, tt) in enumerate(rooms):
        if k != 1: film.cue("tab", tt, 0.7)
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: give the list to the electrician before the wiring
    Y5 = 19300
    film.add(BackupList(-500, Y5 + 90, 1080, 1700, -1.5, L(5) - 0.15, [L(5) + 0.35 + 0.18 * i for i in range(4)]))
    film.add(Role(600, Y5 - 290, 980, 960, 1.5, L(5) - 0.02, "YOUR", "ELECTRICIAN", glyph_plug, W(5, "electrician") + 0.1))
    film.add(Cut(600, Y5 + 640, 1060, 640, 0, L(5) + 0.4, coil, mode="right", z=20, scale=0.98, snd=("slide", 0.8)))
    film.add(Tag("BEFORE WIRING", 0, Y5 - 1130, 190, -1.5, W(5, "before") + 0.1, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, shot, doc, YS, [("SAVE THIS", -260, 215), ("BEFORE THE", 20, 180), ("WIRING STARTS", 270, 160)], L(6), W(6, "save"))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.62, 0, -1220, 1.02, rad=4400, st=0.3)
    shot(E(1) - 0.05, 0, -1215, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.45, 0, Y2 - 330, 1.5, rad=3000, st=0.35)
    shot(aw - 0.4, 0, Y2 - 320, 1.52, rad=3000, st=0.35)
    shot(aw + 0.25, 0, Y2 - 60, 1.32, rad=3500, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 50, 1.34, rad=3500, st=0.35)
    shot(L(3) + 0.35, 0, Y3, 1.5, rad=3000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 10, 1.52, rad=3000, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 60, 1.33, rad=3500, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 50, 1.35, rad=3500, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 10, 1.45, rad=3200, st=0.35)
    shot(E(5) + 0.05, 0, Y5, 1.47, rad=3200, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
