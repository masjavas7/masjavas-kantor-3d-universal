#!/bin/sh
cd "$(dirname "$0")" || exit 1
echo "Kantor 3D Universal by MasJavas: http://localhost:8765 (Ctrl+C untuk berhenti)"
python3 -m http.server 8765
