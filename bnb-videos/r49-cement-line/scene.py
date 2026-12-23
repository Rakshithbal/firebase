"""R49 · Quote Decoded · "This one line in your quote decides the cement bill". cinematic-film engine (Skia), document-board look (cork desk), built on R33/R42.
One slam: the SAMPLE QUOTE lands on "cement". Sample quote only: no real names, rates, brands, quantities or amounts."""
from qd_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    # hook: READ THE / CEMENT LINE. over the sample quote, which slides up and lands on "cement" (the one slam)
    T_LAND = W(1, "cement"); T_OUT = W(1, "here") - 0.2
    film.add(Headline("READ THE", 0, -2960, 300, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("CEMENT LINE.", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(Sheet(60, -250, 1700, 2300, 5, -1, z=9)).cues = lambda: []
    q = film.add(Quote(0, 0, 1900, 2600, -1.0, T_LAND - 0.55, [("CEMENT", "AS REQUIRED"), ("STEEL", None), ("SAND", None), ("BRICKS", None)], t_land=T_LAND))
    film.cue("paper_slide", max(0.0, T_LAND - 0.55), 1.0)
    cx, cy = q.row_world(0)
    film.add(PenMark("ellipse", cx - 120, cy, 1900, 300, t_in=W(2, "cement") - 0.1, dur=0.5, width=20, seed=4, rgb=ORANGE))
    n1 = len(film.items)
    Y3 = 3900
    film.add(Slip(0, Y3 - 300, 2600, 760, -1.2, L(3) - 0.15, "ON THE SAMPLE QUOTE", "CEMENT", "AS REQUIRED", z=12))
    film.add(PenMark("strike", -520, Y3 - 115, 1000, 0, t_in=W(3, "nothing") - 0.05, dur=0.3, width=24, seed=9, rgb=ORANGE))
    film.add(Tag("NOTHING TO CHECK LATER", 0, Y3 + 520, 150, -2, W(3, "nothing") + 0.1, rgb=DARKT))
    n3 = len(film.items)
    Y4 = 7600
    film.add(Tag("A CLEAR LINE SAYS", 0, Y4 - 1450, 160, -2, W(4, "clear") - 0.05, rgb=ORANGE))
    for k, (lab, w) in enumerate((("TYPE OF CEMENT", "type"), ("FOR WHICH WORK", "work"), ("QUANTITY", "quantity"))):
        film.add(Slip(0, Y4 - 650 + k * 860, 2600, 740, -1 + k, L(4) - 0.1 + 0.15 * k, "THE CEMENT LINE", lab, "________", z=12 + k))
        film.add(Tick(1000, Y4 - 600 + k * 860, 300, W(4, w) + 0.15))
    n4 = len(film.items)
    Y5 = 11500
    film.add(Tag("FILL IN ALL THREE", 0, Y5 - 900, 180, -2, W(5, "fill") - 0.05, rgb=ORANGE))
    film.add(Slip(0, Y5 + 100, 2600, 760, 1, L(5) - 0.05, "ASK YOUR CONTRACTOR", "HOW WAS IT WORKED OUT?", "SHOW ME", z=12))
    n5 = len(film.items)
    Y6 = 15200
    film.add(RoleCard(0, Y6 - 1100, 1900, 820, -2, L(6) - 0.1, "YOUR", "ENGINEER", "CHECKS IT", glyph="ruler"))
    film.add(BarDrawing(-680, Y6 + 450, 1250, 1500, -3, W(6, "drawing") - 0.35, z=12))
    film.add(Record(680, Y6 + 450, 1250, 1500, 2, W(6, "check") - 0.3, "QUOTE", "SAMPLE", (("CEMENT", None),), z=12, size=120))
    film.add(Tag("AGAINST THE DRAWING", 0, Y6 + 1420, 150, -2, W(6, "drawing") + 0.05, rgb=ORANGE))
    n6 = len(film.items)
    film.add(Sticky(0, 20300, 1700, -2, L(7) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("SIGN A QUOTE", 270, 170)]))
    film.add(Bookmark(690, 20300 - 900, 180, 470, W(7, "save") + 0.05))
    fade_groups(film, [(n1, L(3) - 0.1), (n3, E(3) + 0.1), (n4, E(4) + 0.1), (n5, E(5) + 0.1), (n6, E(6) + 0.1)])
    shot(0.0, 0, -1240, 1.05, rad=4200, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.06, rad=4200, st=0.3)
    shot(T_OUT + 0.35, 0, -1240, 1.06, rad=4200, st=0.3)
    shot(L(2) + 0.4, 0, cy + 250, 1.45, rad=2600, st=0.4)
    shot(E(2) + 0.05, 0, cy + 260, 1.48, rad=2600, st=0.4)
    shot(L(3) + 0.35, 0, Y3 + 50, 1.15, rad=3400, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 80, 1.17, rad=3400, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 250, 0.98, rad=4000, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 230, 1.0, rad=4000, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 350, 1.15, rad=3400, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 330, 1.17, rad=3400, st=0.35)
    shot(L(6) + 0.35, 0, Y6 + 100, 0.98, rad=4000, st=0.35)
    shot(E(6) + 0.05, 0, Y6 + 120, 1.0, rad=4000, st=0.35)
    shot(L(7) + 0.35, 0, 20200, 1.25, rad=2600, st=0.45)
    shot(E(7) + 0.1, 0, 20200, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, 19550, 0.62, rad=9000, st=0.25)
    return film
