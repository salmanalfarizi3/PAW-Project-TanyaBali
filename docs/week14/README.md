# WEEK 14 — Integrasi Telegram Bot pada Aplikasi TanyaBali

## 1. Deskripsi

Pada Week 14 dilakukan pengembangan dan integrasi Telegram Bot dengan aplikasi TanyaBali. Integrasi ini bertujuan membantu admin memantau aktivitas aplikasi melalui Telegram.

Telegram Bot digunakan untuk memberikan notifikasi otomatis ketika terjadi aktivitas tertentu pada aplikasi serta menampilkan statistik data yang tersimpan di database PostgreSQL.

Dengan adanya integrasi ini, admin dapat mengetahui aktivitas pengguna dan pengelolaan data tanpa harus selalu membuka dashboard website TanyaBali.

## 2. Tujuan

1. Mengintegrasikan Telegram Bot dengan aplikasi TanyaBali.
2. Memberikan notifikasi otomatis kepada admin.
3. Menampilkan statistik aplikasi melalui Telegram.
4. Mengimplementasikan komunikasi menggunakan Telegram Bot API.
5. Menerapkan metode Long Polling untuk menerima perintah dari Telegram.
6. Membantu admin memantau aktivitas aplikasi secara langsung.

## 3. Teknologi yang Digunakan

Teknologi yang digunakan dalam implementasi integrasi Telegram Bot adalah:

- **Node.js** — Menjalankan aplikasi dan proses Telegram Bot.
- **Express.js** — Framework backend aplikasi TanyaBali.
- **JavaScript** — Bahasa pemrograman untuk implementasi bot.
- **PostgreSQL** — Database untuk menyimpan data aplikasi.
- **Telegram Bot API** — Menghubungkan aplikasi dengan Telegram.
- **Long Polling** — Menerima pesan dan perintah dari Telegram.
- **dotenv** — Mengelola konfigurasi dan token bot melalui file lingkungan.

## 4. Pembuatan dan Konfigurasi Telegram Bot

Telegram Bot dibuat melalui akun resmi BotFather di aplikasi Telegram.

Tahapan konfigurasi:

1. Membuka Telegram.
2. Mencari akun BotFather.
3. Membuat bot menggunakan perintah `/newbot`.
4. Menentukan nama dan username bot.
5. Mendapatkan token Telegram Bot API.
6. Mendapatkan Chat ID admin.
7. Menyimpan konfigurasi pada file `.env`.

Contoh konfigurasi:

```env
TELEGRAM_BOT_TOKEN=isi_token_bot
TELEGRAM_CHAT_ID=isi_chat_id_admin
```

**Catatan:** Token bot dan informasi konfigurasi rahasia tidak boleh dibagikan atau diunggah ke GitHub.

## 5. Implementasi Fitur Telegram Bot

### A. Perintah `/start`

Perintah `/start` digunakan untuk memulai Telegram Bot.

Ketika admin mengirimkan perintah tersebut, bot akan memberikan pesan sambutan dan informasi mengenai perintah yang tersedia.

Perintah yang tersedia:
- `/start` — Memulai bot.
- `/stats` — Melihat statistik aplikasi.

### B. Perintah `/stats`

Perintah `/stats` digunakan untuk menampilkan statistik aplikasi TanyaBali yang diambil langsung dari database PostgreSQL.

Informasi statistik meliputi:
- Total pengguna.
- Total produk.
- Total data wisata.
- Total data kuliner.

### C. Notifikasi Registrasi Pengguna

Telegram Bot mengirimkan notifikasi otomatis ketika pengguna baru berhasil melakukan registrasi.

Informasi yang dikirimkan meliputi:
- Nama pengguna.
- Email pengguna.
- Status registrasi.

### D. Notifikasi Pengelolaan Data Wisata

Telegram Bot memberikan notifikasi kepada admin ketika terjadi aktivitas pengelolaan data wisata.

Aktivitas yang didukung:
- Menambahkan data wisata.
- Memperbarui data wisata.
- Menghapus data wisata.

Informasi notifikasi meliputi:
- Nama wisata.
- Kategori.
- Admin yang melakukan aktivitas.
- Status proses.

### E. Notifikasi Pengelolaan Data Kuliner

Telegram Bot juga memberikan notifikasi ketika admin melakukan pengelolaan data kuliner.

Aktivitas yang didukung:
- Menambahkan data kuliner.
- Memperbarui data kuliner.
- Menghapus data kuliner.

Informasi notifikasi meliputi:
- Nama kuliner.
- Kategori.
- Admin yang melakukan aktivitas.
- Status proses.

### F. Notifikasi Pengetahuan Chatbot

Fitur notifikasi untuk aktivitas pengelolaan pengetahuan chatbot telah disiapkan pada controller admin.

Aktivitas yang direncanakan:
- Menambahkan pengetahuan chatbot.
- Memperbarui pengetahuan chatbot.
- Menghapus pengetahuan chatbot.

Namun, berdasarkan hasil pengujian, notifikasi untuk pengelolaan pengetahuan chatbot belum berhasil dikirimkan ke Telegram. Oleh karena itu, fitur ini masih memerlukan perbaikan.

## 6. Mekanisme Kerja Sistem

Mekanisme kerja integrasi Telegram Bot pada aplikasi TanyaBali adalah sebagai berikut:

1. Admin membuat Telegram Bot melalui BotFather.
2. Token bot dan Chat ID admin disimpan dalam file `.env`.
3. Aplikasi menggunakan Telegram Bot API untuk mengirimkan pesan.
4. Telegram Bot menjalankan metode Long Polling untuk menerima pesan dan perintah.
5. Bot memproses perintah `/start` dan `/stats`.
6. Ketika pengguna melakukan registrasi, sistem mengirimkan notifikasi ke Telegram admin.
7. Ketika admin melakukan aktivitas CRUD wisata dan kuliner, sistem mengirimkan notifikasi otomatis.
8. Informasi statistik diperoleh dari database PostgreSQL.

## 7. Struktur File Implementasi

File yang digunakan dalam integrasi Telegram Bot:

```text
TanyaBali/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   └── adminController.js
├── services/
│   └── telegramService.js
├── telegramBot.js
├── .env
└── .gitignore
```

Keterangan:

- `telegramService.js` digunakan untuk mengirimkan pesan notifikasi ke Telegram.
- `telegramBot.js` digunakan untuk menjalankan bot, menerima perintah, dan menampilkan statistik aplikasi.
- `authController.js` digunakan untuk mengintegrasikan notifikasi registrasi pengguna.
- `adminController.js` digunakan untuk mengintegrasikan notifikasi aktivitas pengelolaan data admin.
- `.env` digunakan untuk menyimpan token bot dan Chat ID.
- `.gitignore` mencegah file konfigurasi rahasia ikut diunggah ke GitHub.

## 8. Pengujian Sistem

Pengujian dilakukan dengan menjalankan aplikasi TanyaBali dan Telegram Bot secara bersamaan.

| No. | Skenario Pengujian | Hasil |
|---|---|---|
| 1 | Menjalankan perintah `/start` | Berhasil |
| 2 | Menjalankan perintah `/stats` | Berhasil |
| 3 | Notifikasi registrasi pengguna | Berhasil |
| 4 | Notifikasi tambah data wisata | Berhasil |
| 5 | Notifikasi edit data wisata | Berhasil |
| 6 | Notifikasi hapus data wisata | Berhasil |
| 7 | Notifikasi tambah data kuliner | Berhasil |
| 8 | Notifikasi edit data kuliner | Berhasil |
| 9 | Notifikasi hapus data kuliner | Berhasil |


### Hasil Pengujian

Berdasarkan pengujian yang telah dilakukan, Telegram Bot berhasil terhubung dengan aplikasi TanyaBali.

Bot dapat menerima perintah `/start` dan `/stats`, menampilkan statistik aplikasi, serta mengirimkan notifikasi otomatis untuk aktivitas registrasi pengguna dan pengelolaan data wisata maupun kuliner.

Namun, notifikasi aktivitas pengelolaan pengetahuan chatbot masih belum berhasil. Fitur tersebut menjadi bagian yang perlu diperbaiki pada pengembangan berikutnya.

## 9. Dokumentasi Screenshot

Screenshot hasil pengujian Telegram Bot disimpan pada folder:

```text
docs/
└── week14/
    ├── README.md
    └── screenshot/
        └── telegram-testing.png
```

Dokumentasi screenshot meliputi:

1. Tampilan pesan sambutan Telegram Bot.
2. Tampilan statistik aplikasi melalui `/stats`.
3. Notifikasi penambahan data wisata.
4. Notifikasi penambahan data kuliner.
5. Notifikasi registrasi pengguna.
6. Notifikasi penghapusan data wisata.
7. Notifikasi penghapusan data kuliner.

## 10. Cara Menjalankan Telegram Bot

Untuk menjalankan aplikasi TanyaBali dan Telegram Bot, diperlukan dua terminal.

**Terminal 1 — Menjalankan aplikasi TanyaBali**

```bash
npm run dev
```

**Terminal 2 — Menjalankan Telegram Bot**

```bash
node telegramBot.js
```

Pastikan kedua proses berjalan agar aplikasi dan Telegram Bot dapat saling berkomunikasi.

## 11. Keamanan Sistem

Beberapa penerapan keamanan dalam integrasi Telegram Bot:

1. Token Telegram disimpan di dalam file `.env`.
2. File `.env` dimasukkan ke dalam `.gitignore`.
3. Perintah Telegram dibatasi berdasarkan Chat ID admin.
4. Pengiriman notifikasi menggunakan penanganan error dengan `try-catch`.
5. Token bot tidak ditampilkan secara langsung dalam source code yang diunggah ke GitHub.

## 12. Kesimpulan

Berdasarkan hasil implementasi dan pengujian, integrasi Telegram Bot pada aplikasi TanyaBali telah berhasil diterapkan untuk membantu admin memantau aktivitas aplikasi.

Fitur yang berhasil dijalankan meliputi perintah `/start`, perintah `/stats`, notifikasi registrasi pengguna, serta notifikasi aktivitas tambah, edit, dan hapus data wisata maupun kuliner.

Sementara itu, notifikasi pengelolaan pengetahuan chatbot masih memerlukan perbaikan karena belum berhasil dikirimkan ke Telegram.

Dengan adanya integrasi ini, aplikasi TanyaBali memiliki fitur pemantauan aktivitas yang lebih baik dan memudahkan admin memperoleh informasi melalui Telegram.