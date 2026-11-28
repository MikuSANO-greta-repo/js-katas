```mermaid
---
config:
  htmlLabels: false
---

flowchart LR
restaurant["`
_RESTAURANT_
id PK
name
city_id FK`"]

    city["`
        _CITY_
        id PK
        city_name`"]

    menu["`
        _MENU_
        id PK
        title
        restaurant_id FK`"]
    city-->restaurant
    restaurant-->menu

    dish["`
        _DISH_
        id PK
        name
        price `"]
    menu-->dish
    dish-->menu
