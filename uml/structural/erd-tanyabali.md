
# Entity Relationship Diagram (ERD) TanyaBali

ERD ini menggambarkan hubungan antar tabel pada database PostgreSQL aplikasi TanyaBali.

```mermaid
erDiagram
    USERS {
        bigint id PK
        varchar name
        varchar email UK
        text password_hash
        varchar role
        timestamptz created_at
    }

    PRODUK {
        bigint id PK
        varchar name
        varchar jenis
        varchar category
        numeric price
        text description
        timestamptz created_at
    }

    CHATBOT_KNOWLEDGE {
        bigint id PK
        varchar name
        varchar category
        text description
        text keywords
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    CHAT_CONVERSATIONS {
        bigint id PK
        bigint user_id FK
        varchar title
    }

    CHAT_MESSAGES {
        bigint id PK
        bigint conversation_id FK
        varchar role
        text content
    }

    USERS ||--o{ CHAT_CONVERSATIONS : memiliki
    CHAT_CONVERSATIONS ||--o{ CHAT_MESSAGES : berisi
```
