# RedactSnap Web

Situs landing + demo interaktif untuk **RedactSnap**, utilitas menu bar macOS yang otomatis memblur email, API key, nomor telepon, nomor kartu, dan IP di screenshot, 100% on-device. Tekan `⌘⇧X`, pilih area, tempel.

Situs ini statis (tanpa server), terasa seperti app macOS native (glassmorphism Sonoma/Sequoia), dan menjual satu produk: **Lifetime License via Polar.sh** dengan trial 20 redaksi gratis.

| | |
|---|---|
| Stack | Next.js 16 (App Router, `output: "export"`) · React 19 · TypeScript · Tailwind CSS 4 · Motion (`motion/react`, penerus framer-motion) |
| Output | `out/` (HTML/CSS/JS statis), bisa di-host di Cloudflare Pages, Netlify, Vercel, GitHub Pages, S3 |
| Aturan kerja | [`CLAUDE.md`](CLAUDE.md) (design tokens, arsitektur, performa, DoD) |
| Fakta produk | [`src/lib/site.ts`](src/lib/site.ts), diturunkan dari `../RedactSnap/README.md`, `../RedactSnap/CLAUDE.md`, `../RedactSnap/docs/FEATURES.md` |

Proyek app ada di `../RedactSnap` dan hanya dibaca dari sini.

---

## Mulai cepat

Prasyarat: Node.js ≥ 20.9 (diuji di 22), npm.

```bash
cd web
npm install
cp .env.example .env.local     # isi URL Polar & DMG (opsional untuk dev)
npm run dev                    # http://localhost:3000
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server dev dengan hot reload |
| `npm run build` | Static export ke `out/` |
| `npm start` | Sajikan `out/` secara lokal (`npx serve out`) untuk uji produksi |
| `npm run lint` | ESLint (config Next) |
| `npm run typecheck` | `tsc --noEmit` |

---

## Environment variables (Polar.sh & DMG)

Semua `NEXT_PUBLIC_*` di-inline **saat build**. Ganti nilainya → build ulang → deploy ulang `out/`.

| Variabel | Isi | Fallback bila kosong |
|---|---|---|
| `NEXT_PUBLIC_POLAR_CHECKOUT_URL` | Link checkout Polar untuk produk Lifetime | `#pricing` |
| `NEXT_PUBLIC_DMG_DOWNLOAD_URL` | URL langsung ke DMG (belum notarized) | DMG 1.1.0 di GitHub Releases |
| `NEXT_PUBLIC_DMG_SHA256` | SHA-256 DMG, tampil di section Download | nilai DMG 1.1.0 |
| `NEXT_PUBLIC_SITE_URL` | Domain kanonik (untuk OpenGraph, sitemap, canonical) | `https://redactsnap.getnimbus.cloud` (situs live) |

### Menyiapkan checkout Polar
1. Di dashboard Polar: **Products → New product**, tipe **one-time**, harga sesuai `site.ts` (harga final $9.99).
2. Tambahkan benefit **License Keys**: activation limit = 3 (sesuai klaim "up to 3 Macs"; sesuaikan bila berubah). Tanpa masa kedaluwarsa.
3. **Checkout Links → Create** untuk produk itu, salin URL-nya ke `NEXT_PUBLIC_POLAR_CHECKOUT_URL`.
4. Uji dulu di sandbox (`sandbox.polar.sh`) dengan link sandbox, lalu ganti ke link produksi sebelum rilis.
5. App memvalidasi key lewat `POST https://api.polar.sh/v1/customer-portal/license-keys/activate` (lihat `../RedactSnap/CLAUDE.md` §4). Situs tidak memanggil API Polar sama sekali; hanya mengarahkan ke checkout.

**Dashboard Polar (dikerjakan alvin)**
1. Settings → Preferences → **Embedding**: `redactsnap.getnimbus.cloud` (produksi sudah mengizinkan, dicek 2026-12-17; sandbox belum).
2. Settings → **Domains**: verifikasi host persisnya supaya Apple Pay / Google Pay muncul. Teks "Apple Pay available" belum dipasang; tambahkan hanya setelah terverifikasi.
3. Checkout Link → **Success URL**: `https://redactsnap.getnimbus.cloud/thanks?checkout_id={CHECKOUT_ID}`. Tanpa ini pembeli tetap di halaman konfirmasi Polar.
4. Produk: nama "RedactSnap Lifetime License", gambar produk, deskripsi pendek berbahasa Inggris, avatar organisasi = ikon app.
5. Matikan field yang tidak dipakai (mis. Discount code).

**Alur:** tombol beli → `CheckoutSheet` (kode dimuat saat hover/fokus/klik) → embed Polar `theme=light` → `/thanks`. Embed gagal atau > 8 detik → hosted checkout di tab yang sama. Tanpa JS → link hosted checkout. Dari alamat lokal embed selalu ditolak Polar, jadi yang muncul selalu hosted checkout.

### Hosting DMG
Unggah DMG ke GitHub Releases, Cloudflare R2, atau S3, lalu isi `NEXT_PUBLIC_DMG_DOWNLOAD_URL`. Isi juga `NEXT_PUBLIC_DMG_SHA256` (`shasum -a 256 RedactSnap-1.1.0.dmg`). DMG belum notarized: `spctl` menolaknya, dan section Download menjelaskan Open Anyway. `product.notarized` di `site.ts` baru boleh `true` bila `spctl` menghasilkan `source=Notarized Developer ID`.

---

## Struktur

```
web/
├── CLAUDE.md               # aturan eksekusi + design tokens + DoD
├── README.md               # file ini + tracker
├── .env.example
├── next.config.ts          # output: "export", trailingSlash, images.unoptimized
├── src/app/                # layout.tsx, page.tsx, globals.css (@theme tokens, utility glass)
├── src/lib/                # site.ts (fakta + links), motion.ts (spring presets)
└── src/components/         # ui/ · mockups/ · sections/
```

---

## Active Milestone Tracker

Satu milestone per sesi. DoD lengkap per milestone ada di [`CLAUDE.md` §5](CLAUDE.md).

### Phase 1: Scaffold ✅
- [x] Baca `../CLAUDE.md`, `../README.md`, `../docs/BLUEPRINT.md`
- [x] Next.js 16 static export + TypeScript + Tailwind 4 + Motion
- [x] Design tokens di `globals.css` (`@theme`) + utility `glass` / `glass-thin` / `glass-thick`
- [x] `src/lib/site.ts` (fakta produk + env links), `src/lib/motion.ts` (spring presets)
- [x] `npm run build`, `lint`, `typecheck` hijau
- [x] `CLAUDE.md` + `README.md`

### M1: Project Setup, Apple Glassmorphism Design System, Navigation & Hero
- [x] Primitif `ui/`: Button, Kbd (keycap `⌘⇧X`), GlassPanel, SFIcon (`eye.slash.fill` + set dasar), Section, Eyebrow
- [x] Wallpaper gradien ambient (latar untuk material kaca)
- [x] `mockups/MenuBar`: menu bar macOS palsu + drop-down BLUEPRINT §3 yang bisa dibuka/ditutup
- [x] `sections/Nav`: glass-thin sticky, anchor ke Demo/Privacy/Pricing/FAQ, CTA kecil
- [x] `sections/Hero`: eyebrow, headline, subheadline, CTA "Download Free Trial · macOS 13+" & "Buy Lifetime License"
- [x] Mini-preview interaktif di hero (satu kotak blur yang bisa di-toggle)
- [x] Hapus `ScaffoldCheck`; DoD M1 lulus (375/768/1440px, CLS 0, keyboard)

### M2: Scroll-Driven 4-Step Interactive Demo (VS Code-style sticky choreography + clickable HUD sandbox)
- [x] `lib/demo-data.ts`: token sensitif palsu + koordinat kotak
- [x] Mockup: Desktop, MacWindow (konten berisi email, `sk_test_…`, telepon, kartu, IP), Cursor
- [x] Kontainer sticky `400vh` + `useScroll`/`useTransform`/`useSpring`, panel teks per langkah
- [x] Langkah 1: keycap `⌘⇧X` + SelectionOverlay (dim 25%, crosshair, label W×H)
- [x] Langkah 2: kotak blur "Vision OCR" muncul berurutan di token sensitif
- [x] Langkah 3: QuickHUD non-activating; klik kotak = unblur/blur, header "N redacted · Copied ✓"
- [x] Langkah 4: drag-out kartu PNG ke composer Slack (Gmail opsional: tidak dibuat)
- [x] Fallback mobile & reduced-motion (4 kartu statis); DoD M2 lulus (tanpa long task > 50 ms)

### M3: Privacy/Offline Architecture Bento Grid, Polar.sh Lifetime Pricing Section, FAQ & Footer
- [x] `sections/PrivacyBento`: diagram pipeline lokal + kartu bukti (0 network saat capture, no account/analytics, notarized & Hardened Runtime, hanya izin Screen Recording, verifikasi via LuLu/nettop)
- [x] `sections/Pricing`: satu kartu Lifetime (harga, 20 free redactions, one-time, up to 3 Macs, free v1.x updates), tombol ke Polar
- [x] `sections/FAQ`: `<details>` native (privasi, trial, aktivasi, jumlah Mac, macOS 13, Intel)
- [x] `sections/Footer` + anchor `#download`
- [x] DoD M3 lulus (klaim tertelusur ke README app, tanpa hardcode harga)

### M4: Responsive Polish, SEO/OpenGraph Meta, Lighthouse Performance Audit & Production Static Build Verification
- [x] Audit responsif 320–1920px
- [x] Metadata lengkap, OpenGraph image 1200×630, Twitter card, `icon.svg`
- [x] `sitemap.ts`, `robots.ts`, JSON-LD `SoftwareApplication`
- [x] Lighthouse mobile: Perf ≥ 95, A11y/BP/SEO 100 (angka dicatat di log)
- [ ] Build dengan env produksi, uji `out/` di host statis, 0 request pihak ketiga (**sebagian:** host statis & 0 pihak ketiga lulus; build dengan URL produksi asli menunggu URL)

### M5: Selaras v1.1 (H6S4a–c)
- [x] H6S4a: fakta, copy, warna, halaman Download
- [x] H6S4b-A0: audit dan rencana (`docs/WEB-ANIM-PLAN.md`)
- [x] H6S4b-A1: kerangka scroll + hero (menunggu persetujuan alvin)
- [x] H6S4b-A2: perbandingan ⌘⇧X dan ⇧⌘4 (ilustrasi tangan diganti lewat H6S4b-HF)
- [x] H6S4b-A3, A4: seleksi, redaksi, latensi, HUD, Shelf + Genie, Recall, pemisah bab
- [x] H6S4b-A5, A6: editor + sandbox, privasi, harga, polish (sisa DoD di log)
- [x] H6S4b-HF: perbaikan tangan, `../RedactSnap/docs/HAND-FIX-PROMPT.md` Opsi A (dikerjakan tanpa berhenti atas izin alvin; bentuk menunggu penilaiannya)
- [ ] H6S4c: SEO selesai; sisa: Lighthouse mobile ≥ 95 (belum lulus, lihat log) dan uji bayar oleh alvin (`docs/POLAR-TEST.md`)

### Log
| Milestone | Tanggal | JS first-load `/` | Catatan |
|---|---|---|---|
| Phase 1 | 2026-12-15 | – | Scaffold + docs. Next 16.5.1, React 19.3.1, Tailwind 4.3.3, motion 15.0.2 |
| M1 | 2026-12-15 | 153,8 KB gzip | DoD lulus: CLS 0 di 375/768/1440 (Chromium headless), menu via keyboard/Esc/klik luar. Perbaikan: CSS terkompilasi membuang `backdrop-filter` standar (kaca mati di Chrome/Firefox); fitur Motion di-lazy-load. Belum diuji di Safari/Firefox. |
| M2 | 2026-12-15 | 168,2 KB gzip | DoD lulus di Chromium headless: 0 long task saat scroll 240 frame, CLS 0, state sama setelah scroll maju/mundur, toggle via keyboard & mouse, mobile/reduced-motion statis. Belum diuji di perangkat asli, Safari, Firefox. |
| M3 | 2026-12-15 | 168,3 KB gzip | DoD lulus: klaim privasi dari README app, FAQ terbuka tanpa JS, tanpa hardcode harga/trial/jumlah Mac. FAQ refund & pindah Mac sengaja tidak dibuat (belum ada kebijakan). |
| M4 | 2026-12-15 | 168,8 KB gzip, `out/` 1005 KB | Lighthouse 12 (`serve`, Chromium headless): **mobile 99 / 100 / 100 / 100** (LCP 2,2 dtk, CLS 0, TBT 40 ms), **desktop 100 / 100 / 100 / 100** (LCP 0,5 dtk). 320–1920px tanpa overflow, tanpa 404, hanya origin sendiri. **Belum tercapai:** LCP mobile < 1,8 dtk (§4); DoD "URL produksi asli" (mekanisme env sudah diuji dengan URL contoh). |
| H6S4a | 2026-12-16 | 178,2 KB gzip (cara ukur sekarang: semua skrip di `index.html` kecuali nomodule; sebelum perubahan juga 178,2), `out/` ±1,9 MB | Fakta v1.1 di `site.ts`, section Features dan Download, klaim notarized dihapus, biru `#2F6FC6`. Audit: `docs/AUDIT-H6S4a.md`. 320/375/768/1440 tanpa overflow, CLS ≤ 0,0006, 0 request pihak ketiga saat load, 0 error. **Anggaran JS (180) hampir habis sebelum H6S4b;** `out/` 1,64 MB bila dihitung per byte. |
| H6S4b-A1 | 2026-12-16 | 179,1 KB gzip (sebelum 178,2); chunk lazy demo 5,9 KB + fitur motion 17,5 KB; `out/` 1,68 MB | StoryScene (pin CSS), `useStoryMode`, `useSceneProgress`, `useSeg`, LazyScene, ChapterNav, SkipLink, PauseButton, `keyboardLayout.ts`, hero 4.0. LCP 2,6 → 0,45–0,6 dtk (H1; server lokal, CPU 4×). Long task saat scroll 0, CLS ≤ 0,0001. Filter blur dihapus dari animasi reveal. fps dengan GPU, Lighthouse, Safari, Firefox belum diukur. |
| H6S4b-A2…A6 | 2026-12-16 | 175,3 KB gzip (A1: 179,1); kode adegan lazy ±35 KB + fitur motion 17,5 KB; `out/` 1,78 MB | Semua adegan 4.1–4.11. Chromium headless, server lokal: CLS 0, tanpa overflow di 320/375/768/1024/1440/1920, 0 request pihak ketiga saat scroll penuh, 0 error, 0 id ganda, 0 jangkar rusak. Uji interaksi: 3 keycap, sandbox (copy, kotak, crop, panah, ⇧B, ⌘Z hanya saat fokus), fokus Tab selalu bercincin. LCP CPU 4× 1,4–1,9 dtk, setara build A1 di skrip yang sama (1,6–1,7; angka A1 0,45–0,6 tidak terulang malam ini, mesin sibuk). **DoD belum lulus:** long task CPU 4×: saat load umumnya 54–79 ms, saat scroll 51–84 ms (batas 50; CPU 1×: 0 saat scroll). Checkout: dialog dan iframe Polar termuat; isi halaman bayar diblokir Polar di alamat lokal, header untuk domain produksi mengizinkan. **Belum diukur:** fps dengan GPU, Lighthouse, Safari, Firefox, VoiceOver, perangkat asli. |
| H6S4b-HF | 2026-12-16 | 175,3 KB gzip (tetap); `out/` 1,79 MB | Tangan SVG berbasis rangka, tanpa dependensi baru. Diperiksa per screenshot: 10 frame animasi, 1440 dan 390 px, reduced motion 1440 px. Tombol tertekan selalu terbaca (label digambar ulang di atas tangan). Gambar berat dipasang bertahap (`Later`): layout terbesar pada trace CPU 4× 85 → 32 ms, tugas terpanjang 117 → 72 ms. **Batas 50 ms belum tercapai.** Pengukuran setelah itu tidak sah: mesin sibuk (proses lain 100% CPU), build lama ikut melambat 5×. Safari belum dicek. |
| H6S4c | 2026-12-17 | 175,3 KB gzip; `out/` 1,82 MB | SEO diperiksa di `out/`: title, description, canonical, OG/Twitter 1200×630, JSON-LD (1.1.0, 9.99 USD), sitemap, robots. 0 request pihak ketiga. Lighthouse 12 (gzip, localhost): **desktop 100 / 100 / 100 / 100** pada build akhir (1 run); **mobile Performance 56–86** (5 run, target 95 **belum tercapai**), A11y/BP/SEO 100. LCP mobile 3,4 dtk, TBT 1.131 ms (median 4 run). Mac sangat sibuk saat diukur (load 10–13), ulangi di mesin tenang. Uji A/B mobile terhadap build sebelumnya: beda tidak melebihi variasi antar-run. Transfer 408 → 296 KB karena ikon 192 px. Percobaan yang dicabut (`Suspense`, `content-visibility`): `docs/CATATAN-ALVIN.md`. |
| Checkout | 2026-12-17 | 175,8 KB gzip; `out/` 1,86 MB | `docs/CHECKOUT-PROMPT.md`: lembar order kaca, embed Polar 0.6.1 (di-pin + SRI), halaman `/thanks` (noindex). Versi lama (0.1.15) menerima tema sebagai teks, sehingga `theme` terkirim salah; sekarang benar. Diuji di Chrome headless dengan domain produksi diarahkan ke build lokal: 0 request luar sebelum Continue, overlay produksi tampil tanpa layar kosong, tutup → fokus kembali, sukses (disimulasikan) → `/thanks`, batal saat memuat bersih, cadangan hosted ±9,5 dtk, Tab terkunci, Escape, reduced motion. **Belum:** pembayaran sandbox sampai selesai (Polar menolak email contoh; butuh email asli alvin). Juga diperbaiki: halaman melebar 17 px di ponsel karena cahaya hero. |
| Diagram jangkauan | 2026-12-17 | 175,8 KB gzip (tetap); `out/` 1,85 MB | `docs/REACH-DIAGRAM-PROMPT.md` F1–F4 (tanpa berhenti setelah F1, izin alvin). Tangan dihapus; diganti deck MacBook silver (`MacBookDeck`) + segitiga putus-putus (`ReachTriangle`, `ReachDiagram`) di demo pintasan dan Recall. Angka 1 / 4,1 tetap dari `keyDistance` (⌘ ke tombol terakhir; bukan sisi terpanjang). Diuji Chrome headless: 320–1920 px tanpa overflow, CLS 0, 0 request luar, 0 error, reduced motion, Try it. Frame 17 ms di CPU 1×; CPU 4× tiga kali scroll penuh: 0, 0, dan 59 ms (batas 50). Panel ponsel lebih tinggi (stage 92em, sebelumnya 76,8). Belum: Safari, Firefox, perangkat asli. |
| Langkah instal | 2026-12-18 | 175,9 KB gzip; `out/` 1,86 MB | Atas permintaan alvin: langkah Download mengikuti yang alvin alami di macOS 26.2 (DMG diblokir lebih dulu; app mungkin diblokir lagi, belum dipastikan), plus penjelasan kenapa ada peringatan dan apa yang bisa dicek (lokal, satu request aktivasi, satu izin, `shasum`). Tanpa klaim aman/terverifikasi. |

### Input yang masih dibutuhkan dari alvin
- [x] Harga final $9.99 (2026-12-15)
- [x] Activation limit Polar: 3 Mac (2026-12-16)
- [x] `NEXT_PUBLIC_POLAR_CHECKOUT_URL` (link produksi jadi nilai bawaan di `site.ts`)
- [x] URL dan SHA-256 DMG 1.1.0: baku di `src/lib/site.ts` (2026-12-17). Rilis berikutnya: ubah keduanya + `product.version`
- [x] Domain: `redactsnap.getnimbus.cloud` untuk beberapa bulan ke depan (alvin, 2026-12-16); migrasi nanti
- [ ] Kebijakan refund dan pindah Mac (belum ada di FAQ)
- [x] Lisensi selamanya, termasuk setiap update (alvin, 2026-12-16)
