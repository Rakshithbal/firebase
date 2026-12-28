# Building reels in parallel sessions
Read BRIEF_R63-R120.md first (rules, metrics, past problems). This page adds what was learned while building R63 to R71.

## Setup
`bash tools/reel-helpers/setup_cloud.sh` from bnb-videos/ (voice model is 354 MB). Playwright and Chromium are preinstalled: never reinstall them.

## Newest references, one per style (match these)
- Board: `r63-photo-pipes` · Manual: `r64-test-pipes` · Notebook: `r65-wall-plumb` · Blueprint: `r68-termite`, `r71-boundary`

## Working rules
- Copy the reference folder's sources, then grep for the old R-number, title and slug everywhere, including the audio script and header text.
- Draw real pictures of the topic in every scene: objects, sections, plans, not just text cards. They must be technically right for an Indian home site.
- Probe stills: 0.3 s, just before and at the slam, each line start +0.5 s and end -0.3 s. `tile.py <stills dir> <out.png>` (run with /root/skia-venv/bin/python) tiles files named t*.jpg.
- Full builds go through `tools/reel-helpers/render_slot.sh bash build.sh`, in the background with a long timeout. Write the next reel's scenes meanwhile.
- The contact sheet must include the slam and the save card. Read it before shipping.
- If the audio script came from a reel with a different number of lines, check it names no line id that doesn't exist.
- Manual reels read `video_total` from timing_michael.json, and make_vo_voice.py does not write it: add it yourself as voice end + 2.8 s.
- If a script line is unclear or a style can't show it well, skip that reel and report it. Never guess, never invent numbers.

## Board framing facts
- Screen px = world units × 0.281 × zoom. `shot(t, x, y, z)` puts world point y at screen y 785. Keep content between screen y 270 and 1340.
- At zoom 1.5 that is about 1200 units above and 1300 below the target; objects 2000 units wide fill the width well. Tag text is centred on x with its top at y.
- Start the hook with a large object already on the desk. Fade the headline right after the slam and hold the camera 0.6 s until it's gone.
- When a scene grows from one object to two, start zoomed on the first so the frame is never half empty. Space scenes 4800 to 5000 units apart.
- `prep_board.sh <dir>` makes the symlinks and timing.json needed for probes.

## Shipping
`CLAUDE_SESSION_URL=<your session URL> REVIEWER="your electrician" bash tools/reel-helpers/ship.sh <dir> <R> "<title>" <mp4> "<series>" "<style description>"`
REVIEWER fills the caption's "check with ..." line (brief section 8).
