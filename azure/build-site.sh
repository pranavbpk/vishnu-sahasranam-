#!/usr/bin/env bash
# Builds _site/ with only the files the app needs (keeps under the 250 MB Free-plan limit).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _site && mkdir -p _site/docs
for f in index.html index-proto.html index-dev.html index-pre.html; do [ -f "$f" ] && cp "$f" _site/; done
cp *.webmanifest icon-*.png satsang.json sw-proto.js _site/
[ -f vishnu-sahasranamam-108-verses.pdf ] && cp vishnu-sahasranamam-108-verses.pdf _site/
for d in audio art img video content styles help books lib; do [ -d "$d" ] && cp -r "$d" _site/; done
[ -d docs/pdf ] && cp -r docs/pdf _site/docs/
cp azure/staticwebapp.config.json 404.html privacy.html _site/
# audio/full.m4a: the first whole-chant file, no app plays it any more. img/preview: only for the design previews.
rm -rf _site/audio/full.m4a _site/img/preview
for need in index.html index-proto.html index-dev.html sw-proto.js satsang.json audio/cuts.json manifest.webmanifest; do
  [ -e "_site/$need" ] || { echo "Missing $need"; exit 1; }
done
echo "Site: $(find _site -type f | wc -l) files, $(du -sh _site | cut -f1)"
# The free plan takes at most 262144000 bytes. Say so here, in plain words, before the upload fails.
B=$(find _site -type f -printf '%s\n' | awk '{s+=$1}END{printf "%d",s}')
echo "Room left on the free plan: $(( (262144000-B)/1000000 )) MB"
if [ "$B" -gt 262144000 ]; then echo "::error::Too big for the free plan by $(( (B-262144000)/1000000+1 )) MB. Biggest files:"; find _site -type f -printf '%s %p\n' | sort -rn | head -12; exit 1; fi
