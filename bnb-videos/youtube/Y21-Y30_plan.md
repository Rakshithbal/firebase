# BNB YouTube: plan for Y21–Y30 (16:9)

Source: `source-sheets/BUYNBUILD_Reels_and_YouTube_Master.xlsx`, sheet "YouTube (60)", rows Y21–Y30 (titles, chapters, Shorts and review needs as in the sheet).
Look: the BNB tile world on the **M01 Navy studio palette** (`kit3d/kit/navy.js`), the Y09/Y10 framework with the flicker fixes, the depth pass (slow orbit drift + one sweep per chapter) and the **3D-first** rule from Y14 on: props are 3D objects on the tile, 2D text is a short headline.
Brand rules: education only; no invented prices, rates, sizes, rules or statistics (mark `[VERIFY: what + who confirms]`); no faces; no logos or brands except BNB; one orange idea per moment; red only for mistakes; teal for the fix; captions in the bottom band; BNB end card.
Workflow per video: script → your OK → build (kit + chapters, parallel agents) → review stills → PC render → `bnb\YNN_full_v1.mp4`. Draft voice Kokoro `am_michael`; ElevenLabs Ruhaan later.

## Overview

| # | Title | Length | Series | Visual world (3D) | Review | Overlap to avoid |
|---|---|---|---|---|---|---|
| Y21 | Foundation mistakes that weaken a house | 4–5 min | Mistake of the Week | Foundation cut-away: soil layers, footing + column, steel cage with cover blocks, curing water, black-soil cracking; red mistakes, teal fixes | Engineer | Y07/R127/R128 reels (keep the 5 chapters, longer form) |
| Y22 | Brick calculator — how it works | 3 min | Buildpedia | A wall on the tile with door/window openings cut out, brick units stacking, a wastage pile, an order board; formulas in words only | — (no numbers beyond what the user enters) | R11 brick vs AAC |
| Y23 | Best TMT steel bars 2026 (compare by type, no brand ranking) | 4–5 min | Honest Compare | Bundles of generic bars, a grade tag (blank), markings close-up (generic), a weighing beat, covered storage on blocks | Engineer | Y21 steel chapter, R22 Fe500 vs Fe550 |
| Y24 | Guidance value in Karnataka explained | 3 min | Paper Trail | Plot + house, a SAMPLE guidance-value board (blank), a stamp-duty receipt card (blank), a "where to check" portal card (generic, no logo) | **Legal** | Y10 khata papers |
| Y25 | How NRIs can verify property remotely | 3 min | Build From Abroad | Globe + plot (Y11 kit), document cards, a local-advocate desk (no people), a phone video-inspection card, a bank-channel pipe | **Legal** | **Y11** (NRI rules): Y25 is about *checking* a property from abroad, not what NRIs may buy |
| Y26 | How to sell online as a material dealer | 3 min | Dealer Desk | Y12 shop kit + a generic phone/laptop with a catalogue grid, a map pin "business profile" card (generic), reply bubbles, a delivery truck | — | **Y12** (selling in-store), **Y14** (Instagram): Y26 = catalogue, maps profile, replies, delivery |
| Y27 | How to generate real estate leads | 3 min | Dealer Desk | Y13 agent kit: referral arcs, local-content board, follow-up calendar, a simple tracker board | — | **Y14** (Instagram only), **Y13** (becoming an agent): Y27 = a lead *system* across channels |
| Y28 | 30x50 house plan — best layout ideas | 4–5 min | Plot to Plan | 30x50 plot, family layout vs rental option, parking, mistakes (house.js / plan kit) | Engineer | Y15 (30x40 single floor), R59 reel (30x50 rental) |
| Y29 | House plan with a rental portion | 4–5 min | Plot to Plan | A family house with a rental portion beside/behind it (not stacked G+2): separate entry, meters, privacy screen, approvals board | Engineer | **Y16** (G+2 rental floors): Y29 = rental *portion* on the same plot, side or rear unit / ground-floor unit |
| Y30 | Small house front elevation ideas | 4–5 min | Plot to Plan | A narrow, small single-storey/G+1 front: proportions, shade, finishes, budget (elevation kit) | Engineer | **Y18** (low-budget elevations): Y30 = small/narrow fronts and climate (shade, heat, rain) |

## Notes per video
- **Y21:** soil test, depth/design, steel cover, curing and black cotton soil are all `[VERIFY: engineer]`; no depths, grades, cover sizes or curing days on screen.
- **Y22:** explain the method (area − openings → bricks + wastage) in words; any example number must be clearly "example only" or left out; no brick sizes stated as standard.
- **Y23:** no brand names or rankings ("compare by type"); grades, markings and weight-check method `[VERIFY: engineer]`; no rolling-margin percentages.
- **Y24:** what guidance value is, how it relates to stamp duty and registration, where to check the current figure (the official department, named by role) — all `[VERIFY: legal]`; no rates or values. Ends with "confirm with an advocate / the sub-registrar office".
- **Y25:** documents, local advocate, video inspections, payments, red flags — `[VERIFY: legal]`; ends with "confirm with an advocate".
- **Y26/Y27 (Dealer Desk):** no income, lead or sales numbers; no platform logos or real app screens.
- **Y28–Y30:** structure, setbacks and approvals "confirm with your engineer / local authority".

## Build order
Script approval first (all 10). Then build in parallel (≤ 6 agents at a time on this 4-core box), reusing kits: Y25 (nri.js), Y26 (shop.js + phone.js), Y27 (agent.js), Y28/Y29 (plan15.js / rental16.js ideas), Y30 (budgetelev18.js / elevation.js). New kits: Y21 (foundation), Y22 (brick wall), Y23 (steel), Y24 (guidance value).
