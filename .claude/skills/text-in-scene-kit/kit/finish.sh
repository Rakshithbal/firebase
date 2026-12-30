# bash finish.sh X9   assemble, add sound and check, for styles whose frames are all rendered
for c in "$@"; do python overlay.py $c && python sound.py $c && python check.py $c; done
