#!/bin/sh
# Install Kantor 3D Universal by MasJavas di Linux/Ubuntu.
# Pemakaian: ./install.sh [folder-tujuan]   (default: /opt/kantor-3d-universal bila bisa, selain itu ~/kantor-3d-universal)
set -eu
SRC="$(cd "$(dirname "$0")" && pwd)"
DEST="${1:-}"
if [ -z "$DEST" ]; then
  if [ -w /opt ] || [ "$(id -u)" = "0" ]; then DEST=/opt/kantor-3d-universal; else DEST="$HOME/kantor-3d-universal"; fi
fi
echo "Menginstall dari $SRC ke $DEST ..."
mkdir -p "$DEST"
# Salin file aplikasi saja (tanpa .git)
for item in index.html js vendor examples docs README.md LICENSE jalankan.sh jalankan.bat deploy; do
  [ -e "$SRC/$item" ] && cp -r "$SRC/$item" "$DEST/"
done
chmod +x "$DEST/jalankan.sh" 2>/dev/null || true
if ! command -v python3 >/dev/null 2>&1; then
  echo "PERINGATAN: python3 belum terpasang. Di Ubuntu jalankan: sudo apt update && sudo apt install -y python3"
fi
echo ""
echo "Selesai. Jalankan dengan:"
echo "  cd $DEST && ./jalankan.sh"
echo "Lalu buka http://localhost:8765 (ganti port: PORT=9000 ./jalankan.sh)"
echo "Untuk jalan otomatis di VPS, lihat contoh systemd di deploy/kantor-3d.service"
