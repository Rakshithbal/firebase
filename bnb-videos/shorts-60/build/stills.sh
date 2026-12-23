#!/bin/sh
# stills.sh FRAC ID... -> /tmp sheet of one still per scene at FRAC of its length
F=$1; shift; O=${SHEET_DIR:-stills_sheet}; rm -rf $O; mkdir -p $O
for id in "$@"; do d=$(python3 -c "import json;print(round(json.load(open('scenes_en/timing/$id.json'))['total']*$F,2))")
  TIMING=scenes_en/timing/$id.json node render.mjs --stills $d --out $O/$id >/dev/null 2>$O/$id.err || cat $O/$id.err; grep -h . $O/$id.err; done
ls $O/*/*.jpg | wc -l
