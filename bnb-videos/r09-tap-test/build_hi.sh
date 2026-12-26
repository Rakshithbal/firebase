#!/bin/bash
# R09 Hindi (ElevenLabs Ruhaan) build: swaps timing_hi.json / audio_ruhaan_hi/ruhaan.mp3 in for the English Ruhaan
# inputs (timing_ruhaan.json, audio_ruhaan/narration.mp3), runs a renamed build.sh, then restores the English files.
# usage (from bnb-videos/): bash r09-tap-test/build_hi.sh
set -euo pipefail
cd "$(dirname "$0")"
restore() { git checkout -- timing_ruhaan.json audio_ruhaan 2>/dev/null || true; rm -f build_hi_run.sh audio_ruhaan/narration.wav audio_ruhaan/final_mix*.wav audio_ruhaan/music.wav audio_ruhaan/sfx.wav; }
trap restore EXIT
python3 -c "
import json; d=json.load(open('timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2); d['lead_in']=0.4
json.dump(d,open('timing_ruhaan.json','w'),ensure_ascii=False,indent=1)"
cp audio_ruhaan_hi/ruhaan.mp3 audio_ruhaan/narration.mp3
sed -e 's#R09_tap_test_ruhaan.mp4#R09_tap_test_ruhaan_hi.mp4#g; s#R09_contact#R09_hi_contact#g' build.sh > build_hi_run.sh
bash build_hi_run.sh
