# Panduan Implementasi Brand Guidelines UGM (`brand.ugm.ac.id`)

Dokumen ini menjadi acuan resmi pengembangan dan pemeliharaan **DTS Katalog – BTD UGM** agar seluruh elemen visual, tipografi, warna, dan aset merek tetap selaras dengan **Pedoman Identitas Visual Universitas Gadjah Mada (`brand.ugm.ac.id`)**.

---

## 1. Identitas Visual & Penggunaan Logo

### Aset Logo Resmi
Seluruh aset visual merek UGM tersimpan secara lokal di `public/assets/ugm/` dan diindeks di `src/data/assets.js` (`UGM_ASSETS`):

| Token (`UGM_ASSETS`) | Berkas | Kegunaan |
| :--- | :--- | :--- |
| `lambangPutih` | `/assets/ugm/lambang-ugm-putih.png` | Lambang UGM monokrom putih untuk latar gelap (*header* portal) |
| `signatureHorizontal` | `/assets/ugm/logo-ugm-horizontal.png` | Arsip logo signature horizontal resmi UGM |
| `heroBg` | `/assets/ugm/vb-2023-3.jpg` | Foto arsitektur Balairung UGM untuk latar belakang utama (*hero*) |
| `cardBg1`, `cardBg3`, `cardBg5`, `cardBg6` | `/assets/ugm/ugm-bg-*.jpg` | Aset latar pendukung tema UGM |

### Aturan *Lockup* Header (`src/components/PortalHeader.jsx` & `src/styles/portal.css`)
- **Struktur**: Lambang UGM putih (`lambang-ugm-putih.png`) di kiri berpasangan dengan tulisan unit **`BIRO TRANSFORMASI DIGITAL`**, serta pengalih bahasa **`ID | EN`** di kanan (tanpa menu tambahan yang menumpuk).
- **Proporsi Ukuran**:
  - **Desktop**: Tinggi lambang `32px`, teks `13.5px` (`font-weight: 400`, `letter-spacing: 0.05em`, `text-transform: uppercase`).
  - **Mobile (`<= 640px`)**: Tinggi lambang `26px`, teks `11px` (`letter-spacing: 0.04em`).
- **Larangan (*Don'ts*)**:
  - Jangan meregangkan (*stretch*), memutar, atau memotong bagian lambang UGM.
  - Jangan mengganti warna lambang menjadi warna selain putih/monokrom pada latar biru gelap (`#003b5e` – `#020a14`).
  - Jangan menambahkan efek bayangan berlebihan atau dekorasi pelangi (seperti garis/lencana warna-warni non-UGM) di dekat logo.

---

## 2. Sistem Warna Resmi UGM

### Palet Utama & Turunan
Mengacu pada palet resmi UGM (**Biru UGM** `#004A74` / *PANTONE P117-16C* dan **Kuning/Emas UGM** `#FDCC0A` / *PANTONE P7-8C*), proyek ini menggunakan palet yang dikalibrasi untuk keterbacaan teks putih di antarmuka gelap (*dark institutional UI*):

| Peran Warna | Kode Hex | Penggunaan di Proyek |
| :--- | :--- | :--- |
| **Biru Utama UGM** | `#004A74` | Warna primer kartu carousel, tombol aktif (`Carousel` / `Semua Solusi`), hover panah navigasi |
| **Biru Latar UGM** | `#003b5e` → `#041a2e` → `#020a14` | Gradasi latar belakang utama `.goals-cinematic-atmosphere` di balik foto Balairung |
| **Kaca Biru Tua UGM** | `rgba(0, 42, 71, 0.58)` | Latar pil breadcrumb (`BTD UGM / DTS Katalog`) & kapsul toggle bawah |
| **Teal Akademik UGM** | `#0D6B75` | Warna pendamping seimbang pada rotasi kartu carousel |
| **Emas UGM (Gelap)** | `#9E7708` | Turunan Kuning UGM yang digelapkan agar teks putih `#FFFFFF` di atas kartu tetap memenuhi standar kontras |
| **Kuning/Emas Aksen UGM** | `#FDCC0A` | Warna aksen border/fokus halus saat hover (hindari sebagai latar teks putih karena kontras rendah) |

### Keseimbangan Warna Carousel (`src/components/CatalogCarousel.jsx`)
- Carousel kipas 3D menggunakan `UGM_CAROUSEL_PALETTE = ['#004A74', '#0D6B75', '#9E7708']` yang diputar merata **1 : 1 : 1** di seluruh 19 kartu unggulan.
- Kartu terakhir (`#19 IT Tools`) dipetakan ke `#0D6B75` agar tidak bertabrakan warna dengan kartu pertama (`#1 DSH Analytics`, `#004A74`) maupun kartu `#18` (`#9E7708`) saat berputar penuh.
- Latar belakang utama tetap terkunci pada gradasi biru UGM (hanya menyerap `12%–14%` pendaran warna kartu aktif) supaya latar Balairung tidak berubah keruh kecokelatan saat kartu `#9E7708` aktif.

### Palet 9 Kategori (`src/data/dtsCatalogData.js`)
Seluruh 9 kategori `DTS_CATEGORIES` menggunakan variasi biru, navy, teal akademik, dan emas UGM (menggantikan warna pelangi SDG sebelumnya):
- ID 1: `#004A74` · ID 2: `#073C64` · ID 3: `#0A6B8F` · ID 4: `#005F99` · ID 5: `#0D5C63`
- ID 6: `#1B3B5F` · ID 7: `#134E6F` · ID 8: `#0E6E78` · ID 9: `#9E7708`

---

## 3. Tipografi (`index.html` & `src/styles/portal.css`)

| Peran | Font Family | Token CSS | Keterangan |
| :--- | :--- | :--- | :--- |
| **Identitas Unit Header** | `Cinzel` | *khusus `.portal-brand-name`* | Serif kapital bergaya *inscriptional* yang menyelaraskan tulisan `BIRO TRANSFORMASI DIGITAL` dengan tipografi signature UGM |
| **UI, Judul, & Body** | `Open Sans`, `PT Sans`, `sans-serif` | `--ui-font-sans` | Font utama antarmuka, heading `<h1>` (`36px` desktop / `28px` mobile), deskripsi (`14px`), kontrol (`13px`), dan label (`12px`) |
| **Serif Editorial** | `Source Serif 4` | `--ui-font-serif` | Tersedia sebagai fallback serif editorial |

Semua font dimuat dari Google Fonts di `index.html` (`Cinzel:wght@400;500;600`, `Open Sans:wght@400;500;600;700`, `PT Sans:wght@400;700`, `Source Serif 4`).

---

## 4. Latar Belakang Arsitektur & Fotografi

- Latar belakang hero menggunakan foto resmi Balairung UGM (`/assets/ugm/vb-2023-3.jpg`) pada `.goals-cinematic-atmosphere::before` dengan `mix-blend-mode: luminosity`, `opacity: 0.24`, dan *mask* gradasi vertikal agar tetap menyatu dengan warna biru UGM serta tidak mengganggu keterbacaan teks putih.
- *Screenshot* aplikasi lokal di `public/assets/screenshots/` wajib tetap memakai gambar nyata aplikasi BTD UGM (tanpa *placeholder* generik).

---

## 5. Daftar Periksa Kepatuhan Saat Update Proyek

Sebelum melakukan *commit* atau menambah solusi baru, pastikan:
1. **Aset baru** (gambar/ikon) disimpan lokal di `public/assets/` dan didaftarkan di `src/data/assets.js`.
2. **Kategori atau solusi baru** tidak memperkenalkan warna neon/acak di luar keluarga **Biru UGM (`#004A74`)**, **Teal Akademik (`#0D6B75`)**, dan **Emas UGM (`#9E7708` / `#FDCC0A`)**.
3. **Kontras teks** pada kartu dan tombol minimal tetap terbaca jelas (teks putih hanya di atas permukaan biru tua, teal gelap, atau emas gelap `#9E7708`).
4. **Header** tetap mempertahankan lambang UGM yang tidak terdistorsi dan penulisan unit yang konsisten (`BIRO TRANSFORMASI DIGITAL`).
5. Jalankan `npm.cmd run build` untuk memastikan tidak ada error kompilasi maupun referensi aset yang rusak.
