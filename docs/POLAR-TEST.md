# Uji Polar (H6S4c)

Langkah di bawah butuh tangan alvin: membayar, membuka email, memasukkan key. Agen tidak membeli apa pun.
Sudah diuji otomatis (2026-12-16): klik Buy membuka dialog, "Continue to secure payment" memuat iframe Polar; header Polar mengizinkan iframe untuk `redactsnap.getnimbus.cloud` dan menolaknya untuk alamat lokal. Kode 403/404/422 dipetakan di app (`PolarLicenseProvider.swift`).

## A. Sandbox (tanpa uang)
App build Debug sudah memakai `sandbox-api.polar.sh`. Di instance yang sudah berlisensi, aktivasi tidak diminta lagi: pakai akun Mac lain atau minta agen menyiapkan instance uji.
1. Buka link checkout sandbox di `Licensing/LicenseConfiguration.swift`, bayar dengan kartu uji dari dokumentasi Polar sandbox.
2. Catat key dari halaman sukses atau email. Jangan menaruhnya di repo.
3. App Debug → menu → Enter License Key… → Activate. Harapan: "Licensed ✓", bertahan setelah restart.
4. Ulangi di atas batas (3 Mac). Harapan: "This key can’t be activated. It may be revoked or already in use on the maximum number of Macs."
5. Key asal-asalan. Harapan: "That license key wasn’t recognized…". Wi-Fi mati. Harapan: "Check your connection and try again."

Catatan sandbox (2026-12-17): produknya $10 per seat, berbeda dari produksi ($9.99); embed tidak diizinkan, jadi selalu lewat hosted checkout; email contoh ditolak.

## B. Produksi (satu pembelian nyata, lalu refund)
1. https://redactsnap.getnimbus.cloud → Buy → Continue to secure payment. Halaman Polar tampil di atas situs, harga $9.99.
2. Bayar. Dengan Success URL terpasang, pembeli tiba di `/thanks` dan key datang lewat email. Pastikan email itu benar-benar berisi key.
3. App build Release → Activate. Harapan: "Licensed ✓", juga setelah restart.
4. Polar dashboard: satu order, satu aktivasi, batas 3.
5. Refund dari dashboard, lalu cek apakah key ikut dicabut. Catat hasilnya; FAQ belum memuat kebijakan refund.
