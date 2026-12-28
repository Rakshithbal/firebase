"""R109 · Quote Decoded · "'Or equivalent': equivalent to what?" Document-board look (built on R63/R106).
One slam: a different tap (PRODUCT B) lands on "swap". Placeholder products only: no brand names, rates or numbers."""
from docs_kit import *

A_COL, B_COL = (176, 184, 192), (206, 176, 120)
HAND = (26, 40, 110)


def product(cap, style, rgb, s, sub="SAMPLE", bg=(214, 224, 226)):
    def fn(c, res, t, a, W, H):
        box(c, -W / 2 + 60, -H / 2 + 60, W / 2 - 60, H / 2 - 280, bg, a)
        c.save(); c.translate(0, -H / 2 + 60 + (H - 340) / 2); c.scale(s, s); tap(c, a, rgb, style); c.restore()
        T(c, res, cap, 0, H / 2 - 135, 150, "cond", INK, a, "center", 0.05, W - 120); T(c, res, sub, 0, H / 2 - 50, 66, "mono", SUB, a, "center", 0, W - 120)
    return fn


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # L01 hook
    T_LAND = W(1, "swap") + 0.05; T_OUT = E(1) - 0.45
    film.add(Headline("EQUIVALENT", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("TO WHAT?", 110, -2530, 240, 1.2, DARKT, t_out=T_OUT))
    te = W(1, "equivalent") - 0.2
    def q1(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "QUOTATION", 190); x0 = -PW / 2 + 130
        icon(c, "tap", x0 + 130, y + 190, 1.25, a); T(c, res, "BATHROOM TAPS", x0 + 340, y + 235, 140, "label", INK, a)
        T(c, res, "PRODUCT A", x0 + 340, y + 400, 135, "mono", INK, a, track=0)
        T(c, res, "OR EQUIVALENT", x0 + 340 + 800, y + 400, 135, "mono", INK, a, track=0)
        ln(c, [(x0 + 1130, y + 445), (x0 + 1700, y + 432), (x0 + 2210, y + 447)], ORANGE, 34, a, grow(t, te, 0.4))
        c.drawLine(x0, y + 520, -x0, y + 520, paint(GREY, 0.45 * a, stroke=4)); greek(c, x0, -x0, y + 640, a, 6, 180, 26)
    film.add(Paper(-20, -690, 2800, 2420, -1.5, -1, q1, z=9, pre=True, snd=[("marker", te, 1, {})]))
    film.add(Paper(-640, 40, 1180, 1220, -4, -1, product("PRODUCT A", "A", A_COL, 3.4), z=14, pre=True, tapes=False))
    film.add(Paper(560, 60, 1240, 1280, 4, T_LAND - 0.55, product("PRODUCT B", "B", B_COL, 3.6), z=30, t_land=T_LAND, tapes=False))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: A on the quote, B used instead, "similar"?
    Y2 = 4400
    td, tsim = W(2, "different"), W(2, "similar")
    film.add(Paper(-560, Y2 - 500, 1050, 1300, -2, L(2) - 0.15, product("ON YOUR QUOTE", "A", A_COL, 3.2, "PRODUCT A (SAMPLE)"), z=12))
    film.add(Paper(560, Y2 - 500, 1050, 1300, 2, max(L(2) + 0.12, td - 0.25), product("USED INSTEAD", "B", B_COL, 3.2, "PRODUCT B (SAMPLE)"), z=13))
    def sim(c, res, t, a, PW, H):
        T(c, res, '"SIMILAR"', -PW / 2 + 130, 70, 225, "mono", INK, a * (0.25 + 0.75 * grow(t, tsim - 0.05, 0.25)), track=0)
        u = grow(t, tsim, 0.35)
        for dy in (-60, 60):
            p = skia.Path(); p.moveTo(PW / 2 - 640, dy + 30); p.cubicTo(PW / 2 - 560, dy - 70, PW / 2 - 480, dy - 30, PW / 2 - 420, dy); p.cubicTo(PW / 2 - 360, dy + 40, PW / 2 - 290, dy + 60, PW / 2 - 220, dy - 40)
            q = paint(ORANGE, a, stroke=46); q.setStrokeCap(skia.Paint.kRound_Cap)
            if u > 0: c.drawPath(partial_path(p, u), q)
        T(c, res, "?", PW / 2 - 90, 120, 330, "cond", INK, a * u, "center")
        T(c, res, "WHO DECIDES IF IT IS?", -PW / 2 + 130, H / 2 - 100, 110, "label", SUB, a * u)
    film.add(Paper(0, Y2 + 740, 2150, 820, -1, L(2) + 0.2, sim, z=14, snd=[("marker", tsim, 1, {})]))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: similar to whom? agree what counts
    Y3 = 9400
    tw = W(3, "whom"); tc = W(3, "counts")
    film.add(Tag("SIMILAR TO WHOM?", 0, Y3 - 1200, 210, -1.5, W(3, "similar") - 0.05, rgb=(120, 78, 44)))
    def eq(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "WHAT COUNTS AS EQUAL?", 170); x0 = -PW / 2 + 130; ca, cb = PW / 2 - 620, PW / 2 - 270
        for cx, st, col, nm in ((ca, "A", A_COL, "A"), (cb, "B", B_COL, "B")):
            c.save(); c.translate(cx, y + 180); c.scale(1.15, 1.15); tap(c, a, col, st); c.restore(); T(c, res, nm, cx, y + 390, 120, "cond", INK, a, "center")
        for k, s in enumerate(("SAME SIZE", "SAME MATERIAL", "SAME FINISH", "SAME WARRANTY")):
            yy = y + 580 + k * 255; c.drawLine(x0, yy - 150, -x0, yy - 150, paint(GREY, .45 * a, stroke=4)); T(c, res, s, x0, yy, 118, "label", INK, a, maxw=ca - x0 - 170)
            for j, cx in enumerate((ca, cb)):
                box(c, cx - 80, yy - 120, cx + 80, yy + 40, DARK, a, 9, 14); u = grow(t, tc - 0.55 + 0.2 * k, 0.25)
                if j == 0: ln(c, [(cx - 50, yy - 40), (cx - 10, yy + 5), (cx + 60, yy - 100)], GREEN, 30, a, u)
                else: T(c, res, "?", cx, yy + 25, 170, "cond", ORANGE, a * u, "center")
    film.add(Paper(0, Y3 + 160, 2150, 2060, 1, L(3) - 0.15, eq, z=12, snd=[("tick", tc - .55 + .2 * k, .9, {}) for k in range(4)]))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: shown first, then agreed in writing
    Y4 = 14400
    tsh = W(4, "shown"); tg = W(4, "agreed")
    def tray(c, res, t, a, PW, H):
        box(c, -PW / 2 + 60, -H / 2 + 60, PW / 2 - 60, H / 2 - 60, (206, 190, 160), a)
        T(c, res, "THE NEW SAMPLE", 80, -H / 2 + 270, 140, "label", DARK, a, maxw=850); T(c, res, "SHOWN TO", 80, -H / 2 + 510, 210, "cond", DARK, a); T(c, res, "YOU FIRST", 80, -H / 2 + 760, 210, "cond", DARK, a)
        u = grow(t, tsh - 0.3, 0.45)
        c.save(); c.translate(-560 + 60 * (1 - u), 0); a2 = a * (0.35 + 0.65 * u)
        box(c, -360, 200, 340, 300, (0, 0, 0), 0.25 * a2, r=30); box(c, -380, -350, 320, 250, (246, 242, 232), a2, r=30); box(c, -380, -350, 320, 250, DARK, a2, 9, 30)
        c.save(); c.translate(-20, -70); c.scale(2.3, 2.3); tap(c, a2, B_COL, "B"); c.restore(); T(c, res, "PRODUCT B", -30, 215, 96, "cond", DARK, a2, "center", .05); c.restore()
    film.add(Paper(0, Y4 - 640, 2150, 1060, -1, L(4) - 0.15, tray, z=12, snd=[("slide", tsh - 0.3, 1, {})]))
    def nt(c, res, t, a, PW, H):
        x0 = -PW / 2 + 130; T(c, res, "SWAP NOTE", x0, -H / 2 + 230, 150, "label", INK, a); T(c, res, "SAMPLE  ·  NOT A REAL DOCUMENT", -x0, -H / 2 + 225, 64, "cond", RED, .9 * a, "right", .05)
        c.drawLine(x0, -H / 2 + 285, -x0, -H / 2 + 285, paint(INK, .8 * a, stroke=8))
        T(c, res, "A CHANGED TO B: AGREED", x0, -H / 2 + 500, 140, "marker", HAND, a, track=0, reveal=23 * ramp(t, tg - 0.1, 0.5), maxw=PW - 260)
        ln(c, [(x0, -H / 2 + 560), (x0 + 1780, -H / 2 + 548)], ORANGE, 24, a, grow(t, tg + 0.45, 0.35))
        ys = H / 2 - 210
        for k, s in enumerate(("OWNER", "CONTRACTOR")):
            xs = x0 + k * 990; ln(c, [(xs, ys), (xs + 880, ys)], INK, 9, a); T(c, res, s, xs, ys + 110, 92, "label", SUB, a); sign(c, xs + 60, ys - 30, 700, grow(t, tg + 0.35 + 0.2 * k, 0.4), a, 1 + 3 * k)
    film.add(Paper(0, Y4 + 570, 2150, 1160, 1, L(4) + 0.12, nt, z=13, snd=[("pencil", tg, 1, {"dur": .8})]))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: the engineer weighs A against B
    Y5 = 19400
    film.add(role(0, Y5 - 880, L(5) - 0.15, "ENGINEER", "IS THE SWAP REALLY EQUAL?", g_ruler))
    ts, tq = W(5, "swap"), W(5, "equal")
    def scale(c, res, t, a, PW, H):
        y0 = -340; v = t - ts + 0.6
        ang = 9 * math.cos(3.2 * v) * math.exp(-0.75 * v) if v > 0 else 9.0
        c.drawLine(0, y0, 0, 540, paint(DARK, a, stroke=46)); box(c, -330, 520, 330, 590, DARK, a, r=20)
        r = math.radians(ang); dx, dy = 660 * math.cos(r), 660 * math.sin(r)
        ln(c, [(-dx, y0 - dy), (dx, y0 + dy)], DARK, 38, a); c.drawCircle(0, y0, 52, paint((198, 176, 110), a)); c.drawCircle(0, y0, 52, paint(DARK, a, stroke=9))
        for sg, st, col, nm in ((-1, "A", A_COL, "A"), (1, "B", B_COL, "B")):
            px, py = sg * dx, y0 + sg * dy
            for q in (-250, 250): c.drawLine(px, py, px + q, py + 520, paint(DARK, a, stroke=9))
            p = skia.Path(); p.moveTo(px - 290, py + 520); p.quadTo(px, py + 680, px + 290, py + 520); p.close(); c.drawPath(p, paint((198, 176, 110), a)); c.drawPath(p, paint(DARK, a, stroke=9))
            c.save(); c.translate(px, py + 395); c.scale(1.5, 1.5); tap(c, a, col, st); c.restore()
            T(c, res, "PRODUCT " + nm, px, 790, 110, "cond", INK, a, "center", .05)
        u = ease_out_back(ramp(t, tq - 0.15, 0.3)) if t > tq - 0.15 else 0
        if u > 0:
            c.save(); c.translate(0, 60); c.scale(u, u); c.drawCircle(0, 0, 215, paint(ORANGE, a)); T(c, res, "=", -48, 95, 270, "cond", (255, 250, 240), a, "center", 0); T(c, res, "?", 82, 95, 250, "cond", (255, 250, 240), a, "center", 0); c.restore()
    film.add(Paper(0, Y5 + 380, 2150, 1700, 1, L(5) + 0.1, scale, z=12, snd=[("tab", tq - 0.15, 1.2, {})]))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, W, L, E, YS, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("SIGN A QUOTE", 270, 165)])
    fade_groups(film, cuts)
    cam_hook(shot, L, E)
    hold(shot, L, E, 2, Y2 - 30); hold(shot, L, E, 3, Y3 - 40); hold(shot, L, E, 4, Y4 - 30); hold(shot, L, E, 5, Y5 - 10)
    cam_save(shot, doc, L, E, YS)
    return film
