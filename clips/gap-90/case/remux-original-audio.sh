#!/bin/sh
# Character v1 re-render of EP18: new pictures, the reviewed sound untouched.
# The voice, music and effects were approved on the earlier cut, so the audio is copied
# packet for packet from it instead of going through finish.sh / sfx.py again.
#   remux-original-audio.sh <desktop render mp4> <mobile render mp4> <reviewed 16x9 mp4> <reviewed 9x16 mp4> \
#                           <live desktop webm> <live mobile webm> <out dir>
# MP4:  new H.264 video + AAC copied from the reviewed MP4.
# WebM: new video as VP9 (crf 34, two pass, like finish.sh) + Opus copied from the live WebM.
set -eu
dv=$1; mv=$2; da=$3; ma=$4; dw=$5; mw=$6; out=$7
mkdir -p "$out"
one() { v=$1; a=$2; w=$3; name=$4
  ffmpeg -loglevel error -y -i "$v" -i "$a" -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart "$out/$name.mp4"
  ffmpeg -loglevel error -y -i "$v" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -pass 1 -passlogfile "$out/.vp9-$name" -an -f null /dev/null
  ffmpeg -loglevel error -y -i "$v" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -pass 2 -passlogfile "$out/.vp9-$name" -an "$out/.v-$name.webm"
  ffmpeg -loglevel error -y -i "$out/.v-$name.webm" -i "$w" -map 0:v:0 -map 1:a:0 -c copy "$out/$name.webm"
  rm -f "$out/.v-$name.webm" "$out"/.vp9-"$name"*
}
one "$dv" "$da" "$dw" EP18-16x9
one "$mv" "$ma" "$mw" EP18-9x16
# The audio must match the reviewed cut exactly (packets and decoded PCM).
for f in "$out"/EP18-*.mp4 "$out"/EP18-*.webm; do
  printf '%s packets %s pcm %s\n' "$f" \
    "$(ffmpeg -loglevel error -i "$f" -map 0:a -c copy -f md5 -)" \
    "$(ffmpeg -loglevel error -i "$f" -map 0:a -f md5 -)"
done
