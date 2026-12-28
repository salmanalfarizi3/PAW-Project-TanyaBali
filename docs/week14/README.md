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

# Tugas Week 15 — Monitoring, Refactoring, Load Testing, & Dokumentasi (TanyaBali)

## 1. Identitas & Baseline Pengujian
- **Nama**: Salman Alfarizi
- **NIM**: 20240140057
- **Program Studi / Mata Kuliah**: Teknologi Informasi — PAW (Universitas Muhammadiyah Yogyakarta)
- **Proyek**: TanyaBali (`PAW-Project-TanyaBali`)
- **Lingkungan**: Node.js `v24.18.0`, Express (CommonJS), Vitest `v5.1.2`
- **Baseline Pengujian**:
  - `npm run test:unit`: **26/26 lulus** (5 test files)
  - `npm run test:integration`: **13/13 lulus** (2 test files)
  - Total: **39/39 lulus**
- **Coverage (`v8`)**: `22.56%` Stmts | `11.96%` Branch | `19.67%` Funcs | `23.37%` Lines

## 2. Code Review & Monitoring
- Menambahkan middleware **`middlewares/requestMonitor.js`** dan memasangnya pada `app.js` sebelum middleware `logger`.
- Fitur utama monitoring:
  - Menyertakan **`X-Request-Id`** pada setiap header respons (meneruskan ID dari request masuk atau membuat UUID baru).
  - Mencatat log terstruktur saat respons selesai (`requestId`, `method`, `path`, `status`, `durationMs`, `rssMB`).
  - Menyertakan `X-Request-Id` pada respons error JSON `/api/*` maupun halaman render `error`.
- Menjaga pemanggilan `app.listen()` di dalam `if (require.main === module)` agar impor modul `app.js` pada *integration test* tidak memicu konflik port (`EADDRINUSE`).

## 3. Refactoring (2 Sesi)
- **Sesi 1 — `controllers/chatController.js`**:
  - Ekstraksi helper `normalizeTitle` dan `handleJsonError` untuk mengurangi duplikasi kode penanganan error JSON dan normalisasi judul percakapan.
  - Merapikan konstanta batas validasi input dan menambahkan JSDoc pada handler utama.
- **Sesi 2 — `services/chatbotService.js`**:
  - Menyatukan alur non-streaming (`reply`) dan SSE streaming (`replyStream`) melalui fungsi terpadu `resolveChatbotResponse` serta `buildGenerationConfig`.
  - Mempertahankan *scope guard*, mekanisme *retry/timeout* Gemini (`gemini-3.5-flash-lite` dengan fallback `gemini-2.5-flash-lite`), dan *fallback* database lokal.
  - Menambahkan JSDoc pada fungsi dan helper inti.

## 4. Hasil Pengujian Ulang Setelah Refactoring
Seluruh pengujian dijalankan ulang setelah dua sesi refactoring tanpa ada regresi:
- **`npm run test:unit`**: 26/26 lulus (5 test files, durasi `521ms`)
- **`npm run test:integration`**: 13/13 lulus (2 test files, durasi `1.06s`)
- **`npm run test:coverage`**: 39/39 lulus (7 test files, durasi `1.39s`)

Ringkasan cakupan (`v8`) pada berkas utama yang disentuh di Week 15:

| File | % Stmts | % Branch | % Funcs | % Lines |
| :--- | :---: | :---: | :---: | :---: |
| **All files** | 22.56 | 11.96 | 19.67 | 23.37 |
| `controllers/chatController.js` | 69.11 | 47.91 | 88.88 | 69.11 |
| `services/chatbotService.js` | 8.23 | 3.10 | 0.00 | 9.39 |
| `middlewares/requestMonitor.js` | 0.00 | 0.00 | 0.00 | 0.00 |

*Catatan*: `middlewares/requestMonitor.js` masih `0%` karena belum ada unit/integration test khusus yang mengeksekusinya secara langsung.

## 5. Bukti Video E2E
- **Tautan Video (Google Drive)**: https://drive.google.com/file/d/17ymi3KB7eV9mG6TGBD6FDjOdyTTjDbcP/view?usp=sharing
- **Alur yang didemonstrasikan**:
  - Beranda (`/`)
  - Registrasi & login pengguna
  - Halaman destinasi
  - Interaksi `/chatbot` (pertanyaan valid seputar wisata Bali, pertanyaan *out-of-scope*, dan *fallback* database).

## 6. Load Testing (`scripts/load-test.mjs`)
Pengujian beban dijalankan dengan Node.js menggunakan skrip `scripts/load-test.mjs` (`concurrency = 4`, `total = 20` request per endpoint) terhadap server aktif di `http://localhost:3000`:

| Endpoint | Total Req | p50 (ms) | p95 (ms) | p99 (ms) | RPS | HTTP Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `GET /` | 20 | 13.43 | 140.48 | 185.63 | 83.60 | `{"200":20}` |
| `POST /api/chatbot` | 20 | 5.92 | 37.16 | 38.40 | 330.54 | `{"401":20}` |

## 7. Analisis Log & Error
1. **Temuan `ERR: 20` pada percobaan awal**: Sebelum server dijalankan (`npm start`), `node scripts/load-test.mjs` menghasilkan `{"ERR":20}` di kedua endpoint karena port `3000` belum aktif.
2. **Konflik port `EADDRINUSE` (`:::3000`)**: Terjadi ketika menjalankan `npm start` ulang saat proses `node app.js` sebelumnya masih berjalan di latar belakang. Diselesaikan dengan menghentikan PID terkait atau langsung menggunakan instance yang aktif.
3. **Analisis latensi `GET /`**: Median respons cepat (`13.43 ms`) dengan 100% status `200 OK`, sementara *tail latency* (`p95 = 140.48 ms`, `p99 = 185.63 ms`) lebih tinggi akibat *cold start* / render EJS dan inisialisasi sesi.
4. **Analisis status `401` pada `POST /api/chatbot`**: Request *load test* tidak membawa *session/cookie* login sehingga middleware autentikasi langsung menolak request dalam `5.92 ms` (`330.54 RPS`) tanpa menyentuh `chatbotService` maupun API eksternal Gemini.
5. **Latensi interaksi AI di `/chatbot`**: Pada sesi terautentikasi melalui browser, waktu tunggu balasan dipengaruhi panggilan eksternal Gemini API serta mekanisme *timeout* (`12000 ms`) / *retry* (`600 ms`) ke model cadangan sebelum jatuh ke database lokal.

## 8. Dokumentasi Kode (JSDoc)
JSDoc telah ditambahkan dan dirapikan pada:
- `middlewares/requestMonitor.js` (deskripsi middleware monitoring & header `X-Request-Id`)
- `controllers/chatController.js` (parameter, return, dan fungsi helper)
- `services/chatbotService.js` (alur `resolveChatbotResponse`, `buildGenerationConfig`, `reply`, dan `replyStream`)

## 9. Ringkasan Pembaruan README & Commit Git
- `README.md` diperbarui dengan ringkasan `requestMonitor`, refactoring, hasil pengujian Vitest & v8 coverage, tabel *load test*, dan tautan video E2E.
- Riwayat *commit* Week 15:
  1. `Week15(monitor): tambah requestMonitor dan X-Request-Id`
  2. `Week15(refactor): sesi 1 rapikan error handling dan JSDoc chatController`
  3. `Week15(refactor): sesi 2 satukan alur reply/stream dan JSDoc chatbotService`
  4. `Week15(loadtest): tambah skrip load testing endpoint utama`
  5. `Week15(docs): tambah link video E2E, lengkapi dokumentasi, dan lepas tracking artefak`