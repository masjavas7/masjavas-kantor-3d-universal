# Kantor 3D Universal by MasJavas

Kantor 3D yang bisa dikustomisasi untuk bisnis apa pun — furniture, fashion, kuliner, jasa, toko online, dan lainnya. Tanpa backend, tanpa login, jalan offline di browser Anda.

![Screenshot Kantor 3D Universal](docs/screenshot.png)

Siapa pun bisa mengunduh, menjalankan, lalu membuat kantor 3D versinya sendiri: ganti nama bisnis, pilih jenis bisnis, atur ruang/zona, dan susun tim Anda — semuanya dari panel di dalam aplikasi, **tanpa coding**.

## Fitur

- **Gedung tiga tingkat** modern-futuristik: fasad curtain-wall kaca dengan sudut melengkung, atap tertutup rapi dengan rooftop garden dan panel surya, lift kaca silinder bergerak, strip LED, layar hologram lobi. Pencahayaan bayangan lembut + tone mapping sinematik.
- **Atrium terbuka seperti mal**: lantai 2 dan 3 berupa galeri/balkon mengelilingi void tengah dengan railing kaca, sehingga dari lantai atas terlihat turun ke lantai di bawahnya. Tangga dan lift kaca mengelilingi void, lampu cincin menggantung di tengah atrium.
- **Ruang Terbuka & Coffee Shop** di lantai 1 setiap preset: meja bar terbuka, mesin kopi, etalase pastry, papan menu kopi, barista, dan pelanggan duduk ngopi — area bersama yang hidup, tanpa sekat penuh.
- **Pekerja avatar Rocketbox (Microsoft, MIT)**: 17 avatar low (11 Business + 6 profesi: koki, tukang kayu, konstruksi, delivery, pilot) di-vendor offline, animasi sesuai peran — duduk-mengetik (gerakan ketik prosedural), jalan, bicara, telepon, kerja di meja — plus kedip/senyum morph berkala dan fase/tempo berbeda per orang. Figur prosedural lama jadi fallback bila GLB gagal muat (atau paksa lewat `?figur=prosedural`). Detail + lisensi: [docs/ROCKETBOX.md](docs/ROCKETBOX.md) dan [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- **Interior terisi penuh dan realistis**: tiap divisi dipenuhi furnitur sesuai jasanya dengan proporsi manusia–furnitur yang wajar, detail kantor asli (monitor menyala, kertas/katalog, cangkir kopi, AC dinding, jam dinding, blind, papan pengumuman, tanaman, karpet).
- **Kontrol lantai**: tombol Semua / Lantai 1 / Lantai 2 / Lantai 3 — memilih lantai memfokuskan kamera dan menyembunyikan lantai di atasnya (cutaway) supaya isi lantai terlihat; mode Semua menampilkan gedung utuh.
- **Kamera preset** Atas / Depan / Tur (putaran otomatis), plus kamera bebas: seret untuk memutar, roda mouse untuk zoom, seret kanan (atau Shift+seret) untuk menggeser.
- **Mode Siang / Senja**: senja menyalakan glow hangat LED dan signage.
- Panel kustomisasi glassmorphism di dalam aplikasi:
  - Nama bisnis dan warna tema.
  - Ruang/zona: tambah, hapus, ganti nama, dan **pilih lantainya (1/2/3)**. Konfigurasi lama tanpa lantai otomatis dianggap lantai 1.
  - Orang/tim: nama, peran, ruang (otomatis di lantai ruangnya), warna baju; tambah dan hapus.
  - Tersimpan otomatis di browser (localStorage) — buka lagi, kantor Anda tetap sama.
  - Ekspor/impor konfigurasi JSON untuk cadangan atau berbagi.
  - Reset ke contoh preset.
- 6 preset siap pakai, identitas bisnisnya langsung terbaca dari bangunan, material, properti, dan signage-nya:
  - **Kantor Umum** — divisi Resepsionis & Ruang Rapat (L1), Operasional & SDM (L2), Keuangan & Direksi (L3); korporat biru, ruang rapat kaca.
  - **Bisnis Furniture** — **kayu jati alami dominan** (parket berserat, kolom/balok/bilah jati, signage ukiran Jepara), divisi Showroom & Penjualan + Kasir & Admin (L1), Desain & Pemasaran (L2), Bengkel Tukang & Finishing + Gudang & Pengiriman (L3); sofa & lemari ukir, meja kerja + gelondongan jati.
  - **Toko Fashion** — divisi Area Display & Pramuniaga + Kasir (L1), Desain Koleksi & Pemasaran (L2), Produksi Jahit & QC + Gudang Stok (L3); butik pastel/rose, rak pakaian, manekin, cermin, runway mini.
  - **Kuliner/Restoran** — divisi Area Makan + Kasir (L1), Dapur & Koki + Pemasaran & Delivery Order (L2), Gudang Bahan & Kantor (L3); lampu gantung hangat, papan menu digital.
  - **Jasa/Agensi** — divisi Resepsionis & Ruang Klien (L1), Studio Kreatif (L2), Produksi Digital & Pemasaran (L3); layar presentasi, dinding sticky notes, sofa kolaborasi.
  - **Toko Online** — divisi Admin & Customer Service + Kasir & Keuangan (L1), Studio Foto & Pemasaran Marketplace (L2), Packing & Gudang Pengiriman (L3); rak tinggi, kardus, timbangan, lampu ring.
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
