"""R52 · Quote Decoded · "What's missing from this quote?". cinematic-film engine (Skia), document-board look (cork desk), built on R33/R42.
One slam: the SAMPLE QUOTE lands on "quote". Sample quote only: no real names, rates, brands, quantities or amounts."""
from qd_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "quote"); T_OUT = W(1, "often") - 0.2
    film.add(Headline("WHAT'S NOT", 0, -2960, 300, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("WRITTEN?", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(Sheet(60, 50, 1700, 2300, 5, -1, z=9)).cues = lambda: []
    rows = [("CEMENT", None), ("STEEL", None), ("CURING", None), ("SCAFFOLDING", None), ("DEBRIS", None), ("SITE WATER + POWER", None)]
    film.add(Quote(0, 300, 1900, 3200, -1.0, T_LAND - 0.55, rows, t_land=T_LAND, missing=(2, 3, 4, 5)))
    film.cue("paper_slide", max(0.0, T_LAND - 0.55), 1.0)
    n1 = len(film.items)
    cuts = [(n1, L(2) - 0.1)]
    Y = 4300
    for i, (lab, q, w) in enumerate((("CURING", "WHO? HOW LONG?", "who"), ("SCAFFOLDING", "WHO? IN THE PRICE?", "who"),
                                      ("DEBRIS REMOVAL", "WHO? WHEN?", "who"), ("WATER + ELECTRICITY", "WHO PAYS?", "who"))):
        ln = i + 2; y = Y + i * 3300
        film.add(Slip(0, y, 2600, 760, (-1.2, 1, -0.8, 1.2)[i], L(ln) - 0.15, "MISSING FROM THE QUOTE", lab, q, z=12))
        film.add(RedFlag(1150, y - 450, 480, str(i + 1), L(ln) + 0.1))
        film.add(PenMark("underline", -500, y + 270, 1150, 26, t_in=W(ln, w) - 0.05, dur=0.4, width=22, rot=-1, seed=11 + i, rgb=ORANGE))
        cuts.append((len(film.items), E(ln) + 0.1))
    Y6 = Y + 4 * 3300 + 400
    fills = {k: (W(6, "each") + 0.1 + 0.25 * (k - 2), rows[k][0]) for k in (2, 3, 4, 5)}
    film.add(Quote(0, Y6, 1900, 3200, 1.0, L(6) - 0.15, rows, z=12, missing=(2, 3, 4, 5), fills=fills))
    film.add(Tag("GET IT WRITTEN IN", 0, Y6 - 1950, 170, -2, W(6, "answers") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(6) + 0.1))
    YS = Y6 + 4900
    film.add(Sticky(0, YS, 1700, -2, L(7) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("YOU SIGN", 270, 200)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(7, "save") + 0.05))
    fade_groups(film, cuts)
    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.35, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(E(1) + 0.05, 0, -50, 0.9, rad=4600, st=0.35)
    for i in range(4):
        ln = i + 2; y = Y + i * 3300
        shot(L(ln) + 0.3, 0, y - 150, 1.2, rad=3000, st=0.35)
        shot(E(ln) + 0.05, 0, y - 130, 1.23, rad=3000, st=0.35)
    shot(L(6) + 0.35, 0, Y6 - 250, 0.86, rad=4600, st=0.35)
    shot(E(6) + 0.05, 0, Y6 - 230, 0.88, rad=4600, st=0.35)
    shot(L(7) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(7) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
