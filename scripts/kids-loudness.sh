#!/usr/bin/env bash
# Bring one story's Spanish narration up to the loudness of the English narration.
#
#   scripts/kids-loudness.sh public/kids/<slug>            # es*.mp3, to -17 LUFS
#
# The Spanish voice records about 8 dB quieter than the English one. Every es*.mp3 gets the
# same gain (measured over the whole story, so scenes keep their balance) plus a limiter at
# -1.5 dB so loud syllables don't clip. Running it again changes nothing.
set -euo pipefail
dir=${1:?usage: kids-loudness.sh public/kids/<slug>}
target=-17
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

loudness() {
  : >"$tmp/list.txt"
  for f in "$dir"/es*.mp3; do echo "file '$(realpath "$f")'" >>"$tmp/list.txt"; done
  ffmpeg -hide_banner -nostats -f concat -safe 0 -i "$tmp/list.txt" -af ebur128 -f null - 2>&1 |
    awk '/Summary:/{s=1} s && $1=="I:"{print $2}'
}

before=$(loudness)
gain=$(awk -v t="$target" -v i="$before" 'BEGIN{printf "%.1f", t-i}')
if awk -v g="$gain" 'BEGIN{exit !(g < 1.5)}'; then
  echo "Spanish narration is at $before LUFS; nothing to do."
  exit 0
fi

for f in "$dir"/es*.mp3; do
  out="$tmp/$(basename "$f")"
  ffmpeg -v error -y -i "$f" -af "volume=${gain}dB,alimiter=limit=0.84:level=false" \
    -ar 44100 -c:a libmp3lame -b:a 128k "$out"
  mv "$out" "$f"
done
echo "Spanish narration: $before LUFS -> $(loudness) LUFS (gain ${gain} dB)"
