# M01 · Part 5 · Foundation (script v1)

- Segments: S21 Excavation and footings · S22 Steel: grades, quantity, checking bars · S23 Concrete: grades, cement, sand · S24 Plinth beam, DPC, termite treatment · S25 Columns. Each ~2:00, each stands alone with a one-line soft bridge.
- Review needed: **engineer** (every structural point). No depths, bar sizes, mix ratios, grades-as-requirements, cover values, curing days, prices, percentages or statistics: all stated generally and marked `[VERIFY]`.
- Look: warm tile v3. One lifted sand tile with a miniature site, cut away on the front face so footings, steel and concrete show in section. Reuse `site.js` (pit, soil strata, footings + `shrink`, plinth, DPC, rising damp, column cages, slab grid with cover blocks, formwork, curing water) and `cement.js` (unbranded bags, pallet, high stack, mixer, arrows). Dark-glass cards. Orange = key idea, red = mistake only, teal = fix.

## S21. Excavation and footings (~2:00)
**VO:** Everything you build stands on something you will never see again. That is the foundation. Once the walls go up, nobody looks at it. So this is the stage to look closely.
It starts with marking out. The positions of the columns and footings are taken from the structural drawing and set out on the ground. Lines, pegs and a reference level are fixed before anyone digs. A small error in the setting out moves the whole house with it. So check the centre lines against the drawing before the first pit is opened.
Then comes excavation. The pits are dug to the depth and size your engineer has designed. That design depends on your soil, the loads of your house, and sometimes on what the soil test found. Two plots on the same road can need very different foundations. So there is no standard depth you should copy from a neighbour.
When the pits are dug, pause. Ask your engineer to see the bottom of the pit before anything goes in. Is the soil firm, as expected? Is there loose filling, water, or a soft patch? This is the moment to decide, not after the concrete is poured.
Next, the base is levelled and cleaned. Usually a thin layer of plain concrete goes in first, so the footing steel sits on a clean, flat surface. Then the footing steel is placed, checked, and concreted.
The most common mistake here is quiet. Footings made a little smaller, a little shallower, or with fewer bars, because someone says it's enough. Never accept a change to the footings without your engineer's written approval.
Confirm every foundation detail with your engineer.
Next, the steel that goes inside these footings.

**Visual:** The sand tile lifts into frame; orange centre lines and pegs snap onto the plot from a "SAMPLE" drawing card. `site.js` pit digs; the front face cuts away to show soil strata, with an orange card "depth = your engineer's design". A dark-glass card "inspect the pit bottom" with a teal check over the open pit. A thin grey base layer fills, a steel mat drops in, footings pour. `footings.shrink(i)` turns one footing red with a "smaller / shallower / fewer bars" card; it springs back to size in teal: "change only with written approval". No numbers on any card.

**Shorts:**
- Tip: Before the first pit is dug, check the centre lines against the drawing.
- Mistake: Copying your neighbour's footing depth; your soil and loads may be different.
- Check: Ask your engineer to see the pit bottom before anything goes in.
- Myth: "Footings are hidden, so a little smaller is fine." They carry the whole house.

**[VERIFY]:** sequence of setting out, excavation, base layer and footing (engineer); when a pit-bottom inspection is advised (engineer); that a plain concrete base layer is usual practice (engineer).

## S22. Steel: grades, quantity, checking bars (~2:00)
**VO:** Concrete is strong when you squeeze it. But it cracks easily when it's pulled or bent. That's why steel goes inside. The bars carry the pulling forces that concrete can't. Your footings, columns, beams and slab all depend on them.
Start with the grade. Steel bars are made in different grades, and the grade is usually marked on the bar itself. In simple terms, the grade tells you the strength the bar is made for. Which grade your house needs is not a shop decision. Your structural engineer chooses it and writes it on the drawing. Buy exactly what the drawing says. If the dealer suggests a different grade, ask your engineer first.
Next, quantity. Steel is usually bought and billed by weight. But the drawing shows bars: how many, what size, how long, and how they are bent. Ask your engineer for a bar bending schedule. It turns the drawing into a list of bars and an expected weight. Compare that with your quote. A big gap either way is worth a question. Too little steel is a safety problem. Too much is your money.
When steel arrives, check it. Do the markings on the bars match the grade on the drawing? Do the sizes match the bill? Is there a test certificate from the supplier? Look at the surface too. A light brown film is common. Heavy, flaking rust is not. Ask your engineer before using it.
Store steel off the ground, on supports, and covered from rain.
And before any concrete covers it, the bars must be checked in place. Count, size, spacing, laps and cover blocks. Have your engineer inspect and sign off.
Confirm every steel detail with your engineer.
Next, the concrete that wraps around this steel.

**Visual:** A concrete beam bends on a dark-glass card; a crack opens underneath (grey, not red); steel bars slide in and the crack closes, orange label "steel takes the pull". A bar rotates close to camera with a generic "GRADE MARK" stamp area (no number). A drawing card and a quote card face each other; a "bar bending schedule" list builds between them; an orange balance compares "drawing" vs "quote". Delivery check: bundles on supports, markings ticked against a spec card. A heavily rusted bar in red; a lightly tanned bar stays neutral. `site.js` column cages and footing mat appear in the cut-away with teal ticks for count, size, spacing, laps, cover blocks.

**Shorts:**
- Tip: Ask for a bar bending schedule and compare its weight with your quote.
- Mistake: Switching the steel grade because the dealer has a cheaper bar in stock.
- Check: Match the grade mark on the bar to the grade on your drawing.
- Myth: "Any rust means the steel is useless." Light surface film is common; heavy flaking rust needs your engineer's call.

**[VERIFY]:** grade marking on bars and what it means (engineer / IS codes); bar bending schedule as a quantity check (engineer); acceptable vs unacceptable rust (engineer); test certificate practice (engineer / supplier); storage guidance (engineer).

## S23. Concrete: grades, cement, sand (~2:00)
**VO:** Concrete is a mix of four things. Cement, sand, coarse aggregate, and water. Get the mix right, and it becomes one of the strongest materials in your house. Get it wrong, and it looks the same on the day, but it isn't.
You'll hear concrete described by a grade. Often it's the letter M followed by a number. In simple terms, the grade is the strength the concrete is designed to reach. Your engineer decides which grade each part of the house needs, and the mix that achieves it. That's not something to change on site, or to choose because a mason says it's what everyone uses.
Now the ingredients. Cement should be the type and grade your engineer specified, fresh, and stored dry. Sand can be river sand or manufactured sand. Both can be good, and both can be poor. What matters is the load in front of you. Is it clean? Is there a lot of silt, dust or clay? Ask your engineer which sand suits concrete, and how to check each load. The aggregate should be clean and of the size specified.
Then water. This is where most site concrete goes wrong. Extra water makes concrete easier to pour and spread. It also makes it weaker. So the water should be measured, not added by the bucket whenever the mix feels stiff.
Measure everything. Use boxes or batching, not loose shovels. If you use ready-mix concrete, check the delivery ticket against what was ordered, before it's poured.
Ask whether cube samples should be taken for testing.
And after the pour, the concrete has to be kept moist while it gains strength. Your engineer will tell you how long.
Confirm every concrete detail with your engineer.
Next, the plinth, where the house meets the ground.

**Visual:** Four orange-edged boxes (cement, sand, aggregate, water) pour into the `cement.js` mixer; drum turns. A dark-glass card "GRADE = designed strength" with a generic "M · · " label, no number. Unbranded bags on the pallet with the type field highlighted. Two sand piles side by side; a magnified card shows a clean load and a silty load (silty load in red). A bucket of extra water tips into the mix and flashes red; teal card "measure the water". Measuring boxes line up in teal. A ready-mix ticket card is checked against a spec card. Small cube moulds sit beside the pour. Water sprinkles over a fresh footing in the cut-away: "cure as advised".

**Shorts:**
- Tip: Measure cement, sand, aggregate and water in boxes, not shovels.
- Mistake: Adding extra water to make the concrete easier to pour.
- Check: Read the ready-mix delivery ticket before the pour starts.
- Myth: "River sand is always better than M-sand." Both can be good or poor; check the load.

**[VERIFY]:** what the concrete grade designation means (engineer / IS codes); sand types and site checks for silt (engineer); effect of extra water on strength (engineer); cube sampling practice (engineer); curing duration (engineer).

## S24. Plinth beam, DPC, termite treatment (~2:00)
**VO:** The plinth is where your house meets the ground. Three things usually happen here, and all three are easy to skip and hard to fix later.
First, the plinth beam. Many houses have a beam running along the walls at plinth level, tying the columns together. Whether your house needs one, and its size and steel, is your engineer's design. Like every other concrete member, its steel should be checked before the pour.
Second, damp protection. Moisture from the ground can rise slowly into the walls. Once it's inside, you'll see peeling paint, salt marks on the plaster, and a musty smell in the rooms. And it's very difficult to cure later. That's why a damp proof course, often called DPC, is laid at plinth level, before the walls start. Ask your engineer what damp protection your plinth needs, and how it should be done on your site. Then make sure it's actually laid, continuously, with no gaps at the corners or doorways.
Third, termite treatment. Termites live in the soil and can travel up through tiny gaps into the house. They damage wooden doors, frames and cupboards, often from the inside, where you can't see. Anti-termite treatment is usually done on the soil at the foundation and plinth stage, before the floor is filled and covered. Ask your engineer whether it's advised for your plot, and use a trained applicator. Ask for a record of what was done, and when.
The filling inside the plinth also matters. It's usually done in layers, watered and compacted, so the floor doesn't sink later.
All of this is covered within days. So check each step before the next one hides it.
Confirm every plinth detail with your engineer.
Next, the columns that rise from here.

**Visual:** `site.js` plinth beam forms around the footprint, orange label "ties the columns". `dpc.set()` lays a dark band on top in teal. Then the cut-away shows the same wall without DPC: `site.js` rising damp creeps up in red, with paint flakes and salt specks; it reverses as the teal DPC band slides in. A gap at a doorway flashes red, then closes. Termite trails (tiny dots) climb from the soil toward a door frame in red; a teal treated-soil layer spreads under the plinth and the trail stops. A dark-glass card "record: what, when, by whom". Plinth filling rises in thin layers with a small compactor pulse. Card: "check before it's covered".

**Shorts:**
- Tip: Make sure the DPC runs continuously, with no gaps at corners or doorways.
- Mistake: Starting walls before damp protection is done at plinth level.
- Check: Ask for a written record of the anti-termite treatment.
- Myth: "Damp walls can be fixed with good paint later." Rising damp is very hard to cure once it's inside.

**[VERIFY]:** plinth beam role and when it's used (engineer); DPC method and placement (engineer); anti-termite treatment stage, method and applicator practice (engineer / pest-control professional); plinth filling and compaction practice (engineer).

## S25. Columns (~2:00)
**VO:** Columns are the legs of your house. They take the weight of the slabs, beams and walls, and carry it down to the footings. In a framed house, a column in the wrong place, or the wrong size, affects everything above it.
It starts with position. Columns are set out from the same centre lines used for the footings. Before the steel cage goes up, check that each column is where the drawing shows it, and turned the right way. A column rotated by mistake can clash with doors, windows and beams later.
Next, the steel cage. The vertical bars and the ties that wrap around them are shown in the structural drawing. Count the bars. Check the size. Check the spacing of the ties, especially near the ends, where the drawing may ask for closer spacing. Check where bars are joined, and that the laps are as designed. And check the cover blocks, so the steel sits away from the formwork.
Then the formwork. It should be plumb, straight, firmly braced and tight at the joints. Loose formwork leaks cement slurry, leaving rough, honeycombed patches. A column that leans is very hard to correct.
During the pour, the concrete should be placed carefully and compacted properly, usually with a vibrator, so there are no hidden voids. Your engineer can advise on how high concrete can safely be dropped.
After the formwork is removed, look at the surface. Small blemishes are common. Large honeycombing or exposed steel is not. Ask your engineer before anyone plasters over it.
And keep the columns moist while they gain strength. Wet sacks are commonly used.
Confirm every column detail with your engineer.
Next, the slab, and the checks on pour day.

**Visual:** `site.js` columns rise from the footings in the cut-away; orange arrows trace load from a ghosted slab down through a column to a footing. Centre-line strings and a plan card; one column rotates wrong in red, then snaps back in teal. Column cage close-up: vertical bars count up with ticks, ties pulse closer near the ends (no spacing numbers), a lap zone glows orange, cover blocks pop on in teal. `site.js` formwork wraps the cage; a plumb line drops straight (teal); a leaning box in red. A vibrator pulses as concrete fills. Formwork strips off: a honeycombed patch with a peeking bar in red and a "ask your engineer" card; a clean face in teal. Wet sacks wrap the columns: "cure as advised".

**Shorts:**
- Tip: Check each column's position and orientation against the drawing before the cage goes up.
- Mistake: Plastering over honeycombed concrete before your engineer has seen it.
- Check: Count the bars, check the ties near the ends, and look for cover blocks.
- Myth: "A slightly leaning column can be straightened with plaster." It can't fix the structure; ask your engineer.

**[VERIFY]:** tie spacing near column ends as a design detail (engineer / IS codes); lap location guidance (engineer); safe drop height and compaction method (engineer); acceptable vs unacceptable honeycombing and repair (engineer); column curing method and duration (engineer).

## [VERIFY] list
1. S21: setting out, excavation, base layer and footing sequence; pit-bottom inspection (engineer).
2. S21: that there is no standard footing depth; depth comes from design and soil (engineer).
3. S22: steel grade marking and meaning; who selects the grade (engineer / IS codes).
4. S22: bar bending schedule as a quantity check; test certificate practice (engineer / supplier).
5. S22: acceptable surface rust vs heavy rust; steel storage (engineer).
6. S23: concrete grade designation and meaning (engineer / IS codes).
7. S23: river sand vs manufactured sand; site checks for silt and dust (engineer).
8. S23: extra water weakens concrete; measured batching; ready-mix ticket checks; cube sampling (engineer).
9. S23, S25: curing durations and methods for footings and columns (engineer).
10. S24: plinth beam role; DPC method and placement (engineer).
11. S24: anti-termite treatment stage, method, applicator and record (engineer / pest-control professional).
12. S24: plinth filling in compacted layers (engineer).
13. S25: tie spacing near column ends, lap locations, cover blocks (engineer / IS codes).
14. S25: compaction, drop height, honeycombing assessment and repair (engineer).
