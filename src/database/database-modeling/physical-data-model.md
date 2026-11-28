```mermaid
erDiagram
    restaurant }|--|| city: located 
    restaurant ||--}| menu: has 
    menu ||--|{ menu-detail: has
    dish ||--|{ menu-detail: contains 

    restaurant {
        bigint id PK
        string name
        bigint city_id FK
    }

    city {
        bigint id PK
        string city_name
    }

    menu {
        bigint id PK
        string title
        bigint restaurant_id FK
    }

    dish {
        bigint id PK
        string name 
        decimal price 
    }

    menu-detail {
        bigint menu_id PK, FK
        bigint dish_id PK, FK
    }
