# BNB M01 · Cycles cinematic layer (28–29 Dec)

Nothing has been rendered. The GPU was never used: every check below ran Blender headless on the CPU with `--build-only`.
The Mysore Palace job (`F:\blender.exe`) was left alone, and the render scripts refuse to start while any other Blender holds the GPU.

Backups from before the first edit: `scripts\cine.py.bak_cycles`, `scripts\envs.py.bak_cycles`, `scripts\run.py.bak_cycles`,
`tools\render_shot.sh.bak_cycles`, `tools\render_all.sh.bak_cycles`. `shots.py` and `SHOTLIST.md` were only read.

## 1. Render settings (scripts\cine.py · `setup_cycles`)
| Setting | Value | Why |
|---|---|---|
| Engine | Cycles by default; `--engine eevee` brings back the old EEVEE Next path | |
| Device | OptiX, then CUDA, then CPU (`set_gpu`), only in `--render` mode | build/validate never touches the GPU |
| Sampling | adaptive, noise threshold 0.01, max 256 (exterior) / 384 (interior), min auto | 20–60 s target |
| Denoise | OIDN, albedo + normal, prefilter ACCURATE, quality HIGH, **on the CPU** | 0 MB VRAM, ~3 s/frame. `--denoiser optix` or `oidn-gpu` to change |
| Light paths | 8 total, diffuse 3 (4 indoors), glossy 3, transmission 6, transparent 12, volume 0 | |
| Clamps | direct off, indirect 10 × 2^-EV (scaled to the metered exposure) | kills fireflies without dimming bright scenes |
| Caustics | reflective + refractive off, filter glossy 1.0 | |
| Light tree | on | many practicals at dusk |
| Persistent data | on (one Blender process renders a whole chunk) | BVH and textures stay loaded between frames |
| Tiles | auto tile 2048 (`--tile 1024` if VRAM is short) | |
| Film | 1920×1080, 30 fps, Blackman-Harris 1.5 px, AgX Medium High Contrast | |
| Motion blur | on, 180° shutter, centred; the camera handler now reads sub-frames, so camera moves really blur | |
| Simplify | on: max subdivision 6; texture limit off (the texture pass picks every file); camera culling plus 60 m distance culling for far houses | |
| Volumes | none by default. Haze is a compositor fog from the Mist pass. `--haze volume` uses a cheap homogeneous box instead | |
| Output | PNG 8-bit RGB → `out\<id>\0001.png…`; grain and 2.39 bars are painted after save | |

## 2. Light and look
- **Skies**: cine looks in `assets\hdri_hi` (8k) first, then `assets\hdri` (4k). The shot table now passes its preferred hdri_hi sky (`LIGHT[...]['hi']`).
  If it ever passes one of the old 4k skies, cine swaps it for a hot-climate sky with a real sun (`HDRI_SWAP`).
- **Each HDRI is measured once** and cached in `cache\hdri\<name>.json`. The scan finds the sun direction and works out the sun's
  irradiance by integrating the disk above the surrounding sky, its colour, and the sky's irradiance on a horizontal plane.
  It also writes a 2k lighting copy, a 4k copy and an 8k half-float camera copy.
- **Sun**: the Sun light uses the measured irradiance and colour, times a dust factor of 0.85 and a warm tint (1, .955, .89). The HDRI's own disk is masked out
  of the lighting so the sun is never counted twice. Skies with no disk above the horizon get a **synthetic sun**: the sky's own irradiance ×
  a hazy-sky direct:diffuse ratio for that elevation (Kasten–Young air mass), scaled by the preset's strength. That covers the old dawn and golden skies
  (this is why op01 "hid the sun" before) and qwantani_dawn, evening_road_01 and overcast.
  `shots.aim_sun` re-aims the sun after `setup_world`. `cine.finalize_world()` then recomputes the synthetic sun, the exposure and the haze colour, and
  **moves the visible sun disk to the Sun light**, so the sun in the sky and the shadows agree.
- **Exposure** is metered like a camera: EV = log2(π / E_h) − 0.3, where E_h is the horizontal illuminance from sun + sky.
  Interiors add +4 EV (`--interior-ev`). Trims set by the shot table (`seg(exposure=...)`) are added on top.
  The EV fades to 0 with the opener regrade and with the segment NAVYWASH, so the end frames still hit **#0E2440** exactly:
  NAVY_EMIT is calibrated at exposure 0.

| Sky (8k) | Sun el | Sun found | E_sun | E_sky_h | Used by |
|---|---|---|---|---|---|
| qwantani_dawn | 8 | no → synthetic | – | 3.41 | dawn (aimed 10°) |
| qwantani_morning | 20 | yes | 8.00 | 1.10 | morning (aimed 40°) |
| qwantani_mid_morning | 40 | yes | 7.97 | 0.77 | swap for the old morning sky |
| qwantani_noon | 50 | yes | 7.38 | 0.47 | midday (aimed 58°) |
| qwantani_late_afternoon | 19 | yes | 7.74 | 1.30 | golden (aimed 12°) |
| evening_road_01 | 12 | no → synthetic | – | 3.27 | evening (aimed 16°) |
| kloofendal_overcast / 28d_misty | – / 28 | no / weak | – / 1.4 | 4.03 / – | overcast / monsoon |
| qwantani_dusk_2 | – | no | – | 3.54 | dusk |
| old kloppenheim_06 / belfast_sunset / evening_road_01 | 7 / 2 / 12 | **no disk** | – | | (why the old low-sun shots were flat) |

- **Haze** (Karnataka dust) is a compositor fog: f = 1 − exp(−σd) from the Mist pass, with σ = preset density × 1.4 (`--haze-k`) × 1.25.
  The sky gets a capped, lighter haze. The fog colour is the preset haze colour × E_h/π, so it is lit like the scene. It costs nothing at render time and adds no noise.
- **Lens** (compositor): fog-glow bloom, with a threshold that follows the exposure; chromatic aberration from the Lens Distortion dispersion (0.006);
  and an elliptical vignette (0.38). All of them fade out with the regrade and the navy wash. Film grain comes from the CC0 48-frame plate in
  `assets\overlays\film_grain_1080p_24f`, scaled by luminance (`--grain-noise` uses numpy noise instead). The grade (lift/gamma/gain) is unchanged.
- **Camera**: full-frame 36 mm sensor with horizontal fit, the shot table's real focal lengths (24–85 mm) and f-stops (1.8–5.6), 9-blade iris, slightly oval bokeh.

## 3. Assets and materials
- `texfile(tid, kind, res)` looks in this order: textures_hi (8k, 4k, 2k), then ambientCG (`<ID>_4K-JPG_Color/Roughness/NormalGL/Displacement/Opacity…`), then the old 2k pack.
  Missing smaller sizes are derived once into `cache\tex` with ffmpeg (Lanczos), or Blender as a fallback. 16-bit PNG and EXR stay 16-bit.
  Skipped: `*.part` files and the 8k sets of damp_sand, mud_cracked_dry_03, sparse_grass, leafy_grass, rocky_gravel, gravel_floor and worn_asphalt (their 4k is used).
- `model()` searches models_hi, then models. **Some models_hi .blend files cannot be read by Blender 4.2** ("not a blend file"):
  metal_toolbox, cross_pein_hammer, plastic_crate_01/02, hand_truck, wooden_ladder, metal_jerrycan, dining_table, trashbag.
  They are skipped with a warning and none of them is used. Re-download them as 4.2-compatible files if they are wanted.
- `envs.M()` upgrades:
  - real vertex displacement on the dense ground; adaptive subdivision on at most one compact hero ground object seen from closer than 2.5 m
    (it fired on ground_near in op02, op05, S05, S08)
  - grime layers keyed to metre-scaled UVs: **Leaking003** streaks under every floor line on plaster, paint, compound and brick walls; **SurfaceImperfections003** on
    concrete, slabs, tiles, granite and asphalt; **Footsteps001** on site ground; **Rust007** on rebar, plate, tin, grills and frames
  - better sets: soil → red_mud_stones, pit walls → excavated_soil_wall, aggregate → rocky_gravel
- **Dressing** (models_hi, all clean of text):
  - site yard: spade in the sand heap, pickaxe, mortar tub, buckets, trowel on the bricks, sledgehammer, crowbar, gloves on the bags, crate, folding stool, ladder
  - rocks: namaqualand rocks/stones and rock_07 instead of boulder_01
  - dry scrub: rooibos-type bushes and spiny didelta on the vacant plot and the road edge (kept clear of x ±8 m, where the low build-line cameras look)
  - a covered car on the road edge
  - interiors: living room (sofa, side table, basket, potted pachira) and a kitchen ceiling fan. Kept sparse on purpose:
    shots.py adds each shot's own props (S37 vessels, S42 snag kit, S43 desk; S38 ends on the floor drain), so I removed my kitchen-counter, bath and bare-room props
    to avoid collisions.
- **Interior light fix**: the window "sky" area light pointed *out* of the window (rotation −90° about Y). That is a likely reason the S37 test frame looked weak.
  It now points in. In Cycles it is a **light portal**, so the real sky and sun come through the window, and the fake floor bounce is off (GI does the bounce).

## 4. VRAM strategy (RTX 3050 Ti Laptop, 4 GB)
1. **Texture pass** (`cine.texture_pass`, Cycles only, about 6–80 s at build): ray-casts a 32×12 grid inside the 2.39 frame at 6 times along the move
   (before the regrade). For every texture set it computes texels needed = tile size × pixels per metre at the hit distance (95th percentile) × 1.5 headroom,
   then picks 1k / 2k / 4k. **8k only if the set fills ≥ 25 % of the frame and needs > 4k** (it fired for the kitchen wall in S37 and for one set each in S08, S09 and op09).
   Unseen sets drop to 1k. Model textures (2k EXR) drop to a 1k copy unless seen close.
   A greedy budget keeps the textures under **1.4 GB** (`--texbudget`), downgrading the least-covering sets first.
2. **Sky**: camera rays read an 8k **half-float** EXR (256 MB; interiors switch to the 4k copy); lighting reads a 2k copy (32 MB).
3. **Instancing**: the 80 far houses share 16 prototype meshes (floors × facing × tank × lit), have no grills or bevels and are scaled per plot. Colour still varies
   per instance through Object Info › Random. Scatter (grass, scrub) is geometry-node instancing.
4. **Culling**: far houses use camera and distance culling (dropped only if outside the frustum *and* more than 60 m away, so they still cast shadows).
5. OIDN runs on the CPU, compositing runs on the CPU, and persistent data stays on. If a frame fails with out-of-memory, use `--tile 1024`, then `--texbudget 1000`, then `--denoiser optix`.

Estimated peak VRAM from the validation reports: **1.7–2.9 GB** (textures 0.5–1.4 GB, sky 0.16–0.29 GB, geometry ≤ 0.45 GB at ~4 M unique triangles,
buffers and context about 0.56 GB). These are estimates, not measurements.

## 5. Validation (CPU only, `--build-only`)
| shot | sky | ext/int | sun el | EV | max spp | tex MB | adaptive | unique tris | est. VRAM MB | **est. s/frame** | build s |
|---|---|---|---|---|---|---|---|---|---|---|---|
| op01 | qwantani_dawn | ext | 10.0 | -0.83 | 256 | 919 | - | 3.9M | 2174 | 42 | 18 |
| op02 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 1028 | ground_near* | 3.9M | 2635 | 50 | 29 |
| op03 | qwantani_noon | ext | 58.0 | -1.18 | 256 | 731 | - | 2.0M | 1786 | 36 | 14 |
| op04 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 1043 | - | 4.0M | 2310 | 42 | 20 |
| op05 | evening_road_01 | ext | 16.0 | -1.11 | 256 | 1066 | ground_near | 1.7M | 2446 | 43 | 13 |
| op06 | kloofendal_28d_misty | ext | 28.5 | -0.68 | 256 | 850 | - | 3.6M | 2076 | 41 | 37 |
| op07 | qwantani_noon | ext | 58.0 | -1.18 | 256 | 865 | - | 3.6M | 2091 | 41 | 39 |
| op08 | qwantani_late_afternoon | ext | 12.0 | -0.06 | 256 | 823 | - | 1.7M | 1848 | 35 | 32 |
| op09 | qwantani_late_afternoon | ext | 12.0 | -0.06 | 256 | 1397 | - | 1.7M | 2422 | 35 | 23 |
| seg_S01 | qwantani_dawn | ext | 10.0 | -0.83 | 256 | 548 | - | 3.9M | 1800 | 42 | 15 |
| seg_S02 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 728 | - | 3.9M | 1983 | 42 | 15 |
| seg_S03 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 548 | - | 3.9M | 1801 | 42 | 14 |
| seg_S04 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 731 | - | 3.9M | 1985 | 42 | 13 |
| seg_S05 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 983 | ground_near | 3.9M | 2589 | 50 | 13 |
| seg_S06 | kloofendal_overcast | ext | 23.0 | -0.84 | 256 | 851 | - | 2.0M | 1911 | 36 | 35 |
| seg_S07 | evening_road_01 | ext | 16.0 | -1.11 | 256 | 641 | - | 3.8M | 1893 | 42 | 45 |
| seg_S08 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 1317 | ground_near | 3.9M | 2920 | 50 | 63 |
| seg_S09 | evening_road_01 | ext | 16.0 | -1.11 | 256 | 1359 | - | 2.0M | 2412 | 36 | 57 |
| seg_S10 | qwantani_morning | ext | 40.0 | -1.10 | 256 | 490 | - | 3.6M | 1715 | 41 | 52 |
| seg_S11 | qwantani_noon | ext | 58.0 | -1.18 | 256 | 1233 | - | 2.0M | 2289 | 36 | 53 |
| seg_S37 | qwantani_morning | int | 40.0 | +2.90 | 384 | 1379 | - | 0.5M | 2156 | 50 | 8 |

\* op02 was logged before adaptive was restricted to one compact object; it also listed ground_mid, which is now excluded.

**21 of 54 shots built without errors or warnings**: all 9 openers, seg_S01–S11 and seg_S37.
**Not validated: seg_S12–S36 and seg_S38–S45.** The auto-mode permission classifier on the PC blocked that batch, even though the identical command had just run for the previous batches.
The EEVEE fallback (`--engine eevee`) was not build-tested for the same reason. Run this on the PC (CPU only, about 15–60 s per shot):

    cd /f/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01
    for s in seg_S12 seg_S13 seg_S14 seg_S15 seg_S16 seg_S17 seg_S18 seg_S19 seg_S20 seg_S21 seg_S22 seg_S23 seg_S24 seg_S25 seg_S26 seg_S27 seg_S28 seg_S29 seg_S30 seg_S31 seg_S32 seg_S33 seg_S34 seg_S35 seg_S36 seg_S38 seg_S39 seg_S40 seg_S41 seg_S42 seg_S43 seg_S44 seg_S45; do ../tools/blender-4.2.23-windows-x64/blender.exe -b --factory-startup -P scripts/run.py -- --shot $s --build-only > cache/validate/log_$s.txt 2>&1; echo "$s $(grep -c 'BNB BUILD OK' cache/validate/log_$s.txt)"; done
    ../tools/blender-4.2.23-windows-x64/blender.exe -b --factory-startup -P scripts/run.py -- --shot op04 --engine eevee --build-only

**Estimated frame times** for the shots not yet built, from the same complexity model: street exteriors ~40–50 s; desk close-ups ~36–50 s; interiors (S31–S38, S41–S43) ~50 s;
rain shots (S20, S44) ~45 s; dusk practicals (S45) ~45 s. Add 1–3 min per Blender start for build, BVH/texture upload and OptiX kernel load (the very
first OptiX run can spend several minutes compiling kernels). The whole film is 10,860 frames (op01 360 + op02–op09 8 × 300 + 45 × 180) ≈ **120–150 GPU-hours**.
That is a model estimate; confirm it with the test frames below.

### Problems found and fixed
1. The old dawn, golden and evening skies have **no sun disk above the horizon**, so the low-sun shots rendered flat and op01 hid its sun. Fixed with measured or synthetic suns plus `aim_sun` sync.
2. The window sky light in `envs.interior` faced out of the room. Now it faces in, and in Cycles it is a portal.
3. Motion blur would not have blurred camera moves: the handler ignored sub-frames. It now uses `frame_current + frame_subframe`.
4. The navy end frames were only correct at exposure 0. The metered EV now fades to 0 with the regrade and with the shot table's NAVYWASH.
5. The shot table now re-aims the sun after `setup_world` (`aim_sun`). The visible sun disk, the synthetic sun energy, the EV and the fog colour are re-synced in `finalize_world()`.
6. A global Cycles texture limit would have halved the 8k camera sky. The limit is off; the texture pass sizes every file.
7. Adaptive subdivision picked the 120 m mid-ground too, a VRAM risk. It is now limited to one compact object (< 40 m).
8. In Blender 4.2 the Lens Distortion socket names differ ("Distort" is not a key). The node is wired by index.
9. Nine models_hi .blend files are unreadable in 4.2. `model()` skips them gracefully and logs them (see §3).
10. Interior dressing collided with shots.py props (S37 counter, S38 drain, S43 desk, S34 ceiling). Trimmed to safe positions.
11. Far houses are now 16 shared meshes instead of 80 unique ones, without grills or bevel.

## 6. How to render (only when the GPU is free)
Run from Git Bash on the PC. Each call stays under 10 minutes and resumes where the last one stopped.

    cd /f/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01

    # one shot (repeat until it prints "ENCODED out/<id>.mp4"; exit 0 = done, 3 = run again, 4 = GPU busy)
    bash tools/render_shot.sh op01 540

    # everything, op01..op09 then seg_S01..seg_S45 (repeat until exit 0)
    bash tools/render_all.sh 560
    # or, in an open terminal with no time limit (fewer Blender restarts = much less overhead):
    bash tools/render_all.sh 3600 --loop

- Output contract: frames go to `out\<id>\0001.png…` and the video to `out\<id>.mp4`, with ids op01..op09 and seg_S01..seg_S45 (long names like op01_coldopen also work).
  The video is 1920×1080, 30 fps, H.264 `-preset slow -crf 14`, yuv420p, faststart. Frames are kept; set `KEEP_FRAMES=0` to delete them after encoding.
  `out\<id>\frames.txt` holds the frame count. Progress lines go to `RENDER_LOG.txt`; per-chunk Blender logs go to `out\<id>\log_*.txt`.
- **GPU guard**: the scripts exit with code 4 while any other blender.exe is listed by nvidia-smi (the palace job). `FORCE=1` overrides it; only use that if you are sure.
- Extra options go after the time budget, e.g. `bash tools/render_shot.sh op01 540 --samples 128 --noise 0.02`.

## 7. Needs a GPU test frame before the full run
Make single test frames (about 3 min each including the build) into `test\`:

    B=../tools/blender-4.2.23-windows-x64/blender.exe
    $B -b --factory-startup -P scripts/run.py -- --shot op01 --render --frames 90-90 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy_op01"
    $B -b --factory-startup -P scripts/run.py -- --shot op04 --render --frames 100-100 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy_op04"
    $B -b --factory-startup -P scripts/run.py -- --shot seg_S37 --render --frames 90-90 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy_S37"
    $B -b --factory-startup -P scripts/run.py -- --shot op09 --render --frames 300-300 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy_op09_end"

Check:
1. **Real frame time and VRAM.** Read the `BNB FRAME` lines and watch nvidia-smi. If it is over 60 s, try `--samples 192` or `--noise 0.02`. If it runs out of memory, see §4 step 5.
2. **Interior exposure.** +4 EV is physics-based, not seen yet. Tune it with `--interior-ev 3.5…5`. Also check the portal and that the sun patch comes through the window.
3. **Overall exposure and haze strength.** `--ev-bias` (default −0.3) and `--haze-k` (default 1.4). Check the dusk practicals (S45, op09) against the metered EV.
4. **Navy end frames.** The last frame of op09 and of any segment should sample at #0E2440. NAVY_EMIT is calibrated at exposure 0, and the EV fades there.
5. **Sun disk and bloom** in op01's backlight. Check the disk size and the aureole (node `SUNL`, aureole factor 2e-5 in `setup_world`).
6. **Leak and grime strength** on hero walls (op08 and S39 finished house); **dressing placement** in the yard (op04, S16, S19) and the living room (S34–S36).
7. **Adaptive displacement** on ground_near (op02, op05, S05, S08): look for cracks at the near/mid ground seam and check VRAM.
8. **Motion blur** on the fast crane-ups at the end of the openers.

## 8. Test-frame fixes (30 Dec, after the first GPU test frames)
Backups: `scripts\cine.py.bak_testfix`, `scripts\envs.py.bak_testfix`, `scripts\shots.py.bak_testfix`. Nothing was rendered and the GPU was not touched;
all checks ran headless on the CPU. Logs: `cache\validate_testfix\` (`log_<id>.txt` builds, `chk_*.txt` framing checks, script `tmp_val_scripts\testfix_check.py`).

**S37 near-black, teal interior: three causes**
1. Every finished interior (tiled, kitchen, bath: S34–S38, S41–S43) glazed its window with the opaque dark exterior `glass`. No daylight came in.
   Interiors now use `glass_clear`: transparent plus a Fresnel gloss, so sun and sky pass and shadow rays aren't blocked. Refractive glass would block them while caustics are off.
2. In the kitchen, the dado tiles on the window wall ran across the lower half of the window. They are now cut around it.
3. The grade lift was applied to scene-linear values before the view exposure. The old teal lift took 0.05 off red, which crushed every shadow, and on a +3 to +5 EV interior it turned the whole frame black-teal.
   The lift/gamma/gain now runs at display exposure (Exposure ×2^EV, then Color Balance, then ×2^−EV, updated every frame), and the lift only raises shadows (`--lift`, default 0.004, slightly cool).
- **Interior meter** (`cine.interior_meter`) replaces the flat +4 EV. It ray-casts what the camera looks at (5 rays × 5 times before the wash) and estimates the light there:
  direct sky plus lit ground seen through the openings, the sun at 15 % weight (so a sun patch stays about 3 stops hot), and room bounce from the flux through the window
  and door (×ρ/(A(1−ρ)), with ρ 0.6 for finished rooms and 0.35 for brick). It then adds a hidden **fill**: a ceiling area light, invisible to camera and reflections, worth 50 % of the room light (`--int-fill`).
  EV = log2(π/E) − 0.3 + 0.6 (`--int-bright`, for a bright, airy kitchen), clamped to outdoor +1.5…+7.5. `--interior-ev X` still forces the old fixed offset.
  The indirect clamp indoors is 4× looser (rooms live on bounce light).

| shot | metered EV | over outdoor | sun through window | notes |
|---|---|---|---|---|
| S31 bare | +4.33 | +5.4 | 60 % | brick, ρ 0.35 |
| S32 bare, midday | +5.42 | +6.6 | 20 % | high sun mostly hits the reveal |
| S33 plaster | +4.30 | +5.4 | 60 % | |
| S34 tiled, overcast | +4.45 | +5.3 | 0 % | |
| S35 tiled, faces window | +1.14 (−0.3 trim) | +2.2 | 60 % | 7 of 13 subject points in sun |
| S36 tiled, golden | +3.30 | +3.5 | 80 % | |
| **S37 kitchen** | **+3.62** | +4.7 | 60 % | was a fixed +2.90 behind an opaque pane |
| S38 bath | +5.45 | +6.6 | 0 % | small window |
| S41 tap macro | +1.66 (−0.5 trim) | +2.8 | 60 % | backlit by the window |
| S42 / S43 tiled | +3.24 / +3.18 | +4.1 / +3.4 | 100 % / 80 % | |

**S37 framing.** The camera now makes one continuous move (`Cam.path(smooth=True)`, Catmull-Rom with eased ends; the old splines stopped at every key):
it pedestals up the tape blade, reaches the orange case on the platform edge at 3 s, then rises over the granite to the steel vessels.
The vessels moved into that frame and are now hollow lathe vessels: patila, two tumblers, katori and thali. The brass pot stands on the L-run in the window's sun patch, at the right of frame. The window stays out of frame.
Ray check (`chk_seg_S37.txt`): f30 tape blade at (0.50, 0.59) of the 2.39 picture; f90 orange case at (0.50, 0.51); f130 patila at (0.49, 0.49).
Each is the first object the subject ray hits, and the centre ray lands on it. Camera speed is 0.1–0.3 m/s.

**op04 white halo round the tree.** The cause was the compositor haze, not the leaf cards. It computed f = 1 − exp(−σd) from the pixel's averaged Mist pass.
At an anti-aliased leaf edge, the average of "tree at 10 m" and "sky" reads as a fake ~500 m, so the edge got almost full fog (a white rim; far rooftops had a fainter one).
Now the distance curve lives in the Mist pass itself (inverse-quadratic falloff, start 6 m, depth 794 m), which Cycles applies per sample. The fog f = A·m is linear in the pass, so it averages exactly like the samples.
The sky's lighter cap goes through a sky mask dilated 1 px and blurred 1 px, weighted down where the neighbouring geometry is far. The far ground now stops at 780 m so that only sky reads as mist 1.
Haze reaches 0 within 6 m (rooms, desks), and A = 1 − e^(−450σ).

**Exterior shadows (op04 crushed).** Lighting rays see the sky 1.25× brighter (`--fill-k`). Camera rays and the exposure meter don't, so sunlit surfaces change by only about +0.06 EV while shadows open up about 1/3 stop.
This adds to the lift fix above, which removed a −0.05 red offset from every shadow. The dawn and golden sun, haze colour and AgX look are unchanged.

**op09 keys.** The orange cube and sphere are gone. `door_key()` builds:
- a 59 mm flat **brass house key** (round bow with a hole, shoulder, blade with 13 cut teeth and a milled rib) in a steel lock rose and escutcheon, under a brass D pull handle;
- a double-coil **steel split ring** through the bow, carrying a second, nickel key with different cuts and a plain **orange tag** with an eyelet (the one orange idea, no text).

The hanging key and tag lie in the door plane, so they read face-on from the road. The 3.5–5.6 s "glow" beat is now a warm hidden kiss spotlight on the brass (0→18 W) plus a faint 0.35 lift on the tag; S45 uses the same at full value.
The push now arrives at 5.6 s and creeps to 6.4 s (a held beat), and the crane-up into the table runs on a 45° shutter (`motion_blur_shutter` 0.5 → 0.125 from t_move − 0.2 s, all openers).
At op09:200 the shutter is about 0.29 instead of 0.5, and the move is still starting.
Ray check (`chk_op09.txt`): the keys are the first hit at f30/90/130/180, within 3 % horizontally and 10 % vertically of centre. At f180 they sit dead centre, at 0.97 m and 85 mm, with the camera at 0.10 m/s.

**Houses (`envs.neighbour` v2).** Footprints, floor heights, the compound-wall line and the gate opening are unchanged, so the earlier camera and sun checks still hold. New details:
- chajjas: flat, thin with a drip edge, box with side fins, or a sloped wedge, 0.45–0.75 m deep, chosen per house;
- windows: plaster surrounds and sills, dark frames with mullion and transom; curtains behind some panes;
- MS grills: bars, a square grid, or projecting box grills;
- balconies: solid or MS railing;
- parapets: solid, low wall plus MS railing, corner piers, or a raised blank front panel, with coping rails. The old lid that covered the whole terrace at parapet height is gone;
- stair headroom with a steel door, coping and a small chajja;
- plain black ribbed rooftop tanks on some headrooms (`sintex()`, no lettering; the hero house uses one too);
- 0–2 plain split-AC outdoor units (under an upper window and/or on the terrace);
- a PVC downpipe, two-tone facades (accent palette, never orange);
- MS compound gates with spear tips, pillar caps and coping, and a meter box;
- service cables from the street poles to nearby houses, two of them across the road;
- stronger monsoon streaks (Leaking003 0.7) and grime on the paint.

Thin ironwork lives in an un-bevelled child mesh (`<house>_iron`). The 80 far houses still share the 16 prototype meshes, with no grills, railings, gates or fan grilles.
Unique triangles rose only about 2 % (op01 3.97 M), and the estimated peak VRAM stays at 1.1–2.9 GB (highest: S08 2929 MB).

**Validation:** all **54 shots build headless on the CPU with `BNB BUILD OK`**, with no warnings and no tracebacks.

### GPU test frames to render next (one Blender start each, ~3 min with the build)
Each avoids the navy wash (segment frames ~132–180) and the opener crane.

    B="F:/Users/Dell-PC/Downloads/Desktop/bnb/tools/blender-4.2.23-windows-x64/blender.exe"
    $B -b --factory-startup -P scripts/run.py -- --shot seg_S37 --render --frames 90-90   --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_S37"
    $B -b --factory-startup -P scripts/run.py -- --shot seg_S37 --render --frames 125-125 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_S37"
    $B -b --factory-startup -P scripts/run.py -- --shot op09    --render --frames 180-180 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_op09"
    $B -b --factory-startup -P scripts/run.py -- --shot op04    --render --frames 100-100 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_op04"
    $B -b --factory-startup -P scripts/run.py -- --shot op01    --render --frames 200-200 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_op01"
    $B -b --factory-startup -P scripts/run.py -- --shot seg_S35 --render --frames 100-100 --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/cy2_S35"

What each frame checks:
1. **S37:90**: interior exposure, the orange case on the platform edge.
2. **S37:125**: the vessels, raking light, and the sun patch on the brass pot.
3. **op09:180**: the key is readable as a key, the brass, the tag.
4. **op04:100**: no halo on the tree, lifted shadows (same frame as before, for comparison).
5. **op01:200**: the new house detail and dawn mood (same frame as before).
6. **S35:100**: a window-facing interior through clear glass and grill, with sun on the floor (the meter's hardest case).

If an interior looks too bright or too flat, tune with `--int-bright` (default 0.6) and `--int-fill` (default 0.5). If exterior shadows are still too dark, raise `--fill-k` (default 1.25) or `--lift` (default 0.004).
