# Pekerja Rocketbox (Microsoft, MIT) — 22 Des 2026

Pekerja kantor sekarang memakai avatar **Microsoft Rocketbox** level `low`
yang di-vendor offline di `assets/rocketbox/` — tanpa CDN, tanpa unduhan
saat runtime. Figur prosedural lama tetap ada sebagai fallback.

## Aset

- **17 avatar low**: 11 Business (4 wanita + 7 pria) + 6 profesi
  (Chef_Female_01, Wood_Male_01, Construction_Male_01, Delivery_Male_01,
  Pilot_Female_01, Pilot_Male_01).
- **Animasi bersama** pria/wanita: `rocketbox-anims-female.glb` +
  `rocketbox-anims-male.glb` (25 klip per skeleton).
- Total GLB **11.078.032 byte (10,56 MiB)**; 17 avatar = **79.567 segitiga**
  bila semuanya tampil berbeda. Loader lokal: GLTFLoader +
  BufferGeometryUtils + MeshoptDecoder (three r160, `vendor/`).
- Sumber: konversi ch-bas/rocketbox-threejs **v0.2.1** dari Microsoft
  Rocketbox; SHA256 tiap file cocok dengan index rilis dan dicatat di
  `assets/rocketbox/MANIFEST.json`. Lisensi MIT Microsoft disertakan
  (`assets/rocketbox/LICENSE-ROCKETBOX.md`, `CREDITS.md`, dan
  `THIRD_PARTY_NOTICES.md` di akar repo).

Avatar hanya dimuat untuk orang yang benar-benar ada di scene (per preset),
bukan 17 sekaligus di awal. Figur prosedural tampil duluan lalu diganti GLB
begitu termuat, jadi kantor tidak pernah kosong menunggu unduhan lokal.

## Pemetaan peran → avatar & animasi

- Pemilik/Direktur → Pilot; Tukang Kayu → Wood; Ukir/Finishing →
  Construction; Koki → Chef; Delivery/Packing/Gudang/Pengiriman → Delivery;
  lainnya → Business bergiliran sesuai nama (wanita/pria).
- Desainer/Admin/Keuangan/SDM/Operasional/QC/Penjahit → duduk di meja
  (`sit_table_idle`) + meja-monitor-keyboard + **gerakan ketik prosedural**
  (lengan bawah, tangan, jari; ritme beda per orang). Rocketbox tidak punya
  klip mengetik, jadi bagian itu memang prosedural.
- Pemilik/Direktur/Penjual/Pramuniaga/Pelayan/Gudang → `walk` di tempat
  sambil grupnya berpindah (XZ pelvis dibekukan agar kaki tidak meluncur).
- Pemasaran/Sosmed/Marketplace → `phone_talk` ⇄ `phone_text` crossfade;
  Kasir → `talk` ⇄ `listen`; Barista/Koki/Tukang → `work_table`;
  Pelanggan coffee shop → duduk `sit_chair_idle`; Tamu lift →
  `idle_breathe` ⇄ `listen`; Pengunjung atrium → `idle_look_around` ⇄ `idle`.
- **Kedip + senyum morph** berkala (AK_09/AK_10, AK_44/AK_45) diterapkan
  sesudah `mixer.update()`; fase, tempo (0,86–1,18×), dan periode kedip
  berbeda per orang.
- Divisi tetap terbaca: label nama berwarna aksen divisi + label peran +
  cincin warna divisi di kaki + posisi per ruang seperti sebelumnya.
- Bayangan pekerja beranimasi diperbarui berkala (±8×/detik,
  `shadowMap.needsUpdate` di tick) agar ikut bergerak tanpa membayar
  shadow pass penuh tiap frame.

## Fallback & rollback

- GLB gagal muat → figur prosedural lama tetap tampil (peringatan di konsol).
- Paksa prosedural: tambahkan `?figur=prosedural` pada URL.
- Rollback penuh: kembalikan `js/app.js` + `index.html` versi sebelum
  Rocketbox dan hapus `assets/rocketbox/` + `vendor/loaders|utils|libs`
  (commit sebelum perubahan ini di riwayat Git).

## Batasan jujur

- Realistis kelas NPC game modern, bukan fotorealistik film: rambut hair
  cards, kulit agak plastik pada close-up besar, wajah generik global
  (bukan khas Indonesia), pakaian menyatu di tekstur (warna divisi lewat
  label/cincin, bukan ganti warna baju).
- Level `mid` sengaja **tidak** dipakai: tekstur 1024 px ±39 MB VRAM per
  figur terlalu berat untuk kerumunan; `low` (512 px) nyaris sama di jarak
  kantor. LOD kamera-dekat bisa ditambah nanti bila terbukti ringan di GPU
  pengguna.
- Tekstur GLB hanya WebP — browser modern aman, browser sangat lama gagal
  memuat lalu jatuh ke figur prosedural.
