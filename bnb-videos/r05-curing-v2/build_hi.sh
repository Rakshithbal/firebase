#!/bin/sh
# R05 v2 Hindi (ElevenLabs Ruhaan) build -> out/R05_curing_ruhaan_hi.mp4 (+ contact sheet).
# Needs: lines_hi.json, cue_hi.json, audio_ruhaan_hi/{ruhaan.mp3,words.json}. English sources are restored at the end.
# usage (from bnb-videos/): sh r05-curing-v2/build_hi.sh
set -e
cd "$(dirname "$0")/.."
R=r05-curing-v2; OUT=R05_curing_ruhaan_hi
export PATH=/root/.local/bin:$PATH; FF="ffmpeg -nostdin -hide_banner"
python3 tools/make_hi_timing.py $R
TOTAL=$(python3 -c "import json;d=json.load(open('$R/timing_hi.json'));print(round(d['lines'][-1]['end']+2.8,2))")
$FF -y -loglevel error -i $R/audio_ruhaan_hi/ruhaan.mp3 -af "adelay=400,apad,atrim=0:$TOTAL,aresample=48000" -ac 1 $R/audio_ruhaan_hi/narration.wav
cd $R
python3 tools/gen_hi.py timing_hi.json > /dev/null
/root/lemo-opuscar/.venv/bin/python audio_ruhaan_hi/make_audio.py
python3 - <<'PY'
s = open('index.html').read()
ff = ''.join('      @font-face { font-family: "NotoDeva"; src: url("assets/fonts/NotoDeva-%d.woff") format("woff"); font-weight: %d; font-display: block; }\n' % (w, w) for w in (500, 600))
s = s.replace('      * { margin: 0;', ff + '      * { margin: 0;', 1).replace('src="audio_michael/final_mix.wav"', 'src="audio_ruhaan_hi/final_mix.wav"')
open('index.html', 'w').write(s)
PY
mkdir -p out
npx --yes hyperframes@0.9.58 render . -o out/_hi_raw.mp4 --quality delivery --quiet
# two-pass loudnorm to -14 LUFS, TP -1.8 (AAC stays <= -1.5 dBTP)
MEAS=$($FF -i audio_ruhaan_hi/final_mix.wav -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$MEAS" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -y -loglevel error -i out/_hi_raw.mp4 -i audio_ruhaan_hi/final_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/$OUT.mp4
rm -f out/_hi_raw.mp4
$FF -i out/$OUT.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
git checkout -- index.html compositions assets/timing.js
