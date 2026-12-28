"""R107 · Quote Decoded · "Hold a small part back until the snags are fixed". Document-board look (built on R63/R106).
One slam: the LAST PAYMENT envelope lands on "last". Sample documents only: no amounts, percentages, names or legal wording."""
from docs_kit import *


def crack(c, x, y, s, a, u=1.0):
    ln(c, [(x, y), (x + 40 * s, y + 70 * s), (x + 10 * s, y + 130 * s), (x + 70 * s, y + 210 * s), (x + 50 * s, y + 280 * s)], DARK, 9 * s, a, u)
    ln(c, [(x + 10 * s, y + 130 * s), (x - 50 * s, y + 180 * s)], DARK, 6 * s, a, u)


def snag(c, res, t, a, kind, s=1.0, fixed=0.0):
    """A small fault, about 600 x 560 units, centred. fixed 0..1 crossfades to the repaired picture."""
    c.save(); c.scale(s, s); c.clipRect(skia.Rect.MakeLTRB(-300, -280, 300, 280))
    if kind == "tile":
        box(c, -300, -280, 300, 280, (150, 146, 138), a)
        for i in range(3):
            for j in range(3):
                box(c, -292 + i * 200, -276 + j * 188, -100 + i * 200, -96 + j * 188, (214, 220, 218), a)
        if fixed < 1:
            k = a * (1 - fixed)
            c.drawPath(pth([(100, 92), (0, 92), (20, 40), (62, 48), (70, -8), (100, -20)], True), paint((120, 104, 90), k)); ln(c, [(0, 92), (20, 40), (62, 48), (70, -8), (100, -20)], DARK, 7, k)
            ln(c, [(20, 40), (-40, -20), (-60, -88)], DARK, 7, k)
    elif kind == "tap":
        box(c, -300, -280, 300, 280, (196, 210, 214), a)
        for k in range(1, 4): c.drawLine(-300, -280 + 140 * k, 300, -280 + 140 * k, paint((230, 236, 236), a, stroke=8))
        c.save(); c.translate(-50, -60); c.scale(2.0, 2.0); tap(c, a, style="A", drip=0.001 + (t * 0.9) % 1.0 if fixed < 0.5 else 0); c.restore()
    else:
        box(c, -300, -280, 300, 280, (222, 206, 172), a); box(c, -300, 210, 300, 280, (150, 120, 92), a)
        crack(c, -30, -240, 1.35, a * (1 - fixed))
    c.restore()


def photo(kind, cap=None):
    def fn(c, res, t, a, W, H):
        b = 60; bot = 190 if cap else 60; w, h = W - 2 * b, H - b - bot
        c.save(); c.translate(0, -H / 2 + b + h / 2); c.clipRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h)); snag(c, res, t, a, kind, max(w / 600, h / 560)); c.restore()
        if cap: T(c, res, cap, 0, H / 2 - 62, 110, "marker", (40, 36, 40), 0.9 * a, "center", 0.01, W - 120)
    return fn


KINDS = (("tile", "CHIPPED TILE"), ("tap", "DRIPPING TAP"), ("wall", "WALL CRACK"))


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # L01 hook: snag photos on the desk, the last-payment envelope slams over them
    T_LAND = W(1, "last") + 0.05; T_OUT = E(1) - 0.45
    film.add(Headline("FIX, THEN", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("FINAL PAY.", 110, -2530, 240, 1.2, DARKT, t_out=T_OUT))
    for k, (kd, cap) in enumerate(KINDS):
        film.add(Paper(-1010 + 1010 * k, -1420 + (0, 70, 10)[k], 960, 1060, (-4, 2, 4)[k], -1, photo(kd, cap), z=9, pre=True, tapes=False))
        film.add(PenMark("ellipse", (-960, 90, 1020)[k], -1440 + (0, 90, 0)[k], 620, 620, t_in=W(1, "small") - 0.05 + 0.22 * k, dur=0.35, width=30, seed=4 + k, rgb=ORANGE))
    def env(c, res, t, a, PW, H):
        c.drawPath(pth([(-PW / 2, -H / 2), (0, 40), (PW / 2, -H / 2)], True), paint((226, 206, 166), 0.9 * a)); ln(c, [(-PW / 2, -H / 2), (0, 40), (PW / 2, -H / 2)], (120, 100, 70), 12, a)
        T(c, res, "LAST PAYMENT", 0, H / 2 - 230, 250, "cond", (52, 36, 22), a, "center", 0.05); T(c, res, "SAMPLE  ·  NO AMOUNT SHOWN", 0, H / 2 - 100, 80, "mono", SUB, a, "center")
    film.add(Paper(0, 60, 2300, 1150, -2, T_LAND - 0.55, env, z=30, t_land=T_LAND, tapes=False, tint=((214, 186, 140), 0.7)))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: payment strip with a small held-back end; snags cleared one by one
    Y2 = 4400
    th, tc = W(2, "hold"), W(2, "snags")
    def strip(c, res, t, a, PW, H):
        T(c, res, "WHOLE PAYMENT", -PW / 2 + 120, -H / 2 + 210, 120, "label", INK, a); T(c, res, "SAMPLE  ·  NOT TO SCALE", PW / 2 - 120, -H / 2 + 205, 66, "cond", RED, 0.9 * a, "right", 0.05)
        x0, x1, xs = -PW / 2 + 120, PW / 2 - 120, PW / 2 - 480; dx = 60 * grow(t, th, 0.35)
        box(c, x0, -140, xs - 10, 190, (150, 178, 150), a, r=14); box(c, x0, -140, xs - 10, 190, DARK, a, 8, 14)
        T(c, res, "PAID AS WORK IS DONE", (x0 + xs) / 2, 62, 118, "cond", DARK, a, "center", 0.05)
        u = grow(t, th, 0.35); col = tuple(int(150 + (o - 150) * u) if i == 0 else int((178, 150)[i - 1] + (o - (178, 150)[i - 1]) * u) for i, o in enumerate(ORANGE))
        c.save(); c.translate(dx, 0); box(c, xs, -140, x1, 190, col, a, r=14); box(c, xs, -140, x1, 190, DARK, a, 8, 14)
        if u > 0:
            c.save(); c.translate((xs + x1) / 2, 10); c.drawArc(skia.Rect.MakeLTRB(-52, -100, 52, 30), 180, 180, False, paint((250, 244, 232), u * a, stroke=22)); box(c, -78, -36, 78, 84, (250, 244, 232), u * a, r=14); c.drawCircle(0, 16, 17, paint(DARK, u * a)); box(c, -8, 16, 8, 54, DARK, u * a); c.restore()
        c.restore()
        T(c, res, "HELD BACK", PW / 2 - 50, 340, 120, "cond", (200, 60, 4), a * u, "right", 0.04)
    film.add(Paper(0, Y2 - 660, 2150, 1000, -1, L(2) - 0.15, strip, z=12, snd=[("slide", th, 0.9, {})]))
    for k, (kd, cap) in enumerate(KINDS):
        tk = tc + 0.28 * k
        def fn(c, res, t, a, PW, H, kd=kd, tk=tk):
            c.save(); c.translate(0, -120); snag(c, res, t, a, kd, 0.98, grow(t, tk - 0.05, 0.3)); c.restore()
            u = grow(t, tk, 0.25)
            T(c, res, "SNAG", 0, H / 2 - 90, 130, "cond", SUB, a * (1 - u), "center", 0.05); T(c, res, "CLEARED", 0, H / 2 - 90, 130, "cond", GREEN, a * u, "center", 0.05)
            ln(c, [(-130, -130), (-40, -30), (160, -270)], GREEN, 46, a, u)
        film.add(Paper(-740 + 740 * k, Y2 + 560, 690, 1040, (-2, 1, 2)[k], L(2) + 0.1 + 0.12 * k, fn, z=13, snd=[("tick", tk, 1.0, {})]))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: written in the agreement, at the start
    Y3 = 9400
    t3, ts = W(3, "agreement"), W(3, "start")
    def agr(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "AGREEMENT", 170, y=-H / 2 + 260)
        x0 = -PW / 2 + 130; greek(c, x0, -x0, y + 90, a, 2, 74)
        r = (x0 - 20, y + 230, -x0 + 20, y + 590)
        u = grow(t, W(3, "write") + 0.15, 1.3)
        box(c, *r, (252, 246, 222), a); box(c, *r, (150, 120, 90), a, 7)
        T(c, res, "A SMALL PART IS HELD BACK", x0 + 20, y + 375, 112, "marker", (26, 40, 110), a, reveal=26 * min(1, u * 1.9), maxw=PW - 300, track=0)
        T(c, res, "UNTIL THE SNAGS ARE FIXED", x0 + 20, y + 520, 112, "marker", (26, 40, 110), a, reveal=26 * max(0, u * 1.9 - 0.9), maxw=PW - 300, track=0)
        greek(c, x0, -x0, y + 690, a, 2, 74, seed=8)
        k = min(1, u * 1.9) if u < 0.5 else min(1, max(0, u * 1.9 - 0.9)); fx = 1 - ramp(t, t3 + 0.6, 0.3)
        if fx > 0 and u > 0: pen(c, x0 + 60 + (PW - 420) * k, (y + 380) if u < 0.5 else (y + 525), a * fx, s=0.9)
    film.add(Paper(0, Y3 - 440, 2150, 1500, -1, L(3) - 0.15, agr, z=12, snd=[("pencil", W(3, "write") + 0.15, 0.9, {"dur": 1.2})]))
    def line(c, res, t, a, PW, H):
        x0, x1 = -PW / 2 + 260, PW / 2 - 260
        ln(c, [(x0, 20), (x1, 20)], GREY, 22, a); u = grow(t, ts, 0.3)
        c.drawCircle(x0, 20, 58, paint(GREY, a)); c.drawCircle(x0, 20, 82 * u, paint(ORANGE, a)); 
        ln(c, [(x0 - 34, 22), (x0 - 8, 48), (x0 + 38, -14)], (255, 250, 240), 18, a, u)
        c.drawCircle(x1, 20, 58, paint(GREY, a))
        T(c, res, "START: WRITE IT", x0 - 130, -190, 110, "cond", INK, a, track=0.04); T(c, res, "END: NO SURPRISE", x1 + 130, -190, 110, "cond", INK, a * (0.35 + 0.65 * grow(t, W(3, "surprise"), 0.3)), "right", 0.04)
        for k in range(1, 5):   # building going up along the line
            x = x0 + (x1 - x0) * k / 5; h = 26 * k
            brick_wall(c, a, x - 66, -2 - h, x + 66, -2, 44, 20); box(c, x - 66, -2 - h, x + 66, -2, DARK, a, 5)
        c.drawPath(pth([(x0 + (x1 - x0) * .8 - 80, -106), (x0 + (x1 - x0) * .8, -170), (x0 + (x1 - x0) * .8 + 80, -106)], True), paint((140, 60, 44), a))
        T(c, res, "THE BUILD", 0, 170, 84, "mono", SUB, a, "center")
    film.add(Paper(0, Y3 + 800, 2150, 640, 1, L(3) + 0.12, line, z=13, tapes=False, pin=True, snd=[("tab", ts, 1.0, {})]))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: snag list with a time to fix
    Y4 = 14400
    tt = W(4, "time")
    def lst(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "SNAG LIST", 190); x0 = -PW / 2 + 130; xc = PW / 2 - 700
        u = grow(t, tt - 0.05, 0.3)
        if u > 0: box(c, xc - 30, y + 34, xc - 30 + (PW / 2 - 100 - xc + 30) * u, y + 180, ORANGE, a)
        T(c, res, "WHAT COUNTS", x0, y + 140, 100, "label", (70, 62, 54), a); T(c, res, "FIX BY", xc + 10, y + 140, 100, "label", (255, 250, 240) if u > 0.5 else (70, 62, 54), a)
        for k, (kd, cap) in enumerate(KINDS):
            yy = y + 390 + k * 470; v = grow(t, W(4, "counts") - 0.15 + 0.28 * k, 0.3); g = 0.25 + 0.75 * v
            c.save(); c.translate(x0 + 165, yy); snag(c, res, t, a * g, kd, 0.56); box(c, -168, -157, 168, 157, DARK, a * g, 7); c.restore()
            T(c, res, cap, x0 + 390, yy + 40, 108, "label", INK, a * g, maxw=xc - x0 - 450)
            w = grow(t, tt + 0.1 + 0.18 * k, 0.3)
            blank(c, xc + 190, PW / 2 - 130, yy + 50, a)
            c.save(); c.translate(xc + 80, yy); box(c, -72, -66, 72, 78, (250, 246, 236), a, r=10); box(c, -72, -66, 72, -26, (168, 40, 34), a * (0.4 + 0.6 * w), r=8); box(c, -72, -66, 72, 78, DARK, a, 7, 10)
            for q in range(6): box(c, -50 + (q % 3) * 38, -6 + (q // 3) * 38, -28 + (q % 3) * 38, 16 + (q // 3) * 38, GREY, a)
            c.restore(); c.drawLine(x0, yy + 235, -x0, yy + 235, paint(GREY, 0.45 * a, stroke=4))
    film.add(Paper(0, Y4 - 40, 2150, 2170, -1, L(4) - 0.15, lst, z=12, snd=[("tab", W(4, "counts") - .15 + .28 * k, .7, {}) for k in range(3)] + [("marker", tt - 0.05, 0.9, {})]))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: agreed with the contractor, in writing
    Y5 = 19400
    tw = W(5, "writing"); ta = W(5, "contractor")
    def pg(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "AGREED DETAILS", 170); x0 = -PW / 2 + 130
        for k, s in enumerate(("PART HELD BACK", "WHAT IS A SNAG", "TIME TO FIX")):
            yy = y + 190 + k * 240; ln(c, [(x0, yy - 40), (x0 + 45, yy + 10), (x0 + 130, yy - 100)], GREEN, 28, a, grow(t, W(5, "details") + 0.2 * k, 0.25))
            T(c, res, s, x0 + 210, yy, 118, "label", INK, a); T(c, res, "WRITTEN", PW / 2 - 130, yy, 104, "mono", (26, 40, 110), a * grow(t, W(5, "details") + 0.2 * k, 0.25), "right", 0)
        ys = H / 2 - 250
        for k, (s, tm) in enumerate((("OWNER", ta), ("CONTRACTOR", tw - 0.05))):
            xs = x0 + k * 990; ln(c, [(xs, ys), (xs + 880, ys)], INK, 9, a); T(c, res, s, xs, ys + 120, 92, "label", SUB, a); sign(c, xs + 60, ys - 30, 700, grow(t, tm, 0.5), a, 1 + 3 * k)
        for k, tm in ((0, ta), (1, tw - 0.05)):
            v = ramp(t, tm - 0.1, 0.6); 
            if 0 < v < 1 or (k == 1 and v >= 1): pen(c, x0 + k * 990 + 60 + 700 * min(1, v), ys - 40, a * min(1, v * 5), s=0.85)
    film.add(Paper(0, Y5 + 30, 2150, 2300, 1, L(5) - 0.15, pg, z=12, snd=[("tick", W(5, "details") + .2 * k, .8, {}) for k in range(3)] + [("pencil", ta, 1, {"dur": .5}), ("pencil", tw - .05, 1, {"dur": .5})]))
    film.add(Tag("IN WRITING", 0, Y5 + 330, 200, -3, tw - 0.05))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, W, L, E, YS, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("YOU SIGN", 270, 200)])
    fade_groups(film, cuts)
    cam_hook(shot, L, E)
    hold(shot, L, E, 2, Y2 - 60); hold(shot, L, E, 3, Y3 - 50); hold(shot, L, E, 4, Y4 - 30); hold(shot, L, E, 5, Y5 - 20)
    cam_save(shot, doc, L, E, YS)
    return film
