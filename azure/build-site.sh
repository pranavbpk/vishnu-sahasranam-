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
for need in index.html index-proto.html index-dev.html sw-proto.js satsang.json audio/cuts.json manifest.webmanifest; do
  [ -e "_site/$need" ] || { echo "Missing $need"; exit 1; }
done
echo "Site: $(find _site -type f | wc -l) files, $(du -sh _site | cut -f1)"
