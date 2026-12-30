# Look
- Low sun: 17 degrees high, 20 degrees off the flight line (`SUNEL`, `SUNAZ`), warm (1, .80, .565). Sky and clouds are made in code.
- Haze grows with distance, bluish away from the sun and warm towards it. This gives the scale.
- Lens feel: motion blur 0.42, soft glow, slight darkening at the edges, fine grain (`dev.py`).
- About 55,000 trees and 8,000 boulders, all copies of a few shapes.
- Titles: Cormorant Garamond bold in capitals, letters appear one after another, thin line, small wide-spaced line below.
- Sound: strings, tanpura and flute in D; the pulse grows from place to place; rumble and stones under each rise; one deep hit with the name; wind follows the camera speed. About -14.5 LUFS, peak under -2 dB. Bird recordings are optional (`BIRDS` folder).

# Traps already met
| What happened | Cause and answer |
|---|---|
| Sea turned black in random frames | Blender's persistent data. Leave it off; never use `--keep` |
| 9 to 148 s a frame | The haze glows, so every triangle counted as a lamp. Keep `emission_sampling='NONE'` and the light tree off |
| "Out of GPU memory" | Two renders or many separate stills on a 4 GB card. `run.py render` continues by itself and drops to one job |
| Buildings floated before rising | Each piece stays hidden until its own start frame |
| Platforms popped up in one frame | `GROW` in `scene.py` |
| Camera overshot a place | Use PCHIP for the flight, not a cubic spline |
| Seam line in the sea | Far sea at the same height as the near sea |
| Low hills hid the sun | Check a still with the building in sunlight before rendering |
| A long job died | Do not start it with `&`; use the tool's background mode |

Times on an RTX 3050 Ti: about 5 to 10 s a frame at full size and 32 samples, about 2 hours in all; colour and titles 6 minutes; packing 3 minutes.
