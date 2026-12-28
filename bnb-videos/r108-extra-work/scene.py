"""R108 · Quote Decoded · "Extra work? Get it in writing first". Document-board look (built on R63/R106).
One slam: the bill lands on "bill". Sample documents only: no amounts, rates or names."""
from docs_kit import *

HAND = (26, 40, 110)


def window(c, a, w, h, rgb=(236, 228, 208)):
    box(c, -w / 2, -h / 2, w / 2, h / 2, (150, 186, 206), a)
    for k in (-1, 0, 1): c.drawLine(k * w / 2, -h / 2, k * w / 2, h / 2, paint(WOOD, a, stroke=22))
    for y in (-h / 2, h / 2): c.drawLine(-w / 2 - 11, y, w / 2 + 11, y, paint(WOOD, a, stroke=22))
    c.drawLine(-w / 2 + 40, h / 5, -w / 5, -h / 3, paint((226, 240, 246), 0.8 * a, stroke=10))


def note_fn(t_what, t_cost, t_s1, t_s2, W_):
    """EXTRA WORK NOTE (SAMPLE). Times: when each part is written; signatures."""
    def fn(c, res, t, a, W, H):
        y = head(c, res, W, H, a, "EXTRA WORK NOTE", 180); x0 = -W / 2 + 130
        T(c, res, "WHAT'S CHANGING?", x0, y + 150, 104, "label", (70, 62, 54), a)
        u = ramp(t, t_what, 0.9)
        T(c, res, "ONE MORE WINDOW", x0, y + 330, 140, "marker", HAND, a, track=0, reveal=15 * min(1, 2 * u)); T(c, res, "IN THE KITCHEN", x0, y + 500, 140, "marker", HAND, a, track=0, reveal=14 * max(0, 2 * u - 1))
        c.save(); c.translate(W / 2 - 330, y + 330); window(c, a * (0.25 + 0.75 * grow(t, t_what, 0.4)), 330, 330); c.restore()
        T(c, res, "WHAT IT WILL COST?", x0, y + 730, 104, "label", (70, 62, 54), a)
        v = grow(t, t_cost, 0.35); r = (x0, y + 780, W / 2 - 130, y + 1030)
        box(c, *r, (252, 246, 222), a); box(c, *r, (150, 140, 120), a, 7)
        if v > 0: ln(c, [(r[0], r[1]), (r[2], r[1]), (r[2], r[3]), (r[0], r[3])], ORANGE, 24, a, v, close=True)
        T(c, res, "Rs.", x0 + 60, y + 955, 150, "mono", INK, a, track=0); blank(c, x0 + 400, W / 2 - 200, y + 965, a)
        T(c, res, "PRICE AGREED FIRST", x0 + 420, y + 925, 104, "marker", HAND, a, track=0, reveal=18 * ramp(t, t_cost + 0.1, 0.5))
        ys = H / 2 - 230
        for k, (s, tm) in enumerate((("OWNER", t_s1), ("CONTRACTOR", t_s2))):
            xs = x0 + k * 990; ln(c, [(xs, ys), (xs + 880, ys)], INK, 9, a); T(c, res, s, xs, ys + 115, 92, "label", SUB, a)
            sign(c, xs + 60, ys - 30, 700, grow(t, tm, 0.55), a, 1 + 3 * k); q = ramp(t, tm - 0.05, 0.6)
            if 0 < q < 1: pen(c, xs + 60 + 700 * q, ys - 40, a * min(1, q * 6), s=0.85)
    return fn


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # L01 hook: a plan with a "small change" note; the bill slams down
    T_LAND = W(1, "bill") + 0.05; T_OUT = E(1) - 0.35
    film.add(Headline("PRICE", 0, -2960, 300, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("BEFORE WORK.", 110, -2530, 240, 1.2, DARKT, t_out=T_OUT))
    def plan0(c, res, t, a, PW, H):
        sheet_blue(c, PW, H, a); c.save(); c.translate(0, -60); house_plan(c, res, a, 2200, 1500); c.restore()
        T(c, res, "SAMPLE PLAN  ·  NOT TO SCALE", -PW / 2 + 130, H / 2 - 90, 88, "mono", DRAW, a, track=0)
    film.add(Paper(-60, -880, 2750, 2000, -2, -1, plan0, z=9, pre=True))
    def st(c, res, t, a, PW, H):
        T(c, res, "SMALL CHANGE,", 0, -60, 190, "marker", (30, 28, 34), a, "center", 0, PW - 140); T(c, res, "NO PROBLEM", 0, 190, 190, "marker", (30, 28, 34), a, "center", 0, PW - 140)
    film.add(Paper(-640, -1130, 1350, 850, -6, -1, st, z=20, pre=True, tint=((246, 214, 92), 0.85)))
    def bill(c, res, t, a, PW, H):
        y = head(c, res, PW, H, a, "BILL", 260, y=-H / 2 + 330, nsize=70); x0 = -PW / 2 + 130
        for k in range(4):
            yy = y + 190 + k * 240; T(c, res, "EXTRA WORK", x0, yy, 128, "mono", INK, a, track=0); blank(c, x0 + 1000, -x0, yy + 6, a)
        c.drawLine(x0, y + 1030, -x0, y + 1030, paint(INK, 0.8 * a, stroke=8)); T(c, res, "TOTAL", x0, y + 1210, 150, "label", INK, a); T(c, res, "???", -x0, y + 1220, 190, "cond", RED, a, "right", 0.06)
    film.add(Paper(480, -480, 1900, 2150, 4, T_LAND - 0.55, bill, z=30, t_land=T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: a change from the plan, or from the quote = extra work
    Y2 = 4400
    tp, tq = W(2, "plan"), W(2, "quote")
    def p2(c, res, t, a, PW, H):
        sheet_blue(c, PW, H, a); c.save(); c.translate(-20, -50); house_plan(c, res, a, 1600, 770, 1, extra="wall", extra_u=grow(t, tp - 0.1, 0.45)); c.restore()
        T(c, res, "SAMPLE PLAN", -PW / 2 + 120, H / 2 - 70, 84, "mono", DRAW, a, track=0); T(c, res, "+ ONE WALL", PW / 2 - 120, H / 2 - 66, 110, "marker", (200, 60, 4), a * grow(t, tp, 0.3), "right", 0)
    film.add(Paper(0, Y2 - 650, 2150, 1080, -1, L(2) - 0.15, p2, z=12, snd=[("marker", tp - 0.1, 1, {})]))
    def q2(c, res, t, a, PW, H):
        x0 = -PW / 2 + 130; T(c, res, "SAMPLE QUOTE", x0, -H / 2 + 210, 120, "label", INK, a)
        for k, (ic, s) in enumerate((("tile", "FLOOR TILES"), ("paint", "PAINTING"))):
            yy = -H / 2 + 375 + k * 215; icon(c, ic, x0 + 90, yy, 0.95, a); T(c, res, s, x0 + 260, yy + 42, 116, "label", INK, a); blank(c, 300, -x0, yy + 46, a)
        yy = -H / 2 + 830; T(c, res, "+ KITCHEN SHELF", x0 + 40, yy, 140, "marker", (200, 60, 4), a, track=0, reveal=15 * ramp(t, tq - 0.1, 0.4))
    film.add(Paper(0, Y2 + 720, 2150, 1000, 1, L(2) + 0.12, q2, z=13, snd=[("pencil", tq - 0.1, 1, {"dur": 0.4})]))
    film.add(Tag("= EXTRA WORK", 0, Y2 - 95, 205, -1.5, W(2, "extra") - 0.05))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: write what is changing and what it costs, before it starts
    Y3 = 9400; far = 9e9
    film.add(Paper(0, Y3 - 40, 2150, 2170, -1, L(3) - 0.15, note_fn(W(3, "write"), W(3, "cost") - 0.75, far, far, W), z=12,
                   snd=[("pencil", W(3, "write"), 1, {"dur": 0.9}), ("marker", W(3, "cost") - 0.75, 1, {})]))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: both sign, even a simple note
    Y4 = 14400
    t1, t2 = W(4, "both") + 0.25, W(4, "sign") + 0.35; ts = W(4, "simple")
    def simple(c, res, t, a, PW, H):
        x0 = -PW / 2 + 130; T(c, res, "SAMPLE NOTE", x0, -H / 2 + 190, 80, "cond", RED, 0.9 * a, track=0.06)
        T(c, res, "ONE MORE WINDOW, KITCHEN", x0, -H / 2 + 390, 130, "marker", HAND, a, track=0, maxw=PW - 260); T(c, res, "COST AGREED:  Rs. ______", x0, -H / 2 + 580, 130, "marker", HAND, a, track=0, maxw=PW - 260)
        ys = H / 2 - 220
        for k, (s, tm) in enumerate((("OWNER", t1), ("CONTRACTOR", t2))):
            xs = x0 + k * 990; ln(c, [(xs, ys), (xs + 880, ys)], INK, 9, a); T(c, res, s, xs, ys + 110, 92, "label", SUB, a); sign(c, xs + 60, ys - 30, 700, grow(t, tm, 0.5), a, 1 + 3 * k)
            q = ramp(t, tm - 0.05, 0.55)
            if q > 0 and (k == 1 or q < 1): pen(c, xs + 60 + 700 * q, ys - 40, a * min(1, q * 6), s=0.85)
        ln(c, [(x0 - 30, -H / 2 + 640), (x0 + 1500, -H / 2 + 628)], ORANGE, 24, a, grow(t, ts, 0.4))
    film.add(Paper(0, Y4 - 330, 2150, 1500, -1.5, L(4) - 0.15, simple, z=12, tint=((250, 236, 170), 0.55),
                   snd=[("pencil", t1, 1, {"dur": .5}), ("pencil", t2, 1, {"dur": .5}), ("marker", ts, 1, {})]))
    for k, (s, tm) in enumerate((("OWNER SIGNED", t1 + .5), ("CONTRACTOR SIGNED", t2 + .5))):
        def chip(c, res, t, a, PW, H, s=s, tm=tm):
            u = grow(t, tm, 0.3); box(c, -PW / 2 + 60, -75, -PW / 2 + 210, 75, DARK, a, 10, 12); ln(c, [(-PW / 2 + 75, -10), (-PW / 2 + 125, 50), (-PW / 2 + 235, -110)], GREEN, 34, a, u)
            T(c, res, s, -PW / 2 + 290, 48, 130, "cond", INK, a * (0.35 + 0.65 * u), track=0.03, maxw=PW - 340)
        film.add(Paper(-550 + 1100 * k, Y4 + 830, 1030, 440, (-1, 1.5)[k], L(4) + 0.1 + .1 * k, chip, z=13, tapes=False, snd=[("tick", tm, 1, {})]))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: notes kept together, then the final bill is easy to check
    Y5 = 19400
    names = ("WINDOW", "SHELF", "SWITCH")
    tk = [W(5, "keep") + 0.05, W(5, "these"), W(5, "together") - 0.1]
    for k, nm in enumerate(names):
        def nf(c, res, t, a, PW, H, nm=nm):
            T(c, res, nm, -PW / 2 + 90, -H / 2 + 300, 130, "marker", HAND, a, track=0, maxw=PW - 150); T(c, res, "SAMPLE NOTE", -PW / 2 + 90, -H / 2 + 420, 62, "cond", RED, .9 * a)
            for j in (0, 1): c.drawLine(-PW / 2 + 90, -H / 2 + 520 + j * 80, PW / 2 - 120, -H / 2 + 520 + j * 80, paint(GREY, .5 * a, stroke=14))
            sign(c, -PW / 2 + 100, H / 2 - 110, 220, 1, a, 2); sign(c, 60, H / 2 - 110, 220, 1, a, 5)
        film.add(Paper(-700 + 700 * k, Y5 - 660 + (30, -20, 20)[k], 720, 960, (-5, 1, 5)[k], L(5) - 0.15 + 0.14 * k, nf, z=12 + k, tint=((250, 236, 170), 0.55), tapes=False))
    def clip(c, res, t, a):
        box(c, -1060, -64, 1060, 64, (0, 0, 0), .35 * a, r=20); box(c, -1060, -80, 1060, 44, ORANGE, a, r=20); T(c, res, "ALL NOTES TOGETHER", 0, 26, 112, "cond", (255, 250, 240), a, "center", 0.06)
    film.add(Art(0, Y5 - 1075, tk[2] - 0.1, clip, z=30, snd=[("tab", tk[2], 1.2, {})]))
    tb = W(5, "final"); te = W(5, "easy")
    def fb(c, res, t, a, PW, H):
        x0 = -PW / 2 + 130; T(c, res, "FINAL BILL", x0, -H / 2 + 240, 160, "label", INK, a); T(c, res, "SAMPLE", -x0, -H / 2 + 235, 90, "cond", RED, .9 * a, "right", .06)
        c.drawLine(x0, -H / 2 + 290, -x0, -H / 2 + 290, paint(INK, .8 * a, stroke=8))
        for k, nm in enumerate(names):
            yy = -H / 2 + 460 + k * 215; T(c, res, "EXTRA: " + nm, x0, yy, 118, "mono", INK, a, track=0); u = grow(t, te - 0.25 + 0.25 * k, 0.25)
            ln(c, [(PW / 2 - 330, yy - 50), (PW / 2 - 265, yy + 20), (PW / 2 - 130, yy - 130)], GREEN, 32, a, u); T(c, res, "HAS A NOTE", PW / 2 - 390, yy, 84, "mono", GREEN, a * u, "right", 0)
    film.add(Paper(0, Y5 + 640, 2150, 1080, 1, L(5) + 0.3, fb, z=20, snd=[("tick", te - .25 + .25 * k, .9, {}) for k in range(3)]))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, W, L, E, YS, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("CHANGE ANYTHING", 270, 142)])
    fade_groups(film, cuts)
    cam_hook(shot, L, E)
    hold(shot, L, E, 2, Y2 - 40); hold(shot, L, E, 3, Y3 - 30); hold(shot, L, E, 4, Y4 - 30); hold(shot, L, E, 5, Y5 - 40)
    cam_save(shot, doc, L, E, YS)
    return film
