# Catatan untuk alvin (H6S4c, 2026-12-17)

## Butuh keputusan atau tanganmu
1. **Skor Lighthouse mobile.** Di Mac ini 56–86, target 95. Mac sedang sangat sibuk (load 10–13), jadi skor itu belum bisa dipakai untuk lulus atau gagal. Ukur situs live di pagespeed.web.dev, atau ulangi lokal saat Mac tenang.
2. **Kalau di sana pun tetap di bawah 95:** penyebab terbesar adalah hydration satu halaman penuh dan layout pertama. Memperbaikinya berarti mengurangi animasi di ponsel atau merombak cara adegan dimuat. Pilihanmu.
3. **Bentuk tangan:** belum kamu nilai.
4. **Uji bayar Polar:** `docs/POLAR-TEST.md`.
5. **Safari, Firefox, VoiceOver, ponsel nyata:** belum dicek.
6. **Rilis 1.1.0 (H6S5):** belum dimulai; itu pekerjaan app dan membuat DMG serta tag.

## Keputusan kecil yang saya ambil
- `Suspense` per bagian dicoba untuk memecah hydration, lalu dicabut: pada static export isinya pindah ke blok tersembunyi, sehingga halaman kosong tanpa JavaScript dan sandbox tidak dimuat. Jangan dipakai lagi.
- `content-visibility: auto` dicoba dan menurunkan TBT, lalu dicabut: tautan Pricing meleset sekitar 700 px.
- Ikon aplikasi di halaman 512 → 192 px (146 → 30 KB).
