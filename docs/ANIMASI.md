# Animasi Pekerja — Saran & Upgrade (22 Des 2026)

Prinsip diambil dari repo **masjavas-animasi-cerita** (visual hidup-modern):
gerakan ber-easing, follow-through, idle hidup, ritme mengikuti aktivitas.

## Kenapa animasi lama terasa kasar
- Rotasi sendi ditulis langsung dari sinus mentah tiap frame: kecepatan
  konstan, berhenti/mulai mendadak, tanpa antisipasi dan follow-through.
- Lengan dan kaki satu segmen kaku (tanpa siku/lutut), kepala besar,
  tanpa mata/kedip, tanpa napas — terlihat seperti boneka kayu.
- Transisi patah: berbalik arah jalan dan ganti aktivitas telepon
  terjadi seketika (snap), lift bergerak linear.
- Semua orang berkecepatan sama dan sefase pola, terasa mekanis.

## Yang diterapkan
1. **Pose target + damping eksponensial** — tiap frame pose dihitung
   sebagai target, sendi mengejar target dengan `damp()` berbasis
   delta-time. Tidak ada gerakan patah, frame-rate tidak mengubah rasa.
2. **Easing di mana-mana** — smoothstep untuk berbalik arah, pulsa
   ber-easing untuk sip kopi dan telepon↔ketik, lift ease-in-out,
   kamera goal damping eksponensial.
3. **Sendi dua segmen** — siku dan lutut; lutut menekuk saat kaki
   mengayun, siku menekuk mengikuti tugas (gergaji, ketik, bawa kotak).
4. **Jalan yang hidup** — ayunan lengan berlawanan kaki, bob badan,
   goyang bahu (torso yaw), lean menyamping, putar arah halus.
5. **Idle hidup** — napas (torso mengembang halus), goyang berat badan,
   kepala menoleh perlahan dengan follow-through (kepala menyusul badan),
   kedip berkala dengan periode berbeda per orang.
6. **Variasi per orang** — kecepatan aktivitas 0,86–1,18× dan fase
   deterministik per individu, tidak seragam.
7. **Rupa lebih profesional** — proporsi kepala lebih wajar, mata,
   rompi/vest per warna divisi, kerah, ikat pinggang, variasi rambut
   (sanggul/rambut panjang), kulit dan rambut bervariasi, bayangan
   kontak lembut tetap dipertahankan.

## Batasan
Scene ±4.700 mesh; render headless software di VM lambat, GPU PC
normal jauh lebih ringan. Karakter tetap gaya sederhana low-poly —
ini animasi kantor, bukan aktor fotorealistik.
