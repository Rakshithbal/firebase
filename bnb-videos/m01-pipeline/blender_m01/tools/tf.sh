#!/bin/bash
# test frames: bash tools/tf.sh shot:frame [shot:frame ...]   (one Blender process each; png -> test/<shot>_<frame>.png)
B=/f/Users/Dell-PC/Downloads/Desktop/bnb/tools/blender-4.2.23-windows-x64/blender.exe
cd /f/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01
for it in "$@"; do
  n=${it%%:*}; f=${it##*:}
  t0=$(date +%s)
  "$B" -b -P scripts/run.py -f "$f" -- --shot "$n" --out "F:/Users/Dell-PC/Downloads/Desktop/bnb/blender_m01/test/tmp_$n" > "test/log_$n.txt" 2>&1
  t1=$(date +%s)
  src=$(printf "test/tmp_%s/%04d.png" "$n" "$f")
  if [ -f "$src" ]; then mv "$src" "test/${n}_$(printf %04d "$f").png"; fi
  samp=$(grep -E "Rendering 1 /|Time: " "test/log_$n.txt" | sed -E 's/.*Time:([0-9:.]+).*/\1/' | tr '\n' ' ')
  echo "TF $n $f total $((t1-t0))s  [first-sample/total: $samp]  $(grep -cE 'Error|Traceback' test/log_$n.txt) errs"
done
