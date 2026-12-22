
# Use Case Diagram TanyaBali

## Deskripsi
Use Case Diagram ini menggambarkan interaksi antara dua aktor,
yaitu Pengguna dan Admin, dengan sistem aplikasi TanyaBali.

```mermaid
flowchart LR
    User["👤 Pengguna"]
    Admin["👤 Admin"]

    subgraph Sistem["Sistem Aplikasi TanyaBali"]
        UC1(["Registrasi"])
        UC2(["Login"])
        UC3(["Logout"])
        UC4(["Melihat Informasi Wisata"])
        UC5(["Melihat Informasi Kuliner"])
        UC6(["Menggunakan Chatbot AI"])
        UC7(["Melihat Riwayat Chat"])
        UC8(["Mengelola Profil / Akun"])

        UC9(["Melihat Dashboard Admin"])
        UC10(["Mengelola Data Wisata"])
        UC11(["Mengelola Data Kuliner"])
        UC12(["Mengelola Knowledge Chatbot"])
        UC13(["Melihat Data Pengguna"])
    end

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8

    Admin --> UC2
    Admin --> UC3
    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
    Admin --> UC12
    Admin --> UC13
```
