"""R50 · Quote Decoded · "Steel quantity: check it against the drawing". cinematic-film engine (Skia), document-board look (cork desk), built on R33/R42.
One slam: the SAMPLE QUOTE lands on "quote". Sample quote only: no real names, rates, brands, quantities or amounts."""
from qd_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "quote"); T_OUT = W(1, "can") - 0.2
    film.add(Headline("STEEL:", 0, -2960, 300, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("QUOTE vs DRAWING", 110, -2530, 200, 1.2, DARKT, t_out=T_OUT))
    film.add(Sheet(-790, -250, 1700, 2300, 5, -1, z=9)).cues = lambda: []
    film.add(Quote(-850, 0, 1800, 2500, -1.5, T_LAND - 0.55, [("STEEL", "BY WEIGHT ____"), ("CEMENT", None), ("SAND", None)], t_land=T_LAND))
    film.cue("paper_slide", max(0.0, T_LAND - 0.55), 1.0)
    film.add(BarDrawing(1000, 80, 1600, 2200, 2, W(1, "drawing") - 0.3, z=11))
    n1 = len(film.items)
    Y2 = 4000
    film.add(Slip(0, Y2 - 750, 2600, 760, -1, L(2) - 0.15, "ON THE SAMPLE QUOTE", "STEEL", "BY WEIGHT  ____", z=12))
    film.add(BarDrawing(0, Y2 + 650, 2200, 1500, 1.5, W(2, "drawing") - 0.3, z=12))
    film.add(Tag("THE BARS THAT ARE NEEDED", 0, Y2 + 1530, 140, -2, W(2, "bars") - 0.05, rgb=ORANGE))
    n2 = len(film.items)
    Y3 = 8300
    film.add(RoleCard(0, Y3 - 1250, 1900, 820, -2, L(3) - 0.1, "YOUR", "ENGINEER", "WORKS IT OUT", glyph="ruler"))
    film.add(Record(0, Y3 + 500, 1900, 2300, 1, W(3, "bar") - 0.35, "BAR BENDING", "SCHEDULE  ·  FROM THE DRAWING  ·  SAMPLE",
                    (("BAR MARK", None), ("SHAPE", None), ("WEIGHT", None)), z=12, size=150))
    film.add(Tag("BAR BENDING SCHEDULE", 0, Y3 + 1800, 150, -2, W(3, "schedule") - 0.05, rgb=ORANGE))
    n3 = len(film.items)
    Y4 = 12700
    film.add(Record(-930, Y4, 1600, 2000, -2, L(4) - 0.1, "SCHEDULE", "FROM YOUR ENGINEER", (("STEEL", None),), z=12, size=130))
    film.add(Record(930, Y4, 1600, 2000, 1.5, L(4) + 0.3, "QUOTE", "SAMPLE", (("STEEL", None),), z=12, size=130))
    film.add(Tag("COMPARE", 0, Y4 - 1280, 190, -2, W(4, "compare") - 0.05, rgb=ORANGE))
    n4 = len(film.items)
    Y5 = 16300
    film.add(Record(-1000, Y5 - 850, 1000, 1300, -2, L(5) - 0.1, "SCHEDULE", "SAMPLE", (("STEEL", None),), z=12, size=90))
    film.add(Record(1000, Y5 - 850, 1000, 1300, 1.5, L(5) + 0.05, "QUOTE", "SAMPLE", (("STEEL", None),), z=12, size=90))
    film.add(NotEqual(0, Y5 - 850, 300, W(5, "gap") - 0.05))
    film.add(Tag("TOO LITTLE: A SAFETY PROBLEM", 0, Y5 + 150, 140, -2, W(5, "little") - 0.05, rgb=RED))
    film.add(Tag("TOO MUCH: YOUR MONEY", 0, Y5 + 650, 140, 1.5, W(5, "much") - 0.05, rgb=DARKT))
    n5 = len(film.items)
    Y6 = 19700
    film.add(Record(-930, Y6, 1600, 2000, -2, L(6) - 0.1, "DELIVERY", "SAMPLE NOTE", (("STEEL", None),), z=12, size=130))
    film.add(Record(930, Y6, 1600, 2000, 1.5, L(6) + 0.4, "BILL", "SAMPLE", (("STEEL", None),), z=12, size=130))
    film.add(Tag("CHECK EVERY DELIVERY", 0, Y6 - 1280, 160, -2, W(6, "check") - 0.05, rgb=ORANGE))
    film.add(Tick(0, Y6 + 150, 320, W(6, "billed") + 0.25))
    n6 = len(film.items)
    film.add(Sticky(0, 24800, 1700, -2, L(7) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("ORDER STEEL", 270, 180)]))
    film.add(Bookmark(690, 24800 - 900, 180, 470, W(7, "save") + 0.05))
    fade_groups(film, [(n1, L(2) - 0.1), (n2, E(2) + 0.1), (n3, E(3) + 0.1), (n4, E(4) + 0.1), (n5, E(5) + 0.1), (n6, E(6) + 0.1)])
    shot(0.0, 50, -1240, 0.92, rad=4600, st=0.3)
    shot(T_LAND + 0.3, 50, -1240, 0.93, rad=4600, st=0.3)
    shot(T_OUT + 0.35, 50, -1240, 0.93, rad=4600, st=0.3)
    shot(E(1) + 0.05, 50, -300, 0.95, rad=4400, st=0.35)
    shot(L(2) + 0.35, 0, Y2 + 0, 1.0, rad=4000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 + 30, 1.02, rad=4000, st=0.35)
    shot(L(3) + 0.35, 0, Y3 + 150, 0.88, rad=4400, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 170, 0.9, rad=4400, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 150, 0.95, rad=4200, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 130, 0.97, rad=4200, st=0.35)
    shot(L(5) + 0.3, 0, Y5 - 50, 1.15, rad=3200, st=0.4)
    shot(E(5) + 0.05, 0, Y5 - 30, 1.18, rad=3200, st=0.4)
    shot(L(6) + 0.35, 0, Y6 - 150, 0.95, rad=4200, st=0.35)
    shot(E(6) + 0.05, 0, Y6 - 130, 0.97, rad=4200, st=0.35)
    shot(L(7) + 0.35, 0, 24700, 1.25, rad=2600, st=0.45)
    shot(E(7) + 0.1, 0, 24700, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, 24050, 0.62, rad=9000, st=0.25)
    return film
