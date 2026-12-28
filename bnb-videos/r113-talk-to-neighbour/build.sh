#!/usr/bin/env bash
# R113 · Paper Trail · "Talk to your neighbour before you build" — full rebuild.
# Needs: a Python venv with skia-python + numpy + pillow (set VENV), the cinematic-film engine
# (/home/user/firebase/.claude/skills/cinematic-film/scripts/engine.py), scipy/soundfile in the lemo-opuscar venv.
# Video frames are piped straight into ffmpeg (no frame folder on disk); the silent intermediate
# out/_video.mp4 is deleted only after the final MP4 is verified.
set -euo pipefail
cd "$(dirname "$0")"
VENV=${VENV:-/root/skia-venv}
PY="$VENV/bin/python"
APY=/root/lemo-opuscar/.venv/bin/python
FF="$HOME/.local/bin/ffmpeg"; FP="$HOME/.local/bin/ffprobe"

# 0. links to style sample 01 (cork/paper textures, fonts) and the engine's timing file
ln -sfn ../style-samples/01-document-board/assets assets
ln -sfn ../style-samples/01-document-board/fonts fonts
mkdir -p audio out stills
python3 - <<'EOF'
import json
d = json.load(open('timing_michael.json'))
total = round(d['lines'][-1]['end'] + 2.8, 2)          # voice end + logo end card
segs = [{"id": i + 1, "start": l['start'], "end": l['end'], "vo": l['text']} for i, l in enumerate(d['lines'])]
json.dump({"total_duration": total, "segments": segs}, open('audio/timing.json', 'w'), indent=1)
print("total", total)
EOF

# 1. sound cues, audio
"$PY" render.py --cues
"$APY" audio/make_audio.py                     # -> audio_michael/final_mix.wav (-14 LUFS, TP <= -1.5 dBTP)

# 2. picture (3 workers, ~7 min on 4 cores) and mux
"$PY" render.py --out out/_video.mp4 --workers 3
"$FF" -nostdin -v error -y -i out/_video.mp4 -i audio_michael/final_mix.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 19 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/R113_talk_to_neighbour_michael.mp4

# 3. verify, then remove the intermediate
"$FP" -v error -select_streams v:0 -show_entries stream=width,height,pix_fmt,r_frame_rate:format=duration out/R113_talk_to_neighbour_michael.mp4 \
  && "$FF" -nostdin -hide_banner -i out/R113_talk_to_neighbour_michael.mp4 -af loudnorm=I=-14:TP=-1.5:print_format=summary -f null - 2>&1 \
     | grep -E "Input Integrated|Input True Peak" \
  && rm -f out/_video.mp4

# 4. contact sheet (16 frames)
mkdir -p stills/contact
for t in 0.0 1.5 2.90 3.3 4.7 5.8 7.6 8.8 11.2 12.4 13.6 15.0 16.3 19.6 21.6 24.2; do
  "$FF" -nostdin -v error -y -ss "$t" -i out/R113_talk_to_neighbour_michael.mp4 -frames:v 1 -q:v 3 "stills/contact/f_$(printf %05.2f "$t").jpg"
done
"$PY" - <<'EOF'
from PIL import Image, ImageDraw, ImageFont
import glob, os
fs = sorted(glob.glob('stills/contact/f_*.jpg')); cols, rows, W, H = 8, 2, 360, 640
sh = Image.new('RGB', (cols * W, rows * (H + 34)), (20, 16, 12)); d = ImageDraw.Draw(sh)
fnt = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 22)
for i, f in enumerate(fs):
    x = (i % cols) * W; y = (i // cols) * (H + 34)
    sh.paste(Image.open(f).resize((W, H)), (x, y + 34)); d.text((x + 10, y + 5), os.path.basename(f)[2:-4] + ' s', fill=(240, 230, 210), font=fnt)
sh.save('out/R113_contact.png')
EOF
echo "done: out/R113_talk_to_neighbour_michael.mp4"
