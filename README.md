# Products API
This README.md file contains information on how to run the project.

## Developer Environment
```sh
cd products
cp .env.example .env

# Populate .env

docker compose up -d

npm run start:dev

```

The app will fetch the products at startup and then one hour later.

These are the logs that you should see at application startup:
```
...
[Nest] 57727  - 10/31/2025, 8:32:13 AM     LOG [NestApplication] Nest application successfully started +12ms
[Products] 57727 10/31/2025, 8:32:13 AM     LOG  fetched products length 100
[Products] 57727 10/31/2025, 8:32:13 AM     LOG  products updated

```

To check the products in the DB:
```sh
docker compose exec postgres psql -U postgres -d postgres

psql (18.0 (Debian 18.0-1.pgdg13+3))
Type "help" for help.

postgres=# SELECT * FROM product
id  |   sku    |          name           |   brand   |      model      |  category  |   color   | currency | stock |  price  
-----+----------+-------------------------+-----------+-----------------+------------+-----------+----------+-------+---------
   1 | ZIMPDOPD | Apple Mi Watch          | Apple     | Mi Watch        | Smartwatch | Rose Gold | USD      |     7 | 1410.29
   2 | O53YSHQL | Dell Moto G7            | Dell      | Moto G7         | Smartphone | Blue      | USD      |    75 | 1829.92
...
  99 | OJ3VPK7C | Samsung HD 450BT        | Samsung   | HD 450BT        | Headphones | Blue      | USD      |    56 | 1095.98
 100 | TG31HUXY | Apple EOS R5            | Apple     | EOS R5          | Camera     | Rose Gold | USD      |    64 | 1349.31
(100 rows)

```
