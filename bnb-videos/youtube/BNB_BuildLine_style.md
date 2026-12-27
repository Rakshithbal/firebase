# BNB Build Line: one master style blended from 9

> **LOCKED for M01 (27 Dec): palette B · Navy studio** (see `kit3d/buildline/palettes.js`, `?pal=B`). Deep navy table #0E2440 with a light-blue grid, rim light, true material colours (clay-red brick, grey AAC block, warm grey concrete, brown soil with strata, blue services, timber, ceramic tile, cream paper), chalk text #EEF3FA, light-blue labels #8FB3DA, BNB orange #EF4B06 with a slight glow as the one idea. The off-white "Paper" palette below is superseded. Colours stay adjustable in `palettes.js`.
>
> **Cinematic layer (27 Dec): Blender.** The ~5 min of full-scale cinematic shots (cold open, act and part openers, finale) are built and rendered in Blender 4.2 EEVEE on the PC (`bnb\blender_preview\cold.py`, `finale.py`; portable Blender in `bnb\tools\`), in the same crafted 9-style model language. The table scenes stay in three.js. Known fixes for the Blender pass: stronger navy regrade at the end of the crane, true #EF4B06 key (AgX washes emissives), visible god rays, richer house detail, title overlays composited on top.

**The idea in one line:** the whole film happens on one long white drafting table, a *build line*. A precise white scale model of the house is assembled station by station along it, explained like an instruction atlas. Every one of the 9 source styles becomes a *verb* in this one world, not a separate look.

## The world
- **One table, one line.** A long, warm off-white paper table runs left to right. A thin printed track down its middle is the build line, with **station numbers** (01–45) on the table edge like manual step numbers. The camera travels along it, so the 90 minutes is one continuous journey from plot to keys. Each M01 segment is a station.
- **One model.** A matte white architectural model of the house. Organic things (trees, soil, rocks, water) are softly faceted low poly. Building parts are crisp and slightly bevelled, so they read like precise blocks.
- **Light.** Soft studio key from the top-left, big soft shadows and ambient occlusion. Calm and expensive-looking, never moody.

## Palette
| Token | Hex | Use |
|---|---|---|
| Paper | `#F2EFE9` | table / page |
| Grid | `#141414` at 6% | Swiss grid printed on the table |
| Model white | `#F7F6F3` | the house model |
| Warm grey | `#CFCBC3` | secondary parts, neighbours |
| Section grey | `#A9A49C` + 45° hatch | anything cut open |
| Ink | `#141414` | type, leader lines, chart lines |
| **BNB orange** | `#EF4B06` | **the one idea per moment**: a part, a flow, a block |
| Red | `#D93A2B` | mistakes only |
| Teal | `#1F8A8A` | the fix only |

## Type and layout (Swiss + manual)
- **12-column grid.** Text sits in the left 4 columns, the model in the right 8.
- **Station number:** large Plex Mono `24/` in ink, with the segment title beside it.
- **Headline:** Inter 800, tight tracking, sentence case, max 6 words. One word may be orange.
- **Labels:** Plex Mono caps with thin ink leader lines ending in a dot. These are the manual and teardown callouts.
- **Figure caption:** `FIG. 24 · …` under a hairline. Captions sit in the bottom band. BNB mark top-right.

## The 9 verbs (how each source style lives inside Build Line)
| Verb | From | What it does | Used for |
|---|---|---|---|
| **Hold** | White model | Calm iso glide over the white model | where are we, layouts |
| **Snap** | Low poly + brick toy | Parts drop in and click into place with a tiny settle; plain blocks, no studs or logos | walls, columns, stages that stack |
| **Travel** | Assembly line | Items ride the printed track station to station, in a fixed order | "this before that" |
| **Explode** | Teardown | The model lifts apart along one axis, with ghosted gaps and leader lines | layers, what's inside |
| **Cut** | Manual + teardown | A section plane slices the model; cut faces go section grey with hatch; numbered manual callouts | foundations, waterproofing, plaster |
| **Turn** | Precise mechanism | Thin orange flow lines and small gears move inside the cut | moisture, water, steel in tension, loan releases |
| **Unfold** | Paper pop-up book | Paper sheets fold up 90° from the table with crease shadows; deeds, khata, approvals stand up | documents, legal |
| **Stack** | Data physicalization | White blocks rise into stacks on the table, with mono labels and "demo values" | money, quantities, comparisons |
| **Print** | Swiss data | A flat chart is printed on the table surface; the camera tilts down to read it | charts, recaps, timelines |

**Rule:** each station uses one lead verb (from `M01_style_map.md`) plus at most two supporting verbs. A change of verb is always motivated by the narration.

## Motion
- The camera only dollies along the line, tilts down to read, and pushes in. No handheld moves and no spins.
- Easing is slow-in, slow-out. A snap gets a short settle, never cartoon bounce.
- The orange element always arrives on the narrator's word.

## Map from the 9-style plan
`M01_style_map.md` stays as the **verb map**: W→Hold, P→Unfold, B→Snap, A→Travel, M→Turn, T→Explode, MT→Cut, D→Stack, S→Print.
