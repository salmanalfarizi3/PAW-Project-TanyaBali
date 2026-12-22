
# Activity Diagram Pengguna TanyaBali

Diagram ini menggambarkan aktivitas Pengguna ketika menggunakan aplikasi TanyaBali, mulai dari membuka aplikasi, login atau registrasi, mengakses informasi wisata dan kuliner, hingga menggunakan chatbot AI.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Website TanyaBali]
    B --> C{Sudah memiliki akun?}

    C -- Tidak --> D[Melakukan Registrasi]
    D --> E[Mengisi Form Registrasi]
    E --> F[Sistem Menyimpan Data Pengguna]
    F --> G[Login]

    C -- Ya --> G[Login]
    G --> H[Memasukkan Email dan Password]
    H --> I{Login Valid?}

    I -- Tidak --> J[Menampilkan Pesan Kesalahan]
    J --> G

    I -- Ya --> K[Masuk ke Halaman Utama]

    K --> L{Pilih Menu}
    L --> M[Melihat Informasi Wisata]
    L --> N[Melihat Informasi Kuliner]
    L --> O[Menggunakan Chatbot AI]
    L --> P[Melihat Riwayat Chat]
    L --> Q[Logout]

    O --> R[Memasukkan Pertanyaan]
    R --> S[Sistem Memproses Pertanyaan]
    S --> T[Chatbot Menghasilkan Jawaban]
    T --> U[Menampilkan Jawaban]
    U --> L

    M --> L
    N --> L
    P --> L

    Q --> V([Selesai])
```
