set -e
cd "$(dirname "$0")"; N="${1:-film_v1}"
X="aq-mode=3:ipratio=1.1:pbratio=1.0:mbtree=0"
C="-color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -c:a aac -b:a 256k -ar 48000 -t 40"
V="scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
ffmpeg -v error -y -framerate 30 -i out/png/f%04d.png -i audio/film.wav -vf "$V" -c:v libx264 -preset slow -crf 15 -x264-params "$X" $C "$N.mp4" &
ffmpeg -v error -y -framerate 30 -i out/png/f%04d.png -i audio/film.wav -vf "$V" -c:v libx264 -preset slow -crf 20 -maxrate 14M -bufsize 20M -x264-params "$X" $C "${N}_phone.mp4" &
wait; ls -la "$N"*.mp4
# copy under 30 MB, for sending in chat
ffmpeg -v error -y -i "$N.mp4" -c:v libx264 -preset medium -crf 23 -maxrate 5200k -bufsize 7000k -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -movflags +faststart "${N}_small.mp4"
