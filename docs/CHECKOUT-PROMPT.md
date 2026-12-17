# Prompt Claude Code: Checkout Polar yang seirama dengan desain web RedactSnap

> Jalankan di folder web (repo alvin, bukan salinan project-files). Tempel semua isi di bawah garis ke Claude Code.
> Riset dasar (17 Des 2026, docs Polar): iframe checkout Polar **tidak bisa di-style** (warna, font, radius, CSS). Yang bisa diatur hanya `theme: "light" | "dark"`, `locale`, dan isi produk di dashboard. Jadi "seirama" dicapai dengan membungkus langkah Polar: lembar order buatan kita sebelum, dan halaman/HUD sukses buatan kita sesudah.

---

## Tugas

Ubah alur "Buy Lifetime License" di situs RedactSnap supaya pembeli merasa tetap di dalam desain situs (glass macOS, SF system font, token `accent` dari `globals.css` (brand: `#3C85E2`), radius card 20 / HUD 14), walau form kartu tetap milik Polar.

Alur target:
1. Klik "Buy Lifetime License" (hero, nav, pricing) → buka **Checkout Sheet** buatan kita (gaya sheet macOS, `glass-thick`).
2. Tombol "Continue to secure payment" di sheet → muat embed Polar (lazy) dengan `theme: "light"` → begitu `onLoaded`, tutup sheet kita sehingga overlay Polar langsung menggantikannya tanpa layar kosong.
3. Setelah bayar → redirect ke halaman `/thanks` buatan kita (gaya HUD app: "License sent · Check your email ✓").
4. Tanpa JS / embed gagal → link biasa ke hosted checkout `?theme=light` di tab yang sama.

## Langkah 0: baca dulu, jangan menebak
- Baca `CLAUDE.md`, `README.md`, `src/lib/site.ts`, `src/app/globals.css`, dan komponen Pricing/Nav/Hero yang sudah ada.
- Cari implementasi embed Polar yang sudah ada (`grep -rn "polar" src`). Situs live sudah memuat skrip Polar dari jsDelivr secara lazy. Pertahankan cara itu (pin versi, jangan `@latest`) **kecuali** saya setujui pindah ke paket npm `@polar-sh/checkout` (aturan nol dependensi baru di CLAUDE.md). Tanyakan bila ragu.
- `CLAUDE.md` aturan 6 menulis "tanpa embed". Perbarui kalimat itu menjadi pengecualian eksplisit: "Embed Polar hanya dimuat setelah user menekan Continue to secure payment; tidak ada request ke Polar/jsDelivr saat halaman dibuka."
- Harga, nama produk, poin manfaat, dan URL checkout hanya dari `site.ts` / `links.checkout`. Jangan mengarang URL.

## Langkah 1: `src/lib/polarCheckout.ts`
- `openPolarCheckout(url: string, opts: { onLoaded: () => void; onError: () => void })`.
- Muat skrip embed sekali (cache promise), versi di-pin, `async`. Timeout 8 detik → `onError`.
- Panggil `window.Polar.EmbedCheckout.create(url, { theme: "light", onLoaded })`.
- Listener `success`: biarkan redirect default (Polar mengarah ke Success URL link = `/thanks`). Listener `close`: kembalikan fokus ke tombol pemicu.
- Jangan memberi akses atau menandai pembelian dari event `success` (Polar menyarankan webhook; app memvalidasi license key sendiri).
- `onError` → `window.location.href = withTheme(url)` (hosted checkout, `?theme=light`, gabung aman dengan query yang sudah ada).

## Langkah 2: `src/components/checkout/CheckoutSheet.tsx` + `BuyButton.tsx`
- `BuyButton`: render `<a href={withTheme(links.checkout)}>` (fallback tanpa JS). Dengan JS: `preventDefault`, buka sheet. Jika `links.checkout` masih fallback `#pricing`, biarkan jadi anchor biasa (jangan buka sheet).
- Ganti semua tombol beli yang ada dengan `BuyButton`. Teks tombol tetap.
- `CheckoutSheet` pakai `<dialog>` native (`showModal`, Escape menutup, fokus terkunci otomatis), backdrop `rgb(0 0 0 / 0.25)` + blur 8px, panel `glass-thick`, `rounded-card`, lebar maks 420px, turun dari atas seperti sheet macOS (spring dari `src/lib/motion.ts`, hormati reduced motion).
- Isi sheet, dari atas:
  1. Ikon app 64px (`/brand/icon-512.png`) + "RedactSnap" + "Lifetime License".
  2. Baris order bergaya tabel macOS: "Lifetime License" … `product.price.label`; catatan kecil `ink-3`: "Taxes calculated at checkout by Polar".
  3. Checklist (ikon centang SVG inline, warna `ok`): poin manfaat yang sama dengan kartu Pricing (ambil dari satu sumber, jangan duplikasi teks).
  4. Tombol utama pill penuh `bg-accent`: "Continue to secure payment". Saat memuat: spinner kecil + "Opening secure checkout…", tombol disabled, `aria-busy`.
  5. Baris kepercayaan `text-caption ink-3`: ikon gembok + "Payments by Polar (Merchant of Record). Card details never touch our site." + "Apple Pay available" **hanya jika** saya konfirmasi domain sudah terverifikasi di Polar (lihat Catatan dashboard).
  6. Link sekunder "Cancel".
- Saat `onLoaded`: tutup sheet tanpa animasi keluar (overlay Polar sudah di atas), supaya tidak ada kilatan.

## Langkah 3: halaman `/thanks` (static export)
- `src/app/thanks/page.tsx`, layout sama dengan situs (latar `surface` + gradien accent/indigo samar seperti hero).
- Kartu HUD tengah (`glass`, `rounded-hud`): titik hijau + "License sent · Check your email ✓", lalu 3 langkah: buka email dari Polar → salin license key → RedactSnap menu bar → Activate. Tombol "Download RedactSnap" ke `links.download`, link "Back to site".
- Boleh membaca `checkout_id` dari query hanya untuk ditampilkan sebagai referensi kecil; jangan memanggil API Polar.
- `robots: noindex`.

## Langkah 4: verifikasi (DoD)
- [ ] `npm run lint && npm run typecheck && npm run build` lulus; `out/thanks/index.html` ada.
- [ ] Saat halaman dibuka, DevTools Network: nol request ke polar.sh / jsdelivr. Request baru muncul hanya setelah klik "Continue to secure payment".
- [ ] Dengan JS dimatikan, tombol beli membuka hosted checkout Polar `?theme=light`.
- [ ] Sheet: Tab/Shift-Tab terkunci, Escape menutup, fokus kembali ke tombol; reduced motion tanpa animasi.
- [ ] Uji end-to-end memakai checkout link **sandbox** (`sandbox.polar.sh`, kartu tes 4242…) di `.env.local`, lalu kembalikan ke link produksi. Jangan memakai kartu asli.
- [ ] Screenshot desktop + mobile (390px): sheet, overlay Polar, `/thanks`. Laporkan ke saya.
- [ ] Update README (bagian Menyiapkan checkout Polar) dan CLAUDE.md dengan langkah dashboard di bawah.

## Catatan dashboard Polar (dikerjakan alvin, bukan Claude Code)
1. Settings → Preferences → **Embedding**: tambahkan `redactsnap.getnimbus.cloud` (dan host preview jika dipakai). Tanpa ini overlay kosong (`frame-ancestors`).
2. Settings → **Domains**: verifikasi `getnimbus.cloud` supaya Apple Pay / Google Pay muncul di embed. Wildcard tidak cukup, daftarkan host persisnya.
3. Checkout Link → **Success URL**: `https://redactsnap.getnimbus.cloud/thanks?checkout_id={CHECKOUT_ID}`.
4. Produk: nama "RedactSnap Lifetime License", gambar produk = `redactsnap-icon-1024.png`, deskripsi pendek berbahasa Inggris. Avatar organisasi = ikon app. Ini satu-satunya branding yang tampil di dalam checkout Polar.
5. Matikan field yang tidak perlu di checkout link (mis. discount code bila tidak dipakai) agar form lebih pendek.
