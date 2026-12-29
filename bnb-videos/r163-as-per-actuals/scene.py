"""R163 · Quote Decoded · "As per actuals" isn't a price. Board style (cork hook, dark desk after).
One slam: the NOT A PRICE stamp on "price". No amounts, rates or sizes anywhere: blank lines and drawn ranges only."""
from s6_kit import *

ROWS = [("CEMENT", None), ("STEEL", None), ("DIGGING", "AS PER ACTUALS"), ("LABOUR", None)]


def pit(c, a, hidden=1.0):
    """Section through the ground: open trench with a spade; below it, what nobody can see."""
    box(c, -1000, -560, 2000, 300, (206, 222, 232), None, a)
    soil(c, -1000, -260, 2000, 460, a, (168, 122, 82), 3, 26); soil(c, -1000, 200, 2000, 420, a, (110, 80, 58), 8, 10)
    poly(c, [(-420, -262), (420, -262), (340, 150), (-340, 150)], (206, 222, 232)); poly(c, [(-420, -262), (-340, 150), (340, 150), (420, -262)], None, (DARK, 12), a, False)
    c.drawLine(-1000, -260, -420, -260, paint((84, 120, 60), a, stroke=26)); c.drawLine(420, -260, 1000, -260, paint((84, 120, 60), a, stroke=26))
    p = skia.Path(); p.moveTo(500, -270); p.quadTo(700, -480, 930, -270); p.close(); c.drawPath(p, paint((168, 122, 82), a)); c.drawPath(p, paint(DARK, a, stroke=8))


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    TS = W(1, "price") - 0.06; T_OUT = TS + 0.12
    film.add(Headline("ASK FOR", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("A RANGE.", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(0, -760, 2150, 2100, -1.5, -1, quote_fn(ROWS, 2150, 2100, xd=-60), k=1.32))
    film.add(PenMark("highlight", 590, -742, 1330, t_in=W(1, "per") - 0.1, dur=0.5, width=230, rot=-1.5, rgb=ORANGE))
    film.add(SlamStamp("NOT A PRICE", 250, -60, 400, -8, TS, rgb=RED))
    cuts = [(len(film.items), E(1) + 0.12)]

    # L02: the bill just keeps getting longer
    Y = 4300; t0, t1 = W(2, "pay") - 0.1, W(2, "cost") + 0.1
    def roll(c, res, t, a):
        u = ease_in_out(ramp(t, t0, t1 - t0)); H = 700 + 1420 * u; W_ = 1250
        c.drawRect(rect(-W_ / 2 + 14, -1010, W_, H), paint((0, 0, 0), .5 * a, blur=26)); box(c, -W_ / 2, -1040, W_, H, (250, 247, 240), None, a)
        c.save(); c.clipRect(rect(-W_ / 2, -1040, W_, H))
        draw_text(c, res, "BILL", -W_ / 2 + 90, -790, 170, "label", INK, a, .03); draw_text(c, res, "(SAMPLE)", W_ / 2 - 90, -790, 84, "cond", RED, .9 * a, .06, "right")
        c.drawLine(-W_ / 2 + 90, -730, W_ / 2 - 90, -730, paint(INK, a, stroke=8))
        for k, n in enumerate(("DIGGING", "MORE DIGGING", "ROCK", "WATER PUMPING", "CARTING SOIL", "ONE MORE DAY", "EXTRA LABOUR")):
            y = -590 + k * 185
            draw_text(c, res, n, -W_ / 2 + 90, y, 80, "mono", INK, a); blank(c, 260, W_ / 2 - 90, y + 8, a)
        c.restore()
        n = 20; yb = -1040 + H; p = skia.Path(); p.moveTo(-W_ / 2, yb - 4)
        for k in range(n): p.lineTo(-W_ / 2 + (k + .5) * W_ / n, yb + 44); p.lineTo(-W_ / 2 + (k + 1) * W_ / n, yb - 4)
        p.close(); c.drawPath(p, paint((250, 247, 240), a))
        box(c, -W_ / 2 - 90, -1130, W_ + 180, 150, (66, 70, 78), (DARK, 10), a, 50)
        if u > .02: arrow(c, W_ / 2 + 150, -800, W_ / 2 + 150, -1040 + H, ORANGE, 34, 1, a)
    film.add(Ghost(L(2) - .1, lambda c, res, t, a, Y=Y: (c.save(), c.translate(0, Y + 80), roll(c, res, t, a), c.restore()), z=12, snd="pop"))
    sfx(film, "tape", t0, .5); film.add(Tag("NO LIMIT WRITTEN", -120, Y + 840, 160, -3, W(2, "turns") - .05))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: digging, and what's hidden below
    Y = 9200; tb = W(3, "nobody") - .1
    def dig(c, res, t, a):
        pit(c, a); d = 40 * abs(math.sin((t - L(3)) * 3.2)) if t < tb else 0
        c.save(); c.translate(-60, 150 - d); c.rotate(9); spade_art(c, a, .86); c.restore()
        u = eo(t, tb, .6)
        if u > 0:
            dashbox(c, -900, 225, 1800, 360, (250, 246, 238), 11, a * u)
            c.drawOval(rect(-700, 330, 420, 210), paint((150, 146, 140), a * u)); c.drawOval(rect(-700, 330, 420, 210), paint(DARK, a * u, stroke=9))
            for k in range(3):
                q = skia.Path(); q.moveTo(380, 400 + k * 60); q.cubicTo(500, 350 + k * 60, 600, 450 + k * 60, 780, 400 + k * 60); c.drawPath(q, paint((128, 176, 216), a * u, stroke=16))
            draw_text(c, res, "?", 40, 540, 380, "cond", ORANGE, a * u, 0, "center")
    film.add(Art(0, Y - 60, 2140, 1330, -1, L(3) - .15, dig))
    film.add(Tag("CAN BE FAIR FOR DIGGING", 0, Y - 1080, 150, -1.5, W(3, "fair") - .1, rgb=GREEN)); film.add(Tag("ROCK?", -520, Y + 760, 130, -2, W(3, "see") - .05, rgb=DARKT)); film.add(Tag("WATER?", 560, Y + 760, 130, 2, W(3, "whats") - .05, rgb=DARKT))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: a range, and how it is measured
    Y = 14100; tr, tm = W(4, "range"), W(4, "measured")
    def rng_card(c, res, t, a):
        draw_text(c, res, "LIKELY RANGE", -950, -170, 130, "label", INK, a, .03); u = eo(t, tr - .15, .6)
        c.drawLine(-860, 130, 860, 130, paint(GREY, .8 * a, stroke=26)); 
        if u > 0: c.drawLine(-430, 130, -430 + 900 * u, 130, paint(ORANGE, a, stroke=78))
        for x, s in ((-430, "FROM"), (470, "TO")):
            c.drawLine(x, 40, x, 220, paint(INK, a, stroke=18)); draw_text(c, res, s, x, 0, 84, "label", INK, a, .04, "center"); blank(c, x - 190, x + 190, 330, a)
    def meas(c, res, t, a):
        soil(c, -1000, -130, 2000, 560, a, (168, 122, 82), 5, 22)
        A = [(-620, 60), (420, 60), (620, -90), (-420, -90)]; poly(c, A, (96, 66, 46), (DARK, 10), a)
        poly(c, [(-620, 60), (420, 60), (420, 330), (-620, 330)], (126, 90, 62), (DARK, 10), a); poly(c, [(420, 60), (620, -90), (620, 180), (420, 330)], (106, 74, 50), (DARK, 10), a)
        for k, (p, q, s, lx, ly) in enumerate((((-620, 390), (420, 390), "LENGTH", -100, 372), ((480, 366), (690, 200), "WIDTH", 840, 345), ((-670, 60), (-670, 330), "DEPTH", -835, 210))):
            u = eo(t, tm - .75 + k * .28, .35)
            arrow(c, *p, *q, (250, 246, 238), 16, u, a, True)
            if u > 0: draw_text(c, res, s, lx, ly - (60 if k == 0 else 0), 68, "label", (250, 246, 238), a * u, .03, "center")
        draw_text(c, res, "HOW IS IT MEASURED?", -950, -290, 120, "label", INK, a, .03)
    film.add(Art(0, Y - 700, 2140, 820, 1, L(4) - .15, rng_card)); film.add(Art(0, Y + 520, 2140, 1020, -1, L(4) + .2, meas))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: write it down: bills first, then payment
    Y = 19000; tw = W(5, "write")
    for i, (dx, r) in enumerate(((-640, -7), (0, 2), (640, 8))):
        film.add(Art(dx, Y - 640 + abs(dx) * .06, 700, 960, r, L(5) - .1 + .16 * i, lambda c, res, t, a: bill_art(c, res, a), fill=None, z=11))
    def note(c, res, t, a):
        draw_text(c, res, "NOTES IN THE QUOTE", -960, -230, 100, "label", SUB, a, .04)
        s1, s2 = "Bills shown first.", "Then I pay."
        for y in (20, 270): c.drawLine(-960, y + 45, 960, y + 45, paint((90, 130, 190), .5 * a, stroke=5))
        n1 = len(s1) * ramp(t, tw - .05, .9); n2 = len(s2) * ramp(t, W(5, "before") - .1, .6)
        draw_text(c, res, s1, -930, 10, 190, "marker", INK, a, 0, "left", n1); draw_text(c, res, s2, -930, 260, 190, "marker", ORANGE, a, 0, "left", n2)
        f = res.font("marker", 190); 
        if n2 > 0: q = s2[:int(n2)]; x, y = -930 + text_width(res, q, 190, "marker") if q else -930, 250
        else: q = s1[:int(n1)]; x, y = -930 + text_width(res, q, 190, "marker") if q else -930, 0
        c.save(); c.translate(x + 40, y); pen_art(c, a, .8); c.restore()
    film.add(Art(0, Y + 560, 2200, 860, -1, L(5) + .05, note, z=20))
    cuts.append((len(film.items), E(5) + 0.1))
    fade_n = cuts
    hook_shots(shot, TS, T_OUT)
    hold(shot, L(2) + .4, E(2) + .05, 4300); hold(shot, L(3) + .35, E(3) + .05, 9100); hold(shot, L(4) + .35, E(4) + .05, 14100); hold(shot, L(5) + .35, E(5) + .05, 19000)
    save_card(film, shot, doc, 24200, "BEFORE YOU", "SIGN A QUOTE", 180, 165)
    fade_groups(film, cuts)
    return film
