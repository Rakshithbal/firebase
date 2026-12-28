#!/bin/sh
# render_dbscene.sh ID [lang] -> ../../scenes/<lang>/<ID>.mp4 (R42-engine document-board scene, voice + SFX)
set -e; cd "$(dirname "$0")"; id=$1; L=${2:-en}; B=../../build; O=../../scenes/$L; PY=/tmp/claude-0/s/977772238322/scratchpad/tvenv/bin/python
d=$(python3 make_scene.py $L $id); DB_PROJ=$d DB_SID=$id $PY render_db.py --out $d/_v.mp4 --workers 3 >/dev/null 2>&1
ffmpeg -y -loglevel error -i $d/_v.mp4 -i $B/scenes_$L/mix/$id.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 \
  -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -shortest -movflags +faststart $O/$id.mp4
rm -f $d/_v.mp4; echo "$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$id.mp4)"
