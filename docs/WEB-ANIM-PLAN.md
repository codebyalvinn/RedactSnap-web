# A0: audit dan rencana animasi (2026-12-16, commit dasar 5950cfe)

## Baseline
| Ukuran | Nilai | Catatan |
|---|---|---|
| JS first-load `/` | 178,2 KB gzip | react-dom 72 + Next 51 + motion dan kode situs ±55. Batas 180 |
| `out/` | 1,64 MB (jumlah byte; `du` 1,9 MB) | Batas 2 MB |
| LCP | 2,6 dtk (1440), 2,5 dtk (375) | Elemen LCP = token di loop demo hero, **bukan H1**; tidak berubah walau CPU 4×, jadi dipicu timer |
| Long task > 50 ms | 0 saat load, 0 saat scroll penuh (CPU 4×) | Chrome 159 headless, server lokal |
| CLS | ≤ 0,0006 | |
| Tinggi halaman | 11,5 layar (1440), 13,5 layar (375) | |
| fps | **belum diukur** | Headless tanpa GPU. Relatif: menghapus `AmbientBackground` memangkas ±25% waktu frame, `backdrop-filter` ±10% |
| Lighthouse | **belum diukur** untuk versi ini | M4: mobile 99/100/100/100 |

## Pemetaan scene → komponen
| Scene | Pakai ulang | Baru |
|---|---|---|
| 4.0 Hero | Hero, HeroMiniPreview, MenuBar, AmbientBackground | StoryScene, lapisan perspective |
| 4.1 Shortcut | Kbd | MacKeyboard, Hand, ReachLine, `keyboardLayout.ts` |
| 4.2 Capture | SelectionOverlay, MacWindow, Desktop | kilatan |
| 4.3 Redact, 4.4 waktu | DetectionScan (digabung), RedactText, `demo-data.ts` | bracket, chip, LatencyBar |
| 4.5 HUD | QuickHUD, RedactBox | cursor demo |
| 4.6 Shelf + Genie | SlackComposer, Thumbnail | SnapShelf, GenieStrips |
| 4.7 Recall | Kbd, keyboard dari 4.1 | RecallHUD |
| 4.8 Editor | `editorTools` di `site.ts`, MacWindow | EditorMock, sandbox |
| 4.9 Privasi | pipeline di PrivacyBento | NetworkMeter |
| 4.10 Harga | Pricing, BuyButton | – |

ScrollDemo 4 langkah diganti bertahap di A3–A4, dan section Features menjadi ringkasan tanpa JS.

## Fakta untuk dipakai
- **Latensi (4.4):** pakai `PERF-H6.md`, bukan "219–478 ms" dari H3S1. 1440×900 pt: median 376 ms, p90 398 ms; 400×300 pt: median 258 ms. MacBook Air M1, 4 temuan. Halaman sangat padat 1,6 dtk, jadi kalimatnya harus menyebut "a typical window", bukan "always".
- **Label alat (4.8), persis dari toolbar app:** Crop, Redact box, Privacy pen, Redact text, Copy text, Pen, Marker, Arrow, Rectangle, Highlight, Color picker. Copy text melewatkan kata tersensor tanpa placeholder.
- **Aksen:** `#2F6FC6`. `#3C85E2` di dokumen animasi hanya untuk logo dan wallpaper.

## Risiko
1. **Anggaran JS.** Sisa 1,8 KB. Semua scene di bawah hero dimuat lewat `import()` oleh LazyScene, jadi tidak masuk first-load; perlu batas terpisah untuk chunk lazy.
2. **GPU.** Cerita ±2000vh di atas tiga blob beranimasi dan kaca. Ambient dihentikan selama scene aktif; maksimal 3 kaca per layar.
3. **LCP.** Loop hero ditunda sampai interaksi atau scroll pertama, supaya H1 menjadi elemen LCP.
4. **Panjang cerita.** Link "Skip the demo" dan nav bab sejak A1.
5. **Belum teruji:** Safari, Firefox, dan perangkat asli.
