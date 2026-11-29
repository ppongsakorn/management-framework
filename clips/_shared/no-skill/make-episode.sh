#!/usr/bin/env bash
# make-episode.sh <clip set dir> <stage> [--at <poster second>]
# One command per stage of an episode, with timings in <set>/out-timings.txt. Stages:
#   voice   tts.py --ts (take a for every scene, retries a dropped connection) → align.py (+ one Whisper check pass;
#           WHISPER_CHECK=large-v3 by default, "none" skips it; small/medium misread Thai too often to be useful)
#   check   build.py for both sizes → stills.sh (contact sheets) → lint.mjs (automatic overlap / safe-zone report)
#   render  render.mjs for both sizes at once (2 workers each) → finish.sh (sfx, one-pass VP9) → cover.py
#   all     voice + check + render (look at the sheets before trusting "all")
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); set_dir=$(cd "$1" && pwd); stage=${2:-check}; at=""
[ "${3:-}" = "--at" ] && at=${4:-}
py=${WHISPER_PY:-python3}; times="$set_dir/out-timings.txt"
stamp() { echo "$(date +%F' '%T) $1 $(( $(date +%s) - $2 ))s" | tee -a "$times"; }
voice() {
  local s0=$(date +%s) n; n=$(python3 -c "import json;print(len(json.load(open('$set_dir/desktop/clip.json'))['scenes']))")
  for r in 1 2 3; do
    miss=""; for i in $(seq 1 "$n"); do [ -s "$set_dir/voice/raw/s${i}_a.align.json" ] || miss="$miss $i:a"; done
    [ -z "$miss" ] && break; (cd "$set_dir" && python3 "$here/tts.py" --ts $miss)
  done
  if [ "${WHISPER_CHECK:-large-v3}" = none ]; then "$py" "$here/align.py" "$set_dir"; else "$py" "$here/align.py" "$set_dir" --check "${WHISPER_CHECK:-large-v3}"; fi
  stamp voice "$s0"
}
check() {
  local s0=$(date +%s)
  for sz in desktop mobile; do python3 "$here/build.py" "$set_dir/$sz"; done
  bash "$here/stills.sh" "$set_dir" "$set_dir/sheets"
  for sz in desktop mobile; do echo "== lint $sz"; node "$here/lint.mjs" "$set_dir/$sz" || true; done
  stamp check "$s0"
}
render() {
  local s0=$(date +%s)
  for sz in desktop mobile; do rm -rf "${set_dir:?}/${sz:?}/check"; python3 "$here/build.py" "$set_dir/$sz" >/dev/null; done
  RENDER_WORKERS=${RENDER_WORKERS:-2} node "$here/render.mjs" "$set_dir/desktop" & p1=$!
  RENDER_WORKERS=${RENDER_WORKERS:-2} node "$here/render.mjs" "$set_dir/mobile" & p2=$!
  wait $p1; wait $p2; stamp render "$s0"; s0=$(date +%s)
  bash "$here/../finish.sh" "$set_dir" 3.0; stamp finish "$s0"
  if [ -n "$at" ]; then python3 "$here/cover.py" "$set_dir" --at "$at"; else python3 "$here/cover.py" "$set_dir"; fi
}
case "$stage" in voice) voice ;; check) check ;; render) render ;; all) voice; check; render ;; *) echo "stage: voice|check|render|all" >&2; exit 2 ;; esac
