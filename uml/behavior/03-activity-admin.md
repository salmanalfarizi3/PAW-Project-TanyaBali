
# Activity Diagram Admin TanyaBali

Diagram ini menggambarkan aktivitas Admin dalam mengelola aplikasi TanyaBali, mulai dari login, membuka dashboard, mengelola data wisata, kuliner, knowledge chatbot, hingga melihat data pengguna.

```mermaid
flowchart TD
    A([Mulai]) --> B[Buka Website TanyaBali]
    B --> C[Memasukkan Email dan Password]
    C --> D[Sistem Memvalidasi Akun]
    D --> E{Login Valid dan Role Admin?}

    E -- Tidak --> F[Menampilkan Pesan Kesalahan]
    F --> C

    E -- Ya --> G[Membuka Dashboard Admin]

    G --> H{Pilih Menu}

    H --> I[Kelola Data Wisata]
    H --> J[Kelola Data Kuliner]
    H --> K[Kelola Knowledge Chatbot]
    H --> L[Melihat Data Pengguna]
    H --> M[Logout]

    I --> N{Pilih Aksi}
    N --> O[Tambah Data Wisata]
    N --> P[Edit Data Wisata]
    N --> Q[Hapus Data Wisata]
    N --> R[Lihat Data Wisata]

    J --> S{Pilih Aksi}
    S --> T[Tambah Data Kuliner]
    S --> U[Edit Data Kuliner]
    S --> V[Hapus Data Kuliner]
    S --> W[Lihat Data Kuliner]

    K --> X{Pilih Aksi}
    X --> Y[Tambah Knowledge]
    X --> Z[Edit Knowledge]
    X --> AA[Hapus Knowledge]
    X --> AB[Atur Status Knowledge]

    O --> AC[Sistem Memproses Perubahan]
    P --> AC
    Q --> AC
    R --> H

    T --> AC
    U --> AC
    V --> AC
    W --> H

    Y --> AC
    Z --> AC
    AA --> AC
    AB --> AC

    AC --> AD[(Database PostgreSQL)]
    AD --> AE[Menampilkan Hasil Pengelolaan]
    AE --> H

    L --> H
    M --> AF([Selesai])
```
