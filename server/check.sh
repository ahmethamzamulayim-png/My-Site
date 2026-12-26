#!/usr/bin/env bash
# Checks that a server answers every page the way the live site should:
#   bash server/check.sh http://203.0.113.10
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
base="${1:?Usage: bash server/check.sh http://ADDRESS}"
base="${base%/}"
bad=0
n=0

want() { # path, expected status, text the content type must contain
  local got
  got="$(curl -s -m 20 -o /dev/null -w '%{http_code} %{content_type}' "$base$1")"
  n=$((n + 1))
  if [[ "$got" != $2\ *"${3:-}"* ]]; then
    echo "BAD  $1  wanted: $2 ${3:-}  got: $got"
    bad=$((bad + 1))
  fi
}

while read -r path; do
  want "$path" 200 text/html
done < <(grep -oE '<loc>[^<]+' sitemap.xml | sed -E 's#<loc>https?://[^/]+##; s#^$#/#')

want /tr "30[18]"
want /no-such-page 404 text/html
want /tr/no-such-page 404 text/html
want /README.md 404
want /server/setup.sh 404
want /.git/config 404
want /styles.css 200 text/css
want /script.js 200 javascript
want /board.json 200 json
want /countries-110m.geojson 200 json
want /assets/concorde-model/concorde.glb 200 gltf
want /assets/img/cockpit.webp 200 image/webp
want /assets/world-50m.bin.gz 200

# The Concorde page unpacks this file itself, so the server must not.
headers="$(curl -s -m 20 -D - -o /dev/null -H 'Accept-Encoding: gzip' "$base/assets/world-50m.bin.gz")"
if grep -qi '^content-encoding' <<<"$headers"; then
  echo "BAD  world-50m.bin.gz is sent with Content-Encoding"
  bad=$((bad + 1))
fi

echo "$n addresses checked, $bad wrong"
[ "$bad" = 0 ]
