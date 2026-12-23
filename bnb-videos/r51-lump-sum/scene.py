"""R51 · Quote Decoded · "'Lump sum' lines hide the most". cinematic-film engine (Skia), document-board look (cork desk), built on R33/R42.
One slam: the SAMPLE QUOTE lands on "hide". Sample quote only: no real names, rates, brands, quantities or amounts."""
from qd_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "hide"); T_OUT = W(1, "quote") + 0.2
    film.add(Headline("BREAK IT DOWN.", 0, -2960, 260, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("LUMP SUM?", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(Sheet(60, -250, 1700, 2300, 5, -1, z=9)).cues = lambda: []
    rows = [("PLASTERING", "LUMP SUM"), ("PLUMBING", "LUMP SUM"), ("ELECTRICALS", "LUMP SUM"), ("FINISHING", "LUMP SUM")]
    film.add(Quote(0, 0, 1900, 2600, -1.0, T_LAND - 0.55, rows, t_land=T_LAND))
    film.cue("paper_slide", max(0.0, T_LAND - 0.55), 1.0)
    n1 = len(film.items)
    Y2 = 3900
    film.add(Slip(0, Y2 - 500, 2600, 760, -1, L(2) - 0.15, "ON THE SAMPLE QUOTE", "PLASTERING", "LUMP SUM  ____", z=12))
    film.add(Tag("ONE NUMBER", 0, Y2 + 380, 180, -2, W(2, "one") - 0.05, rgb=ORANGE))
    film.add(Tag("FOR A LOT OF WORK", 0, Y2 + 850, 140, 1.5, W(2, "lot") - 0.05, rgb=DARKT))
    n2 = len(film.items)
    Y3 = 7700
    film.add(Slip(0, Y3 - 900, 2600, 760, 1, L(3) - 0.15, "ON THE SAMPLE QUOTE", "PLASTERING", "LUMP SUM  ____", z=12))
    film.add(Tag("WHAT'S INCLUDED?", 0, Y3 + 0, 160, -2, W(3, "included") - 0.05, rgb=ORANGE))
    film.add(Tag("COMPARE IT?", 0, Y3 + 470, 140, 1.5, W(3, "compare") - 0.05, rgb=DARKT))
    film.add(Tag("CHECK IT LATER?", 0, Y3 + 900, 140, -1.5, W(3, "check") - 0.05, rgb=DARKT))
    n3 = len(film.items)
    Y4 = 11800
    film.add(Tag("BREAK IT DOWN", 0, Y4 - 1500, 190, -2, W(4, "break") - 0.05, rgb=ORANGE))
    for k, (lab, w) in enumerate((("MATERIALS", "materials"), ("LABOUR", "labour"), ("QUANTITIES", "quantities"))):
        film.add(Slip(0, Y4 - 700 + k * 860, 2600, 740, -1 + k, L(4) - 0.1 + 0.15 * k, "PLASTERING", lab, "________", z=12 + k))
    n4 = len(film.items)
    Y5 = 16000
    film.add(Tag("ESPECIALLY THESE", 0, Y5 - 1750, 170, -2, W(5, "especially") - 0.05, rgb=ORANGE))
    for k, (lab, w) in enumerate((("PLASTERING", "plastering"), ("PLUMBING", "plumbing"), ("ELECTRICALS", "electricals"), ("FINISHING", "finishing"))):
        film.add(Record(-660 + 1320 * (k % 2), Y5 - 750 + 1500 * (k // 2), 1250, 1400, (-2, 1.5, 1, -1.5)[k], W(5, w) - 0.25, lab, "BREAK IT DOWN",
                        (("MATERIALS", None),), z=12, size=100))
    n5 = len(film.items)
    Y6 = 19800
    film.add(Tag("NOT DISTRUST", 0, Y6 - 350, 170, -2, W(6, "distrust") - 0.05, rgb=DARKT))
    film.add(Tag("KNOW WHAT YOU PAY FOR", 0, Y6 + 300, 170, 1.5, W(6, "knowing") - 0.05, rgb=ORANGE))
    n6 = len(film.items)
    film.add(Sticky(0, 24300, 1700, -2, L(7) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("COMPARE QUOTES", 270, 150)]))
    film.add(Bookmark(690, 24300 - 900, 180, 470, W(7, "save") + 0.05))
    fade_groups(film, [(n1, L(2) - 0.1), (n2, E(2) + 0.1), (n3, E(3) + 0.1), (n4, E(4) + 0.1), (n5, E(5) + 0.1), (n6, E(6) + 0.1)])
    shot(0.0, 0, -1240, 1.05, rad=4200, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.06, rad=4200, st=0.3)
    shot(T_OUT + 0.35, 0, -1240, 1.06, rad=4200, st=0.3)
    shot(E(1) + 0.05, 0, -300, 1.1, rad=3600, st=0.35)
    shot(L(2) + 0.35, 0, Y2 + 100, 1.15, rad=3400, st=0.35)
    shot(E(2) + 0.05, 0, Y2 + 120, 1.17, rad=3400, st=0.35)
    shot(L(3) + 0.35, 0, Y3 + 0, 1.1, rad=3600, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 20, 1.12, rad=3600, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 300, 0.98, rad=4000, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 280, 1.0, rad=4000, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 350, 0.9, rad=4400, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 330, 0.92, rad=4400, st=0.35)
    shot(L(6) + 0.3, 0, Y6 + 0, 1.2, rad=3000, st=0.4)
    shot(E(6) + 0.05, 0, Y6 + 20, 1.23, rad=3000, st=0.4)
    shot(L(7) + 0.35, 0, 24200, 1.25, rad=2600, st=0.45)
    shot(E(7) + 0.1, 0, 24200, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, 23550, 0.62, rad=9000, st=0.25)
    return film
