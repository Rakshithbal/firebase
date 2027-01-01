# R181 to R240: six cloud sessions, ten reels each
The owner asked for these 60 reels in English under full automation: nobody will answer questions while you work. Read this page, then `PARALLEL_R121-R180.md` (Blueprint variety, caption rules), `PARALLEL_R63-R120.md` (setup, framing facts, shipping), then `BRIEF_R63-R120.md` (owner's rules, metrics, past problems). Where they differ, this page wins.

Scripts: `scripts/BNB_Reels_R181-R240_scripts.md`. `mklines.py` and `mkpkg.py` read it. Lines are final: voice them word for word.

## Who builds what (build in this order)
| Session | Reels |
|---|---|
| 1 Blueprint | R181 R182 R183 R185 R187 R188 R189 R190 R191 R192 |
| 2 Blueprint | R193 R194 R195 R196 R197 R198 R199 R200 R201 R202 |
| 3 Blueprint | R203 R204 R205 R207 R208 R209 R210 R211 R212 R213 |
| 4 Blueprint | R214 R215 R217 R218 R219 R220 R221 R223 R224 R225 |
| 5 Manual, then Blueprint | Manual: R184 R186 R206 R216 R222. Blueprint: R231 R233 R235 R236 R237 |
| 6 Board, then Blueprint | Board: R226 R227 R228 R229 R230 R232 R234. Blueprint: R238 R239 R240 |

Newest references to copy from: Blueprint `r136-wall-chasing`, `r156-floor-trap`, `r173-move-wall` · Manual `r126-stirrups`, `r159-cupboard-hinges` · Board `r166-tax-in-total`, `r171-latest-drawing`.

**One optional style experiment per session**, if you can do it well: R194 (session 2, rain falling on a parapet), R211 (session 3, light falling into a dark house), R217 (session 4, stone sample flat-lay), R240 (session 6, cutaway of both kitchens). Keep the header, captions, colours and end card. Everything else stays in its listed style.

## Faults found in the last batch: check every reel for these
- **Header tag:** it must be the script's own series name in capitals (SITE CHECK, PLOT TO PLAN, FINISH LINE, QUOTE DECODED, PAPER TRAIL, ASK BNB, HONEST COMPARE), not the one from the reel you copied.
- **On-screen spelling:** hyphens added only for the voice never appear on screen.
- **Physically wrong pictures:** nothing may stand where it can't (a toilet on a bare slab, water that stays on a slope). Look at each still and ask if an engineer would object.
- **Faint lines:** every line and label must be readable on a phone.
- **Waiting for a build:** run it as a background task and wait for its own notice. Don't wait with `pgrep -f` on a name that is also in your own command: it never ends.

## Working rules
- Folder name: `rNNN-<short-topic>`. Touch only your own reel folders. Never edit shared tools, scripts, brand files or another reel.
- **Do not use send_message, and do not ask questions.** Report through git: the lead watches the branch, reads each package and sends the files to the owner.
- Anything the reviewer or owner should know goes in `<folder>/notes.md` before you ship.
- Only you run git in your session, one ship at a time, `git pull --rebase` before each push. Never force-push.
- Ship each reel the moment it passes. Don't wait for your batch.
- If a line can't be drawn well or looks wrong, skip that reel, commit only `<folder>/SKIPPED.md` with the reason, and go on.
- At most two full builds at once (`render_slot.sh`). You may use up to two subagents to write scenes; they never run git.
- Delete frames and stills when a reel has shipped.
- If a usage limit stops you, carry on from your first unshipped reel when it lifts. Check the branch first so nothing is built twice.

## Topic cautions
- No people or faces, also in R204 (shoes only), R208 (table and book), R221 (the mirror shows light and a plain dark outline, no person), R224, R235 and R240.
- Sample papers (quotes, slips, receipts, drawings, diaries) carry "Sample ... for illustration · not a real document". No amounts, dates, areas or names: use blank lines.
- No numbers on drawings: no heights, gaps, distances, percentages or durations.
- Draw these correctly: R181 both diagonals cross corner to corner. R183 the two bars lie side by side and overlap, with laps at different places. R185 the water is at the same height in both ends. R189 stones collect at the bottom of the column. R191 the beam runs between columns just above the ground, walls on top of it. R192 and R194 the slope goes to the outside (R194: off the top). R195 the curve is in the corner where floor meets wall. R196 the gap is a ring around the pipe, through the slab. R198 house pipes meet inside the chamber, the lid sits flush and lifts out. R200 one valve per bathroom and one for the kitchen, on pipes coming down from the tank. R202 two switches, one lamp, no wiring diagram. R209 gas settles near the floor. R215 the bathroom floor is the lower one. R220 tiles behind the stove only as far as the oil goes.
- R209 and R225: calm and factual, no flames bursting, no injury.

## Caption reviewer (`REVIEWER=`)
- R181 to R200: your engineer, except R193 your contractor or engineer, R196 your plumber or engineer, R198 and R200 your plumber.
- R204, R205, R207, R208, R210, R211, R215, R240: your architect. R206, R214: your engineer. R201, R202, R203, R213, R221, R228: your electrician. R209: your gas agency. R212: your plumber.
- R216, R225: your tiler. R217, R219, R220, R222, R223, R238: your contractor. R218, R227, R237: your painter. R224: your architect or a fire safety adviser.
- R226, R229, R230, R231, R233: your contractor and engineer. R232: your CA. R234: your advocate. R235, R236: your engineer and local authority. R239: your window supplier or engineer.

## Finish
After your last reel, check the branch for every one of yours: MP4, `_caption.txt`, `_package.md`, contact sheet. Then end with a short summary: shipped, skipped and why, anything not verified.
