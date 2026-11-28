# SQL Queries
/*
start command: 
1. `docker compose up -d`
2. `docker exec -it js-kata-sql-queries bash` 
3. `mysql -p` in the docker container 
4. enter password 
5. `use kata_sql_restaurant;` in mySQL

database is initialized automatically

quit command: 
1. quit the mySQL by `quit`
2. get out from docker container by `exit`
3. `docker compose down`
*/

![Database diagram](./restaurant-uml.png)

Import the [restaurant.sql](./restaurant.sql) file into MySQL.

Create the following queries :

1. Select all restaurant's name
   `select name from restaurant;`

2. Select all menu's title alphabetically
   `select title from menu order by title asc;`

3. Select each dish's name and price, in decreasing price order
   `select name, price from dish order by price desc;`

4. Select restaurant's name located in the city of Paris
   `select name from restaurant where city="Paris";`

5. Select all menu's title which contains the word "menu"
   `select title from menu like '%menu%';`

6. Select cities without duplicates
   `select distinct city from restaurant;`

7. Select the name of the most expensive dish
   `select name from dish where price = (select max(price) from dish);`

8. Select all menu's title and the restaurant's name where they are sold
   `select menu.title, restaurant.name from menu inner join restaurant on menu.restaurant_id = restaurant.id;`

9. Select all dish's name (without duplicate) which are contained by at least one menu
```
select distinct d.name
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on m.id = md.menu_id;
```

10. Select all dish's name and price with corresponding menu's title
```
select name, price, title
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on md.menu_id = m.id;
```

11. Select each dish's name and price, corresponding menu's title and restaurant's name who sells it
```
select d.name, d.price, m.title, r.name
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on md.menu_id = m.id
        inner join restaurant as r
        on m.restaurant_id = r.id;
```
```***+alpha: show the menu-title and total price, grouping by menu title*
select title, GROUP_CONCAT(name separator ', '), SUM(price)
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on md.menu_id = m.id
group by title;
```

12. Select all the restaurants' name which don't sell any menu
```
select name
    from restaurant as r
        left join menu as m
        on r.id = m.restaurant_id
where title is null;
```

13. Select all dish's name not contained in any menu
```
select d.name
    from dish as d
        left join menu_dish as md
        on d.id = md.dish_id
        left join menu as m
        on md.menu_id = m.id
where m.title is null;
```

14. Select each city's name and how many restaurants located in this city
```
select city, count(*)
    from restaurant
group by city;
```

15. Select menu's title and dishes' count for each menu
```
select title, count(name)
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on md.menu_id = m.id
group by title;
```

16. Select the title of the menu with the most dishes
```
select max(menu_count) as max_menu_amount
from (
    select m.title, count(d.name) as menu_count
        from dish as d
            inner join menu_dish as md
            on d.id = md.dish_id
            inner join menu as m
            on md.menu_id = m.id
    group by m.title
) as grouped_count;
```

17. Select, for each restaurant, its name and how many menus it sells (some restaurants might not have any menu)
```
select r.name, count(m.title) as menu_amount
    from restaurant as r
        left join menu as m
        on r.id = m.restaurant_id
group by r.name;
```

18. Select all menu's title and dishes count, where menus have more than two dishes.
```
select m.title, count(d.name) as dish_amount
    from dish as d
        inner join menu_dish as md
        on d.id = md.dish_id
        inner join menu as m
        on md.menu_id = m.id
    group by m.title
having dish_amount >=2;
```

19. Select all restaurant's name which sells at least one menu where dishes' price combined is 30 or more
```
select distinct r.name
        from (
        select m.title, m.restaurant_id, sum(d.price) as total_price
            from dish as d
                inner join menu_dish as md
                on d.id = md.dish_id
                inner join menu as m
                on md.menu_id = m.id
        group by m.title, m.restaurant_id
        ) as sub
    inner join restaurant as r
    on sub.restaurant_id = r.id
where sub.total_price >=30; 
```

## Hints :

<details>
    <summary>Request 1</summary>

    SELECT, FROM

</details>
<details>
    <summary>Request 2</summary>

    ORDER BY

</details>
<details>
    <summary>Request 3</summary>

    ORDER BY

</details>
<details>
    <summary>Request 4</summary>

    WHERE

</details>
<details>
    <summary>Request 5</summary>

    LIKE

</details>
<details>
    <summary>Request 6</summary>

    DISTINCT

</details>
<details>
    <summary>Request 7</summary>

    ORDER BY, LIMIT

</details>
<details>
    <summary>Request 8</summary>

    INNER JOIN

</details>
<details>
    <summary>Request 9</summary>

    DISTINCT, INNER JOIN

</details>
<details>
    <summary>Request 10</summary>

    INNER JOIN (x2)

</details>
<details>
    <summary>Request 11</summary>

    INNER JOIN (x3)

</details>
<details>
    <summary>Request 12</summary>

    LEFT JOIN

</details>
<details>
    <summary>Request 13</summary>

    LEFT JOIN

</details>
<details>
    <summary>Request 14</summary>

    COUNT, GROUP BY

</details>
<details>
    <summary>Request 15</summary>

    COUNT, INNER JOIN (x2), GROUP BY

</details>
<details>
    <summary>Request 16</summary>

    CCOUNT, INNER JOIN (x2), GROUP BY, ORDER BY, LIMIT

</details>
<details>
    <summary>Request 17</summary>

    COUNT, LEFT JOIN, GROUP BY

</details>
<details>
    <summary>Request 18</summary>

    COUNT, INNER JOIN, GROUP BY, HAVING

</details>
<details>
    <summary>Request 19</summary>

    DISTINCT, INNER JOIN (x3), GROUP BY, HAVING

</details>
