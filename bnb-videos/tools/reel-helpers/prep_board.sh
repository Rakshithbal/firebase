#!/bin/bash
# prep_board.sh <reel dir>: symlinks + audio/timing.json for a Board reel, so render.py --probe works before a full build
set -e
cd "$1"
ln -sfn ../style-samples/01-document-board/assets assets
ln -sfn ../style-samples/01-document-board/fonts fonts
mkdir -p audio out stills
python3 - <<'P'
import json
d = json.load(open('timing_michael.json'))
total = round(d['lines'][-1]['end'] + 2.8, 2)
segs = [{"id": i + 1, "start": l['start'], "end": l['end'], "vo": l['text']} for i, l in enumerate(d['lines'])]
json.dump({"total_duration": total, "segments": segs}, open('audio/timing.json', 'w'), indent=1)
print("total", total)
P
