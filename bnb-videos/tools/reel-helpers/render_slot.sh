#!/bin/bash
# render_slot.sh <command...>: runs a full build in the first free of 2 slots (waits its turn), so parallel agents don't overload one machine
D=/tmp/bnb-render-slots; mkdir -p $D
while true; do
  for k in 1 2; do
    exec 9>"$D/slot$k.lock"
    if flock -n 9; then "$@" 9>&-; exit $?; fi
    exec 9>&-
  done
  sleep 2
done
