# Kantor 3D Universal by MasJavas

Kantor 3D yang bisa dikustomisasi untuk bisnis apa pun — furniture, fashion, kuliner, jasa, toko online, dan lainnya. Tanpa backend, tanpa login, jalan offline di browser Anda.

![Screenshot Kantor 3D Universal](docs/screenshot.png)

Siapa pun bisa mengunduh, menjalankan, lalu membuat kantor 3D versinya sendiri: ganti nama bisnis, pilih jenis bisnis, atur ruang/zona, dan susun tim Anda — semuanya dari panel di dalam aplikasi, **tanpa coding**.

## Fitur

- Scene 3D fullscreen: lantai per zona, dinding berjendela, meja-kursi, orang beranimasi halus dengan label nama & peran, tanaman, dan papan nama bisnis.
- Kamera bebas: seret untuk memutar, roda mouse untuk zoom, seret kanan (atau Shift+seret) untuk menggeser.
- Panel kustomisasi di dalam aplikasi:
  - Nama bisnis dan warna tema.
  - Ruang/zona: tambah, hapus, ganti nama.
  - Orang/tim: nama, peran, ruang, warna baju; tambah dan hapus.
  - Tersimpan otomatis di browser (localStorage) — buka lagi, kantor Anda tetap sama.
  - Ekspor/impor konfigurasi JSON untuk cadangan atau berbagi.
  - Reset ke contoh preset.
- 6 preset siap pakai, lengkap dengan properti khasnya:
  - **Kantor Umum** — meja rapat.
  - **Bisnis Furniture** — sofa dan rak display, showroom, bengkel, gudang.
  - **Toko Fashion** — rak pakaian dan manekin.
  - **Kuliner/Restoran** — meja makan, dapur, kasir.
  - **Jasa/Agensi** — papan presentasi studio kreatif.
  - **Toko Online** — tumpukan kardus packing dan studio foto produk.
- Murni contoh fiktif. Tidak ada data pribadi, tidak ada server, tidak ada pelacakan.

## Cara mengunduh

1. Buka halaman repo ini di GitHub.
2. Klik tombol hijau **Code** → **Download ZIP**.
3. Ekstrak ZIP-nya ke folder mana pun di komputer Anda.

Atau bila Anda memakai Git:

```bash
git clone https://github.com/masjavas7/masjavas-kantor-3d-universal.git
```

## Install di mana saja

Aplikasi ini murni file statis (HTML/CSS/JavaScript + Three.js lokal di `vendor/`). Tidak ada backend dan tidak ada database, jadi bisa dipasang di Windows, Linux/VPS Ubuntu, Docker, atau hosting statis apa pun. Setelah halaman terbuka, semuanya jalan offline.

> Kenapa tidak cukup klik dua kali `index.html`? Browser modern memblokir pemuatan modul JavaScript dari file lokal (aturan keamanan CORS), jadi aplikasi perlu disajikan lewat server lokal kecil atau hosting. Semua cara di bawah melakukan itu untuk Anda.

### Windows

1. Unduh ZIP repo ini (tombol hijau **Code** → **Download ZIP**), lalu ekstrak ke folder mana pun, misalnya `Documents\Kantor3D`.
2. Pastikan Python 3 terpasang. Belum punya? Unduh gratis di [python.org/downloads](https://www.python.org/downloads/), jalankan installer, dan **centang "Add Python to PATH"** di layar pertama.
3. Klik dua kali **`jalankan.bat`** di folder hasil ekstrak.
4. Browser terbuka otomatis ke `http://localhost:8765` — kantor 3D Anda tampil. Untuk berhenti, tutup jendela hitam (Command Prompt) yang terbuka.
5. Bila Python belum terpasang, `jalankan.bat` menampilkan petunjuk pemasangannya langkah demi langkah.

### Linux / VPS Ubuntu

Cara cepat (langsung dari folder repo):

```bash
git clone https://github.com/masjavas7/masjavas-kantor-3d-universal.git
cd masjavas-kantor-3d-universal
./jalankan.sh            # port default 8765
PORT=9000 ./jalankan.sh  # atau port lain; bisa juga ./jalankan.sh 9000
```

Lalu buka `http://localhost:8765`. Syarat: `python3` (di Ubuntu: `sudo apt update && sudo apt install -y python3`).

Cara install permanen di VPS (misalnya ke `/opt`):

```bash
./install.sh /opt/kantor-3d-universal
cd /opt/kantor-3d-universal && ./jalankan.sh
```

Supaya jalan otomatis saat VPS menyala, pakai contoh systemd di [`deploy/kantor-3d.service`](deploy/kantor-3d.service):

```bash
sudo cp deploy/kantor-3d.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now kantor-3d
curl -I http://127.0.0.1:8765
```

Di belakang reverse proxy (domain Anda sendiri, HTTPS diurus proxy):

- Caddy: contoh di [`deploy/Caddyfile.example`](deploy/Caddyfile.example).
- Nginx: contoh di [`deploy/nginx.example.conf`](deploy/nginx.example.conf).

Keduanya meneruskan domain Anda ke aplikasi di `127.0.0.1:8765`. Ganti `kantor.contoh-domain-anda.com` dengan domain Anda.

### Docker

```bash
docker compose up -d
```

Lalu buka `http://localhost:8765`. Berhenti: `docker compose down`. Tanpa compose:

```bash
docker build -t kantor-3d-universal .
docker run -d -p 8765:80 --name kantor-3d-universal kantor-3d-universal
```

### Hosting statis apa pun

Unggah seluruh isi folder ini (`index.html`, `js/`, `vendor/`, `examples/`, `docs/`) ke hosting statis pilihan Anda — misalnya GitHub Pages, Netlify, Vercel, Cloudflare Pages, atau folder `public_html` hosting biasa. Tidak ada langkah build; halaman langsung jalan. Konfigurasi tiap pengunjung tersimpan di browsernya sendiri.

## Cara kustomisasi (tanpa coding)

1. Klik tombol **⚙ Kustomisasi** di kanan atas.
2. **Nama bisnis**: ketik nama usaha Anda; papan nama 3D langsung berubah.
3. **Jenis bisnis (preset)**: pilih furniture, fashion, kuliner, dan lain-lain. Ruang, peran tim, warna, dan properti khasnya langsung menyesuaikan. Perhatian: mengganti preset mengganti seluruh susunan dengan contoh preset itu.
4. **Warna tema**: pilih warna utama bisnis Anda.
5. **Ruang/Zona**: ganti nama langsung di kolomnya, tambah ruang baru, atau hapus dengan tombol ✕.
6. **Orang/Tim**: ubah nama, peran, ruang tempatnya berada, dan warna bajunya. Tambah anggota tim dengan tombol "+ Tambah orang".
7. Semua tersimpan otomatis di browser ini.

### Ekspor & impor

- **Ekspor JSON**: mengunduh file konfigurasi kantor Anda. Simpan sebagai cadangan, atau kirim ke rekan supaya ia membuka kantor yang sama persis.
- **Impor JSON**: membuka file konfigurasi hasil ekspor, atau contoh siap pakai di folder [`examples/`](examples/) (`umum.json`, `furniture.json`, `fashion.json`, `kuliner.json`, `agensi.json`, `online.json`).
- **Reset ke contoh preset**: mengembalikan susunan ke contoh awal preset yang sedang aktif.

## Struktur file

```
masjavas-kantor-3d-universal/
├── index.html          # halaman utama + panel kustomisasi
├── js/app.js           # scene 3D, preset, dan logika panel
├── vendor/             # Three.js (lisensi MIT, lihat vendor/LICENSE-three.txt)
├── examples/           # contoh konfigurasi JSON tiap preset
├── docs/screenshot.png # gambar contoh
├── jalankan.bat        # jalan sekali klik di Windows
├── jalankan.sh         # jalan sekali perintah di Linux/Mac (port via PORT)
├── install.sh          # install permanen di Linux/VPS Ubuntu
├── Dockerfile          # image Docker (nginx alpine)
├── docker-compose.yml  # docker compose up -d
└── deploy/             # contoh systemd, Caddy, dan Nginx
```

## Lisensi

Kantor 3D Universal dibuat oleh **MasJavas**. Kode proyek ini berlisensi [MIT](LICENSE) — bebas dipakai, diubah, dan dibagikan, termasuk untuk keperluan komersial, selama pemberitahuan lisensi disertakan.

Three.js © 2010–2023 Three.js Authors, berlisensi MIT. Lihat [`vendor/LICENSE-three.txt`](vendor/LICENSE-three.txt).
