# Brankas - Pencatatan Keuangan Pribadi

Aplikasi web untuk mencatat dan mengelola pemasukan serta pengeluaran pribadi dengan dashboard interaktif dan laporan visual. Semua data tersimpan aman di perangkat Anda (localStorage).

## Fitur

- **CRUD Transaksi** - Tambah, edit, hapus transaksi dengan mudah
- **Dashboard** - Ringkasan saldo, chart arus kas 6 bulan, distribusi pengeluaran per kategori
- **Kategorisasi Otomatis** - Kategori income & expense sudah tersedia (Gaji, Freelance, Makanan, Transportasi, dll)
- **Search & Filter** - Cari transaksi berdasarkan nama, nominal, atau kategori; filter by tipe transaksi
- **Responsive Design** - Bekerja sempurna di desktop, tablet, dan mobile

## Tech Stack

- **React 18** + TypeScript
- **Tailwind CSS** - Styling modern dan minimal
- **Recharts** - Chart interaktif (bar, pie)
- **Lucide Icons** - Icon clean dan konsisten
- **Vite** - Build tool cepat
- **localStorage** - Persistent storage (no backend needed)

## Cara Setup

### Lokal Development

```bash
# Clone repo
git clone https://github.com/YOUR_USERNAME/brankas-keuangan.git
cd brankas-keuangan

# Install dependencies
npm install

# Jalankan dev server
npm run dev
```

Buka browser ke `http://localhost:5173`

### Build Production

```bash
npm run build
npm run preview
```

## Struktur Project

```
src/
  ├── App.tsx              # Main shell + navigation
  ├── index.css            # Tailwind + custom styles
  ├── main.tsx             # React entry point
  ├── types.ts             # TypeScript interfaces + kategori
  ├── store.ts             # useTransactions hook (localStorage)
  ├── utils.ts             # formatRupiah, formatDate
  └── components/
      ├── Dashboard.tsx    # Summary cards, bar chart, pie chart
      ├── TransactionList.tsx  # List, search, filter
      └── TransactionModal.tsx  # Form tambah/edit transaksi
```

## Cara Pakai Aplikasi

### Tambah Transaksi
1. Klik tombol **"Tambah"** (header)
2. Pilih **Pemasukan** atau **Pengeluaran**
3. Isi nominal, kategori, tanggal, catatan (opsional)
4. Klik **"Tambah Transaksi"**

### Dashboard
- **Tab Dashboard** → ringkasan total saldo, pemasukan, pengeluaran
- **Chart arus kas** → perbandingan income vs expense 6 bulan terakhir
- **Pie chart** → proporsi pengeluaran per kategori

### Edit/Hapus Transaksi
- Di tab **Transaksi**, klik **ikon pensil** untuk edit
- Klik **ikon trash** untuk hapus (konfirmasi 2-klik untuk keamanan)

### Filter & Search
- **Cari** → ketik nominal, kategori, atau catatan
- **Filter tipe** → Semua, Pemasukan, Pengeluaran
- **Filter kategori** → Semua atau kategori spesifik

## Detail Teknis

- **Data persisten** - Semua transaksi disimpan di `localStorage` browser (automatic, no sync required)
- **Client-side only** - Tidak ada backend, 100% berjalan di browser
- **Responsive** - Layout otomatis menyesuaikan mobile, tablet, desktop
- **Typography** - Font Outfit dari Google Fonts untuk tampilan premium
- **Color** - Navy header (`#0f2027`), amber accent (`#f59e0b`), warm off-white background (`#f7f6f3`)
- **Charts** - Bar chart untuk arus kas bulanan, donut chart untuk distribusi kategori

## Kategori Default

**Pemasukan:** Gaji, Freelance, Investasi, Bonus, Lainnya

**Pengeluaran:** Makanan, Transportasi, Belanja, Kesehatan, Hiburan, Tagihan, Pendidikan, Lainnya

## Lisensi

Untuk keperluan akademik - UAS Praktikum Pemrograman Web. © 2026

---

**Kelompok 4**
- Fadhal Hidayat
- Hidayat Setya Indrayana
