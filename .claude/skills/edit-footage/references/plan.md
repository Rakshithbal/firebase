# plan.json for reel.py

Times in `text` and `sound` are seconds in the finished film. `in` and `out` are seconds in the clip. Paths may be relative to the plan file. Needs ffmpeg and Python with numpy, scipy, Pillow, opencv-python.

```json
{"out":"reel.mp4","size":[1080,1920],"fps":30,
 "shots":[{"src":"a.mov","in":1.0,"out":3.4,"zoom":[1,1.08],"grade":"warm"},
          {"src":"b.mov","in":0,"out":4,"join":"whip"}],
 "text":[{"type":"title","text":"RED BRICK\nMORNING","key":["morning"],"at":0,"until":1.4}],
 "sound":{"music":"song.mp3"}}
```

## Shots
| Key | Meaning |
|---|---|
| `src`,`in`,`out` | clip or photo. Photos need `out` = seconds to show |
| `seconds`,`bg` | instead of `src`: a plain colour shot |
| `speed` | `2` = twice as fast, `0.5` = slow (needs a 60 fps clip), `[1,3]` = ramp |
| `zoom`,`zoom_at`,`zoom_ease` | start and end size, the point zoomed to (0 to 1, x then y), soft start and stop |
| `focus` | which part to keep when a wide clip is cropped upright, 0 to 1 |
| `fit` | `"whole"` shows the full clip over a blurred copy |
| `grade` | `warm grey flat night bright dim none` |
| `grade_before`,`grade_from` | other colour until that second of the shot |
| `tilt` | degrees from, to |
| `join` | how this shot starts: `whip flash black`; leave out for a plain cut |
| `with`,`layout` | second clip: `split` (sliding line, `line` = [[part of shot, position]]), `halves`, `stack`, `cards`, `pip` (`pip_at`, `pip_w`), `tv` |
| `mute`,`gain_db` | clip sound |

## Text: every item has `type`, `at`, `until`; most take `text`, `pos` [x,y], `size`, `color`, `accent`
| type | move | special keys |
|---|---|---|
| title | any headline | `key` words coloured, `\n` new line, `font` bold tall serif mono hand, `behind`:1 puts it behind the person |
| words | X2 | `words` [[start,end,word]], `key` |
| sing | X11 | `words`, `per_line` |
| bigsmall | X14 | `small`, `big`, `big_after` |
| slam | X1 | `blocks` [[time,word,size,colour]] |
| chapter | X5 | `tag` |
| count | X6 | `from`,`to`,`seconds`,`before`,`after`,`label`,`decimals` |
| card | X8 X17 | `bg`,`small` |
| comment | X9 | `reply` |
| type | X3 G2 G13 | `bg`,`per_second` |
| pointer | X10 G6 G7 | `spot` [x,y] |
| ring | G1 | `spot`,`r` |
| outline | G5 G16 | `points` |
| bar | G3 G19 L8 | `keys` [[time,0 to 1]]; over 1 turns red |
| list | L6 | `items` [[time,line]] |
| pinned | G25 | `name` |
| clock | P8 P9 G28 | `from`,`to` counts real seconds, or `text`; `label`,`bg` |
| boards | G29 X16 | `a`,`b` |
| bubbles | G10 | `items` |
| note | G23 | |
| curve | X13 | `centre`,`r`,`side` |

Positions are pixels in the 1080x1920 frame. To find a `spot` or `points`, make a still at that second and read the position off it (the still sheet is 380 px wide, so multiply by 2.84). `ring`, `pointer` and `outline` do not follow a moving camera: use them on steady shots.
Kannada and Hindi are joined correctly by the tool. A native speaker should still check them.

## Sound
`music`, `music_from`, `music_db`, `voice`, `voice_at`, `mute_footage`, `clean` (light noise removal), `fx` [[time,name,loudness]], `auto_fx` (ON unless set to false: pops, hits and whooshes come with the text and joins). Names: pop tick type hit whoosh ding riser. Music goes down by itself under speech. With music, a voice or real clip sound the film ends at about -14 LUFS. With only sound effects it stays quiet on purpose: set `"auto_fx":false` for a silent film to which the user adds a song.

## If it runs out of memory or is slow
`"jobs":1` makes one shot at a time. `behind` needs the person cut-out model (`rembg`, u2net_human_seg) and is slow: about a second a frame on a weak computer. Only use it on short parts.
