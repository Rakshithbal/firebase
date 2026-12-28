# R121 to R180: six cloud sessions, ten reels each
The owner approved these scripts and asked for all 60 to be built in English now. Read this page, then `PARALLEL_R63-R120.md` (setup, working rules, framing facts, shipping), then `BRIEF_R63-R120.md` (owner's rules, metrics, past problems). Where they differ, this page wins.

Scripts: `scripts/BNB_Reels_R121-R180_scripts.md`. `mklines.py` and `mkpkg.py` read it. Lines are final: voice them word for word.

## Who builds what (build in this order)
| Session | Reels |
|---|---|
| 1 Blueprint | R121 R123 R124 R127 R128 R129 R130 R131 R132 R133 |
| 2 Blueprint | R135 R136 R137 R138 R139 R140 R141 R142 R143 R144 |
| 3 Blueprint | R145 R146 R147 R148 R149 R150 R151 R152 R153 R154 |
| 4 Blueprint | R155 R156 R157 R158 R160 R161 R162 R167 R170 R172 |
| 5 Manual, then Blueprint | Manual: R122 R125 R126 R134 R159. Blueprint: R173 R174 R175 R176 R177 |
| 6 Board, then Blueprint | Board: R163 R164 R165 R166 R168 R169 R171. Blueprint: R178 R179 R180 |

## Blueprint is the main style (48 of 60, the owner prefers it)
- The look stays the same: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene.
- So 48 reels don't look alike, change what is drawn: cross-section, plan, elevation, exploded detail, right-and-wrong pair, close-up lens, step sequence. Use at least three of these in each reel, and don't open two reels in a row with the same layout.
- Draw the real thing large and in detail (bricks, bars, tiles, pipes, frames), with hatching and callouts. No scene may be only text or cards.

## Working rules
- Folder name: `rNNN-<short-topic>`. Touch only your own reel folders. Never edit shared tools, scripts, brand files or another reel.
- **Do not use send_message.** It stops your session on a permission prompt. Report through git: the lead watches the branch, reads each package, and sends the files to the owner.
- Anything the reviewer or owner should know goes in `<folder>/notes.md` before you ship. `mkpkg.py` copies it into the package as "Notes".
- Only you run git in your session, one ship at a time, with `git pull --rebase` before each push. Never force-push.
- Ship each reel the moment it passes. Don't wait for your batch.
- If a line is unclear or can't be drawn well, skip that reel, commit only `<folder>/SKIPPED.md` with the reason, and go on.
- Run at most two full builds at once (`render_slot.sh`). You may use up to two subagents to write scenes; they never run git.
- Delete frames and stills when a reel has shipped, so the disk doesn't fill.
- If a usage limit stops you, carry on from the first unshipped reel when it lifts. Check the branch first so nothing is built twice.

## Topic cautions
- No people or faces, also in Ask BNB, R134 (use boot prints or planks), R140 and R168 (use the slip and the load).
- Sample papers (quotes, slips, drawings, power of attorney) carry the label "Sample ... for illustration · not a real document". No amounts, areas, dates or names on them: use blank lines.
- No numbers on drawings: no spacings, depths, heights, percentages or durations. R167 compares areas by shape, not figures.
- Things that must be drawn correctly: R121 the damp-proof layer sits on the plinth, below the walls, above ground level. R124 the lintel rests on wall at both ends. R126 rings wrap the long bars. R129 joints are staggered. R130 sand at the bottom, silt above it, water on top. R133 the groove is on the underside, near the outer edge. R137 water stands on the bathroom floor, damp shows on the ceiling below. R156 the water seal sits inside the trap.
- R147 (pooja space): respectful, a lamp and a niche only, no deity images.
- R139: name the switches with words only, and never show anyone opening the board.

## Caption reviewer (`REVIEWER=`)
- Structure, concrete, walls, plaster, foundation: your engineer.
- Plans (R141 to R151, R172): your architect and local authority. R152: your engineer and local authority. R176: your engineer and local authority.
- R139 and R158: your electrician. R156: your plumber. R153, R154, R155 and R161: your tiler or contractor. R157, R159, R160, R162, R168, R178: your contractor.
- R163, R164, R165, R167: your engineer. R166: your CA. R169 and R170: your advocate. R171: your architect.

## Finish
After your last reel, check the branch for every one of yours: MP4, `_caption.txt`, `_package.md`, contact sheet. Then end with a short summary: shipped, skipped and why, anything not verified.
