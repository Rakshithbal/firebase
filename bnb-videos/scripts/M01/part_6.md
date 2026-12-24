# M01 · Part 6 · Frame and walls (script v1)

- Segments: S26 Slab day checks · S27 Curing · S28 Walls: brick vs block · S29 Lintels, sunshades, staircase · S30 Act 2 recap: engineer vs supervisor. Five segments × ~2:00 ≈ 10 min.
- Look: locked warm tile v3. One construction site on a lifted tile (`site.js`, 30×40 plot): formwork and props, steel grid, slab pour, curing, walls rising, upper storey, driven by `timelapse(u)` and the individual pieces. Dark-glass cards; orange = key idea, red = mistake only, teal = fix. No faces, no brands, no numbers on screen except segment labels.
- Review needed: **engineer** (every structural statement, curing, prop removal, wall materials, lintels, chajjas, staircase). Nothing in this part is legal.
- Rules: no curing days, prop removal times, sizes, grades, prices, percentages or statistics stated as fact. Each one is left to "your engineer" and listed under [VERIFY].

## S26. Slab day checks (~2:00)
**VO:** Slab day is the biggest single day on most house sites. Many workers, a mixer or a ready-mix truck, and a lot of concrete, all in a few hours. Once that concrete is poured, everything underneath is hidden for good. So the checks happen before the pour, not after.

Start with the steel. Your engineer should inspect the slab and beam steel against the structural drawing. The number of bars. Their size. Their spacing. The extra bars over supports. And the laps where two bars join. Look for cover blocks under the steel, so it doesn't sit directly on the shuttering. Ask your engineer to sign off on the steel before the concrete is ordered.

Next, the shuttering and props. Shuttering is the temporary floor that holds the wet concrete. It should be level, firm and tight, with no gaps where cement slurry can leak out. The props underneath should stand on firm ground or on planks, stay straight, and be braced so they can't shift. A prop that sinks during the pour can leave a sag in your ceiling.

Then the services. Conduits and boxes for ceiling lights and fans go into the slab now. So do sleeves for any pipe that will pass through it. Walk the slab with your electrician and plumber the day before.

On the day, ask which concrete grade the drawing calls for, and how the mix is being controlled. If your engineer wants test samples taken, make sure it happens. The concrete should be compacted properly, so no hollow pockets are left inside. And don't let anyone add extra water just to make it flow easier.

Last, watch the sky. Keep covers ready in case it rains.

The pour ends by evening. But the slab's real work is only beginning.

**Visual:** the tile lifts; `timelapse` runs from 0.38 to 0.48: columns stand, `formwork` and props rise under the slab area. Card (orange) "Check before the pour, not after". `steel` grid fades in (`timelapse` 0.47–0.52); four tick chips land on it one by one: "count · size · spacing · laps", then a "cover blocks" chip with a small arrow under the grid. A "engineer sign-off" stamp card (teal). Camera drops under the slab: props highlight; one prop sinks in red and the formwork above sags, then snaps back as a plank appears under it (teal). Yellow conduit lines and a box appear on the grid ("lights · fans · sleeves"). `slab.set` pours across (0.52–0.58). A red "+ water" card is crossed out. A grey rain-cloud card with a teal "covers ready" chip.
**Shorts:**
- Tip: Walk the slab with your electrician and plumber the day before the pour.
- Mistake: Adding extra water to the concrete so it flows easier.
- Check: Four things on the steel before slab day: count, size, spacing, cover blocks.
- Myth: "The props are only temporary, so any support will do."
**[VERIFY]:** steel inspection items, laps and cover blocks (engineer) · whether test samples are needed and how they're taken (engineer) · compaction method on site (engineer) · that extra water weakens concrete (engineer).

## S27. Curing (~2:00)
**VO:** Here's something that surprises many first-time builders. Concrete does not get strong by drying. It gets strong through a chemical reaction between cement and water. That reaction needs water to keep going. If the surface dries out too early, the concrete can end up weaker than designed, and more likely to crack.

That's what curing is. Keeping fresh concrete moist, and protected from sun and wind, for the period your engineer specifies.

How it's done depends on the part. On a flat slab, a common method is ponding. Small bunds of mortar are made in squares, and water is kept standing inside them. On columns and beams, where water runs straight off, wet sacks are wrapped around and kept wet. Walls and plaster are sprayed through the day. Your engineer may suggest other methods, like sheets or a curing compound.

How long? This is the question everyone asks. And the honest answer is: it depends. On the type of cement, the part being cured, and the weather. A hot, dry, windy summer day dries concrete far faster than a cool monsoon week. So ask your engineer for the curing period for each part, and write it down. Don't take a number from a neighbour, or from a video.

The common mistake isn't the wrong method. It's stopping early. Curing is boring work. The first days get done carefully, then everyone moves on. So decide who is responsible, and how you'll check. A simple log with the date and a photo each day works well. And make sure there's enough water on site for the whole period.

Curing also connects to one more decision: when the props under the slab can come out. That is your engineer's call, not the contractor's.

With the slab curing, the walls can start to rise.

**Visual:** the finished slab sits on its props under a warm sun. Card (orange) "Concrete gets strong by staying wet, not by drying". A dry slab version shows fine red crack lines, then fades. `curing.set` runs: water fills small squares on the slab (ponding), wet sacks wrap the columns, a spray arc on a wall stub. Card "How long? Ask your engineer, write it down" with a blank line instead of a number. A calendar strip of empty boxes; the first two fill, the rest stay grey in red ("stopped early"), then all fill teal with photo icons ("daily log"). A water-tank chip. Final card under the slab: props highlight, "props out: engineer decides" (teal).
**Shorts:**
- Tip: Keep a curing log with the date and one photo every day.
- Mistake: Curing carefully for the first days, then forgetting.
- Check: Ask your engineer for the curing period of each part, and write it down.
- Myth: "It's dry and hard, so it's done."
**[VERIFY]:** curing explanation and methods: ponding, wet sacks, spraying, sheets, compounds (engineer) · curing period for each element and cement type (engineer) · when props can be removed (engineer).

## S28. Walls: brick vs block (~2:00)
**VO:** Once the frame is up, the walls fill in the gaps. In a framed house, the load of the house generally goes down through the frame, and many walls mainly carry their own weight and keep the weather out. That gives you a real choice of wall material. But confirm with your engineer how your house is designed, and which walls, if any, carry load.

The common options are red clay bricks, solid concrete blocks, and AAC blocks, which are lightweight aerated blocks.

Red bricks are familiar. Most masons here know them well, and they're easy to cut and fix into. They're heavy, and quality can vary from kiln to kiln. On site, look for bricks that are evenly burnt, similar in size, and free of cracks. Ask your engineer how to test a sample.

Solid concrete blocks are larger, so walls can go up faster with fewer joints. They're heavy too, and quality depends on the maker.

AAC blocks are much lighter, which can reduce the load on the structure. They're usually laid with a thin-joint adhesive instead of regular mortar, and they need masons who know them. Heavy items like geysers, cabinets or grills may need special fixings, so plan those points early.

Don't choose on price per piece alone. Compare the whole wall: mortar or adhesive, labour, speed, plaster, and wastage. And ask what each wall needs to do. An outer wall in the afternoon sun, a bathroom wall and an inside partition may not need the same thing.

Whatever you pick, workmanship matters more than the material. Courses level and plumb. Joints staggered and fully filled. Each material prepared the way it should be. And no rushing too much height in one day.

Walls leave openings for doors and windows. What sits over those openings matters.

**Visual:** `timelapse` 0.58–0.66: `walls` rise between the columns. Card (orange) "Frame carries the house, walls fill in" with arrows running down columns; a small "confirm with your engineer" chip. Three sample units float in on dark-glass plinths, unbranded: "red brick", "concrete block", "AAC block". Each gets two or three neutral chips (familiar · heavy · varies; larger · faster · heavy; lighter · thin joint · special fixings). A geyser icon on an AAC wall with a teal "plan fixing points" chip. Compare panel "whole wall, not price per piece": mortar/adhesive, labour, speed, plaster, wastage (no numbers). A wall section shows a red stacked-joint pattern and a leaning course, then corrects to staggered, plumb (teal).
**Shorts:**
- Tip: Plan where geysers and cabinets go before you build AAC walls.
- Mistake: Choosing wall blocks by the price of one piece.
- Check: Three quick checks on bricks: evenly burnt, similar in size, no cracks.
- Myth: "AAC is always better" (or "brick is always stronger"): it depends on the wall.
**[VERIFY]:** framed vs load-bearing wording and which walls carry load (engineer) · brick, concrete block and AAC comparisons: weight, joints, fixings (engineer) · site checks and tests for bricks (engineer) · whether bricks or blocks are wetted before laying (engineer) · limit on wall height raised per day (engineer).

## S29. Lintels, sunshades, staircase (~2:00)
**VO:** Every door and window is a gap in the wall. Something has to carry the wall above that gap. That's the lintel, a small concrete beam over each opening. In many houses the lintels are joined into one continuous band running around the walls, called a lintel band. Your engineer decides which is right for your house, and the drawing should show the size and steel for each.

Two site checks. First, a lintel should rest on the wall on both sides of the opening, not stop right at the edge. Ask your engineer how much bearing it needs. Second, the height. Lintel levels set your door and window heights, so they must match the drawing and the frames you've planned. Get it right now.

Sunshades, often called chajjas, usually project from the lintel level to shade windows and keep rain off. Because they stick out with nothing underneath, they are cantilevers. In a cantilever, the main steel is generally near the top, and it must be anchored back properly into the lintel or beam. Steel placed at the wrong level is a classic site mistake. Have your engineer check it before the concrete. And make sure the top slopes away from the wall, with a drip groove underneath, so water doesn't run back.

Now the staircase. Its position was fixed in the design, but on site the details decide safety. Every step should match the drawing in height and depth. Uneven steps trip people. Check headroom wherever the stair passes under a beam or slab. And plan the handrail fixings before finishing.

The stair slab steel, the landing support, and the bars left for the next flight are all structural. Confirm them with your engineer before the pour.

That's the frame and walls. Now, who checked all of it?

**Visual:** close on the front wall of the `walls` stage; a window opening glows. Card (orange) "Something must carry the wall above". A grey concrete beam slides over the opening; then a continuous band traces around all walls ("lintel band"). Bearing ends highlight teal on both sides; a version stopping at the edge flashes red. A door frame silhouette checks against the lintel height (teal tick). A chajja projects out; a cut-away shows steel near the top anchored back (teal); a red version with steel at the bottom droops, then resets. Water drips off a drip groove instead of running back. A stylised stair flight beside the house (overlay): equal steps tick teal, one uneven step flashes red; a headroom line under a beam. Chips "stair slab · landing · next flight: engineer".
**Shorts:**
- Tip: Check lintel heights against your door and window frames before the concrete.
- Mistake: Chajja steel placed at the bottom instead of the top.
- Check: Every stair step the same height and depth as the drawing.
- Myth: "A lintel is just a strip of concrete; any size will do."
**[VERIFY]:** lintel vs lintel band wording and when each is used (engineer) · lintel bearing length (engineer) · cantilever steel position and anchorage for chajjas (engineer) · drip groove detail (engineer) · stair riser/tread rules and headroom (engineer; local building rules via architect).

## S30. Act 2 recap: engineer vs supervisor (~2:00)
**VO:** From the contract to the walls, a lot happened in this act. And one question runs through all of it. Who was actually checking?

People often use "engineer" and "supervisor" as if they mean the same thing. They don't. Your structural engineer designs the structure, prepares the drawings, and should inspect the key stages: footings, steel before every pour, and anything that changes the design. A site supervisor is on site more often. They watch the daily work, materials coming in, labour, curing and workmanship. On a small house, one person may do both. That can work, as long as everyone knows who is responsible for what.

So ask three questions. Who will be on site, and how often? Which stages will the engineer inspect in person? And who signs off before each payment? Get the answers in writing.

Now, your Act 2 checklist.
Contract type decided: labour or full.
Quotes compared line by line, with the gaps filled in.
A written agreement, with payments tied to stages.
A clear plan for who buys which materials.
The site set up, with water, storage and a monsoon plan.
Excavation and footings matched to the drawing.
Steel checked for grade, size and count.
Concrete grade known, and the mix controlled.
Plinth, damp protection and termite treatment done in order.
Columns straight and plumb.
Steel and shuttering signed off before the slab.
Curing assigned, logged, and done for the full period.
Walls true and level, in the right material.
Lintels, sunshades and stairs checked before concrete.

If you can tick every line, the skeleton of your house is in good shape. Keep the photos and the sign-offs. They are your record.

The structure is up. In Act 3, we bring it to life, starting with the wires and pipes inside the walls.

**Visual:** wide shot of the tile; `timelapse` 0.84–0.93 lifts the `upper` storey so the full shell stands. Two dark-glass role cards side by side: "Engineer: designs · inspects key stages · approves changes" and "Supervisor: on site often · daily work · materials · curing". A thin orange line joins them: "know who does what". Three question chips stack: "who's on site, how often?", "which stages does the engineer inspect?", "who signs off before payment?". Then the checklist builds as a tall card, one line per segment S16–S29, each ticking teal as the matching stage on the tile highlights (footings, plinth, columns, slab, curing water, walls, lintels). Final card (orange) "Photos + sign-offs = your record". Soft fade to the Act 3 title card with blue pipes and yellow conduits glowing faintly inside the walls (`services` piece).
**Shorts:**
- Tip: Ask who signs off each stage before you release that payment.
- Mistake: Assuming the engineer is on site every day.
- Check: The 14-line structure checklist before you move to finishing.
- Myth: "Engineer and supervisor are the same job."
**[VERIFY]:** engineer vs supervisor roles and which stages an engineer typically inspects (engineer) · checklist wording for S16–S25 matches Parts 4 and 5 once those scripts are final (script editor; engineer for structural lines).

## [VERIFY] list
1. S26 slab steel checks: bars, spacing, extra bars over supports, laps, cover blocks (engineer).
2. S26 whether concrete test samples are taken and how; compaction method on site (engineer).
3. S26 that adding water to concrete weakens it; concrete grade comes from the drawing (engineer).
4. S27 curing explanation and methods: ponding, wet sacks, spraying, sheets, curing compound (engineer).
5. S27 curing period for each element, cement type and season. No number in script or on screen (engineer).
6. S27 when slab props can be removed. No time stated (engineer).
7. S28 framed vs load-bearing structure wording, and which walls carry load (engineer).
8. S28 red brick, concrete block and AAC comparisons: weight, thin-joint adhesive, fixings for heavy items (engineer).
9. S28 site checks and sample tests for bricks; whether units are wetted before laying; limit on height raised per day (engineer).
10. S29 lintel vs lintel band, sizes and steel, and bearing on each side (engineer).
11. S29 chajja as cantilever: steel near the top, anchorage, slope and drip groove (engineer).
12. S29 stair riser/tread consistency, headroom, stair slab and landing steel (engineer; local building rules via architect).
13. S30 engineer vs supervisor roles and the stages an engineer typically inspects (engineer).
14. S30 checklist lines for S16–S25 match the final Part 4 and Part 5 scripts (script editor; engineer for structural lines).
