@echo off
rem Kantor 3D Universal by MasJavas - klik dua kali untuk menjalankan di Windows.
cd /d %~dp0
set PORT=8765
where python >nul 2>nul
if %errorlevel%==0 (
  echo Menjalankan Kantor 3D Universal by MasJavas di http://localhost:%PORT%
  echo Tutup jendela ini untuk berhenti.
  start "" http://localhost:%PORT%
  python -m http.server %PORT%
  goto :eof
)
where py >nul 2>nul
if %errorlevel%==0 (
  echo Menjalankan Kantor 3D Universal by MasJavas di http://localhost:%PORT%
  echo Tutup jendela ini untuk berhenti.
  start "" http://localhost:%PORT%
  py -m http.server %PORT%
  goto :eof
)
echo.
echo Python belum terpasang di komputer ini, jadi server lokal tidak bisa jalan.
echo Cara memasangnya (gratis, sekali saja):
echo   1. Buka https://www.python.org/downloads/
echo   2. Unduh dan jalankan installer Python 3.
echo   3. PENTING: centang "Add Python to PATH" di layar pertama installer.
echo   4. Selesai install, klik dua kali lagi file jalankan.bat ini.
echo.
echo Catatan: membuka index.html langsung dengan klik dua kali tidak bisa,
echo karena browser memblokir modul JavaScript dari file lokal (aturan CORS).
pause
