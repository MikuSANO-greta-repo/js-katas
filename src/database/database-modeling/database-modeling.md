# Database Modeling

Each restaurant (specified by a name and a city) sells one or more menus, but a menu is sold in only one restaurant.

A menu (specified by a title) contains one or more dishes.

A dish (specified by a name and a price) can be contained by one or more menus.

1. Create a Conceptual Data Model.
2. Create a Logical Data Model.
3. Create a Physical Data Model.

/*
Conceptual Data Model = 概念データモデル
- プラットフォーム非依存に、ビジネス上で必要なデータを定義する

Logical Data Model
- They map relevant business processes and reveal the business requirements in order to create a model which meets company goals. 

Pysical Data Model
- A physical data model specifies how the data model will be built in the database. 
- 各エンティティの属性（カラム、項目）、「データ型（汎用的なもの）」、そして主キー（PK）外部キー（FK）を定義する
*/