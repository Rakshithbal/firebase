#!/bin/bash
# Render ONE BNB M01 shot with Cycles on the GPU in a time-boxed chunk. Resumable: run it again until it reports DONE.
#   bash tools/render_shot.sh <shot_id> [max_seconds=540] [extra run.py args, e.g. --samples 128]
#   shot_id: op01..op09 | seg_S01..seg_S45
# Frames -> out/<id>/0001.png ...   Video -> out/<id>.mp4 (1920x1080, 30 fps, H.264 CRF 14, yuv420p, faststart)
# One Blender process per call: it builds the scene (~10-120 s), renders the missing frames one by one (each written to a temp
# file and renamed, so a killed chunk never leaves a broken PNG) and stops before the deadline. When every frame exists the
# next call encodes the mp4 (frames are kept; KEEP_FRAMES=0 deletes them after a good encode).
# Exit codes: 0 = mp4 done, 3 = more to do (run again), 4 = GPU busy with another Blender (FORCE=1 overrides), 1 = error.
set -u
ROOT=$(cd "$(dirname "$0")/.." && pwd)
B="${BLENDER:-$ROOT/../tools/blender-4.2.23-windows-x64/blender.exe}"
id=${1:?shot id, e.g. op01 or seg_S07}; MAXS=${2:-540}
shift; [ $# -gt 0 ] && shift
case $id in
  op01) N=360;; op0[2-9]) N=300;; seg_S0[1-9]|seg_S[1-3][0-9]|seg_S4[0-5]) N=180;;
  *) echo "unknown shot id '$id' (op01..op09, seg_S01..seg_S45)"; exit 1;;
esac
cd "$ROOT" || exit 1
OUT="preview/$id"; mkdir -p "$OUT"
[ -s "$OUT/frames.txt" ] && N=$(tr -dc '0-9' < "$OUT/frames.txt")      # written by the renderer (authoritative)
T0=$(date +%s); DEADLINE=$((T0 + MAXS))
log() { echo "$(date '+%F %T') $*" | tee -a PREVIEW_LOG.txt; }
count() { ls "$OUT"/[0-9][0-9][0-9][0-9].png 2>/dev/null | wc -l; }

if [ -s "preview/$id.mp4" ]; then log "$id DONE (preview/$id.mp4 exists)"; exit 0; fi

# never share the GPU with another Blender job (the Mysore Palace render): wait until it has exited
if [ "${FORCE:-0}" != 1 ] && command -v nvidia-smi >/dev/null 2>&1; then
  busy=$(nvidia-smi --query-compute-apps=pid,process_name --format=csv,noheader 2>/dev/null | grep -i blender | grep -vi 'blender-4.2.23-windows-x64' | wc -l)
  if [ "$busy" -gt 0 ]; then log "$id GPU BUSY: another Blender holds the GPU - not rendering (FORCE=1 overrides)"; exit 4; fi
fi

have=$(count)
if [ "$have" -lt "$N" ]; then
  left=$((DEADLINE - $(date +%s) - 20))
  if [ "$left" -lt 150 ]; then log "$id SKIP chunk: only ${left}s left"; exit 3; fi
  t1=$(date +%s); L="$OUT/log_$t1.txt"
  timeout $((left + 15)) "$B" -b --factory-startup -P scripts/run.py -- --shot "$id" --render --deadline $((DEADLINE - 20)) --out "$ROOT/preview/$id" --res ${PRES:-45} --samples ${PSAMP:-48} "$@" > "$L" 2>&1
  rc=$?
  now=$(count)
  avg=$(grep -E '^BNB CHUNK' "$L" | sed -E 's/.*avg ([0-9.]+)s.*/\1/' | tail -1)
  log "$id frames $have -> $now / $N in $(( $(date +%s) - t1 ))s (avg ${avg:-?}s/frame, blender rc $rc, log $L)"
  if grep -qE '^Traceback|Error: ' "$L" && [ "$now" -eq "$have" ]; then log "$id ERROR - see $L"; tail -20 "$L"; exit 1; fi
  have=$now
fi

if [ "$have" -ge "$N" ]; then
  left=$((DEADLINE - $(date +%s)))
  if [ "$left" -lt 120 ]; then log "$id all $N frames rendered - encode on the next call"; exit 3; fi
  if ffmpeg -y -loglevel error -framerate 30 -start_number 1 -i "$OUT/%04d.png" -frames:v "$N" -c:v libx264 -preset veryfast -crf 20 \
       -pix_fmt yuv420p -r 30 -movflags +faststart "preview/$id.tmp.mp4"; then
    mv -f "preview/$id.tmp.mp4" "preview/$id.mp4"
    log "$id ENCODED preview/$id.mp4 ($N frames)"
    [ "${KEEP_FRAMES:-1}" = 0 ] && rm -f "$OUT"/[0-9][0-9][0-9][0-9].png
    exit 0
  fi
  rm -f "preview/$id.tmp.mp4"; log "$id ENCODE FAILED"; exit 1
fi
log "$id $have/$N frames - run again to continue"
exit 3
