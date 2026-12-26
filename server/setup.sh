#!/usr/bin/env bash
# Prepares a fresh Ubuntu 24.04 server. Run it on the server:
#   sudo bash setup.sh
# Safe to run again.
set -euo pipefail

[ "$(id -u)" = 0 ] || { echo "Run with sudo: sudo bash setup.sh" >&2; exit 1; }
here="$(cd "$(dirname "$0")" && pwd)"
owner="${SUDO_USER:-ubuntu}"
export DEBIAN_FRONTEND=noninteractive

echo "== System updates"
apt-get update
apt-get -y upgrade
apt-get -y install unattended-upgrades curl gnupg debian-keyring debian-archive-keyring apt-transport-https
# Turns on the daily automatic security updates.
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'CONF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
CONF

echo "== 1 GB of swap, so a small server doesn't run out of memory"
if [ ! -f /swapfile ]; then
  fallocate -l 1G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
fi
grep -q '^/swapfile ' /proc/swaps || swapon /swapfile
grep -q '^/swapfile ' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab

echo "== Caddy web server (official package: https://caddyserver.com/docs/install)"
curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/gpg.key \
  | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt \
  -o /etc/apt/sources.list.d/caddy-stable.list
chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg /etc/apt/sources.list.d/caddy-stable.list
apt-get update
apt-get -y install caddy

echo "== Website folder and config"
install -d -o "$owner" -g "$owner" -m 755 /var/www/portfolio /var/www/portfolio/releases
install -d -o caddy -g caddy -m 755 /var/log/caddy
install -m 644 "$here/Caddyfile" /etc/caddy/Caddyfile
install -m 755 "$here/set-address.sh" /usr/local/bin/set-address
if [ -f /etc/caddy/address.caddy ]; then
  systemctl reload caddy
else
  set-address ip
fi

echo
echo "Done. SSH password login should say 'no' here:"
sshd -T | grep '^passwordauthentication'
echo "Next: run 'bash server/deploy.sh' on your PC."
[ ! -f /var/run/reboot-required ] || echo "The updates need a restart: sudo reboot"
