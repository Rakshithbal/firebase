# The looks
Call: `['name',{a:start,b:end,...}]`. All times are seconds in the clip. `a` of the next look = `b` of this one. Leave `number` out when there is no chapter.

| Look | Shows | Use it when he says | Words and times it needs | Length |
|---|---|---|---|---|
| `paste` | Yellow. He is selected, copied, pasted into 3 cards | the hook, "steal this", "3 things" | big, small, cards [[word, red/blue/lime] x3], select, copy, paste [3 times], keys (default ⌘ C V) | 2 s |
| `corridor` | Red room, words lit on the walls one by one | a rule, a warning, something alone or secret | number, numberEnd, back, ceil+ceilAt, left+leftAt, right+rightAt, line1, line2 | 2 s |
| `search` | White search page, nothing found, a better hint | "there is no…", a myth | query, from, to, result, resultAt, did, didAt, click, grow (colour of the next look) | 1.5 s |
| `list` | Blue. A zip opens, folders fly out, a list is ticked | 3 steps in a row | line1, line2+line2At, file, zipAt, openAt, folders x4, docAt, title, rows [[words, time] x3] | 3.4 s |
| `dots` | Black, he is made of green light | night, silence, machines, "everyone else" | line1, line2+line2At, zzz | 1.4 s |
| `shrink` | The cursor drags him smaller | small, less, underestimated, humble | number, line1+line1At, mark, rest, line2At, dragAt, to | 2 s |
| `comments` | Comment sheet with typing | what people say or think | line1, line2+line2At, who, msgs [{text, from, to, post}] one or two | 3.4 s |
| `quiet` | Grey echoes, a red sound line goes flat | quiet, stop, focus | word1, word2+word2At, flatAt | 1.3 s |
| `messages` | Blue, chat sheet | the result, people notice | line1, mark+markAt, who, msgs [[words, time]] up to 3, '...' makes dots | 1.3 s |
| `stage` | Red, giant word behind his head fills with fire | the strongest word of the film | number, word, wordAt, line1, line2+line2At, fillAt | 1.7 s |
| `layers` | A picture comes apart, one layer can leave | made of, lost, hidden parts | line1, line2+line2At, apartAt, layers [3 svg 520x780, back to front], labels x3 (back, middle, front), loseAt | 1.8 s |
| `breakbuild` | One word snaps, a better one lands in warm light | not this, but that | line1, word1, breakAt, line2+line2At, word2, buildAt, end+endAt | 2.7 s |
| `window` | White page, his real room in an app window | "right now", honest, plain talk | big, small+smallAt, tag+tagAt | 1.3 s |
| `burst` `blueprint` `sun` | Quick looks, one spoken word each | a run of words leading up to the point | word | 0.35 to 0.4 s |
| `popgrid` | Eight bright copies, colours jump | better, more, many | word | 0.8 s |
| `samegrid` | Eight grey copies, nothing moves | the same, boring, waiting | word. Put it right after `popgrid` | 1 s |
| `unbox` | Yellow. The selection box bends and bursts | the last line | line1, mark+markAt, big+bigAt, small+smallAt, burstAt (just after the last word) | 3 to 4 s |

## What makes it work
- The change lands on the word. A phrase enters with a short blur, the key part gets a white or yellow marker sweep.
- Numbers 1, 2, 3 all arrive the same way and with the same sound. That is the spine of the film.
- One idea a look. If the look needs explaining, choose another.
- The same selection box opens the film, makes him small in the middle, and breaks at the end.
- Long calm look, then three or four quick ones, then calm again.

## Add a look
Write `LOOKS.name=o=>{scene(o,'yel',html,setup,draw); fx(...)}` in `looks.js`. `P('stk')` is him with the white edge, `P('cut')` without, `P('raw')` the clip. Draw only from `t`, never from chance or the clock, so every frame can be made again.
