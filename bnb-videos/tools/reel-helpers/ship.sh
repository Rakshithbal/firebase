#!/bin/bash
# ship.sh <dir> <R> <title> <mp4> [series] [style]   -> package + commit + push
set -e
cd /home/user/firebase/bnb-videos
d=$1; R=$2; T=$3; M=$4; SER=${5:-Ask BNB}
STY=${6:-"Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam"}
rm -f $d/audio/music.wav $d/audio/sfx.wav $d/audio/final_mix.wav $d/audio/narration.wav $d/audio_michael/final_mix.wav
rm -rf $d/stills $d/__pycache__
python3 tools/reel-helpers/mkpkg.py $d $R "$T" "$STY" $M "$SER"
cd .. && git add bnb-videos/$d && git commit -q -m "BNB $R: $T reel (Michael voice)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: ${CLAUDE_SESSION_URL:-}"
git push -q -u origin ccr-9834b4be-twc5oq 2>/dev/null || (git pull -q --rebase origin ccr-9834b4be-twc5oq && git push -q -u origin ccr-9834b4be-twc5oq)
git status -sb | head -1
