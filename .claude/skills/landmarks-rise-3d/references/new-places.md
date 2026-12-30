# Adding or replacing a place

One place touches five spots. Keep the key (for example `hampi`) the same in all of them.

1. **`land.py`**: `SITE` gives x, y, ground height in metres. `height()` flattens the ground there (`flat(...)`) and shapes the land around it (cliffs and lake for Badami, boulder hills for Hampi, fields for Gol Gumbaz). `keep_off()` keeps trees off the building.
2. **`land.py` `flight()`**: list `K` holds (second, camera position, point looked at). For each place: arrive, then drift slowly for about 4 s while it rises, then leave. Keep about 60 m above ground and 100 to 180 m away. After running, read the printed lines: least height over ground above 15, turn under about 55 degrees a second.
3. **`parts.py`**: a function with the same name as the key, returning a list of `Piece(name, drop, start, length)`. Units are metres, centre 0,0, ground 0.
   - `box(x,y,z,w,d,h,material,turn,taper)`, `lathe(x,y,[(radius,height)...])` for domes and bastions, `panel(...)` with `arch` and `rect` for walls with openings.
   - `drop` = how far under the ground it starts; a little more than its height. Lower pieces start first, dome or finial last.
   - Build what makes the place itself: outline, number of storeys, corner towers, openings. Then a few close details.
4. **`scene.py`**: `SITES` position (same as `land.py`), `MAT[...]` materials in the order the pieces use, the dust ring list (`rx, ry, number, size`), and `GROW` for wide flat pieces.
5. **`film.json`**: `rise`, `done`, `hit` and the title. The name appears about 0.1 s before the hit; the hit comes when the main body lands, about 2 s after `rise`.

**`GROW` matters.** A platform, roof or floor slab breaks the ground everywhere at once and pops up in one frame. Put its piece name in `GROW` so it spreads outwards from its middle (or from one end, for a long hall).

Another length: change 40 s / 1200 frames in `land.py` (`DUR`), `scene.py`, `dev.py`, `check.py`, `run.py` (`NF`), the fade at the end of `dev.py`, `D` and the chords in `audio/make.py`, and `-t 40` in `pack.sh`.
