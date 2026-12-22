
# Sequence Diagram Chatbot TanyaBali

Diagram ini menggambarkan proses pengguna mengirim pertanyaan kepada chatbot TanyaBali, pemrosesan informasi melalui Knowledge Model, pengambilan konteks dari PostgreSQL, dan pembuatan jawaban menggunakan Gemini AI.

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna
    participant Browser
    participant Route as Chatbot Route
    participant Controller as Chatbot Controller
    participant Service as Chatbot Service
    participant Knowledge as Knowledge Model
    participant DB as PostgreSQL
    participant Gemini as Gemini AI

    User->>Browser: Membuka halaman chatbot
    User->>Browser: Menulis pertanyaan
    Browser->>Route: Mengirim pertanyaan
    Route->>Controller: Memproses permintaan
    Controller->>Service: Memanggil reply()

    Service->>Knowledge: search(pertanyaan)
    Knowledge->>DB: Mencari informasi wisata/kuliner
    DB-->>Knowledge: Mengembalikan data relevan
    Knowledge-->>Service: Data knowledge

    Service->>Gemini: Mengirim pertanyaan dan konteks
    Gemini-->>Service: Menghasilkan jawaban

    Service-->>Controller: Mengembalikan jawaban
    Controller-->>Browser: Response chatbot
    Browser-->>User: Menampilkan jawaban

    opt Menyimpan riwayat percakapan
        Controller->>DB: Menyimpan pesan dan jawaban
        DB-->>Controller: Konfirmasi penyimpanan
    end
```
