#!/usr/bin/env bash
# cs.sh <case> <size> <scene index 1-6> <t1,t2,...>  stills at scene-local seconds (adds the scene start from timeline.json), writes <size>/check/sheet.png
C=$1; SZ=$2; N=$3; TS=$4; HERE=$(cd "$(dirname "$0")" && pwd)
python3 "$HERE/../../_shared/no-skill/build.py" "$C/$SZ" >/dev/null
ABS=$(python3 -c "import json;tl=json.load(open('$C/$SZ/timeline.json'));s=tl['scenes'][$N-1]['start'];print(','.join(str(round(s+float(x),2)) for x in '$TS'.split(',')))")
"$HERE/chk.sh" "$C" "$SZ" "$ABS" | tail -1
