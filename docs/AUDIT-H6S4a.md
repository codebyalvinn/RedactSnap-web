# Audit klaim situs (H6S4a, 2026-12-16)

Sumber: kode app, `../RedactSnap/docs/FEATURES.md`, `../RedactSnap/CLAUDE.md`. Baris "benar" hanya dicantumkan bila dicek ke kode atau log.

| Klaim | Lokasi | Status | Perbaikan |
|---|---|---|---|
| "Notarized & Hardened Runtime", "checked by Apple" | PrivacyBento | ❌ DMG tidak notarized | Kartu "Hardened Runtime, no entitlements" yang menyebut belum notarized. Flag runtime dicek dengan `codesign -dv` pada build-dist 1.0.0; ulangi untuk 1.1.0 |
| "Nothing is kept" | PrivacyBento | ❌ ada riwayat terenkripsi | "Local history, encrypted" (AES-256-GCM, 1 jam bawaan, bisa dimatikan) |
| "It contacts Polar only when you start a payment" | Footer | ❌ skrip juga dimuat dari jsDelivr | Disebut keduanya |
| "Works offline" | CheckoutDialog | ◐ aktivasi butuh internet | "Works offline once activated" |
| "Enter License Key… from the menu bar" | FAQ, struk pembayaran | ❌ kini di flyout shelf | "menu › Enter License Key…" |
| Menu bar palsu | Hero | ◐ menu gaya lama | Ditambah Open Recall HUD; shelf sungguhan dibuat di H6S4b |
| Snap Shelf, Recall HUD, Editor | – | tidak disebut | Section Features, data dari `site.ts` |
| Cara membuka app yang belum notarized | – | tidak ada | Section Download + FAQ |
| OCR gagal | – | tidak ada | FAQ: tidak ada yang disalin, tersedia editor |
| Canonical/OG `redactsnap.app` | `site.ts` | ❌ domain tidak merespons | Bawaan = situs live |
| 5 kategori, 20 redaksi, $9.99, 3 Mac, macOS 13+, universal, izin Screen Recording saja, satu request aktivasi | semua | ✅ | – |
| "Free v1.x updates" | Pricing, CheckoutDialog | ✅ dikonfirmasi alvin 2026-12-16: selamanya, termasuk setiap update | "Every future update included" + FAQ |

## Verifikasi langkah Open Anyway (macOS 26.2, 25C56)
App uji kecil (sertifikat Apple Development yang sama, hardened runtime, atribut karantina) dibuka, lalu teksnya dibaca lewat Accessibility:
- Dialog: "“…” Not Opened" · "Apple could not verify “…” is free of malware that may harm your Mac or compromise your privacy." · tombol Move to Trash, Done.
- System Settings › Privacy & Security › Security: "“…” was blocked to protect your Mac." · tombol Open Anyway.
- App uji ad-hoc (tanpa sertifikat, seperti rilis 1.1.0 nanti): teks dan tombol sama persis (2026-12-16).
- **Tidak diuji:** menekan Open Anyway dan konfirmasi sesudahnya (butuh kata sandi alvin), DMG asli dari browser, versi macOS lain. Langkah 4 dan batas ±1 jam berasal dari panduan Apple.
