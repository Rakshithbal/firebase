# Why the move works

Studied from one reference reel (T15 in the user's library) and rebuilt with other subjects. Only the technique is used, never its hall, music or program window.

## What the reference does (5 s part, 24 fps)

| Time | Picture |
|---|---|
| 0.0-0.8 s | Working view: the viewer circles the grey model from outside and sees the camera standing in it |
| 0.8 s | Cut to looking through that camera; the frame is small, everything outside it is dark |
| 0.8-1.7 s | The frame grows until it nearly fills the screen; plain grey becomes flat colour on the way |
| 1.71 s | The finished shot replaces it **in one frame**, same framing. The biggest jump in its sound comes just before, at about 1.6 s |
| 1.7-5.0 s | The camera simply keeps moving forward through the finished hall |

What carries it: the viewer first understands **where the camera stands**; the framing is identical at the change, so the brain sees one place, not two; everything changes at once (colour, light, material) while **position and speed do not**; the finished part gets about twice the time.

## What our version changes

- No program window. The line view is our own: dark blue-black, pale blue lines, **structure in amber**, hidden lines faint, a quiet ground grid.
- One unbroken camera path from outside to the hero framing. No cut at all.
- The lines draw themselves upwards in the first 1.5 to 2.3 s, so the first second already moves.
- The change takes 3 frames and spreads from one point (the window, the light), then the lines glow gold on the real surfaces and fade in about 1 s. That afterglow proves to the viewer that it is the same place.

## Numbers

| | Value |
|---|---|
| Length | 8 to 12 s: line view 38 to 40%, finished 60% |
| Camera | arrives fast, passes something close (a door, a column) 0.3 to 0.9 s before the hit, still moving at the hit, then slows for the rest |
| Lens | 33 (object), 45 to 51 (outside), 66 to 69 (vertical room) degrees |
| Change | finished picture 30% / 62% / 90% / 100% spread over frames 0 to 3 |
| Flash | exposure x1.75 at the hit, falling back with a 7-frame decay |
| Line afterglow | 95%, 9-frame decay, gone after 34 frames |
| Exposures per frame | 40 finished, 12 lines |
| Lines | structure 3.0 px, building 2.0 px, objects 1.5 px, thinner with distance; hidden lines 5 to 20% |
| Line colours | structure 1.0/.46/.115, building .42/.66/.84, objects .55/.70/.78 on background .0085/.0125/.0185 (linear) |
| Light | low sun from one side, warm lamps in view, bounced light traced per point (512 samples) |
| Sound | before: thin and dry (ticks as lines rise, soft pulse, air, 1.5 s riser); 50 ms of near silence; at the hit one deep strike opening into a warm chord; after: room, birds, a few plucked notes. -14.5 LUFS, true peak under -3 dB |

## Faults met, and the fix

| Fault | Fix |
|---|---|
| Room looked like a game | Trace real bounced light to every point first (`bake.mjs`), then film with it |
| 70% of points counted as buried and went dark | Box faces in the baker were wound inside out |
| Dark and bright specks along rounded edges | Bending the baked light divided by almost zero. Keep the lower half of the fraction above 0.3 |
| Whole picture milky | Light in the air too strong. Halve `haze` before touching contrast |
| Lamps burned to flat white | Brightness of a lamp surface near 1.3, not 3 |
| Drapes looked like wood | Fewer, wider folds; lighter cloth; hardly any vertical grain |
| Chairs, plants and drapes had **no lines** before the hit, and every automatic check passed | A line count that was not a whole number (`lu`, `lv`) made broken lines and scrambled the rest. geo.js now rounds and stops on bad lines. Still look at the last frame before the hit at full size and tick off every object |
| Render hung and blocked a slot for the whole computer | The port already belonged to another film. serve.py now refuses a used port; choose a free one with `--port` |
| Brass or steel looked almost black | Metal only shows what it mirrors. Put one or two `M.glow` panels behind and beside the camera, out of view, and a strong fill lamp in `lights` (the coffee scene has both) |
| Object pushed out of frame after the hit | At 1080x1920 the visible width is only 0.36 to 0.45 of the distance (lens 36 to 44 degrees). Work out distance from the object's full width plus 10%, and slide sideways instead of pushing in |
| Leaves outside the window sparkled | Use `M.linen` with a green colour for blurred foliage, not `M.leaf` |
| align.py reports 1 or 2 px on polished metal | Tall mirror streaks fool the measurement. Zoom into the overlay: the lines must sit on the outline of the object. The time of the hit itself must read 0, 0 |
| Best things never entered the frame | A vertical frame is narrow. After the hit, move sideways and turn slowly towards them |

## Other subjects that suit it

House front from the street, kitchen, staircase, temple or hall, shop interior, stage set, furniture, a machine, a product, a vehicle, packaging, a map or plot becoming the built site. It needs a subject whose **shape** is interesting without colour.
