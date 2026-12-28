# Brief for building R63–R120

Everything a new session needs to build these reels to the same standard as R01–R62: the context, the references, what went wrong before and how it was fixed, the four styles, and the metrics each reel is judged on.

---

## 1. Context

- **Brand:** BUYNBUILD (BNB), a home-building company in Hubballi-Dharwad, Karnataka. Audience: families building their own house. Tagline on the logo: "Building better futures". Logo files: `bnb-videos/brand/bnb_logo_orange.png` (end card), `bnb_mark_orange.png` (small watermark, top right).
- **What exists:** 62 finished reels, R01–R62, all 1080x1920, 30 fps, Kokoro `am_michael` English voice. Each folder has `out/<R>_..._michael.mp4`, `out/<R>_contact.png`, `<R>_caption.txt`, `<R>_package.md`, `lines.json`, `lines_hi.json` (from R61), `timing_michael.json`.
- **Your job:** R63–R120, in order, one at a time. Scripts: `bnb-videos/scripts/BNB_Reels_R61-R120_scripts.md`. Each script gives the series, the style, hook options, the on-screen hook, lines L01–L06 (English + Hindi), the caption and a [VERIFY] list.
- **Not your job:** the 13 Hindi reels (they wait for ElevenLabs credits). R61 and R62 are done; don't touch those folders.

## 2. The owner's rules

- Keep replies short and plain.
- After each reel: review it, commit and push, then send the owner the MP4 and its caption file.
- If a script line is unclear, or a style can't be done well for a topic, ask the owner instead of guessing.
- The owner checks status often; answer with the count done, what's rendering, and what's next.

## 3. Brand rules (hard)

- **No invented numbers:** no prices, rates, grades, sizes, curing days, distances, counts or legal rules on screen or in the voice, unless the script itself says them.
- **No faces** and no people shown as villains. Hands, objects and diagrams only.
- **One orange idea per scene** (#EF4B06). Everything else is ink, grey, blue or paper.
- **One slam per reel**, in the hook: the hook card swaps, a stamp lands or a sheet slams, on a named word, with a short shake and a hit sound.
- **Clean end card:** fully opaque, logo only (no tagline line, no mascots, no extra text), about 2.8 s after the voice ends.
- **Sample documents** (quotes, deeds, bills) are labelled on screen "Sample … for illustration · not a real document". No real names, brands, rates or emblems.

## 4. Reference reels to study before you start

Watch the MP4 and read the contact sheet and `index.html` (or `scene.py`) of these:

| Style | Best references | Engine |
|---|---|---|
| **Manual + 3D teardown** | `r61-cover-blocks`, `r48-outdoor-tiles`, `r47-exterior-paint`, `r22-fe500-fe550`, `r26-cpvc-upvc-ppr` | `index.html` (three.js + canvas) driven by `render.mjs` through Playwright over a local HTTP server (`build.sh` starts it). Hook card + 3D in screen space, then a 4-panel manual page with camera zooms into each panel, one panel shows a live 3D render (`D3P`), a save card, an end card. |
| **Notebook** | `r62-water-in-concrete`, `r46-bedroom-finishes`, `r35`–`r41`, `r28` | `tools/notebook/engine.js` + `tools/notebook/render.mjs` + `tools/notebook/make_audio.py`. The scene is a list of `scene()` pages with `Wr` (handwriting), `S` (stroke), `rect`, `cbox`, `tick`, `cross`, `hl` (orange highlighter), `stamp` (the slam), timed with `wt(line, word)`, `ls`, `le`. Keep the R46/R62 local overrides (header, captions cleared before the end card, logo-only end card). |
| **Blueprint** | `r57-20x30-plot` … `r60-40x60-plot`, `r43`–`r45`, `r24`, `r25` | `index.html` (canvas) with `__TIMING__`, `__MARK__`, `__LOGO__` placeholders, filled by `render.mjs`; scenes via `S(id, a, b, draw)`; shared tail `tools/reel-helpers/bp_tail.js`; plan kit `tools/reel-helpers/blueprint_plot_kit.js`. Navy grid, Fraunces headline (two lines, second line italic orange), Plex Mono kicker, Inter captions. |
| **Document board** | `r49-cement-line` … `r52-missing-from-quote`, `r42-papers-to-keep`, `r31`–`r33` | Skia (`/root/skia-venv`) + the cinematic-film engine at `.claude/skills/cinematic-film/scripts/engine.py`; `scene.py` builds a vertical desk of papers with one continuous camera; `render.py` draws the header and typed-strip captions; kit `tools/reel-helpers/board_quote_kit.py`. Cork desk for the hook, dark desk after. |

Older reels R01–R21 are useful for tone; their scripts are in `scripts/BNB_Hindi_scripts_R01-R21.md`.

## 5. How a reel is built (pipeline)

1. `python3 tools/reel-helpers/mklines.py R63 r63-<name>` (from `bnb-videos/`).
2. Voice: `python3 tools/make_vo_voice.py r63-<name>/lines.json r63-<name>/audio_michael r63-<name>/timing_michael.json --voice am_michael`. Word timings are estimated by length, not forced-aligned, so place beats a little before the word.
3. Copy the reference reel's files for the style (build script, render script, audio script) and rename every R-number and filename inside them. `grep` for the old R-number afterwards: it must be gone.
4. Write the scenes for this script. Lock each visual beat to a word with `W(...)` / `wt(...)`. Plan one picture per line, not one per reel.
5. Write the audio cues in `audio/make_audio.py` (Manual/Blueprint) to the same words: pops on labels, ticks, swishes, drops, the slam hit, a bookmark sound on "save", a shimmer on the logo. Music and SFX are synthesized originals (`style-samples/tools/synth_audio_lib.py`); no samples.
6. **Probe stills** before the full render: at 0.3 s, the slam, each line start + 0.5 s and each line end − 0.3 s. Tile them and look.
7. Fix, re-probe the fixed frames, then run the full build (`build.sh`) in the background.
8. Read `out/<R>_contact.png`. Fix and rebuild if anything fails the checklist below.
9. Ship: `CLAUDE_SESSION_URL=<your session URL> bash tools/reel-helpers/ship.sh <dir> <R> "<title>" <mp4> "<series>" "<style description>"`.
10. Edit the caption's reviewer line to fit the topic (see §8), commit, push, send the MP4 + caption to the owner.

## 6. The metrics: every reel must pass all of these

**Technical**
- 1080x1920, 30 fps, H.264 + AAC.
- Duration within 0.2 s of (voice end + 2.8 s). Frame count within ±1 of duration × 30.
- Loudness −14 LUFS (−13.9 to −14.1), true peak at or below −1.5 dBTP.

**Framing (check every contact-sheet frame and every probe still)**
- The held frame shows only the current scene. Nothing from the previous or next scene peeks in at the edges or bottom.
- No near-empty frames: something meaningful is on screen from each scene's first frame. If the first word cue comes late, show the drawing faintly (ghosted) from the start and bring it to full on the word.
- Nothing is cut off at the frame edge (3D objects, sheets, plans, tags).
- No tag, label or plate sits under or touching the caption strip (roughly y 1380–1520 of 1920). Keep content above about y 1360.
- The hook headline never drifts into the header while it fades; hold the camera until it's gone.
- Labels don't overlap each other or the drawing they describe.

**Content**
- One orange idea per scene, one slam in the hook, on a word.
- Every picture matches its line; the order of beats follows the voice.
- On-screen text matches the script's on-screen hook. Use words, not a numeral that could misread (an italic "3" read as "5": write "Three").
- Captions: word-synced, one line (two at most), cleared before the end card.
- End card fully opaque, logo only.

**Package**
- `<R>_caption.txt` = the script's caption + one education-only line naming the right reviewer.
- `<R>_package.md` = the script, the [VERIFY] list and the technical numbers.

## 7. What went wrong before, and the fix (don't repeat these)

| Problem seen in review | Fix |
|---|---|
| Overlapping text crossfading between scenes (Blueprint) | Sequential scene changes: the old scene fades out fully before the new one fades in (`bp_tail.js`). |
| End card with a second tagline, or the logo crossfading over text | Opaque paper/navy first, then the logo alone. |
| Captions drawn over the end card | Stop captions at the end-card start. |
| Hook title colliding with the watermark; tags under the caption (R22, R26) | Move content up; keep the caption strip clear. |
| Sheets cut off at the edges; headlines hidden under the header (Board R31–R33) | Zoom 0.92–1.0; hold the shot until the headline is gone; cards enter earlier. |
| Empty frames at scene starts (R42, R45, R49, R51, R59) | Bring items in at the line start, or ghost them in from the scene start. |
| Next scene's save note visible at the bottom during the previous scene (Board R49–R51) | Space the final block further down (about 4,800 world units). |
| 3D object cut off or hidden behind the hook card (R47, R48, R61) | Re-aim `camH.lookAt`, pull the camera back, reduce the dolly; probe 0.3 s, the slam and the hook end. |
| "3 budgets." read as "5" in italic (R43, R44) | Write numbers as words in headlines. |
| Tag under the caption (R58), tags under the caption (R60) | Move tags above the plan or inside it. |
| A word not found by `W()` | `W` strips hyphens (`built-in` → `builtin`, `anti-skid` → `antiskid`); `nth` must exist; check the exact word in `timing_michael.json`. |
| Frame count off by one | Builds allow ±1 frame. |
| A build lost mid-encode | Never run `git stash` while a build is running. |
| `ffmpeg` swallowing a `while read` loop | Use `ffmpeg -nostdin` in loops. |
| Push rejected (another session pushed) | `git pull --rebase`, then push again. Never force-push. |

## 8. Caption reviewer line by topic

`mkpkg.py` adds "Education only. General guidance; check with your engineer before you decide." Change "your engineer" to fit:
- Plan and layout topics: "your architect and local authority".
- Electrical (earthing, plug points, inverter, AC): "your electrician".
- Plumbing tests: "your plumber or engineer". Tiles and grout: "your tiler or engineer".
- Paper Trail and agreements: "your advocate". Boundary: "your surveyor or local authority".
- Structural (steel, concrete, cover, filling, blocks): keep "your engineer".

## 9. Hindi

`lines_hi.json` is written for every reel, but Hindi videos are not built now.

## 10. Status replies

When the owner asks for status, answer in two or three lines: how many of R63–R120 are shipped (with the last one's number), what's rendering, what's next, and anything that needs their decision.
