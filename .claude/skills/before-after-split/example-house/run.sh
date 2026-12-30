# bash run.sh <render.mjs options>   takes a render slot; after a crash it waits, queues again and carries on from the missing frames
for k in 1 2 3 4 5 6; do node slot.mjs node render.mjs "$@" && exit 0; echo "retry $k"; sleep 5; done; exit 1
