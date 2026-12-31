#!/bin/bash
# Render the whole BNB M01 cinematic queue with Cycles: op01..op09, then seg_S01..seg_S45. Run only when the GPU is free.
#   bash tools/render_all.sh [max_seconds=560]          one time-boxed pass (fits a 10-minute command); run again to continue
#   bash tools/render_all.sh [max_seconds] --loop       keep going until everything is encoded (for an open terminal)
# Each shot: frames in out/<id>/, video out/<id>.mp4. Finished shots are skipped; partial shots resume at the missing frames.
# Tip: in an open terminal use a long budget per shot to amortise scene build + BVH upload (~1-3 min per Blender start):
#   bash tools/render_all.sh 3600 --loop
# Exit codes: 0 = all done, 3 = more to do, 4 = GPU busy with another Blender, 1 = a shot failed.
set -u
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT" || exit 1
MAXS=${1:-560}; LOOP=0; [ "${2:-}" = "--loop" ] && LOOP=1; [ "${1:-}" = "--loop" ] && { LOOP=1; MAXS=560; }
IDS="op01 op02 op03 op04 op05 op06 op07 op08 op09"
for i in $(seq -w 1 45); do IDS="$IDS seg_S$i"; done
# two-machine split: if my_shots.txt exists (one shot id per line), render only those
[ -s my_shots.txt ] && IDS=$(tr -d '\r' < my_shots.txt | grep -E '^(op0[1-9]|seg_S[0-4][0-9])$' | tr '\n' ' ')
NT=$(echo $IDS | wc -w)
while :; do
  T0=$(date +%s); todo=0
  for id in $IDS; do
    [ -s "out/$id.mp4" ] && continue
    todo=1
    left=$((T0 + MAXS - $(date +%s)))
    [ "$left" -lt 200 ] && break
    bash tools/render_shot.sh "$id" "$left"
    rc=$?
    [ "$rc" -eq 4 ] && exit 4
    [ "$rc" -eq 1 ] && { echo "render_all: $id failed - fix it, then run again"; exit 1; }
  done
  remaining=0; for id in $IDS; do [ -s "out/$id.mp4" ] || remaining=$((remaining + 1)); done
  echo "$(date '+%F %T') render_all: $remaining of $NT shots still to finish" | tee -a RENDER_LOG.txt
  [ "$remaining" -eq 0 ] && exit 0
  [ "$LOOP" = 1 ] || exit 3
done
