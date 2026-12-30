# bash render_all.sh            renders all four, one after another (two at once is slower on a 4 GB card)
# bash render_all.sh X9 X15     only these. Finished frames are skipped, so it can be stopped and started again.
B="${BLENDER:-/f/blender.exe} -b --factory-startup -P"; Q="--spp 24 --thr .09"; mkdir -p out
for c in ${@:-X12 X6 X15 X9}; do case $c in
 X12) $B x12_street.py -- $Q > out/x12.log 2>&1;;
 X6) $B x6_counter.py -- $Q > out/x6.log 2>&1;;
 X15) for s in sand glass fire; do $B x15_glass.py -- --shot $s $Q > out/x15_$s.log 2>&1; done;;
 X9) $B x9_bloom.py -- --spp 28 > out/x9.log 2>&1;;
esac; done
