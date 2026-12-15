# Backlog web

- FAQ refund: tambah setelah kebijakan refund diputuskan.
- FAQ pindah/ganti Mac: app belum punya deaktivasi lisensi; jawab setelah alurnya ada.
- Composer Gmail di langkah 4 (opsional di M2).

## Syarat sebelum situs tayang
- App harus sudah notarized + stapled (H4S3): situs mengklaim "Notarized".
- Konfirmasi harga final, activation limit Polar (situs: 3 Mac), dan "Free v1.x updates" (belum ada di dokumen app).

## Pembayaran (2026-12-15)
- Harga final $9.99 (site.ts); pastikan produk Polar memakai harga yang sama.
- Checkout memakai embed resmi Polar (`@polar-sh/checkout@0.1` dari jsDelivr), dimuat hanya saat pengunjung menekan "Continue to payment". Ini pengecualian sadar atas aturan "tanpa runtime pihak ketiga" di CLAUDE.md, atas permintaan owner.
- Setelah domain aktif: tambahkan domain (HTTPS, tanpa skema, mis. `redactsnap.app`) di Polar → Settings → Embedding, kalau tidak iframe kosong. Wallet (Apple/Google Pay) hanya muncul di domain terverifikasi, bukan wildcard.
- Review Polar butuh situs publik tanpa gerbang/bot-protection yang memblokir `Polar/1.0 (+https://polar.sh)`, support email terverifikasi, dan deskripsi produk >= 30 karakter di dashboard.
- Belum ada halaman Terms, Privacy, dan kebijakan refund; perlu keputusan owner sebelum ditulis.
