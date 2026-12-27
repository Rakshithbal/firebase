# BNB M01 · Blender cinematic openers (Blender 4.2 LTS · EEVEE Next)

Nine 10–12 s openers for the 90-min film M01, in the crafted Build Line model language: palette B true material
colours, bevelled blocks, faceted trees, paper pop-ups. No people, faces, brands or readable text. Every shot ends
the same way: the camera cranes up, the ground ring-wipes into the **navy Build Line table with its grid and track**,
the town folds into the table, the sky goes navy, the haze clears, the sun turns into the studio key, the compositor
grades toward navy and the letterbox opens. That last frame cuts onto the three.js navy table.

| Script | Length | Frames | Light | Content | Orange idea |
|---|---|---|---|---|---|
| `op_act1_part1_coldopen.py` | 10 s | 300 | dawn | empty plot, sun disc in a gap of the back row, shafts through haze | corner pegs |
| `op_part2.py` | 10 s | 300 | morning | paper markers pop up, tape runs out, tripod + staff, a sheet lifts in the breeze | measuring tape |
| `op_part3.py` | 10 s | 300 | late morning | paper pop-up house outline folds up (G + first floor), then crane | approval card dot |
| `op_act2_part4.py` | 12 s | 360 | morning | site setup: shed, cement pallet, black tank, sand, stacks, barrow, layout strings | layout pegs |
| `op_part5.py` | 10 s | 300 | low sun | nine footing pits with steel cages, soil heaps, strings | level peg in centre pit |
| `op_part6.py` | 10 s | 300 | morning → rain | columns + slab on props, curing water, clouds roll in, light rain | — |
| `op_act3_part7.py` | 12 s | 360 | afternoon | brick shell, conduits in chases, PVC pipes down the side wall | conduits |
| `op_part8.py` | 10 s | 300 | golden hour | plastered G+1, paint coat climbs the front wall, scaffold | — |
| `op_part9_finale.py` | 12 s | 360 | dusk | finished house, lit windows, teal gate, porch lamp, key turns + slides out | the key |

`bnb_world.py` is the shared module (materials, builders, skies, haze, camera, end crane + regrade, compositor,
letterbox). Each opener adds its own hero objects and camera keys on top of `Shot.standard_town()`.

## Setup on the PC (once)

Copy this whole `blender\` folder (the 9 openers **and** `bnb_world.py`, they must sit side by side) to:

```
F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts\
```

Then in PowerShell set three variables (run these in every new PowerShell window):

```powershell
$B = "F:\Users\Dell-PC\Downloads\Desktop\bnb\tools\blender-4.2.23-windows-x64\blender.exe"
$S = "F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts"
$O = "F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01"
```

Argument order matters: `-P script` first (it builds the scene), then `-s / -e / -a` (render), then `--` and the
script's own options. Anything after `--` is ignored by Blender and read by the script.

## 1 · Look test first (one frame each, ~10–20 s)

```powershell
& $B -b -P "$S\op_act1_part1_coldopen.py" -f 1 -- --out "$O\test" --preview
& $B -b -P "$S\op_act1_part1_coldopen.py" -f 300 -- --out "$O\test" --preview
```

`--preview` = 50 % size, 16 samples. Add `--no-haze` for a quick framing check, `--save-blend` to also write
`<out>\<name>.blend` to open in the UI, `--no-letterbox` to skip the bars, `--samples N` to override.

## 2 · Full renders (chunks of ≤ 120 frames)

Expected ~2–3 s per frame on the RTX 3050 Ti (1920×1080, 48 samples, volumes on) → a 300-frame shot ≈ 10–15 min,
all nine (2,880 frames) ≈ 1.6–2.4 h. Chunks can be re-run on their own; every frame is a pure function of the
frame number (the rain is a cycled curve, not a particle sim), so chunks join seamlessly.

```powershell
# Act 1 · Part 1 · cold open (300)
& $B -b -P "$S\op_act1_part1_coldopen.py" -s 1   -e 120 -a -- --out "$O\op_act1_part1_coldopen"
& $B -b -P "$S\op_act1_part1_coldopen.py" -s 121 -e 240 -a -- --out "$O\op_act1_part1_coldopen"
& $B -b -P "$S\op_act1_part1_coldopen.py" -s 241 -e 300 -a -- --out "$O\op_act1_part1_coldopen"

# Part 2 · papers and plan (300)
& $B -b -P "$S\op_part2.py" -s 1   -e 120 -a -- --out "$O\op_part2"
& $B -b -P "$S\op_part2.py" -s 121 -e 240 -a -- --out "$O\op_part2"
& $B -b -P "$S\op_part2.py" -s 241 -e 300 -a -- --out "$O\op_part2"

# Part 3 · design and approval (300)
& $B -b -P "$S\op_part3.py" -s 1   -e 120 -a -- --out "$O\op_part3"
& $B -b -P "$S\op_part3.py" -s 121 -e 240 -a -- --out "$O\op_part3"
& $B -b -P "$S\op_part3.py" -s 241 -e 300 -a -- --out "$O\op_part3"

# Act 2 · Part 4 · site setup (360)
& $B -b -P "$S\op_act2_part4.py" -s 1   -e 120 -a -- --out "$O\op_act2_part4"
& $B -b -P "$S\op_act2_part4.py" -s 121 -e 240 -a -- --out "$O\op_act2_part4"
& $B -b -P "$S\op_act2_part4.py" -s 241 -e 360 -a -- --out "$O\op_act2_part4"

# Part 5 · foundation (300)
& $B -b -P "$S\op_part5.py" -s 1   -e 120 -a -- --out "$O\op_part5"
& $B -b -P "$S\op_part5.py" -s 121 -e 240 -a -- --out "$O\op_part5"
& $B -b -P "$S\op_part5.py" -s 241 -e 300 -a -- --out "$O\op_part5"

# Part 6 · frame and walls (300)
& $B -b -P "$S\op_part6.py" -s 1   -e 120 -a -- --out "$O\op_part6"
& $B -b -P "$S\op_part6.py" -s 121 -e 240 -a -- --out "$O\op_part6"
& $B -b -P "$S\op_part6.py" -s 241 -e 300 -a -- --out "$O\op_part6"

# Act 3 · Part 7 · services (360)
& $B -b -P "$S\op_act3_part7.py" -s 1   -e 120 -a -- --out "$O\op_act3_part7"
& $B -b -P "$S\op_act3_part7.py" -s 121 -e 240 -a -- --out "$O\op_act3_part7"
& $B -b -P "$S\op_act3_part7.py" -s 241 -e 360 -a -- --out "$O\op_act3_part7"

# Part 8 · finishes (300)
& $B -b -P "$S\op_part8.py" -s 1   -e 120 -a -- --out "$O\op_part8"
& $B -b -P "$S\op_part8.py" -s 121 -e 240 -a -- --out "$O\op_part8"
& $B -b -P "$S\op_part8.py" -s 241 -e 300 -a -- --out "$O\op_part8"

# Part 9 · finale (360)
& $B -b -P "$S\op_part9_finale.py" -s 1   -e 120 -a -- --out "$O\op_part9_finale"
& $B -b -P "$S\op_part9_finale.py" -s 121 -e 240 -a -- --out "$O\op_part9_finale"
& $B -b -P "$S\op_part9_finale.py" -s 241 -e 360 -a -- --out "$O\op_part9_finale"
```

Frames land as `<out>\<name>_0001.png …` (PNG, RGB 8-bit, letterbox already painted in).

## 3 · Encode (one line per shot)

```powershell
ffmpeg -y -framerate 30 -i "$O\op_act1_part1_coldopen\op_act1_part1_coldopen_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_act1_part1_coldopen.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part2\op_part2_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part2.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part3\op_part3_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part3.mp4"
ffmpeg -y -framerate 30 -i "$O\op_act2_part4\op_act2_part4_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_act2_part4.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part5\op_part5_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part5.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part6\op_part6_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part6.mp4"
ffmpeg -y -framerate 30 -i "$O\op_act3_part7\op_act3_part7_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_act3_part7.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part8\op_part8_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part8.mp4"
ffmpeg -y -framerate 30 -i "$O\op_part9_finale\op_part9_finale_%04d.png" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart "$O\op_part9_finale.mp4"
```

(In a `.bat` file write `%%04d` instead of `%04d`.)

## Tuning knobs (top of `bnb_world.py`)

- `VIEW_TRANSFORM = 'AgX'` with look *AgX - Medium High Contrast*. If the BNB orange still reads yellow/pale,
  first lower `orange_mat(strength)` (3–3.6 now; AgX whitens strong emission), and only then try `'Standard'`.
- `GRADE_END` (0.55): how much of the navy compositor grade stays on the last frame (1 = full peak, 0 = clean palette B).
  The grade peaks at 75 % of the crane. Raise it if the cut to the three.js table still looks too warm.
- `GRID_GLOW` (0.08): emission on the table grid lines.
- `LETTERBOX_PX` (132 at 1080p) and `LETTERBOX_RGB`.
- `PRESETS`: sun elevation/azimuth, sky colours, sun/world strength, haze density and colour per time of day.
  Each opener can override: `W.Shot(name, secs, 'dawn', sun=(6, 45), haze=0.012)`.

## Known fixes carried over

- **Letterbox** is painted onto each saved PNG in a `render_write` handler (numpy), not with compositor masks
  (masks shrink the frame in 4.2). `render_write` fires right after the file is written; `render_post` fires before it exists.
- **Orange key**: darker orange base + saturated `#FF3D00` emission + Glare (Bloom) so it survives AgX.
- **God rays**: haze volume + volumetric shadows + a narrow spot far along the sun line (cold open).
- **Navy at the end**: ground ring-wipe to the navy table + grid + track, sky mixes to navy, compositor
  Hue/Sat + Color Balance (lift/gain) + navy mix, haze → 0, sun → studio key (palette B key direction).
