#!/bin/sh
# Jalankan Kantor 3D Universal by MasJavas (server statis Python bawaan).
# Port: PORT=9000 ./jalankan.sh   atau   ./jalankan.sh 9000
cd "$(dirname "$0")" || exit 1
PORT="${1:-${PORT:-8765}}"
if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 belum terpasang. Di Ubuntu: sudo apt update && sudo apt install -y python3"
  exit 1
fi
echo "Kantor 3D Universal by MasJavas: http://localhost:$PORT (Ctrl+C untuk berhenti)"
exec python3 -m http.server "$PORT"
