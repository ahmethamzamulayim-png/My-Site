#!/usr/bin/env bash
# Chooses the address the server answers on. Run it on the server:
#   sudo set-address ip                     plain http, for the first test
#   sudo set-address test aws.example.com   test subdomain with HTTPS, hidden from Google
#   sudo set-address live example.com       the real domain, plus www
# Point the DNS record at this server BEFORE using test or live:
# the HTTPS certificate is only issued if the name already leads here.
set -euo pipefail

[ "$(id -u)" = 0 ] || { echo "Run with sudo" >&2; exit 1; }
mode="${1:-}"
name="${2:-}"
conf="${CADDY_DIR:-/etc/caddy}/address.caddy"

if [ "$mode" != ip ] && ! [[ "$name" =~ ^[a-z0-9-]+(\.[a-z0-9-]+)+$ ]]; then
  echo "Usage: set-address ip | test NAME | live NAME" >&2
  exit 1
fi

new="$(mktemp)"
trap 'rm -f "$new"' EXIT
noindex='	header X-Robots-Tag noindex'
case "$mode" in
  ip)   printf ':80 {\n%s\n\timport portfolio\n}\n' "$noindex" ;;
  test) printf '%s {\n%s\n\timport portfolio\n}\n' "$name" "$noindex" ;;
  live) printf '%s {\n\timport portfolio\n}\n\nwww.%s {\n\tredir https://%s{uri} permanent\n}\n' "$name" "$name" "$name" ;;
  *)    echo "Usage: set-address ip | test NAME | live NAME" >&2; exit 1 ;;
esac > "$new"

old=""
[ ! -f "$conf" ] || old="$(cat "$conf")"
install -m 644 "$new" "$conf"
# Reload checks the config first; if it is rejected, the old one keeps running.
if ! systemctl reload caddy; then
  if [ -n "$old" ]; then printf '%s\n' "$old" > "$conf"; else rm -f "$conf"; fi
  echo "Caddy rejected the new address, so nothing changed. See: journalctl -u caddy -n 30" >&2
  exit 1
fi
echo "Now serving: $mode $name"
