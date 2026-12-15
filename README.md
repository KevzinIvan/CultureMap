# CultureMap

CultureMap adalah situs web interaktif untuk menjelajahi budaya, bahasa, tradisi, dan karakter regional dari berbagai negara melalui tampilan globe digital.

## Fitur Utama

- Globe interaktif dengan rotasi dan kontrol zoom.
- Pemilihan benua untuk mempersempit marker negara.
- Informasi singkat tentang bahasa, sistem tulisan, kawasan, dan budaya negara.
- Gambar pratinjau untuk setiap negara.
- Halaman detail budaya Jepang.
- Navigasi antarmuka berbasis React Router.
- Tampilan responsif dengan CSS kustom.

## Negara yang Tersedia

Saat ini CultureMap menyediakan data untuk:

| Asia | Eropa | Afrika | Amerika | Oceania |
|---|---|---|---|---|
| Jepang | Prancis | Maroko | Amerika Serikat | Australia |
| Korea | | | Brasil | |
| Tiongkok | | | | |
| Indonesia | | | | |

## Teknologi

- React 19
- Vite 8
- React Router DOM 7
- React Globe GL
- React Icons
- JavaScript (ES Modules)
- CSS

## Prasyarat

Pastikan perangkat telah memiliki:

- Node.js versi 20 atau yang lebih baru
- npm

## Instalasi dan Menjalankan Project

Clone repository:

```bash
git clone https://github.com/KevzinIvan/CultureMap.git
cd CultureMap
```

Pasang dependensi:

```bash
npm install
```

Jalankan server pengembangan:

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Script yang Tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi |
| `npm run preview` | Meninjau hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |

## Rute Halaman

| Rute | Keterangan |
|---|---|
| `/` | Halaman beranda |
| `/explore` | Globe penjelajah dan pemilihan negara |
| `/country/japan` | Halaman detail budaya Jepang |

## Struktur Direktori

```text
CultureMap/
├── public/
├── src/
│   ├── assets/         # Gambar negara dan aset visual
│   ├── components/     # Komponen globe dan navigasi
│   ├── data/           # Data koordinat benua
│   ├── pages/          # Halaman Home, Explore, dan Japan
│   ├── styles/         # Stylesheet CSS
│   └── main.jsx        # Entry point aplikasi
├── index.html
├── package.json
└── vite.config.js
```

## Kontribusi

Kontribusi dapat dilakukan melalui:

1. Fork repository ini.
2. Buat branch fitur, misalnya `git checkout -b fitur/nama-fitur`.
3. Commit perubahan, misalnya `git commit -m "Menambahkan fitur baru"`.
4. Push branch ke repository fork.
5. Buat Pull Request ke repository utama.

## Lisensi

Belum ada file lisensi yang ditambahkan pada proyek ini.