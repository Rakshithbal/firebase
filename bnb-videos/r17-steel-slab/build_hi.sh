#!/bin/bash
# R17 Hindi (ElevenLabs Ruhaan) build: swaps timing_hi.json / audio_ruhaan_hi/ruhaan.mp3 in for the English Ruhaan
# inputs (timing_ruhaan.json, audio_ruhaan/narration.mp3), runs a renamed build.sh, then restores the English files.
# usage (from bnb-videos/): bash r17-steel-slab/build_hi.sh
set -euo pipefail
cd "$(dirname "$0")"
restore() { git checkout -- timing_ruhaan.json audio_ruhaan 2>/dev/null || true; rm -f build_hi_run.sh; git checkout -- audio_ruhaan 2>/dev/null || true; }
trap restore EXIT
python3 -c "
import json; d=json.load(open('timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2); d['lead_in']=0.4
json.dump(d,open('timing_ruhaan.json','w'),ensure_ascii=False,indent=1)"
cp audio_ruhaan_hi/ruhaan.mp3 audio_ruhaan/narration.mp3
sed -e 's#R17_steel_slab_ruhaan.mp4#R17_steel_slab_ruhaan_hi.mp4#g; s#R17_contact#R17_hi_contact#g; s#-ge 1100#-ge 1#' build.sh > build_hi_run.sh
bash build_hi_run.sh
