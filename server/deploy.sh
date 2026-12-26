#!/usr/bin/env bash
# Publishes the last commit to the server. Run it on your PC, in Git Bash:
#   bash server/deploy.sh              publish
#   bash server/deploy.sh --rollback   go back to the previous version
# Uses the "portfolio" entry in ~/.ssh/config, so no address is stored here.
set -euo pipefail
cd "$(dirname "$0")/.."

host="${DEPLOY_HOST:-portfolio}"
dir="${DEPLOY_DIR:-/var/www/portfolio}"

if [ "${1:-}" = --rollback ]; then
  ssh "$host" "DIR='$dir' bash -s" <<'REMOTE'
set -euo pipefail
cd "$DIR"
now="$(basename "$(readlink current)")"
prev="$(ls -1 releases | sort | awk -v n="$now" '$0 < n' | tail -n 1)"
[ -n "$prev" ] || { echo "No older version to go back to." >&2; exit 1; }
ln -sfn "releases/$prev" current.new
mv -Tf current.new current
echo "Back to $prev (was $now)"
REMOTE
  exit
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "Note: you have uncommitted changes. Only the last commit is published."
fi

release="$(date -u +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
echo "Publishing $release ..."

# Each version gets its own folder. Visitors move to it in one step at the end,
# so a broken upload never reaches them.
git -c core.autocrlf=false archive --format=tar.gz HEAD -- . \
    ':(exclude)server' ':(exclude)scripts' ':(exclude).github' \
    ':(exclude).gitignore' ':(exclude).gitattributes' \
    ':(exclude)README.md' ':(exclude)CNAME' ':(exclude)*.ts' |
  ssh "$host" "set -eu; cd '$dir'; mkdir 'releases/$release'
    trap 'test \$? = 0 || rm -rf releases/$release' EXIT
    tar -xzf - -C 'releases/$release'
    test -s 'releases/$release/index.html'
    ln -sfn 'releases/$release' current.new
    mv -Tf current.new current
    ls -1 releases | sort | head -n -5 | while read -r r; do rm -rf \"releases/\$r\"; done"
echo "Published. Check it: bash server/check.sh http://YOUR-ADDRESS"
