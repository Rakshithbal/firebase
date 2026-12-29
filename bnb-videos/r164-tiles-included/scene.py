"""R164 · Quote Decoded · "Tiles included." Up to how much? Board style.
One slam: a real tile lands on the quote on "much". Allowance is shown as a level on a gauge and blank lines, never an amount."""
from s6_kit import *

ROWS = [("CEMENT", None), ("STEEL", None), ("TILES", "INCLUDED"), ("PAINT", None)]
BLUE = (46, 104, 168)


def tagged(c, res, a, w, h, txt="UP TO"):
    """String price tag, centred, with a blank line."""
    p = skia.Path(); p.moveTo(-w / 2, 0); p.lineTo(-w / 2 + h * .45, -h / 2); p.lineTo(w / 2, -h / 2); p.lineTo(w / 2, h / 2); p.lineTo(-w / 2 + h * .45, h / 2); p.close()
    sh = skia.Path(p); sh.offset(10, 22); c.drawPath(sh, paint((0, 0, 0), .45 * a, blur=16)); c.drawPath(p, paint(ORANGE, a)); c.drawCircle(-w / 2 + h * .36, 0, h * .09, paint((250, 246, 238), a))
    draw_text(c, res, txt, -w / 2 + h * .62, h * .17, h * .46, "cond", (250, 246, 238), a, .05); x = -w / 2 + h * .72 + text_width(res, txt, h * .46, "cond", .05); c.drawLine(x, h * .2, w / 2 - h * .25, h * .2, paint((250, 246, 238), a, stroke=h * .035))


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    TS = W(1, "much") + .08; T_OUT = TS + 0.1
    film.add(Headline("INCLUDED", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("UP TO WHAT?", 40, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(0, -760, 2150, 2100, 1.2, -1, quote_fn(ROWS, 2150, 2100, xd=-60), k=1.32))
    film.add(PenMark("highlight", 480, -735, 1100, t_in=.5, dur=.5, width=230, rot=1.2))
    def slab(c, res, t, a):
        tile_art(c, a, 1150, 0); c.save(); c.translate(180, 420); c.rotate(-7); tagged(c, res, a, 1250, 330); c.restore()
    film.add(Art(560, -20, 1150, 1150, 6, TS - .55, slab, fill=None, land=TS, z=30))
    cuts = [(len(film.items), E(1) + 0.12)]

    # L02: allowance = one fixed amount, for things chosen later
    Y = 4300; ta, tt = W(2, "allowance"), W(2, "things")
    def env(c, res, t, a):
        W_, H = 1900, 800
        shadow(c, -W_ / 2, -H / 2, W_, H, a); box(c, -W_ / 2, -H / 2, W_, H, (214, 180, 132), ((140, 108, 70), 9), a, 16)
        poly(c, [(-W_ / 2, -H / 2), (0, -40), (W_ / 2, -H / 2)], (200, 164, 116), ((140, 108, 70), 9), a, False)
        u = eo(t, ta - .1, .35)
        c.save(); c.translate(0, 170); c.scale(1 + .1 * (1 - u), 1 + .1 * (1 - u)); draw_text(c, res, "ALLOWANCE", 0, 10, 230, "cond", ORANGE if u > 0 else DARK, a * max(.35, u), .08, "center"); c.restore()
        draw_text(c, res, "FIXED AMOUNT", -760, 345, 92, "label", DARK, a, .03); blank(c, 60, 780, 350, a)
    film.add(Art(0, Y + 620, 1900, 800, -1, L(2) - .1, env, fill=None))
    arts = [lambda c, a: tile_art(c, a, 420, 1), lambda c, a: tap_art(c, a, .85), lambda c, a: lamp_art(c, a, .78, 1), lambda c, a: door_art(c, a, .74)]
    for i, fn in enumerate(arts):
        x = -840 + i * 560
        def th(c, res, t, a, fn=fn, i=i):
            u = eo(t, tt - .15 + i * .16, .3); 
            box(c, -245, -330, 490, 660, (250, 246, 238), None, a * (.16 + .84 * u)); dashbox(c, -245, -330, 490, 660, (236, 226, 206), 9, a * (1 - u))
            c.save(); c.scale(.92 + .08 * u, .92 + .08 * u); fn(c, a) if u >= 1 else (c.saveLayerAlpha(None, int(255 * (.32 + .68 * u))), fn(c, a), c.restore()); c.restore()
        film.add(Ghost(L(2) + .02, lambda c, res, t, a, x=x, th=th, Y=Y: (c.save(), c.translate(x, Y - 640), th(c, res, t, a), c.restore())))
        sfx(film, "tab", tt - .15 + i * .16, .6)
    film.add(Tag("YOU CHOOSE THESE LATER", 0, Y - 180, 140, -1.5, W(2, "later") - .3, rgb=DARKT))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: your choice above the allowance line, the difference is yours
    Y = 9200; tc, td = W(3, "choice"), W(3, "difference")
    def bars(c, res, t, a):
        yb = 760; al = 700
        c.drawLine(-1000, yb, 1000, yb, paint(INK, a, stroke=14))
        box(c, -760, yb - al, 520, al, (150, 170, 186), (DARK, 10), a)
        for k in range(1, 5): c.drawLine(-760, yb - k * al / 5, -240, yb - k * al / 5, paint(DARK, .25 * a, stroke=5))
        c.save(); c.translate(-500, yb - al - 190); tile_art(c, a, 330, 3); c.restore()
        u = ease_in_out(ramp(t, tc - .1, .75)); h = (al + 440) * u
        if u > 0:
            box(c, 240, yb - min(h, al), 520, min(h, al), (150, 170, 186), (DARK, 10), a)
            for k in range(1, 5):
                if h > k * al / 5: c.drawLine(240, yb - k * al / 5, 760, yb - k * al / 5, paint(DARK, .25 * a, stroke=5))
            if h > al: v = eo(t, td - .7, .4); box(c, 240, yb - h, 520, h - al, ORANGE if v > 0 else (150, 170, 186), (DARK, 10), a)
            if h > al and eo(t, td - .7, .4) > 0: draw_text(c, res, "YOU PAY", 500, yb - al - 235, 120, "cond", (250, 246, 238), a, .05, "center"); draw_text(c, res, "THIS", 500, yb - al - 105, 120, "cond", (250, 246, 238), a, .05, "center")
        c.save(); c.translate(500, yb - max(h, 40) - 190); tile_art(c, a, 330, 0); c.restore()
        dash(c, -960, yb - al, 960, yb - al, RED, 11, a)
        draw_text(c, res, "ALLOWANCE", -500, yb + 130, 96, "label", INK, a, .03, "center"); draw_text(c, res, "YOUR CHOICE", 500, yb + 130, 96, "label", INK, a, .03, "center")
    film.add(Art(0, Y + 30, 2200, 2160, -1, L(3) - .15, bars, lines=True)); sfx(film, "slide", tc, .8)
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: ask for four allowances, in writing
    Y = 14200; ws = ["tiles", "fittings", "lights", "doors"]; art2 = [lambda c, a: tile_art(c, a, 480, 2), lambda c, a: tap_art(c, a, .95), lambda c, a: lamp_art(c, a, .84, 1), lambda c, a: door_art(c, a, .78)]
    for i, w in enumerate(ws):
        x, y = (-570, 570)[i % 2], Y - 660 + (i // 2) * 1140 + 20
        def cd(c, res, t, a, i=i, w=w):
            u = eo(t, W(4, w) - .1, .3); c.save(); c.translate(0, -140); c.saveLayerAlpha(None, int(255 * (.35 + .65 * u))); art2[i](c, a); c.restore(); c.restore()
            draw_text(c, res, w.upper(), -470, 300, 104, "label", INK, a, .02); draw_text(c, res, "UP TO", -470, 430, 72, "mono", SUB, a); blank(c, -200, 330, 436, a)
            v = eo(t, W(4, "writing") - .25 + i * .07, .25)
            if v > 0: tick(c, 400, 380, 130, v, ORANGE, 28, a)
        film.add(Art(x, y, 1080, 1060, (-1.2, 1, .8, -1)[i], L(4) - .15 + i * .1, cd))
        sfx(film, "tab", W(4, w) - .05, .7)
    sfx(film, "tick", W(4, "writing") - .2, .8)
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: a shop rack: what does that amount buy?
    Y = 19200; tv, ts_ = W(5, "visit"), W(5, "see")
    def rack(c, res, t, a):
        box(c, -1080, -800, 2160, 1600, (120, 88, 60), (DARK, 14), a, 10); box(c, -1040, -760, 2080, 1520, (92, 66, 44), None, a)
        for r in range(2):
            y = -430 + r * 760
            for k in range(3):
                x = -690 + k * 690; c.save(); c.translate(x, y); tile_art(c, a, 540, [1, 2, 3, 3, 0, 1][r * 3 + k]); c.restore()
                box(c, x - 160, y + 292, 320, 96, (250, 247, 240), (DARK, 5), a, 6); blank(c, x - 110, x + 110, y + 358, a)
            box(c, -1080, y + 388, 2160, 40, (150, 112, 76), (DARK, 7), a)
    film.add(Art(0, Y - 330, 2160, 1600, 0, L(5) - .15, rack, fill=None))
    film.add(Tag("TILE SHOP", 0, Y - 1210, 130, 0, L(5) + .2, rgb=DARKT))
    film.add(PenMark("ellipse", 0, Y + 40, 800, 800, t_in=W(5, "amount") - .3, dur=.5, width=30, seed=5, rgb=ORANGE))
    film.add(Art(0, Y + 900, 1900, 460, -1.5, L(5) + .35, lambda c, res, t, a: (draw_text(c, res, "ALLOWANCE", -850, 60, 150, "cond", DARK, a, .05), blank(c, -60, 300, 70, a), draw_text(c, res, "BUYS?", 850, 60, 170, "cond", ORANGE, a, .05, "right")), fill="kraft", z=25))
    cuts.append((len(film.items), E(5) + 0.1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "BEFORE YOU", "SIGN A QUOTE", 180, 165)
    fade_groups(film, cuts)
    return film
