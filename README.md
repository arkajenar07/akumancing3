# KolamStrike

Aplikasi sederhana untuk mengelola data pengunjung tempat pemancingan menggunakan HTML dan Vanilla JavaScript ES Modules.

## Data yang dikelola

- Nama pemancing
- Nomor HP
- Paket memancing
- Jumlah tiket

## Fitur

- Create: menambahkan data pengunjung
- Read: menampilkan daftar pengunjung
- Update: mengubah data pengunjung
- Delete: menghapus data pengunjung
- Validasi sederhana menggunakan if/else
- Penyimpanan menggunakan localStorage agar data tetap ada setelah halaman di-refresh

## Cara menjalankan

1. Buka folder proyek di Visual Studio Code.
2. Jalankan `index.html` menggunakan ekstensi Live Server.
3. Data akan tersimpan di localStorage browser yang digunakan.

## Struktur folder

```text
TPM_BE_MiniProject1_KolamStrike/
├── index.html
├── README.md
└── src/
    ├── state.js
    └── app.js
```

## Catatan

Proyek ini belum menggunakan Node.js, Express.js, database, atau CSS. Data disimpan secara lokal di browser melalui localStorage. Jika data browser dihapus atau aplikasi dibuka di browser/perangkat lain, data tidak otomatis tersedia di sana.
