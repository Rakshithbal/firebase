# BNB 3D kit (three.js)

Reusable premium 3D look for the BNB YouTube series: golden-hour studio, soft sun shadows, ambient occlusion, textured floors, furniture, landscape, 2D overlay.

## Files
- `kit/core.js`: renderer, stage (lights, fog, ground), materials (wood, tile, grass, concrete, brick, plaster, glass), post (AO, bloom, tilt-shift), camera rig + `camTrack` keyframes.
- `kit/house.js`: `buildHouse(plan)` → slab, floors, walls (plaster, skirting, glowing caps), windows (frame, mullion, sill), doors (hinged, handle), furniture, trees and hedge, multi-storey; `buildIn(t, beats)`; `overlays()` for zones, blocks, columns, ghost storeys, 3D arrows and pipes.
- `kit/furniture.js`: sofa, coffeeTable, tvUnit, rug, bed, wardrobe, counter, dining, basin, wc, plant, lamp (with light), car, scooter.
- `kit/assets.js`: topic assets: facade (fins, cladding, jaali, balcony) + sun path + rain (Y04), compass rose, kolam, heritage look (Y05), terrace cut-away with layers, outlets, crack, ponding (Y06), construction site stages (Y07), massing (Y08), unbranded cement bags, pallet, mixer (Y09), sample documents, stamp, boundary pegs (Y10).
- `kit/ui.js`: overlay: frosted cards, tags, leader-line labels, chapter cards, counters, checklists, compare panels, big numbers, chunked captions, BNB mark, end card, grain. `timeline(T)` helpers.
- `plans/*.json`: example plans (Y01 20x30, Y02 30x40 duplex). Generic examples, no sizes shown on screen.
- `demo/`: showcase of every asset (`demo/kit_showcase_v1.jpg`).
- `render.mjs`: stills or frames; `GPU=1` uses the PC's Chrome + NVIDIA GPU (~0.2 s/frame), otherwise SwiftShader in the cloud (~3–9 s/frame).

## Run
Cloud: `python3 -m http.server 8790` in `bnb-videos/`, then `node kit3d/render.mjs http://127.0.0.1:8790/kit3d/demo/index.html --stills 0,1,2 --out out`.
PC: copy `kit3d/` to the PC, serve it, `set GPU=1` and run the same with the PC URL. Needs `playwright-core` (npm) and Chrome.

## Rules baked in
No brand names, prices, sizes or rules inside the kit. Documents are marked "SAMPLE · NOT A REAL DOCUMENT". Labels come from each video's script.
