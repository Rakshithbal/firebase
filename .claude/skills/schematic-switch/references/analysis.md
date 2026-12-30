# Why the move works

Studied from one reference reel (T7 in the user's library) and rebuilt with different subjects. Only the technique is used.

## What the reference does (7 s part, 24 fps)

| Time | Picture |
|---|---|
| 0.0-1.5 s | Real site, slow drift. The voice promises an answer |
| 1.5-2.5 s | A cut-open model of the same part rises over the real picture; first arrows already falling. The site fades to dark blue behind it |
| 2.5-3.5 s | Push in. Arrows go from the slab into the arch |
| 3.5-4.5 s | Closest point: arrows bend sideways. This is the answer |
| 4.5-5.9 s | Pull back, everything still flowing |
| 6.0 s | Fast push and hard cut to a real place |

What carries it: the switch takes about **one second**; the part stays lit while **everything else disappears**; there are only two colours, dark blue and cyan; arrows appear **in the order of the explanation**, never all at once; the camera keeps moving, so a diagram still feels like film.

## What our version changes

- The object does not float up out of the site. It stays exactly where it was, so the viewer trusts that this is the same wall.
- The switch starts at the part that matters and travels piece by piece. It ends by closing into the same part.
- The blue view shows what cannot be seen for real: steel, pipes, the footing under the ground.
- Arrows leave a trace: the brick or water they pass stays lit.
- It returns to the same shot, so the viewer looks at a plain wall differently.

## Numbers

| | Value |
|---|---|
| Length | 9 to 12 s: real 25%, blue 55%, real 20% |
| Switch in / out | 0.85 s / 0.80 s |
| First arrow | 0.05 to 0.15 s after the switch ends |
| Between steps | 0.7 to 1.1 s. Each arrow grows in 0.6 to 1.2 s, fast then slow |
| Camera | 36-38 degree lens; closest on the key step, widest on the last |
| Exposures per frame | 20 real, 14 blue |
| Blue | background #1B4A6E centre to #050B16 edge (after grading), edges cyan-white, steel orange |
| Arrow | width 0.13 to 0.24 ft, head 2.1 x width, bright edge, faded tail, moving pulse |
| Real light | low sun from one side (21-33 degrees), soft shadow of something out of frame |
| Sound | air drawn in 0.75 s before, soft deep hit on the switch, small clicks spreading left and right; blue view is a low hum with the street gone; each step has its own sound; -14.5 LUFS, true peak under -3 dB |

## Faults met, and the fix

| Fault | Fix |
|---|---|
| Last part of the picture snapped over in one frame | The edge must travel past every corner. `reach()` in switch.js now works this out for each frame |
| Mortar showed through bricks as triangles | Set the core back further than the bricks can tilt (0.036 ft) |
| Square black specks on brick and concrete | Pits cut too deep for screen-based bump. Keep pit height under 0.004 ft |
| Interior looked flat and grey | Walls and ceiling blocked the sun. Turn off their shadows and shape the light with an unseen window frame |
| Mirror showed open sky inside a room | Paint a simple reflected room and window in the material |
| Hidden pipes too neat to read where they cross | Put hot, cold and mixed pipes at different depths |
| Deep hits used up all the loudness | Lower them and add a 300-900 Hz body, so phones can play them |

## Other subjects that suit it

Column and footing, slab steel, cantilever balcony, staircase waist slab, water tank and overhead pipes, waterproofing layers on a terrace, damp rising in a wall, earthing and wiring in a wall, cross ventilation through a house, septic tank and soak pit.
