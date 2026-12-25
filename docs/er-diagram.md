```mermaid
erDiagram
    users ||..o{ items : "создаёт"
    items ||..o| reviews : "получает"
    users {
        int id PK
        varchar(50) login UK
        varchar(255) password_hash
        varchar(100) full_name
        varchar(15) phone_number
        varchar(255) email
        enum role
    }
    items {
        int id PK
        int user_id FK
        varchar(150) title
        varchar(150) category
        varchar(150) type_space
        varchar(150) organizing_shoot
        date start_date
        time start_time
        varchar(150) payment_method
        varchar(20) status
        timestamp created_at
    }
    reviews {
        int id PK
        int item_id FK, UK
        varchar(1000) comment
        timestamp created_at
    }
```