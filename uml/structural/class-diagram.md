
# Class Diagram TanyaBali

Diagram ini menggambarkan struktur class utama pada aplikasi TanyaBali yang terdiri dari pengguna, produk wisata dan kuliner, knowledge chatbot, percakapan, serta pesan chatbot.

```mermaid
classDiagram
    class User {
        +int id
        +string name
        +string email
        +string password_hash
        +string role
        +findByEmail(email)
        +create(data)
        +getAllUsers()
    }

    class Product {
        +int id
        +string name
        +string jenis
        +string category
        +decimal price
        +string description
        +getAllProducts()
        +getProductById(id)
        +createProduct(data)
        +updateProduct(id, data)
        +deleteProduct(id)
    }

    class ChatbotKnowledge {
        +int id
        +string name
        +string category
        +string description
        +string keywords
        +boolean is_active
        +search(question)
        +create(data)
        +update(id, data)
        +delete(id)
    }

    class ChatConversation {
        +int id
        +int user_id
        +string title
        +createConversation()
        +getConversations()
        +deleteConversation()
    }

    class ChatMessage {
        +int id
        +int conversation_id
        +string role
        +text content
        +saveMessage()
        +getMessages()
    }

    class AuthController {
        +login(req, res)
        +register(req, res)
        +logout(req, res)
    }

    class AdminController {
        +dashboard(req, res)
        +users(req, res)
        +create(req, res)
        +update(req, res)
        +remove(req, res)
    }

    class ChatbotService {
        +reply(question, history)
        +replyStream(question, history)
        +prepareContext(question)
    }

    User "1" --> "0..*" ChatConversation : memiliki
    ChatConversation "1" --> "0..*" ChatMessage : berisi
    AuthController ..> User : menggunakan
    AdminController ..> Product : mengelola
    AdminController ..> ChatbotKnowledge : mengelola
    ChatbotService ..> ChatbotKnowledge : mencari informasi
    ChatbotService ..> Product : mengambil data
```
