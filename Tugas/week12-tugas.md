# Dokumentasi Pengujian Keamanan — TanyaBali

- **Aplikasi:** TanyaBali (`http://localhost:3000`)
- **Tanggal Pengujian:** 7 Desember 2026

---

## 1. Validasi Input Server-Side

<!-- Masukkan screenshot validasi-server.png di folder screenshots lalu hapus baris komentar ini:
![Validasi Input Server-Side]![alt text](image-5.png)
-->

### Analisis Singkat
- **Payload yang digunakan:** Pengiriman form registrasi kosong/tidak valid setelah atribut validasi HTML di sisi klien dinonaktifkan.
- **Hasil yang diperoleh:** Server menolak input yang tidak memenuhi aturan dan mengembalikan pesan error validasi.
- **Status:** **Aman**
- **Alasan:** Validasi tetap dijalankan di sisi server sehingga bypass pada validasi HTML browser tidak dapat meloloskan data tidak valid.

---

## 2. Sanitasi Input

<!-- Masukkan screenshot sanitasi-sebelum.png & sanitasi-sesudah.png di folder screenshots lalu hapus baris komentar ini:
![Sebelum Sanitasi]![alt text](image-3.png)
![Sesudah Sanitasi]![alt text](image-4.png)
-->

### Analisis Singkat
- **Payload yang digunakan:** Input nama akun yang mengandung spasi berlebih di awal/akhir dan karakter HTML saat registrasi.
- **Hasil yang diperoleh:** Spasi berlebih dibersihkan dan tampilan nama sapaan pengguna tetap rapi.
- **Status:** **Aman**
- **Alasan:** Sistem melakukan pembersihan/normalisasi input sebelum data disimpan maupun ditampilkan kembali.

---

## 3. HTML Escaping (`<%= %>` vs `<%- %>`)

![Pengujian HTML Escaping]![alt text](image.png)

### Analisis Singkat
- **Payload yang digunakan:** `<b>Nama Saya</b> <img src=x onerror=alert(1)>` pada kolom nama lengkap saat pendaftaran akun.
- **Hasil yang diperoleh:** Tag HTML tidak dieksekusi sebagai elemen aktif maupun memunculkan popup `alert(1)` pada tampilan yang menggunakan tag output `<%= ... %>`.
- **Status:** **Aman** (saat menggunakan `<%= %>`); **Rentan** jika menggunakan `<%- %>` untuk merender input mentah.
- **Alasan:** Tag EJS `<%= ... %>` otomatis mengonversi karakter khusus HTML menjadi entitas aman sehingga browser menampilkannya sebagai teks biasa, sedangkan `<%- ... %>` merender HTML mentah tanpa escaping.

---

## 4. SQL Injection

![Pengujian SQL Injection pada Chatbot]![alt text](image-1.png)

### Analisis Singkat
- **Payload yang digunakan:** `' OR '1'='1` pada kolom input fitur `/chatbot`.
- **Hasil yang diperoleh:** Payload diperlakukan sebagai pesan teks biasa oleh chatbot dan ditolak oleh `scope-guard` tanpa memunculkan error SQL maupun kebocoran data database.
- **Status:** **Aman**
- **Alasan:** Input pengguna tidak dieksekusi langsung sebagai perintah query SQL mentah dan tetap melewati filter batasan topik chatbot.

---

## 5. Cross-Site Scripting (XSS)

![Pengujian XSS pada Chatbot]![alt text](image-2.png)

### Analisis Singkat
- **Payload yang digunakan:** `<script>alert('XSS dari ' + document.cookie)</script>` pada kolom input fitur `/chatbot`.
- **Hasil yang diperoleh:** Skrip ditampilkan apa adanya sebagai teks biasa di dalam gelembung percakapan tanpa mengeksekusi JavaScript maupun memunculkan popup `alert` di browser.
- **Status:** **Aman**
- **Alasan:** Output pesan chat di-render sebagai teks aman (escaped) sehingga browser tidak menjalankan tag `<script>` yang disisipkan pengguna.