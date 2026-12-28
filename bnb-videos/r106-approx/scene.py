"""R106 · Quote Decoded · "'Approx' in your quote: approximately what?" Document-board look (built on R63/R51).
One slam: the APPROX. slip lands on "word". Sample documents only: no names, rates, brands or real quantities."""
from docs_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # L01 hook
    T_LAND = W(1, "word") + 0.08; T_OUT = E(1) - 0.45
    film.add(Headline("APPROX", 0, -2960, 300, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("= ASK.", 110, -2530, 240, 1.2, DARKT, t_out=T_OUT))
    rows = [("bag", "CEMENT", "APPROX. ____"), ("bars", "STEEL", "APPROX. ____"), ("bricks", "BRICKS", "APPROX. ____"), ("sand", "SAND", "APPROX. ____")]
    film.add(Paper(-40, -690, 2700, 2420, -2, -1, quote_fn(rows), z=9, pre=True))

    def slip(c, res, t, a, SW, H):
        T(c, res, "ONE SMALL WORD ON THE SAMPLE QUOTE", 0, -H / 2 + 170, 74, "mono", SUB, a, "center")
        T(c, res, "APPROX.", 0, 170, 480, "mono", INK, a, "center", 0)
        ln(c, [(-880, 262), (-200, 240), (300, 262), (900, 236)], ORANGE, 42, a, grow(t, W(1, "approx") - 0.1, 0.35))
    film.add(Paper(180, -120, 2500, 900, 3, T_LAND - 0.55, slip, z=30, t_land=T_LAND, snd=[("marker", W(1, "approx") - 0.1, 1.0, {})]))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: quoted bags (outlined) vs bags actually used
    Y2 = 4400
    def q2(c, res, t, a, PW, H):
        T(c, res, "SAMPLE QUOTE", -PW / 2 + 130, -H / 2 + 200, 88, "label", SUB, a); T(c, res, "CEMENT: APPROX.", -PW / 2 + 130, -H / 2 + 345, 130, "mono", INK, a, track=0)
        for k in range(4):
            c.save(); c.translate(-PW / 2 + 290 + k * 300, H / 2 - 270); c.scale(1.75, 1.75)
            pp = paint(DARK, 0.75 * a, stroke=8); pp.setPathEffect(skia.DashPathEffect.Make([22, 14], 0)); c.drawRoundRect(skia.Rect.MakeLTRB(-72, -96, 72, 96), 16, 16, pp); c.restore()
        T(c, res, "?", PW / 2 - 300, H / 2 - 130, 380, "cond", (150, 120, 90), a, "center")
    film.add(Paper(0, Y2 - 640, 2150, 1010, -1.2, L(2) - 0.15, q2, z=12))
    tu = W(2, "follows")
    def b2(c, res, t, a, PW, H):
        T(c, res, "SAMPLE BILL", -PW / 2 + 130, -H / 2 + 200, 88, "label", SUB, a); T(c, res, "CEMENT: ACTUALLY USED", -PW / 2 + 130, -H / 2 + 345, 130, "mono", INK, a, track=0)
        for k in range(6):
            u = ease_out_back(ramp(t, tu + k * 0.2, 0.25)) if t > tu + k * 0.2 else 0
            if u <= 0: continue
            c.save(); c.translate(-PW / 2 + 290 + k * 300, H / 2 - 270); c.scale(1.75 * u, 1.75 * u); bag(c, a, (239, 110, 50) if k > 3 else (176, 168, 152)); c.restore()
    film.add(Paper(0, Y2 + 520, 2150, 1010, 1, L(2) + 0.12, b2, z=13, snd=[("tab", tu + k * 0.2, 0.7, {}) for k in range(6)]))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: worked out how (wall: length x height x thickness), and from which drawing
    Y3 = 9400
    tw = W(3, "worked")
    def calc(c, res, t, a, PW, H):
        T(c, res, "HOW WAS IT WORKED OUT?", -PW / 2 + 120, -H / 2 + 220, 120, "label", INK, a, maxw=PW - 240)
        u = grow(t, tw - 0.5, 0.8)
        x0, y0, x1, y1 = -840, -190, -60, 300; d = 110
        c.drawPath(pth([(x0, y0), (x0 + d, y0 - d * .7), (x1 + d, y0 - d * .7), (x1, y0)], True), paint((196, 128, 100), a)); c.drawPath(pth([(x1, y0), (x1 + d, y0 - d * .7), (x1 + d, y1 - d * .7), (x1, y1)], True), paint((130, 74, 54), a))
        brick_wall(c, a, x0, y0, x1, y1)
        ln(c, [(x0, y1 + 50), (x1, y1 + 50)], DRAW, 10, a, u); ln(c, [(x0 - 50, y1), (x0 - 50, y0)], DRAW, 10, a, u); ln(c, [(x1 + 40, y1 + 34), (x1 + 40 + d, y1 + 34 - d * .7)], DRAW, 10, a, u)
        for k, s in enumerate(("LENGTH", "x HEIGHT", "x THICKNESS", "= QUANTITY")):
            T(c, res, s, 200, -130 + k * 150, 108, "mono", DRAW if k < 3 else INK, a * grow(t, tw - 0.4 + k * 0.22, 0.25), track=0)
    film.add(Paper(0, Y3 - 660, 2150, 1060, -1, L(3) - 0.15, calc, z=12, snd=[("pencil", tw - 0.4, 0.8, {"dur": 0.6})]))
    td = W(3, "which")
    def dr(c, res, t, a, PW, H):
        sheet_blue(c, PW, H, a); T(c, res, "SAMPLE DRAWING  ·  NOT TO SCALE", -PW / 2 + 120, H / 2 - 80, 72, "mono", DRAW, a, track=0)
        c.save(); c.translate(0, -50); house_plan(c, res, a, 1560, 820, 1, "wall", grow(t, td + 0.05, 0.4)); c.restore()
    film.add(Paper(0, Y3 + 560, 2150, 1180, 1, L(3) + 0.12, dr, z=13, snd=[("marker", td + 0.05, 0.9, {})]))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: how changes are measured, who checks
    Y4 = 14400
    tm = W(4, "measured")
    def wallp(c, res, t, a, PW, H):
        box(c, -PW / 2 + 70, -H / 2 + 70, PW / 2 - 70, H / 2 - 70, (226, 222, 212), a)
        brick_wall(c, a, -900, -380, 250, 260)
        u = grow(t, W(4, "changes") - 0.1, 0.5)
        if u > 0:
            c.save(); c.clipRect(skia.Rect.MakeLTRB(250, -400, 250 + 650 * u, 300)); brick_wall(c, 0.9 * a, 250, -380, 880, 260); box(c, 262, -368, 868, 248, ORANGE, a, 24); T(c, res, "THE CHANGE", 565, -20, 120, "cond", (255, 250, 240), a, "center", 0.05); c.restore()
        v = grow(t, tm - 0.1, 0.5)
        if v > 0: tape_measure(c, 250, 285, 640 * v, a)
    film.add(Paper(0, Y4 - 640, 2150, 1080, -1, L(4) - 0.15, wallp, z=12, snd=[("tape", tm - 0.1, 1.0, {})]))
    tc = W(4, "who")
    def note(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "CHANGES: AGREED", 130, y=-H / 2 + 220)
        for k, (s, v, tt) in enumerate((("MEASURED HOW?", "TAPE + NOTE, TOGETHER", tm), ("CHECKED BY?", "BOTH AGREE WHO", tc))):
            yy = y + 200 + k * 330
            T(c, res, s, -PW / 2 + 130, yy, 100, "label", INK, a); T(c, res, v, -PW / 2 + 130, yy + 110, 92, "mono", (26, 40, 110), a * grow(t, tt, .3), track=0)
            uu = grow(t, tt + 0.15, 0.3)
            ln(c, [(PW / 2 - 330, yy + 10), (PW / 2 - 260, yy + 80), (PW / 2 - 130, yy - 80)], GREEN, 30, a, uu)
    film.add(Paper(0, Y4 + 580, 2150, 1180, 1, L(4) + 0.12, note, z=13, snd=[("tick", tm + .15, 1, {}), ("tick", tc + .15, 1, {})]))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: engineer checks quantities against the drawing
    Y5 = 19400
    film.add(role(0, Y5 - 880, L(5) - 0.15, "ENGINEER", "CHECKS QUOTE AGAINST DRAWING", g_ruler))
    t1 = W(5, "quantities"); t2 = W(5, "drawing")
    def qs(c, res, t, a, PW, H):
        T(c, res, "SAMPLE QUOTE", -PW / 2 + 90, -H / 2 + 200, 92, "label", INK, a)
        for k, ic in enumerate(("bag", "bars", "bricks", "sand")):
            y = -H / 2 + 420 + k * 300; icon(c, ic, -PW / 2 + 220, y, 1.05, a); c.drawLine(-PW / 2 + 390, y + 40, 120, y + 40, paint(INK, 0.7 * a, stroke=8))
            ln(c, [(200, y), (260, y + 60), (390, y - 80)], ORANGE, 30, a, grow(t, t1 + k * 0.25, 0.25))
    film.add(Paper(-560, Y5 + 380, 1040, 1600, -1.5, L(5) + 0.1, qs, z=12, snd=[("tick", t1 + k * .25, .9, {}) for k in range(4)]))
    def ds(c, res, t, a, PW, H):
        sheet_blue(c, PW, H, a); T(c, res, "SAMPLE DRAWING", -PW / 2 + 90, -H / 2 + 200, 92, "label", DRAW, a, maxw=PW - 180)
        c.save(); c.translate(0, 90); c.rotate(90); house_plan(c, res, a, 1130, 800, 1, names=False); c.restore()
    film.add(Paper(560, Y5 + 380, 1040, 1600, 1.5, L(5) + 0.25, ds, z=12))
    film.add(Art(0, 0, t2 - 0.5, lambda c, res, t, a: magnifier(c, res, 470 + 150 * math.cos(2.2 * (t - t2)), Y5 + 420 + 200 * math.sin(2.2 * (t - t2)), 230, a), anim="fade", z=50, snd=[("slide", t2 - 0.5, 0.8, {})]))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, W, L, E, YS, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("SIGN A QUOTE", 270, 165)])
    fade_groups(film, cuts)
    cam_hook(shot, L, E)
    hold(shot, L, E, 2, Y2 - 60); hold(shot, L, E, 3, Y3 - 50); hold(shot, L, E, 4, Y4 - 30); hold(shot, L, E, 5, Y5 - 20)
    cam_save(shot, doc, L, E, YS)
    return film
