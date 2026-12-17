# Prompt revisi: demo shortcut ⌘⇧X vs ⇧⌘4 → segitiga jangkauan + keyboard MacBook

> Tempel blok di bawah ke Claude Code (Opus) di folder `web/` repo RedactSnap.
> **Menggantikan `HAND-FIX-PROMPT.md`** (tangan SVG dihapus). Mengubah `WEB-ANIMATION-PROMPT.md` §3.2 (Hand, MacKeyboard, ReachLine), §3.5 (baris tangan), dan §3.6 (Recall). Caption, fakta Apple §3.4, loop, Pause/Replay, interaksi klik keycap tetap.

## Kenapa segitiga, bukan memperbaiki tangan lagi

Hasil 17 Des sudah lebih baik dari versi blob, tetapi masih terbaca sebagai kartun: jari tebal sama rata, sendi terlihat seperti tempelan, lengan baju terlalu besar, dan di panel kanan tangan masih menutupi E, R, D, F serta label option/command. Membuat tangan ilustrasi yang benar-benar natural butuh iterasi gambar yang panjang, dan setiap pose baru (Recall ⌥⌘X) mengulang masalahnya.

Padahal pesan scene ini cuma satu: **tiga tombol RedactSnap berdekatan, tiga tombol bawaan merentang jauh**. Segitiga putus-putus yang titik sudutnya ada di tiga tombol yang ditekan menyampaikan itu langsung: segitiga kecil-gepeng vs segitiga tinggi-panjang. Tidak ada yang menutupi tombol, tidak ada risiko "uncanny", lebih ringan, dan cocok dengan gaya diagram situs yang bersih. Konteks "tangan" tetap ada lewat label jari kecil di tiap titik sudut.

---

```
Ganti ilustrasi tangan di ShortcutScene (⌘⇧X vs ⇧⌘4) dan scene Recall (⌥⌘X) dengan diagram segitiga jangkauan, dan ganti keyboard datar dengan potongan bodi MacBook (deck aluminium + keyboard hitam).

BACA DULU: CLAUDE.md (web), docs/WEB-ANIMATION-PROMPT.md §3, src/components/mockups/{MacKeyboard,ReachLine}.tsx, keyboardLayout.ts, semua file tangan (Hand.tsx dan folder hand/ bila ada), src/components/sections/story/ShortcutScene.tsx, scene Recall, src/lib/motion.ts, src/app/globals.css (@theme). Aturan CLAUDE.md tetap: nol dependensi baru, static export, token warna (hex lokal hanya boleh di mockups/), anggaran First Load JS / ≤ 180 KB gzip.

KONDISI SEKARANG (screenshot alvin, 17 Des): keyboard = tombol putih datar di kotak abu muda; tangan SVG kulit + lengan baju abu besar; di panel kanan tangan menutupi E, R, D, F, label option/command; chip "≈ 4.1 keys apart" menutupi F. Hasil dinilai kurang natural.

BAGIAN 1. HAPUS TANGAN
- Hapus Hand.tsx, folder hand/ (rig, IK, shape), konstanta warna kulit/baju, dan halaman dev/hand-lab bila ada. Hapus semua import-nya. Tidak boleh ada sisa kode tangan di bundle (cek dengan grep "Hand" dan "skin" di src/).

BAGIAN 2. KEYBOARD + BODI MACBOOK (mockups/MacBookDeck.tsx, menggantikan tampilan MacKeyboard)
Tujuan: dari jarak normal langsung terbaca "ini keyboard MacBook", bukan keyboard generik. Gambar sendiri (SVG), tanpa foto/aset Apple, tanpa logo Apple.

2.1 Geometri (perbarui keyboardLayout.ts, satuan u = 1 tombol, jarak antartombol tetap 0,1u)
- Baris fungsi setengah tinggi (0,5u) di atas baris angka: esc (1,5u), lalu F1–F6 (1u). Label kecil: ikon sederhana buatan sendiri (matahari kecil/besar untuk F1/F2, kotak untuk F3, kaca pembesar F4, mikrofon F5, bulan F6) ATAU teks F1–F6 bila ikon terlalu kecil di 320 px. Tombol ini tidak dipakai, jadi boleh lebih redup.
- Baris lain seperti sekarang (separuh kiri ANSI): ` 1 2 3 4 5 6 / tab Q–Y / caps A–H / ⇧ (2,25u) Z–B / fn ⌃ ⌥ ⌘ (1,25u) + awal spasi.
- Fungsi jarak (ReachLine/metric) tetap memakai pusat tombol dari data ini. Pastikan angka "≈ 1 key apart" dan "≈ 4.1 keys apart" dihitung ulang dari fungsi, bukan disalin, dan sebutkan bila angkanya berubah.

2.2 Tampilan
- Deck: permukaan aluminium (pilih SATU: silver terang atau space gray, sebutkan pilihannya) dengan gradien linear sangat halus atas→bawah, sudut kiri atas/bawah membulat besar (radius ≈ 0,9u), tepi depan (bawah) diberi bevel tipis 1–2 px lebih terang + bayangan lembut di bawah deck agar terasa benda fisik. Potongan kanan deck pudar keluar (mask gradien ke transparan), karena hanya separuh kiri yang digambar.
- Keyboard well: area sedikit lebih gelap/menjorok di sekitar semua tombol (inner shadow halus, tanpa filter berat: cukup rect gelap 6–10% + garis highlight 1 px di tepi bawah).
- Keycap hitam (#1C1C1E–#2A2A2D), sudut radius ≈ 0,12u, label putih/abu sangat terang, system font; tombol pengubah memakai simbol + teks kecil (⇧ shift, ⌃ control, ⌥ option, ⌘ command) di posisi seperti MacBook (simbol kanan atas, teks kiri bawah untuk modifier; huruf di tengah untuk tombol huruf).
- Di bawah keyboard: bagian kiri trackpad (rect membulat, sedikit lebih terang dari deck, hairline) terpotong tepi panel. Opsional: garis engsel/bibir layar tipis di tepi atas deck.
- Kemiringan kamera §3.5 (rotateX) tetap berlaku pada seluruh deck sebagai satu grup.
- Tombol tertekan: permukaan turun (translateY +1,5 px), isi berubah ke aksen (token accent) dengan glow aksen lembut di sekeliling, label tetap putih dan terbaca. Animasi hanya transform + opacity (layer aksen di atas layer hitam), tanpa animasi warna.
- Dark mode situs (bila ada): deck space gray tetap kontras dengan latar; cek kedua mode bila situs mendukung dark.

BAGIAN 3. SEGITIGA JANGKAUAN (mockups/ReachTriangle.tsx, menggantikan ReachLine)
3.1 Bentuk
- Tiga titik sudut = pusat tiga tombol yang ditekan (RedactSnap: ⇧, ⌘, X; bawaan: ⇧, ⌘, 4; Recall: ⌥, ⌘, X). Koordinat dari keyboardLayout.ts lewat fungsi.
- Sisi: garis putus-putus (dash 6/5 px, stroke 2 px, round cap) warna aksen; isi segitiga aksen opacity 0,10–0,14.
- Titik sudut: lingkaran 8–10 px aksen dengan cincin putih 2 px, digambar DI ATAS keycap tetapi kecil, sehingga label tombol tetap terbaca (titik diletakkan di pusat tombol; bila menabrak label, geser ke sepertiga bawah tombol dan sebutkan aturannya).
- Label jari kecil di luar segitiga dekat tiap sudut: "pinky", "thumb", "ring" (RedactSnap), "pinky", "thumb", "index" (bawaan), sesuai §3.3. Pill kecil putih/kaca, teks ink-2 12 px. Tidak boleh menutupi tombol yang ditekan.
- Satu sisi terpanjang diberi penekanan: stroke sedikit lebih tebal (2,5 px) dengan chip jarak di tengah sisi itu: "≈ 1 key apart" / "≈ 4.1 keys apart" (angka dari fungsi yang sudah ada; bila semantik angka berubah karena memakai sisi terpanjang, laporkan dulu dan jangan ganti teks caption tanpa izin). Chip di luar segitiga atau di ruang kosong, tidak menutupi keycap yang ditekan.
- Opsional (boleh ditolak alvin): lingkaran putus-putus samar "zona nyaman" berpusat di home row kiri (radius ≈ 2u) sehingga terlihat X berada di dalam zona dan 4 di luar. Implementasikan di balik prop showComfortZone (default false), tampilkan di lab sebagai varian.

3.2 Animasi (menggantikan baris tangan §3.5; durasi/loop/Pause tetap)
- 0,10–0,30: keycap tertekan berurutan ⇧ → ⌘ → X (atau 4); tiap tombol yang tertekan memunculkan titik sudutnya (scale 0→1, spring.snappy). Sisi digambar dari sudut ke sudut mengikuti urutan (draw-on: animasikan mask/clip atau stroke-dashoffset pada salinan solid yang dipakai sebagai mask untuk garis putus-putus, agar pola dash tidak "merayap"). Setelah sisi ketiga tertutup, isi segitiga fade in, chip jarak dan label jari muncul.
- Panel kanan: sisi menuju 4 digambar lebih lama (proporsional panjangnya), sehingga terasa "merentang".
- Reduced motion: segitiga lengkap statis + chip + label, keycap tertekan.

BAGIAN 4. SCENE RECALL (⌥⌘X)
- Pakai MacBookDeck + ReachTriangle versi kecil, tanpa panel pembanding, label jari opsional (boleh disembunyikan bila terlalu sempit).

FASE (setelah tiap fase: npm run lint, npm run typecheck, npm run build, lalu screenshot dan nilai sendiri)

Screenshot tanpa dependensi baru, dari server dev:
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=2 --window-size=1440,1000 --screenshot=/tmp/f1.png http://localhost:3000/dev/reach-lab
(bila Chrome tidak ada, minta alvin screenshot Safari). Buka PNG-nya dan nilai terhadap kriteria di bawah.

F1. Lab statis (src/app/dev/reach-lab/page.tsx, tidak boleh ikut out/)
- Tampilkan: deck MacBook saja; deck + segitiga RedactSnap; deck + segitiga bawaan; varian showComfortZone; masing-masing pada lebar panel 360 px dan 560 px.
- Kriteria: K1 langsung terbaca sebagai keyboard MacBook (keycap hitam di deck aluminium, baris fungsi setengah tinggi); K2 semua label tombol yang ditekan 100% terbaca; K3 tidak ada chip/label jari yang menutupi tombol yang ditekan; K4 beda bentuk segitiga kiri vs kanan jelas dalam 1 detik melihat; K5 tajam di 1x dan 2x; K6 tidak ada hex di luar mockups/.
- BERHENTI: kirim screenshot + K1–K6 (lolos/gagal) + pilihan warna deck. Tunggu persetujuan alvin.

F2. Animasi di lab
- Slider p + tombol loop. Screenshot di p = 0,12; 0,18; 0,24; 0,32 untuk kedua panel. Cek urutan ⇧ → ⌘ → X/4, garis putus-putus tidak "merayap", tidak ada frame di mana tombol tertekan tertutup.
- BERHENTI: kirim 8 screenshot. Tunggu persetujuan.

F3. Integrasi
- Pasang ke ShortcutScene dan Recall, hapus kode tangan (Bagian 1), perbarui WEB-ANIMATION-PROMPT.md §3.2/§3.5/§3.6 dan README bila menyebut tangan.
- Screenshot halaman nyata 1440 px dan 390 px (panel bertumpuk), di akhir fase tekan, + Recall. Catat First Load JS / sebelum vs sesudah (seharusnya turun karena kode tangan hilang).
- BERHENTI: kirim screenshot + angka build. Tunggu persetujuan.

F4. Bersih-bersih: hapus reach-lab (pastikan tidak ada di out/), grep klaim terlarang (§6 WEB-ANIMATION-PROMPT), laporan ringkas.

BERHENTI DAN TANYA bila: butuh dependensi baru, angka jarak berubah dari 1 / 4.1, K1 gagal setelah 4 iterasi (kirim screenshot terbaik + apa yang kurang), atau DoD gagal 2 kali.

DEFINITION OF DONE
- [ ] Tidak ada ilustrasi/kode tangan tersisa.
- [ ] K1–K6 lolos di 1440 px dan 390 px, disetujui alvin.
- [ ] Angka jarak dari fungsi; caption dan fakta §3.4 tidak berubah tanpa izin.
- [ ] Reduced motion: diagram statis lengkap.
- [ ] First Load JS / ≤ 180 KB gzip, out/ ≤ 2 MB, tidak ada long task > 50 ms saat scroll.
- [ ] lint, typecheck, build lolos; grep klaim terlarang bersih.
```
