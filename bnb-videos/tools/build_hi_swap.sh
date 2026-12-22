#!/bin/bash
# Hindi build for reels whose page + audio read timing_michael.json and audio_michael/narration.wav directly.
# Temporarily swaps in timing_hi.json + audio_ruhaan_hi/narration.wav, runs a renamed copy of build.sh, then puts back
# the English inputs and every tracked file the run itself changed (files already edited before the run are left alone).
# usage (from bnb-videos/): [HI_SED='sed-expr'] bash tools/build_hi_swap.sh <reel_dir> <english_out_basename> <hindi_out_basename> [contact_en] [contact_hi]
set -euo pipefail
R=$1; EN=$2; HI=$3; CEN=${4:-}; CHI=${5:-}
cd "$R"
BEFORE=$(git status --short --untracked-files=no . | awk '{print $2}')
restore() { git checkout -- timing_michael.json audio_michael 2>/dev/null || true
  git status --short --untracked-files=no . | awk '{print $2}' | while read f; do
    echo "$BEFORE" | grep -qxF "$f" || git checkout -- "$f" 2>/dev/null || true; done; rm -f build_hi_run.sh; }
trap restore EXIT
cp timing_hi.json timing_michael.json; cp audio_ruhaan_hi/narration.wav audio_michael/narration.wav
sed -e "s#$EN#$HI#g" ${CEN:+-e "s#$CEN#$CHI#g"} ${HI_SED:+-e "$HI_SED"} build.sh > build_hi_run.sh
bash build_hi_run.sh
