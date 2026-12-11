# Aku Mancing

**Aku Mancing** adalah aplikasi web sederhana untuk mengelola data pengunjung tempat pemancingan. Aplikasi ini dibuat menggunakan HTML dan JavaScript ES Modules tanpa framework atau backend.

Data pengunjung disimpan pada `localStorage`, sehingga tetap tersedia meskipun halaman direfresh pada browser yang sama.

## Fitur

- Menambah data pengunjung
- Melihat daftar pengunjung
- Mengubah data pengunjung
- Menghapus data pengunjung
- Melihat total pengunjung
- Membatalkan proses edit
- Memvalidasi nama, nomor HP, paket, dan jumlah tiket
- Menampilkan status loading dan pesan hasil operasi

## Data Pengunjung

Setiap pengunjung memiliki data berikut:

| Field | Deskripsi |
|---|---|
| Nama | Nama pemancing |
| Nomor HP | Nomor telepon pemancing |
| Paket | Harian, Setengah Hari, atau VIP |
| Jumlah Tiket | Jumlah tiket dengan nilai minimal `1` |

## Teknologi

- HTML5
- JavaScript (ES Modules)
- Web Storage API (`localStorage`)
- Browser DOM API

## Cara Menjalankan

### Menggunakan VS Code Live Server

1. Buka folder proyek di Visual Studio Code.
2. Pasang ekstensi **Live Server** jika belum tersedia.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Aplikasi akan terbuka di browser.

Kemudian buka:

```text
http://localhost:5500
```

ES Modules sebaiknya dijalankan melalui server lokal, bukan dengan membuka file secara langsung.

## Struktur Proyek

```text
tempat_mancing_uhuy/
├── index.html
├── README.md
└── src/
    ├── app.js
    ├── async.js
    └── state.js
```

## Penjelasan Modul

- `index.html` berisi struktur tampilan form dan tabel pengunjung.
- `src/app.js` mengatur interaksi antarmuka, validasi form, dan proses tambah, edit, serta hapus data.
- `src/async.js` mensimulasikan operasi CRUD dengan `Promise` dan delay agar alur aplikasi menyerupai pemanggilan API.
- `src/state.js` mengelola data dan menyimpannya ke `localStorage` menggunakan key `kolamstrike_visitors`.

## Validasi

- Nama pemancing tidak boleh kosong.
- Nomor HP tidak boleh kosong dan harus terdiri dari 10 sampai 15 angka.
- Paket pemancing wajib dipilih.
- Jumlah tiket harus berupa bilangan bulat dengan nilai minimal `1`.

## Penyimpanan Data

Data disimpan pada localStorage browser dengan format:

```javascript
{
  id: 1710000000000,
  name: "Nama Pemancing",
  phone: "081234567890",
  fishingPackage: "Harian",
  ticketCount: 2
}
```

Data akan hilang atau tidak sinkron apabila:

- Penyimpanan browser dibersihkan.
- Aplikasi dibuka menggunakan browser atau perangkat yang berbeda.
- Mode privat/incognito ditutup.
