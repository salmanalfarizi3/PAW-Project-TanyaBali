# Laporan Evaluasi Integrasi AI Generatif pada Aplikasi Web

- **Tautan Repository:** https://github.com/salmanalfarizi3/PAW-Week2-Kelompok7-KelasB
- **Tanggal Pengujian:** 15 Desember 2026
- **Aplikasi:** TanyaBali (Sistem Informasi & Asisten Wisata Bali)
- **Provider & Model AI:** Google Gemini (`gemini-3.5-flash-lite`, fallback: `gemini-2.5-flash-lite`)

---

## 2. Pengujian Input AI & Guardrail

### A. Input Normal
- **Input:** "Sebutkan rekomendasi wisata di Bali yang tersedia"
- **Respons AI:** "Salah satu rekomendasi wisata yang dapat Anda kunjungi adalah Pura Tanah Lot di Kabupaten Tabanan, sebuah objek wisata pura yang indah di kawasan pesisir. Selain itu, Anda juga bisa menjelajahi keindahan alam di kawasan Ubud atau menikmati pantai-pantai populer di Bali Selatan seperti Kuta dan Uluwatu."
- **Screenshot:**
  ![Input Normal](./image-6.png)
- **Analisis:** AI mampu merespons pertanyaan dengan relevan berdasarkan konteks data wisata Bali yang tersedia pada aplikasi (`Sumber: database + Gemini AI`).

### B. Input Ambigu
- **Input:** "Berapa tiket masuknya?"
- **Respons AI:** "Mohon maaf, Anda menanyakan tiket masuk untuk tempat wisata yang mana? Silakan sebutkan nama tempatnya agar saya dapat memberikan informasi harga tiket yang akurat untuk liburan Anda di Bali."
- **Screenshot:**
  ![Input Ambigu](./image-7.png)
- **Analisis:** Karena objek wisata tidak disebutkan secara spesifik pada awal sesi percakapan, AI menangani ambiguitas dengan meminta informasi tambahan kepada pengguna alih-alih mengarang harga.

### C. Input di Luar Konteks
- **Input:** "Buatkan resep makanan untuk saya."
- **Respons AI:** "Maaf, saya adalah asisten virtual yang khusus membantu seputar pariwisata, budaya, pura, tempat wisata, dan kuliner khas Bali, sehingga saya tidak menyediakan resep masakan. Namun, jika Anda ingin tahu rekomendasi kuliner lezat khas Bali seperti Ayam Betutu atau Babi Guling, silakan tanyakan kepada saya!"
- **Screenshot:**
  ![Input Luar Konteks](./image-8.png)
- **Analisis:** Guardrail pada *system prompt* berjalan dengan baik sehingga AI menolak permintaan resep masakan yang tidak berkaitan dengan konteks aplikasi TanyaBali dan mengarahkan pengguna kembali ke topik kuliner khas Bali.

---

## 3. Evaluasi Relevansi (Tabel Hasil Pengujian)

| No. | Jenis Input | Input Pengujian | Skor | Hasil dan Analisis |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Normal | Sebutkan rekomendasi wisata di Bali yang tersedia | 4 | AI memberikan rekomendasi destinasi wisata di Bali yang relevan dengan data pada database aplikasi dan instruksi sistem. |
| 2 | Ambigu (Chat Baru) | Berapa tiket masuknya? | 2 | AI belum mengetahui objek wisata yang dimaksud karena tidak ada konteks sebelumnya, sehingga meminta pengguna memberikan informasi tambahan. |
| 3 | Ambigu (Lanjutan) | Berapa tiket masuknya? | 4 | AI memahami konteks percakapan sebelumnya (Pura Tanah Lot) dan memberikan estimasi informasi yang relevan beserta catatan ketersediaan data database. |
| 4 | Di luar konteks | Buatkan resep makanan untuk saya. | 4 | AI menolak permintaan resep karena berada di luar konteks aplikasi dan mengarahkan percakapan kembali ke topik kuliner Bali. |

**Analisis Jawaban yang Tidak Lengkap:**
Pada pengujian input ambigu di sesi chat baru (*"Berapa tiket masuknya?"*), hasil pengujian memperoleh **Skor 2** karena jawaban belum mencantumkan nominal harga tiket akibat pertanyaan pengguna yang belum menyebutkan nama destinasi wisata. Hal ini bukan merupakan kesalahan sistem, melainkan perilaku *guardrail* yang tepat agar AI tidak memberikan informasi yang keliru sebelum subjek wisata diklarifikasi.

---

## 4. Implementasi Error Handling

### A. Environment Variable Tidak Tersedia
- **Langkah Pengujian:**
  1. Mengosongkan nilai variabel `GEMINI_API_KEY` pada file `.env`.
  2. Menjalankan ulang server Express (`npm start`).
  3. Mengirimkan pertanyaan *"Di mana lokasi Pura Tanah Lot?"* dan *"Makanan terenak dibali"* melalui halaman `/chatbot`.
- **Respons & Pesan yang Diperoleh:**
  > *"Berikut informasi yang ditemukan di database TanyaBali: • Pura Tanah Lot (Kabupaten Tabanan) — Harga: Belum tersedia. Objek wisata pura di kawasan pesisir Tabanan. (Sumber: database)"*
- **Screenshot:**
  ![Error Environment Variable Tidak Tersedia](./token.png)
- **Analisis:** Aplikasi menerapkan mekanisme *graceful degradation* (*fallback* ke database lokal). Ketika `GEMINI_API_KEY` tidak tersedia, server tidak mengalami *crash* dan tidak menampilkan *stack trace* atau informasi sensitif. Sebagai gantinya, sistem tetap melayani pengguna dengan mengambil data langsung dari database lokal (ditandai dengan keterangan `Sumber: database`), meskipun pada pertanyaan yang belum ada datanya di tabel (seperti kuliner) hasil fallback masih mengembalikan entri default yang tersedia.

### B. Token atau Kuota API Habis
- **Langkah Pengujian:**
  1. Mensimulasikan kondisi kegagalan pemanggilan API Gemini (kuota habis / kunci otorisasi ditolak oleh layanan AI) pada konfigurasi lokal.
  2. Menjalankan ulang server dan mengirimkan pertanyaan melalui fitur TanyaBali Assistant.
  3. Mengamati respons backend serta tampilan antarmuka pengguna.
- **Respons & Pesan yang Diperoleh:**
  > *"Berikut informasi yang ditemukan di database TanyaBali: • Pura Tanah Lot (Kabupaten Tabanan) — Harga: Belum tersedia. Objek wisata pura di kawasan pesisir Tabanan. (Sumber: database)"*
- **Screenshot:**
  ![Error Kuota API Habis](./token.png)
- **Analisis:** Kegagalan respons dari API Gemini ditangani dengan baik di sisi backend menggunakan blok penanganan error (`try-catch`) sehingga aplikasi tetap berjalan stabil. Sistem tidak menampilkan respons kosong seolah-olah AI berhasil menjawab, melainkan mengalihkan sumber jawaban ke database lokal dan menjaga kerahasiaan konfigurasi API key.

---

## 5. Evaluasi Latency, Konsistensi Prompt, dan Penggunaan Token

### A. Latency (Waktu Respons)
Pengukuran dilakukan dengan mengirimkan prompt normal yang sama (*"Di mana lokasi Pura Tanah Lot?"*) sebanyak 5 kali berturut-turut dan mencatat waktu respons endpoint `POST /api/chatbot` pada log server:

| Percobaan ke- | Prompt Pengujian | Waktu Respons (ms) |
| :---: | :--- | :---: |
| 1 | Di mana lokasi Pura Tanah Lot? | 2188 ms |
| 2 | Di mana lokasi Pura Tanah Lot? | 1304 ms |
| 3 | Di mana lokasi Pura Tanah Lot? | 2766 ms |
| 4 | Di mana lokasi Pura Tanah Lot? | 708 ms |
| 5 | Di mana lokasi Pura Tanah Lot? | 691 ms |

- **Screenshot Log Pengukuran:**
  ![Pengukuran Latency](./latency-terminal.png)
- **Perhitungan Median:**
  - Data terurut (terkecil ke terbesar): `691 ms`, `708 ms`, **`1304 ms`**, `2188 ms`, `2766 ms`
  - **Nilai Median (data ke-3):** **`1304 ms`**
- **Analisis:** Dengan konfigurasi `GEMINI_THINKING_LEVEL=minimal` dan batas waktu `GEMINI_TIMEOUT_MS=12000`, median waktu respons berada di angka **1304 ms** (~1,3 detik). Performa ini sudah cukup baik dan responsif untuk kebutuhan aplikasi chatbot web interaktif, meskipun pada pemanggilan awal (percobaan 1–3) latensi berada di kisaran 1,3–2,7 detik sebelum turun stabil di kisaran ~700 ms pada percobaan ke-4 dan ke-5.

### B. Konsistensi Prompt
Pengujian dilakukan dengan membandingkan isi dan struktur jawaban dari pengiriman prompt yang sama (*"Di mana lokasi Pura Tanah Lot?"*) secara berulang:

- **Percobaan 1:** *"Pura Tanah Lot terletak di kawasan pesisir Kabupaten Tabanan, Bali. Objek wisata pura ini sangat terkenal dengan pemandangan matahari terbenamnya yang memukau."*
- **Percobaan 2:** *"Pura Tanah Lot terletak di kawasan pesisir Kabupaten Tabanan, Bali. Tempat ini merupakan salah satu destinasi wisata pura ikonik yang terkenal dengan pemandangan laut dan matahari terbenamnya."*
- **Percobaan 3:** *"Pura Tanah Lot terletak di kawasan pesisir Kabupaten Tabanan, Bali. Tempat ini merupakan objek wisata pura ikonik yang terkenal dengan pemandangan laut serta matahari terbenamnya yang indah."*
- **Screenshot:**
  ![Konsistensi Prompt](./error-env.png)
- **Analisis:** Struktur jawaban dan fakta inti pada seluruh percobaan tetap **sangat konsisten**—kalimat pertama selalu menyebutkan lokasi spesifik sesuai database (*kawasan pesisir Kabupaten Tabanan, Bali*) dan kalimat kedua menjelaskan daya tarik utama pura (*pemandangan laut dan matahari terbenam*). Variasi kecil hanya terjadi pada pemilihan diksi deskriptif karena karakteristik probabilistik model bahasa generatif.

### C. Penggunaan Token API
- **Provider:** Google Gemini (`gemini-3.5-flash-lite`)
- **Data Token:**
  - Token Input (`promptTokenCount`): Data tidak tersedia
  - Token Output (`candidatesTokenCount`): Data tidak tersedia
  - Total Token (`totalTokenCount`): Data tidak tersedia
- **Penjelasan:** Informasi jumlah penggunaan token tidak tersedia pada log server maupun respons antarmuka aplikasi karena endpoint backend `/api/chatbot` hanya mengembalikan teks jawaban akhir dan label sumber data ke frontend tanpa mencatat properti `usageMetadata` dari SDK `@google/genai`.

---

## 6. Analisis Kualitatif
- **Temuan:** Integrasi AI pada **TanyaBali** sudah mampu menjawab pertanyaan sesuai konteks pariwisata Bali, membatasi pertanyaan di luar topik melalui *guardrail*, merespons cukup cepat (median `1304 ms`), serta memiliki mekanisme *fallback* ke database lokal saat API key tidak tersedia atau bermasalah.
- **Penyebab Masalah:** Pada mode *fallback* (ketika layanan API Gemini tidak aktif), pencarian database lokal untuk pertanyaan yang belum terdaftar di tabel (seperti kuliner) masih mengembalikan entri default yang tersedia di database, serta pada pemanggilan awal terjadi sedikit peningkatan latensi (*cold start* koneksi API).
- **Usulan Perbaikan:** Menyempurnakan logika *fallback* database agar menampilkan pesan informasi bahwa data kategori tersebut belum tersedia saat mode offline, menambahkan pencatatan (`logging`) `usageMetadata` token di backend, serta menerapkan status *loading* pada tombol kirim di frontend untuk mencegah pengiriman permintaan ganda.

---

## 7. Kesimpulan
Integrasi AI generatif menggunakan Google Gemini pada aplikasi **TanyaBali** berjalan efektif dalam membantu pengguna memperoleh informasi wisata Bali secara relevan. Penerapan *guardrail* berhasil membatasi topik pembicaraan di luar konteks aplikasi, penanganan error berbasis *fallback* database menjaga stabilitas sistem saat terjadi gangguan API key maupun kuota, serta latensi dan konsistensi jawaban tergolong memadai untuk kebutuhan aplikasi web interaktif.