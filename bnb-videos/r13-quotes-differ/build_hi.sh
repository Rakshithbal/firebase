#!/bin/sh
# R13 "Ask BNB: why do quotes differ" - Hindi (ElevenLabs Ruhaan) build.
# Reads timing_hi.json + audio_ruhaan_hi/narration.wav (tools/make_hi_timing.py); English inputs are restored at the end.
# usage (from bnb-videos/): sh r13-quotes-differ/build_hi.sh
set -e
cd "$(dirname "$0")/.."
R=r13-quotes-differ; OUT=R13_quotes_differ_ruhaan_hi; KEY=C
export NODE_PATH=$(npm root -g) PATH=/root/.local/bin:$PATH
FFMPEG="ffmpeg -nostdin -hide_banner"
# timing.json = timing_hi.json with total = voice end + 2.8 s (logo end card)
python3 -c "
import json; d=json.load(open('$R/timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2)
json.dump(d,open('$R/timing.json','w'),indent=1)"
mkdir -p $R/audio $R/out && cp $R/audio_ruhaan_hi/narration.wav $R/audio/narration.wav
# 1. page events -> 2. music + foley + VO mix (-14 LUFS, limiter)
node tools/notebook/render.mjs $R --ev $R/ev.json
/root/lemo-opuscar/.venv/bin/python tools/notebook/make_audio.py $R $KEY
# 3. two-pass loudnorm (linear) to -14 LUFS, TP target -1.8 dBTP (headroom so the AAC encode stays <= -1.5 dBTP)
MEAS=$($FFMPEG -i $R/audio/final_mix.wav -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$MEAS" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FFMPEG -y -loglevel error -i $R/audio/final_mix.wav -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -ar 48000 -c:a pcm_s24le $R/audio/final_mix_ln.wav
# 4. frames in 3 parallel chunks -> 5. encode -> delete frames only after a verified encode
rm -rf $R/frames_r13hi; mkdir -p $R/frames_r13hi
TOTAL=$(python3 -c "import json;print(json.load(open('$R/timing.json'))['total'])")
NF=$(python3 -c "print(round($TOTAL*30))")
for i in 0 1 2; do
  A=$(python3 -c "print(f'{$TOTAL*$i/3:.4f}')"); B=$(python3 -c "print(f'{$TOTAL*($i+1)/3:.4f}')")
  node tools/notebook/render.mjs $R --from $A --to $B --frames frames_r13hi &
done; wait
[ "$(ls $R/frames_r13hi | wc -l)" -eq "$NF" ] || { echo "frame count mismatch"; exit 1; }
$FFMPEG -y -loglevel error -framerate 30 -i $R/frames_r13hi/f%05d.jpg -i $R/audio/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $R/out/$OUT.mp4 \
  && ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt,nb_frames -of compact $R/out/$OUT.mp4 \
  && NV=$(ffprobe -v error -select_streams v -count_frames -show_entries stream=nb_read_frames -of default=nw=1:nk=1 $R/out/$OUT.mp4) \
  && [ $((NF - NV)) -le 1 ] && [ $((NV - NF)) -le 1 ] \
  && rm -rf $R/frames_r13hi
# 6. contact sheet: 14 evenly spaced frames (mid-interval)
$FFMPEG -y -loglevel error -i $R/out/$OUT.mp4 -vf "fps=14/$TOTAL,scale=270:-1,tile=7x2:padding=6:color=0x222222" -frames:v 1 $R/out/R13_hi_contact.png
# AAC overshoot guard: a gentle limiter on the encoded track keeps true peak <= -1.5 dBTP
$FFMPEG -y -loglevel error -i $R/out/$OUT.mp4 -c:v copy -af "alimiter=limit=0.76:level=disabled:attack=1:release=50,aresample=48000" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $R/out/_lim.mp4 && mv $R/out/_lim.mp4 $R/out/$OUT.mp4
$FFMPEG -i $R/out/$OUT.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
git checkout -- $R/timing.json $R/ev.json $R/audio 2>/dev/null || true
