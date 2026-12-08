#!/usr/bin/env bash
# Rebuild Salinnovation and restart the systemd Next.js preview service.
set -euo pipefail
cd /home/debian/Salinnovation
npm run build
# Unit runs as debian — keep .next readable/writable for that user
if [ "$(id -u)" -eq 0 ]; then
  chown -R debian:debian .next
  systemctl restart salinnovation.service
else
  sudo systemctl restart salinnovation.service
fi
systemctl --no-pager --full status salinnovation.service | head -20
