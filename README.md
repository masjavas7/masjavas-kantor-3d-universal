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

## Cara menjalankan

### Windows (paling gampang)

Klik dua kali **`jalankan.bat`**. Browser akan terbuka otomatis ke kantor 3D Anda. Syarat: Python 3 terpasang (gratis di [python.org](https://www.python.org/downloads/); saat install, centang "Add Python to PATH").

### Mac / Linux

```bash
./jalankan.sh
```

### Cara manual (semua sistem)

Di dalam folder proyek, jalankan:

```bash
python3 -m http.server 8765
```

Lalu buka `http://localhost:8765` di browser.

> Kenapa tidak cukup klik dua kali `index.html`? Browser modern memblokir pemuatan modul JavaScript dari file lokal (aturan keamanan CORS), jadi aplikasi perlu disajikan lewat server lokal kecil seperti di atas. Setelah halaman terbuka, semuanya jalan offline — Three.js sudah disertakan di folder `vendor/`, tidak ada yang diambil dari internet.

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
└── jalankan.sh         # jalan sekali perintah di Mac/Linux
```

## Lisensi

Kantor 3D Universal dibuat oleh **MasJavas**. Kode proyek ini berlisensi [MIT](LICENSE) — bebas dipakai, diubah, dan dibagikan, termasuk untuk keperluan komersial, selama pemberitahuan lisensi disertakan.

Three.js © 2010–2023 Three.js Authors, berlisensi MIT. Lihat [`vendor/LICENSE-three.txt`](vendor/LICENSE-three.txt).
