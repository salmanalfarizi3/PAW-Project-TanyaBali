
# Sequence Diagram Login TanyaBali

Diagram ini menggambarkan proses login Pengguna dan Admin pada aplikasi TanyaBali.

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna/Admin
    participant Browser
    participant Route as Auth Route
    participant Controller as Auth Controller
    participant Model as User Model
    participant DB as PostgreSQL
    participant Session as Express Session

    User->>Browser: Membuka halaman login
    Browser->>Route: GET /login
    Route->>Controller: Menampilkan halaman login
    Controller-->>Browser: Form login

    User->>Browser: Mengisi email dan password
    Browser->>Route: POST /login
    Route->>Controller: Proses login

    Controller->>Model: findByEmail(email)
    Model->>DB: Query data pengguna
    DB-->>Model: Data akun pengguna
    Model-->>Controller: Data akun

    Controller->>Controller: Verifikasi password dengan bcrypt

    alt Akun tidak ditemukan atau password salah
        Controller-->>Browser: Pesan login gagal
        Browser-->>User: Menampilkan kesalahan
    else Password valid
        Controller->>Session: Regenerate session
        Session-->>Controller: Session baru
        Controller->>Session: Simpan data pengguna dan role

        alt Role Admin
            Controller-->>Browser: Redirect /admin
        else Role Pengguna
            Controller-->>Browser: Redirect halaman utama
        end

        Browser-->>User: Menampilkan halaman sesuai role
    end
```
