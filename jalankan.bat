@echo off
cd /d %~dp0
echo Menjalankan Kantor 3D Universal by MasJavas di http://localhost:8765
echo Tutup jendela ini untuk berhenti.
start "" http://localhost:8765
python -m http.server 8765 || py -m http.server 8765
pause
