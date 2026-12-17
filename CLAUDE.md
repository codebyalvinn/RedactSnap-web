# CLAUDE.md: RedactSnap Web (landing + demo interaktif)

Anda adalah engineer frontend tunggal untuk situs landing RedactSnap di folder `web/`. Target: situs statis (Next.js `output: "export"`) yang terasa seperti app macOS native, dalam **4 milestone (M1–M4), satu milestone per sesi**.

Sumber kebenaran, urut prioritas:
1. File ini (aturan, token desain, DoD)
2. `web/README.md` (Active Milestone Tracker)
3. Fakta produk: `../RedactSnap/CLAUDE.md`, `../RedactSnap/README.md`, `../RedactSnap/docs/FEATURES.md`, `../RedactSnap/docs/BLUEPRINT.md`. Situs **tidak boleh** mengklaim fitur yang tidak ada di sana.

> **Next.js 16 berbeda dari data latih Anda.** Sebelum memakai API Next yang tidak ada di file ini, baca `node_modules/next/dist/docs/` (lihat `AGENTS.md`). `cacheComponents` dan `partialPrefetching` **tidak didukung** oleh static export, jadi harus tetap mati.

---

## 0. Aturan wajib (non-negotiable)

1. **Jangan sentuh proyek app.** Semua kerja di `web/`; folder `../RedactSnap` hanya dibaca.
2. **Fakta produk hanya dari `src/lib/site.ts`.** Shortcut, harga, trial, versi macOS, kategori deteksi, jumlah Mac: jangan di-hardcode di komponen. Jika fakta berubah, ubah dokumen sumber di root dulu, lalu `site.ts`.
3. **Klaim yang boleh ditulis (v1.1, amandemen 2026-12-16):** auto-blur ⌘⇧X untuk 5 kategori (email, API key/token, telepon, kartu lolos Luhn, IPv4) dengan OCR on-device Apple Vision; Quick HUD (klik untuk blur/unblur, drag-out); Snap Shelf (riwayat terenkripsi lokal) dan Recall HUD ⌥⌘X; Editor: crop, Blur/Pixelate/Solid Bar manual, pena privasi, Sensor Teks, salin teks tanpa teks tersensor, anotasi (pena, marker, panah, kotak, sorot), color picker, zoom; Open at Login (opt-in); nol telemetri, nol server, satu-satunya request jaringan = aktivasi lisensi saat Activate ditekan; hanya izin Screen Recording; Universal Binary; macOS 13+; 20 redaksi gratis; $9.99 sekali bayar via Polar. "Hardened Runtime" hanya bila `codesign -dv` pada build rilis menunjukkan flag runtime.
   **Dilarang:** "notarized", "verified by Apple", "no security warning" (DMG belum notarized; lihat `site.ts` `notarized`), pin to screen, teks label, nomor langkah, scroll capture, export ke file, shortcut kustom, deteksi wajah, OCR selain Inggris, auto-update, "AI", testimoni/angka unduhan palsu, logo pelanggan palsu.
4. **Link eksternal hanya lewat `links` di `src/lib/site.ts`** (env `NEXT_PUBLIC_POLAR_CHECKOUT_URL`, `NEXT_PUBLIC_DMG_DOWNLOAD_URL`, `NEXT_PUBLIC_SITE_URL`). Jangan mengarang URL checkout atau DMG.
5. **Nol dependensi baru** tanpa izin user. Yang diizinkan: `next`, `react`, `react-dom`, `motion`, `tailwindcss`. Ikon = SVG inline buatan sendiri (gaya SF Symbols), bukan paket ikon. Jangan memakai font SF Pro sebagai file web (lisensi Apple); pakai system font stack.
6. **Nol pihak ketiga di runtime**: tanpa analytics, tanpa Google Fonts, tanpa CDN. Pengecualian: embed Polar (skrip dari jsDelivr, versi di-pin + SRI di `src/lib/polarCheckout.ts`) hanya dimuat setelah user menekan Continue to secure payment; tidak ada request ke Polar/jsDelivr saat halaman dibuka. Situs yang menjual "zero telemetry" tidak boleh punya tracker.
7. **Copy situs dalam bahasa Inggris** (pasar global, sama dengan UI app). Dokumen kerja boleh Bahasa Indonesia.
8. **Hanya di-scope milestone aktif.** Ide di luar milestone → 1 baris di `web/BACKLOG.md`, lanjutkan kerja.

---

## 1. Perintah

```bash
npm run dev         # http://localhost:3000
npm run build       # static export → out/  (wajib hijau di akhir setiap sesi)
npm run lint        # eslint, 0 error 0 warning
npm run typecheck   # tsc --noEmit
npm start           # sajikan out/ secara statis (npx serve)
```

Gagal build → perbaiki sebelum menulis file berikutnya. Jangan menumpuk error.

---

## 2. Design tokens (sudah ada di `src/app/globals.css` `@theme`)

Pakai kelas Tailwind dari token. **Dilarang** hex/rgba/px acak di komponen, kecuali di dalam mockup layar palsu (`src/components/mockups/`) untuk meniru konten app pihak ketiga.

### 2.1 Warna (light-first, tanpa dark mode di v1)
| Token | Nilai | Pakai untuk |
|---|---|---|
| `canvas` | `#FFFFFF` | Latar halaman |
| `surface` | `#FBFBFD` | Section selang-seling |
| `surface-2` | `#F5F5F7` | Kartu bento, field, kode |
| `ink` | `#1D1D1F` | Teks utama |
| `ink-2` | `#6E6E73` | Teks sekunder |
| `ink-3` | `#86868B` | Caption, label kecil |
| `accent` / `accent-hover` | `#2F6FC6` / `#285FAB` | CTA utama, link. Sama dengan `deepBlue` di `Brand.swift`; 4,99:1 di putih (usulan U1, disetujui alvin 2026-12-16; menggantikan `#3C85E2` dari amandemen W3, yang tetap dipakai logo) |
| `redact` | `#FF3B30` | Outline kotak blur aktif (BLUEPRINT §1: merah 1,5 pt) |
| `warn` | `#FF9F0A` | State OCR gagal (outline oranye) |
| `ok` | `#34C759` | "Copied ✓" |
| `hairline` / `hairline-strong` | `rgba(0,0,0,.08)` / `.12` | Border 1px |

Kontras: teks body minimal WCAG AA (ink-2 di canvas = 5,0:1, aman; ink-3 hanya ≥ 14px semibold atau non-esensial).

### 2.2 Material kaca (utility, jangan diulang manual)
| Utility | Resep | Pakai untuk |
|---|---|---|
| `glass` | `rgba(255,255,255,.72)` + `blur(20px) saturate(180%)` + border 1px hairline + inset highlight `rgba(255,255,255,.6)` + `shadow-popover` | HUD, popover, kartu mengambang |
| `glass-thin` | `.6` + `blur(12px) saturate(160%)` + border bawah | Nav sticky, menu bar palsu |
| `glass-thick` | `rgba(246,246,248,.82)` + `blur(30px) saturate(190%)` + `shadow-window` | Jendela macOS mockup |

Aturan kaca: (a) kaca hanya bermakna di atas konten berwarna, jadi selalu ada layer latar (wallpaper gradien/konten) di belakangnya; (b) maksimal 3 elemen kaca bertumpuk dalam satu viewport (biaya GPU); (c) fallback `@supports not (backdrop-filter)` sudah ada, jangan dihapus; (d) jangan animasikan nilai `backdrop-filter`.

### 2.3 Tipografi (system stack → SF Pro di Mac)
| Kelas | Ukuran / line-height / tracking / weight | Pakai |
|---|---|---|
| `text-display` | 64px / 1.05 / -0.035em / 700 | H1 hero (desktop). Mobile: `text-headline` |
| `text-headline` | 48px / 1.08 / -0.03em / 700 | H2 section |
| `text-title` | 32px / 1.125 / -0.02em / 600 | Judul kartu besar, langkah demo |
| `text-lead` | 21px / 1.4 / -0.01em | Subheadline |
| `text-body` | 17px / 1.47 | Paragraf |
| `text-callout` | 14px / 1.43 | Tombol, label UI |
| `text-caption` | 12px / 1.33 / +0.01em | Caption, eyebrow (uppercase) |
| `font-mono` | SF Mono stack | Token palsu (API key, IP), shortcut |

Lebar teks maks `max-w-[34ch]` untuk headline, `max-w-[60ch]` untuk paragraf. Shortcut ditulis dengan komponen `<Kbd>` (keycap), bukan teks polos.

### 2.4 Radius, elevasi, spacing
- Radius: `rounded-control` 8 (tombol kecil, field) · `rounded-window` 12 (jendela macOS) · `rounded-hud` 14 (HUD/popover) · `rounded-card` 20 (bento/pricing) · `rounded-pill` (CTA).
- Shadow: `shadow-hairline` · `shadow-card` · `shadow-popover` · `shadow-window`. Jangan buat shadow baru.
- Grid 4px. Section vertikal `py-24 md:py-32`. Kontainer `mx-auto max-w-[1120px] px-6`.
- CTA utama: pill `bg-accent text-white`, tinggi 44px (target sentuh). CTA sekunder: pill `text-accent shadow-hairline`.

### 2.5 Motion physics (`src/lib/motion.ts`)
| Preset | Nilai | Pakai |
|---|---|---|
| `spring.snappy` | stiffness 400, damping 32, mass 0.8 | Toggle, tombol, state kotak blur |
| `spring.panel` | 260 / 28 / 1 | HUD masuk, menu drop-down |
| `spring.gentle` | 140 / 22 / 1 | Jendela besar, lintasan drag-out |
| `duration.hud` | 0.18s | Fade + slide 8px HUD (sama dengan BLUEPRINT) |
| `scrollSpring` | 120 / 30 | Haluskan `scrollYProgress` lewat `useSpring` |

Aturan: animasi masuk hanya `opacity` + `transform`; tidak ada bounce berlebihan (damping ≥ 22); `MotionConfig reducedMotion="user"` sudah ada di layout. Pada `prefers-reduced-motion`, demo scroll menampilkan 4 langkah sebagai kartu statis berurutan.

---

## 3. Arsitektur komponen

```
src/
├── app/
│   ├── layout.tsx            # metadata, MotionConfig, font stack (server)
│   ├── page.tsx              # komposisi section saja, tanpa logika (server)
│   └── globals.css           # @theme tokens + utility glass
├── lib/
│   ├── site.ts               # fakta produk + links dari env (SATU-SATUNYA sumber)
│   ├── motion.ts             # preset spring/easing/durasi
│   └── demo-data.ts          # (M2) token sensitif palsu + koordinat kotak
├── components/
│   ├── ui/                   # primitif: Button, Kbd, GlassPanel, SFIcon, Section, Eyebrow
│   ├── mockups/              # replika DOM macOS: MenuBar, MacWindow, Desktop, SelectionOverlay,
│   │                         #   RedactBox, QuickHUD, SlackComposer, GmailComposer, Cursor
│   └── sections/             # Nav, Hero, ScrollDemo (+ steps/), PrivacyBento, Pricing, FAQ, Footer
```

Aturan:
- **Server Component default.** `"use client"` hanya di komponen yang memakai state, event, atau hook Motion; dorong batas client sedalam mungkin (mis. `Hero` server, `HeroMiniPreview` client).
- `page.tsx` hanya merangkai section. Section tidak saling import.
- Mockup = komponen murni yang dikendalikan props (`progress: MotionValue<number>` atau `state`), tanpa membaca scroll sendiri. `ScrollDemo` yang memiliki `useScroll`.
- Satu komponen per file, nama file = nama komponen (PascalCase).
- Data demo (API key palsu, email, nomor telepon, kartu `4111 1111 1111 1111`, IP) di `lib/demo-data.ts`, jelas palsu (domain `example.com`, prefix `sk_test_`, nomor telepon `555`). Jangan pernah memakai pola token asli yang valid.
- Kotak blur di mockup = elemen dengan `backdrop-filter: blur()` statis di atas teks (atau teks dengan `filter: blur()`), toggle lewat opacity layer, bukan animasi radius blur.
- Aksesibilitas: setiap elemen interaktif bisa di-fokus keyboard; kotak HUD = `<button aria-pressed>`; mockup dekoratif diberi `aria-hidden` dan ringkasan teks `sr-only`.

### 3.1 Pola scroll showcase (M2)
- Kontainer luar `relative h-[400vh]` (1 viewport per langkah), anak `sticky top-0 h-screen`.
- `const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })` → `useSpring(scrollYProgress, scrollSpring)`.
- Langkah aktif = `useTransform` ke indeks 0–3; nilai kontinu dipetakan per langkah dengan `useTransform(p, [a, b], [0, 1])`. Ambang langkah: 0–0.25, 0.25–0.5, 0.5–0.75, 0.75–1.
- Nilai Motion langsung ke `style` (tanpa `useState` per frame). `useMotionValueEvent` hanya untuk mengubah indeks langkah diskret (≤ 4 render).
- Langkah 3 (HUD) berstatus interaktif: klik kotak = state React lokal, tidak bergantung scroll.
- Mobile (< 768px): tidak sticky; 4 langkah ditumpuk, masing-masing dianimasikan dengan `whileInView`.

---

## 4. Aturan performa

- **60 fps**: hanya animasikan `transform` dan `opacity`. Dilarang animasi `width/height/top/left/filter/backdrop-filter/box-shadow`. Elemen yang bergerak terus diberi `will-change: transform` hanya selama aktif.
- **Zero layout shift (CLS = 0)**: semua mockup punya ukuran tetap (`aspect-ratio` atau tinggi eksplisit); tanpa font web; gambar (jika ada) punya `width/height`.
- Tanpa `useState` yang berubah tiap frame scroll. Tanpa listener `scroll` manual; pakai `useScroll`.
- Anggaran: JS first-load halaman `/` ≤ 180 KB gzip, ditambah chunk lazy scene cerita ≤ 60 KB gzip (alvin, 2026-12-16); tanpa gambar raster > 200 KB; total `out/` ≤ 2 MB. Cek ukuran dari output `npm run build`.
- Lighthouse (mobile, M4): Performance ≥ 95, Accessibility = 100, Best Practices = 100, SEO = 100. LCP < 1,8 dtk, CLS = 0, TBT < 100 ms.
- Elemen kaca dan blur berat dimatikan (`display:none` atau varian statis) di luar viewport.

---

## 5. Milestone & Definition of Done

DoD kumulatif untuk setiap milestone: `npm run build` + `lint` + `typecheck` hijau (0 error, 0 warning baru); tidak ada hex/px liar di luar `mockups/`; tidak ada klaim di luar §0.3; tampil benar di 375px, 768px, 1440px; navigasi keyboard berjalan; tracker di `web/README.md` dicentang.

### M1: Setup, design system, Nav & Hero
**Kerjakan:** hapus `ScaffoldCheck`; `ui/` (Button, Kbd, GlassPanel, SFIcon `eye.slash.fill` + ikon dasar, Section, Eyebrow); `mockups/MenuBar` (menu bar macOS dengan ikon RedactSnap, jam, dan drop-down menu BLUEPRINT §3 yang bisa dibuka); `sections/Nav` (glass-thin sticky, CTA kecil); `sections/Hero` (eyebrow, H1, subheadline, CTA utama "Download Free Trial · macOS 13+", CTA sekunder "Buy Lifetime License", mini-preview interaktif: hover/klik memperlihatkan satu kotak blur toggle); wallpaper gradien ambient untuk kaca.
**DoD:**
- [ ] Hero lengkap di atas lipatan pada 1440×900 dan 375×812.
- [ ] Menu bar palsu: klik ikon membuka menu (Redact Area ⌘⇧X, Trial: 20 of 20 left, Enter License Key…, About, Quit); Esc/klik luar menutup.
- [ ] CTA memakai `links.download` / `links.checkout`; tanpa env, fallback ke anchor `#download` / `#pricing`.
- [ ] Tidak ada CLS saat load (cek DevTools Performance).

### M2: Demo scroll 4 langkah (VS Code style)
**Kerjakan:** `lib/demo-data.ts`; mockup `Desktop`, `MacWindow` (konten: dashboard/terminal berisi email, `sk_test_…`, nomor telepon, kartu, IP), `SelectionOverlay` (dim 25%, crosshair, label W×H), `RedactBox`, `QuickHUD` (header "N redacted · Copied ✓", tombol [×], footer hint), `SlackComposer`; `sections/ScrollDemo` + panel teks langkah di samping (desktop) / bawah (mobile).
- Langkah 1: tekan `⌘⇧X` (keycap menyala) → overlay dim + crosshair menyeret area.
- Langkah 2: kotak blur muncul satu per satu di token sensitif ("On-device Vision OCR").
- Langkah 3: HUD mengambang di pojok kanan bawah; user **benar-benar bisa klik** kotak untuk unblur/blur, header berkedip "Copied ✓", penghitung N berubah.
- Langkah 4: kartu gambar terbang (lintasan `spring.gentle`) ke composer Slack, mendarat sebagai lampiran.
**DoD:**
- [ ] Scroll maju/mundur mulus, tanpa lompatan; posisi tiap langkah deterministik dari scroll.
- [ ] Performance panel: tidak ada long task > 50 ms saat scroll; tidak ada layout/paint ulang besar per frame.
- [ ] HUD sandbox: semua kotak bisa di-toggle via mouse dan keyboard (`aria-pressed` benar).
- [ ] Reduced motion & mobile: 4 langkah tampil statis berurutan, tetap bisa dipahami.

### M3: Privacy bento, Pricing Polar, FAQ & Footer
**Kerjakan:** `sections/PrivacyBento` (diagram pipeline lokal `⌘⇧X → ScreenCaptureKit → Vision OCR → Regex+Luhn → CoreImage blur → Clipboard`, kartu "0 network requests during capture", "No account · No analytics", "Notarized & Hardened Runtime", "Only Screen Recording permission", "Verify with LuLu / nettop"); `sections/Pricing` (satu kartu Lifetime: harga dari `site.ts`, 20 free redactions, one-time, up to 3 Macs, free v1.x updates, tombol ke `links.checkout`, catatan "Payments by Polar (Merchant of Record)"); `sections/FAQ` (`<details>` native, animasi tinggi via grid-rows trick, bukan JS); `sections/Footer` (anchor `#download`, privacy statement, © 2026).
**DoD:**
- [ ] Setiap klaim privasi bisa ditelusuri ke kalimat di `../RedactSnap/README.md` §Arsitektur privasi.
- [ ] FAQ bisa dibuka tanpa JS (progressive enhancement).
- [ ] Harga, jumlah Mac, trial dibaca dari `site.ts` (grep: tidak ada `$12`/`20 free` hardcode di komponen).

### M4: Responsif, SEO/OG, Lighthouse, verifikasi produksi
**Kerjakan:** audit 320–1920px; `metadata` lengkap (title, description, canonical, OpenGraph, Twitter card); `app/opengraph-image.tsx` (statis, 1200×630) atau PNG di `public/`; `app/sitemap.ts` + `app/robots.ts` (`dynamic = "force-static"`); `app/icon.svg`; JSON-LD `SoftwareApplication` (harga, OS); audit Lighthouse mobile + desktop.
**DoD:**
- [ ] Lighthouse mobile: Perf ≥ 95, A11y 100, BP 100, SEO 100 (lampirkan angka di README).
- [ ] `out/` bisa disajikan dari host statis mana pun (`npm start`), semua link anchor dan aset jalan, tanpa 404 di console.
- [ ] Build dengan env produksi asli: tombol mengarah ke URL Polar & DMG yang benar.
- [ ] Tidak ada request jaringan pihak ketiga (DevTools Network: hanya origin sendiri).

### M5: Selaras v1.1 (Hari 6, H6S4a–c; prompt di `../RedactSnap/docs/NEXT-PROMPT.md` Fase 4)
Pertahankan UI dan integrasi Polar yang sudah ada; perbaiki, jangan membangun ulang.
- **H6S4a Fakta & copy:** `site.ts` (versi 1.1.0, fitur, pintasan ⌘⇧X/⌥⌘X/E, alat editor, `notarized: false`); audit klaim per section; warna/logo; halaman Download jujur (langkah Open Anyway yang diverifikasi, versi macOS yang diuji, SHA-256 opsional lewat `NEXT_PUBLIC_DMG_SHA256`); FAQ. DoD: grep klaim terlarang bersih, build/lint/typecheck hijau.
- **H6S4b Demo v1.1:** 6 langkah (seleksi → auto-blur → Quick HUD interaktif → Snap Shelf + Genie → Recall → Editor sandbox); hanya transform/opacity; fallback mobile/reduced-motion. DoD: tanpa long task > 50 ms, keyboard + `aria-pressed`, 375/768/1440, CLS 0.
- **H6S4c Polar & kualitas:** alur sandbox end-to-end (checkout → key → aktivasi app sandbox → limit), checklist uji produksi untuk alvin (tanpa pembelian nyata oleh agen); SEO/OG/JSON-LD (`softwareVersion` 1.1.0, harga 9.99 USD); Lighthouse mobile Perf ≥ 95, A11y/BP/SEO 100; 0 request pihak ketiga; tanpa deploy.
Commit: `H6S4a:` / `H6S4b:` / `H6S4c:`.

---

## 6. Protokol eksekusi otonom (1 milestone per sesi)

1. **Awal sesi:** baca file ini + tracker di `web/README.md`. Ambil milestone teratas yang belum dicentang. Tulis rencana ≤ 6 butir di chat. Jangan mulai milestone berikutnya.
2. **Cek fakta:** jika milestone menyentuh klaim produk, buka dokumen sumber di root dan bandingkan dengan `site.ts`.
3. **Kerja inkremental:** satu komponen → `npm run build` → lanjut. Jalankan `lint` + `typecheck` sebelum menulis section berikutnya.
4. **Verifikasi visual:** jalankan `npm run dev` dan periksa 375/768/1440px (jika ada browser tool, ambil screenshot; jika tidak, tulis bahwa cek visual belum dilakukan).
5. **Akhir sesi:** penuhi semua DoD, centang tracker di README, isi kolom log (tanggal, ukuran JS first-load, catatan), lalu `git commit -m "web M<n>: <ringkasan>"`. DoD yang gagal → tulis alasan di log, **jangan** lanjut diam-diam.
6. **Berhenti dan tanya** jika: fakta produk bertentangan antardokumen, perlu dependensi baru, perlu URL/ID asli (Polar checkout, DMG, domain), atau DoD tidak tercapai setelah 2 percobaan.

---

## 7. Celah & asumsi yang diketahui (jangan menebak)
- AppIcon final (lines4) sudah ada di app dan di `public/brand/`. Jangan lagi memakai glyph `eye.slash.fill` sebagai logo.
- Harga final $9.99 (alvin, 2026-12-15). Checkout Polar produksi ada di `site.ts`.
- URL DMG belum ada; fallback anchor aktif sampai env diisi.
- DMG belum notarized (tidak ada Developer ID). Halaman Download wajib menjelaskan Open Anyway; tidak boleh ada klaim notarized sampai `spctl` menghasilkan `source=Notarized Developer ID`.
- Situs live saat ini: https://redactsnap.getnimbus.cloud/ (cek `NEXT_PUBLIC_SITE_URL` sama dengan domain yang dipakai alvin).
- Jumlah Mac per lisensi = 3, dikonfirmasi alvin 2026-12-16, sama dengan activation limit di Polar.
