# Sound that feels expensive

## How it is built here
- **Real recordings, many of them.** About 170 placed sounds from 70 files in 30 s. Repeating five sounds is what feels cheap.
- **Every sound has a hit point.** `sounds/sounds.json` holds it. The mixer puts the hit point on the picture, so a whoosh peaks in the middle of the move and a riser ends on the cut.
- **Big moments are three sounds:** something sharp (impact), something deep (sub drop or 808), something airy before it (reverse whoosh). Small moments are one sound.
- **Five strengths:** hero 2 to 4 times in a film, hit for chapters, mid for actions, soft and tiny for details.
- **Left and right follow the picture.** A card on the left sounds on the left.
- **Rooms differ.** Red corridor: long echo. Search page: dry.
- **The voice opens its own space.** Effects dip while he speaks, most of all between 700 and 4,200 Hz where speech lives.
- Finished at -14 LUFS, peak -1.5 dB.

Extra sounds: put them in `extra.json`, for example `[{"t":4.2,"i":"click-snap-firm","k":"soft","pan":0.4}]`. New files go in `sounds/` as flac, with a line in `sounds.json` giving the second of the hit.

## Where the files come from
68 files: SFX Kit by Wyzowl, CC0, taken from the npm package `@fastmotion/sfx` 0.7.0 (320 sounds in all). 4 files (glass-break-1, glass-break-2, party-popper, stamp): npm package `media-cut-workbench-sounds-sfx` 0.1.0, CC0. Free for any use, no credit needed.

## Where to get more
| Source | Cost | Good for | Watch out |
|---|---|---|---|
| SFX Kit by Wyzowl (wyzowl.com/sfx-kit) | free, CC0 | clicks, whooshes, hits, risers, all with hit points | best first stop |
| Freesound | free | real places, odd objects | filter by CC0, other files need credit or forbid business use |
| Mixkit, Pixabay | free | quick whooshes and moods | read the licence on each file, Mixkit has a second, stricter one |
| Sonniss GDC bundles | free, very large | film-size impacts, machines, weather | many gigabytes, not for training AI |
| Epidemic Sound, Artlist | paid monthly | music and effects that match, one licence | new videos need a running plan, adverts can need a higher plan |
| ElevenLabs sound effects | credits | one exact sound nobody has | ask the user before spending |
| Record it yourself | free | keyboards, paper, doors, footsteps, tools | phone 20 cm away, quiet room. Nothing sounds more like you |

Never lift effects out of someone else's reel: they are mixed with a voice and they are not yours.
Music: none is added. In Instagram put a song under it at 8 to 12%, with a steady low pulse and no singing.
