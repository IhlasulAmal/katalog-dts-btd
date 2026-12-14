# DTS Katalog - BTD UGM

Portal katalog solusi digital **Digital Transformation Space (DTS Lab)** yang dikelola oleh **Biro Transformasi Digital (BTD), Universitas Gadjah Mada**.

Dibangun menggunakan **React 19 + Vite** dengan seluruh aset merek UGM dan *screenshot* aplikasi tersimpan secara lokal di `public/assets/`.

---

## Struktur Folder

```text
DTS katalog -BTD UGM/
├── docs/
│   ├── BRAND-GUIDELINES-UGM.md # Panduan implementasi brand.ugm.ac.id di proyek
│   └── referensi-ui/           # Arsip 3 opsi prototipe referensi UI
├── public/
│   └── assets/
│       ├── screenshots/       # 17 screenshot aplikasi lokal
│       └── ugm/               # Lambang UGM & virtual background resmi
├── src/
│   ├── components/            # Komponen UI (Header, Carousel, Detail, Modals, Banner)
│   ├── data/
│   │   ├── assets.js          # Indeks path seluruh aset lokal
│   │   ├── dtsCatalogData.js  # Data kategori, ikon produk, & daftar solusi
│   │   └── dtsNavData.js      # Konfigurasi mega-menu, ekosistem, & prompt asisten
│   ├── styles/
│   │   └── portal.css         # Styling & animasi CSS murni
│   ├── App.jsx
│   └── main.jsx
├── dist/                      # Hasil build siap deploy (dibuat oleh `npm run build`)
├── index.html
└── package.json
```

---

## Menjalankan & Build Proyek

Pada Windows PowerShell, gunakan `npm.cmd` jika skrip eksekusi PowerShell dibatasi:

```powershell
# 1. Install dependensi (cukup sekali)
npm.cmd install

# 2. Jalankan mode pengembangan (dev server)
npm.cmd run dev

# 3. Build paket siap produksi (output di folder dist/)
npm.cmd run build
```

---

## Panduan Update Data & Aset

1. **Menambah / Mengubah Produk:**
   - Simpan *screenshot* baru (jika ada) di `public/assets/screenshots/`.
   - Daftarkan path gambar di `src/data/assets.js` (`SCREENSHOTS`).
   - Tambahkan atau edit entri produk di `src/data/dtsCatalogData.js` (`DTS_SOLUTIONS`), lalu tambahkan ikon SVG pada `PRODUCT_ICONS` bila produk ditandai `featured: true`.
2. **Mengganti Logo atau Background UGM:**
   - Ganti berkas di `public/assets/ugm/` atau ubah path pada `src/data/assets.js` (`UGM_ASSETS`) dan `.goals-cinematic-atmosphere::before` di `src/styles/portal.css`.
   - Ikuti standar warna, tipografi, dan proporsi logo pada [Panduan Brand Guidelines UGM](docs/BRAND-GUIDELINES-UGM.md).
3. **Menyesuaikan Menu Header & Kanal BTD:**
   - Edit `src/data/dtsNavData.js` untuk menu header (`ID`/`EN`), serta `src/components/CategoryDetailView.jsx` untuk tautan footer BTD UGM.
