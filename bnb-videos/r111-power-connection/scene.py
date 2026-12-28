"""R111 · Paper Trail · "Apply for the power connection early". Document-board look (built on R63/R106).
One slam: the sample application lands on "power". No document list, fee, timeline or office rule is stated."""
from docs_kit import *

SKY, NIGHT = (150, 178, 200), (58, 74, 104)


def house(c, a, lit=0.0, stage=4):
    """Front view of a small two-floor home, about 1000 x 860 units, ground line at y=400.
    stage: 1 foundation, 2 walls (raw brick), 3 wiring in the walls, 4 finished."""
    c.drawLine(-560, 400, 560, 400, paint(DARK, a, stroke=12))
    if stage == 1:
        c.drawPath(pth([(-460, 400), (-460, 520), (460, 520), (460, 400)], True), paint((150, 124, 94), a))
        for x in (-360, -120, 120, 360):
            box(c, x - 80, 470, x + 80, 515, (178, 178, 172), a); box(c, x - 80, 470, x + 80, 515, DARK, a, 7); box(c, x - 28, 250, x + 28, 470, (178, 178, 172), a); box(c, x - 28, 250, x + 28, 470, DARK, a, 7)
            for q in (-14, 14): c.drawLine(x + q, 170, x + q, 250, paint(DARK, a, stroke=8))
        return
    if stage < 4:
        brick_wall(c, a, -400, -60, 400, 400, 100, 44); box(c, -400, -60, 400, 400, DARK, a, 10); box(c, -440, -100, 440, -56, (178, 178, 172), a); box(c, -440, -100, 440, -56, DARK, a, 8)
        for x in (-260, 260): box(c, x - 80, 60, x + 80, 210, (90, 76, 66), a); box(c, x - 80, 60, x + 80, 210, DARK, a, 8)
        box(c, -65, 150, 65, 400, (90, 76, 66), a); box(c, -65, 150, 65, 400, DARK, a, 8)
        if stage == 3:
            for pts in ([(-140, -56), (-140, 250)], [(-140, 0), (140, 0), (140, 250)]): ln(c, pts, (246, 206, 46), 20, a)
            for x in (-140, 140): box(c, x - 34, 250, x + 34, 320, (236, 236, 230), a); box(c, x - 34, 250, x + 34, 320, DARK, a, 7)
        return
    box(c, -400, 0, 400, 400, (236, 224, 200), a); box(c, -400, 0, 400, 400, DARK, a, 10)
    box(c, -400, -380, 180, 0, (226, 210, 180), a); box(c, -400, -380, 180, 0, DARK, a, 10)
    box(c, -440, -430, 220, -376, (150, 96, 70), a); box(c, -440, -430, 220, -376, DARK, a, 8); box(c, -430, -24, 440, 24, (150, 96, 70), a); box(c, -430, -24, 440, 24, DARK, a, 8)
    for x in range(210, 420, 42): c.drawLine(x, -150, x, -24, paint(DARK, a, stroke=8))
    c.drawLine(190, -150, 430, -150, paint(DARK, a, stroke=14))
    win = tuple(int(x + (y - x) * lit) for x, y in zip((70, 82, 100), (252, 222, 110)))
    for (x0, y0, w, h) in ((-320, -280, 170, 170), (-70, -280, 170, 170), (-320, 110, 170, 170), (190, 110, 150, 170)):
        box(c, x0, y0, x0 + w, y0 + h, win, a); box(c, x0, y0, x0 + w, y0 + h, DARK, a, 10); c.drawLine(x0 + w / 2, y0, x0 + w / 2, y0 + h, paint(DARK, a, stroke=7))
    box(c, -60, 150, 90, 400, (124, 78, 48), a); box(c, -60, 150, 90, 400, DARK, a, 9); c.drawCircle(62, 285, 11, paint((230, 200, 120), a))


def pole(c, x, a):
    c.drawLine(x, 410, x, -520, paint((92, 80, 70), a, stroke=40)); c.drawLine(x - 150, -450, x + 150, -450, paint((92, 80, 70), a, stroke=26))
    for q in (-130, 0, 130): box(c, x + q - 13, -496, x + q + 13, -452, (220, 220, 214), a, r=6)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # L01 hook: finished home, dark windows, the wire stops short
    T_LAND = W(1, "power") + 0.05; T_OUT = E(1) - 0.45
    film.add(Headline("START THE", 0, -2960, 250, -1.5, DARKT, t_out=T_OUT)); film.add(Headline("PAPERWORK EARLY.", 60, -2570, 260, 1.2, ORANGE, t_out=T_OUT))
    tg = W(1, "is", 1)
    def scene1(c, res, t, a, PW, H):
        r = skia.Rect.MakeLTRB(-PW / 2 + 80, -H / 2 + 80, PW / 2 - 80, H / 2 - 80); c.save(); c.clipRect(r)
        c.drawRect(r, paint(NIGHT, a)); c.drawRect(skia.Rect.MakeLTRB(r.left(), 660, r.right(), r.bottom()), paint((74, 84, 70), a)); c.drawCircle(950, -760, 90, paint((240, 236, 214), a))
        c.save(); c.translate(-330, 140); c.scale(1.3, 1.3); house(c, a); c.restore()
        c.save(); c.translate(0, 140); c.scale(1.3, 1.3); pole(c, 800, a); c.restore()
        p = skia.Path(); p.moveTo(1040 - 170, -445); p.quadTo(700, -330, 520, -330); q = paint((20, 20, 24), a, stroke=16); c.drawPath(p, q)
        g = skia.Path(); g.moveTo(500, -330); g.quadTo(200, -330, -40, -390); u = 0.45 + 0.55 * grow(t, tg, 0.3)
        gp = paint((236, 230, 214), 0.9 * a * u, stroke=12); gp.setPathEffect(skia.DashPathEffect.Make([34, 26], 0)); c.drawPath(g, gp); ln(c, [(520, -330), (492, -306)], (200, 140, 60), 14, a); ln(c, [(520, -330), (488, -340)], (200, 140, 60), 14, a)
        c.restore()
        T(c, res, "NOT CONNECTED YET", 250, -490, 128, "cond", (250, 246, 236), a * grow(t, tg, 0.3), "center", 0.04)
    film.add(Paper(0, -790, 2900, 2200, -1.5, -1, scene1, z=9, pre=True, tapes=False, pin=True))
    def app(c, res, t, a, PW, H):
        T(c, res, "APPLICATION", -PW / 2 + 120, -H / 2 + 260, 190, "label", INK, a, maxw=PW - 480); T(c, res, "POWER CONNECTION", -PW / 2 + 120, -H / 2 + 440, 150, "cond", INK, a, track=.04); T(c, res, "SAMPLE  ·  NOT A REAL DOCUMENT", -PW / 2 + 120, -H / 2 + 550, 74, "cond", RED, .9 * a, track=.05)
        icon(c, "bolt", PW / 2 - 210, -H / 2 + 330, 2.0, a); c.drawLine(-PW / 2 + 120, -H / 2 + 600, PW / 2 - 120, -H / 2 + 600, paint(INK, .8 * a, stroke=8))
        for k in range(2): blank(c, -PW / 2 + 120, PW / 2 - 120 - 300 * k, -H / 2 + 760 + 150 * k, a)
    film.add(Paper(260, 150, 2100, 1060, 3, T_LAND - 0.55, app, z=30, t_land=T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: it can take time; several papers
    Y2 = 4400
    tt, tp = W(2, "time"), W(2, "several")
    def clock(c, res, t, a, PW, H):
        cx, cy, R_ = -PW / 2 + 520, 0, 370; v = max(0, t - L(2)) * 1.3
        c.drawArc(skia.Rect.MakeXYWH(cx - R_ + 40, cy - R_ + 40, 2 * R_ - 80, 2 * R_ - 80), -90, min(360, 95 * v), True, paint(ORANGE, .9 * a))
        c.drawCircle(cx, cy, R_, paint(DARK, a, stroke=40))
        for k in range(12):
            q = math.radians(30 * k); c.drawLine(cx + (R_ - 40) * math.cos(q), cy + (R_ - 40) * math.sin(q), cx + (R_ - 90) * math.cos(q), cy + (R_ - 90) * math.sin(q), paint(DARK, a, stroke=14))
        for ang, l_, w_ in ((95 * v - 90, 275, 24), (95 * v / 12 - 90, 180, 34)):
            q = math.radians(ang); ln(c, [(cx, cy), (cx + l_ * math.cos(q), cy + l_ * math.sin(q))], DARK, w_, a)
        c.drawCircle(cx, cy, 30, paint(DARK, a)); T(c, res, "IT CAN", 90, -70, 220, "cond", INK, a, track=.04); T(c, res, "TAKE TIME", 90, 190, 220, "cond", INK, a, track=.04, maxw=PW / 2 - 190)
    film.add(Paper(0, Y2 - 640, 2150, 1060, -1, L(2) - 0.15, clock, z=12))
    for k in range(4):
        def pap(c, res, t, a, PW, H, k=k):
            T(c, res, "PAPER", 0, -H / 2 + 210, 120, "label", INK, a, "center"); T(c, res, "SAMPLE", 0, -H / 2 + 300, 66, "cond", RED, .9 * a, "center", .06)
            greek(c, -PW / 2 + 80, PW / 2 - 80, -H / 2 + 420, a, 5, 90, 18, 3 + k)
            v = grow(t, tp - 0.1 + 0.15 * k, 0.3)
            if k % 2: ink_stamp(c, res, PW / 2 - 190, H / 2 - 190, 105, -12, a * v)
            else: sign(c, -PW / 2 + 100, H / 2 - 150, 330, v, a, k + 1)
        film.add(Paper(-795 + 530 * k, Y2 + 570 + (20, -20, 10, -10)[k], 640, 1060, (-5, -1.5, 2, 5)[k], L(2) + 0.12 + 0.3 * k, pap, z=13 + k, tapes=False))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: ask the local office, well before moving in
    Y3 = 9400
    tn, tm = W(3, "needed"), W(3, "move")
    def office(c, res, t, a, PW, H):
        c.save(); c.translate(-560, 30)
        box(c, -400, -250, 400, 400, (206, 214, 210), a); box(c, -400, -250, 400, 400, DARK, a, 10); box(c, -440, -300, 440, -240, (120, 130, 130), a); box(c, -440, -300, 440, -240, DARK, a, 8)
        box(c, -350, -205, 350, -75, (46, 70, 110), a, r=10); T(c, res, "ELECTRICITY OFFICE", 0, -110, 96, "cond", (250, 246, 236), a, "center", .04, 640)
        for x in (-250, 250): box(c, x - 85, 10, x + 85, 170, (150, 186, 206), a); box(c, x - 85, 10, x + 85, 170, DARK, a, 8)
        box(c, -90, 60, 90, 400, (150, 186, 206), a); box(c, -90, 60, 90, 400, DARK, a, 9); c.drawLine(0, 60, 0, 400, paint(DARK, a, stroke=7)); c.restore()
        c.save(); c.translate(520, 20); c.rotate(3); box(c, -430, -330, 430, 370, (0, 0, 0), .25 * a, r=8); box(c, -440, -350, 420, 350, (250, 246, 232), a, r=8); box(c, -440, -350, 420, 350, DARK, a, 7, 8)
        T(c, res, "ASK:", -380, -190, 130, "marker", (26, 40, 110), a, track=0); T(c, res, "WHAT'S NEEDED?", -380, -40, 130, "marker", (26, 40, 110), a, track=0, maxw=750, reveal=14 * ramp(t, W(3, "what") - .05, .4))
        for k in range(2): box(c, -380, 70 + k * 130, -300, 150 + k * 130, DARK, a, 8, 8); blank(c, -260, 360, 145 + k * 130, a)
        c.restore()
    film.add(Paper(0, Y3 - 610, 2150, 1120, -1, L(3) - 0.15, office, z=12, snd=[("pencil", tn - .2, 1, {"dur": .4})]))
    twl = W(3, "well")
    def tl(c, res, t, a, PW, H):
        x0, x1, y = -PW / 2 + 290, PW / 2 - 470, 230; u = grow(t, twl, 0.8)
        ln(c, [(x0, y), (x1, y)], GREY, 26, a); ln(c, [(x0, y), (x1 - 60, y)], ORANGE, 26, a, u)
        c.drawCircle(x0, y, 74, paint(ORANGE, a)); ln(c, [(x0 - 32, y + 2), (x0 - 8, y + 28), (x0 + 36, y - 30)], (255, 250, 240), 17, a)
        T(c, res, "ASK HERE", x0 - 160, y - 150, 150, "cond", INK, a, track=.04); T(c, res, "WELL BEFORE", (x0 + x1) / 2 + 60, y + 170, 130, "cond", (200, 60, 4), a * u, "center", .05)
        c.save(); c.translate(x1 + 100, y - 185); c.scale(.62, .62); house(c, a * (.45 + .55 * grow(t, tm - .1, .3)), grow(t, tm, .3)); c.restore(); T(c, res, "MOVE IN", x1 + 100, y + 190, 130, "cond", INK, a, "center", .04)
    film.add(Paper(0, Y3 + 600, 2150, 1080, 1, L(3) + 0.12, tl, z=13, snd=[("slide", twl, 1, {}), ("tab", tm, 1, {})]))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: copies of the property papers and the approved plan
    Y4 = 14400
    tcp, tpr, tpl, tr = W(4, "copies"), W(4, "property"), W(4, "approved"), W(4, "ready")
    def prop(c, res, t, a, PW, H):
        T(c, res, "PROPERTY", -PW / 2 + 90, -H / 2 + 230, 150, "label", INK, a, maxw=PW - 180); T(c, res, "PAPERS", -PW / 2 + 90, -H / 2 + 390, 150, "label", INK, a); T(c, res, "SAMPLE", -PW / 2 + 90, -H / 2 + 490, 74, "cond", RED, .9 * a, track=.06)
        greek(c, -PW / 2 + 90, PW / 2 - 90, -H / 2 + 610, a, 5, 95, 20); ink_stamp(c, res, PW / 2 - 250, H / 2 - 230, 140, -12, a)
    def plan(c, res, t, a, PW, H):
        sheet_blue(c, PW, H, a); T(c, res, "APPROVED", -PW / 2 + 90, -H / 2 + 230, 150, "label", DRAW, a, maxw=PW - 180); T(c, res, "PLAN", -PW / 2 + 90, -H / 2 + 390, 150, "label", DRAW, a); T(c, res, "SAMPLE", -PW / 2 + 90, -H / 2 + 490, 74, "cond", RED, .9 * a, track=.06)
        c.save(); c.translate(0, 270); house_plan(c, res, a, 840, 760, names=False); c.restore()
    blankp = lambda tint: (lambda c, res, t, a, PW, H: (c.drawRect(skia.Rect.MakeXYWH(-PW / 2, -H / 2, PW, H), paint(tint, .35 * a)), T(c, res, "COPY", PW / 2 - 60, -H / 2 + 130, 110, "cond", SUB, a, "right", .06)))
    for k, (sx, fn, tk) in enumerate(((-560, prop, tpr), (560, plan, tpl))):
        for j in (2, 1):
            film.add(Paper(sx + 26 * j, Y4 - 110 - 150 * j, 930, 1300, 0.8 * j, tcp - 0.1 + 0.15 * (3 - j) + .1 * k, blankp((206, 222, 236) if k else (240, 236, 224)), z=11 - j, tapes=False))
        film.add(Paper(sx - 20, Y4 - 60, 960, 1400, (-1.5, 1)[k], L(4) - 0.15 + 0.15 * k, fn, z=12))
        film.add(Tick(sx + 310, Y4 + 460, 300, tk + 0.3, width=54))
    def fold(c, res, t, a, PW, H):
        T(c, res, "KEEP THEM READY", 0, 70, 230, "cond", (255, 250, 240), a * (.55 + .45 * grow(t, tr, .3)), "center", .05)
        ln(c, [(-760, 125), (760, 112)], ORANGE, 32, a, grow(t, tr - .05, .35))
    film.add(Paper(0, Y4 + 960, 2150, 520, -1, L(4) + 0.2, fold, z=20, tapes=False, tint=((96, 66, 42), .92), snd=[("marker", tr - .05, 1, {})]))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: the electrician tells you which stage
    Y5 = 19400
    film.add(role(0, Y5 - 880, L(5) - 0.15, "ELECTRICIAN", "CAN TELL YOU WHEN TO APPLY", lambda c, res, a, x, y: icon(c, "bolt", x, y, 1.9, a)))
    tst = W(5, "which")
    for k, nm in enumerate(("FOUNDATION", "WALLS", "WIRING", "FINISHED")):
        def stg(c, res, t, a, PW, H, k=k, nm=nm):
            box(c, -PW / 2 + 45, -H / 2 + 45, PW / 2 - 45, H / 2 - 190, SKY, a); c.save(); c.clipRect(skia.Rect.MakeLTRB(-PW / 2 + 45, -H / 2 + 45, PW / 2 - 45, H / 2 - 190))
            ty, sc = ((-170, .7), (-90, .7), (-90, .7), (-40, .58))[k]; c.translate(0, ty); c.scale(sc, sc); box(c, -1000, 400, 1000, 900, (150, 124, 94), a); house(c, a, 0, k + 1); c.restore()
            T(c, res, nm, 0, H / 2 - 60, 125, "cond", INK, a, "center", .05)
        film.add(Paper(-545 + 1090 * (k % 2), Y5 - 60 + 850 * (k // 2), 1040, 800, (-1.5, 1, 1, -1)[k], L(5) + 0.05 + 0.1 * k, stg, z=12, tapes=False))
    def mark(c, res, t, a):
        s = min(3, int(max(0, t - tst) / 0.22)); last = t > tst + 0.9
        for k in range(4):
            if k <= s:
                x, y = -545 + 1090 * (k % 2) + 380, -290 + 850 * (k // 2); u = ease_out_back(ramp(t, tst + .22 * k, .2)); c.save(); c.translate(x, y); c.scale(u, u); c.drawCircle(0, 0, 120, paint(ORANGE, a)); T(c, res, "?", 0, 72, 205, "cond", (255, 250, 240), a, "center", 0); c.restore()
    film.add(Art(0, Y5, tst, mark, z=40, anim="none", snd=[("tab", tst + .22 * k, 1, {}) for k in range(4)]))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, W, L, E, YS, [("SAVE THIS", -260, 215), ("BEFORE YOUR", 20, 170), ("HOUSE IS READY", 270, 150)])
    fade_groups(film, cuts)
    cam_hook(shot, L, E)
    hold(shot, L, E, 2, Y2 - 40); hold(shot, L, E, 3, Y3 - 30); hold(shot, L, E, 4, Y4 - 10); hold(shot, L, E, 5, Y5 - 20)
    cam_save(shot, doc, L, E, YS)
    return film
