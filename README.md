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

To be able to test the products api:
- Import in your local Postman the collection `products/applydigital.postman_collection.json`
- In Postman define the environment variables, you will need the following:
```
CONTENTFUL_SPACE_ID=
CONTENTFUL_ACCESS_TOKEN=
CONTENTFUL_ENVIRONMENT=
CONTENTFUL_CONTENT_TYPE=
BASE_URL=http://localhost:3000

```
- In the Postman collection go to the `products/GET products` request and test product listing using
the different query param filters

- In the Postman collection go to the `products/DELETE products` for example `/api/products/57`.
Soft delete has being implemented. When a product has the field `deletedAt` set, it won't be
shown on product listing

## Authentication Endpoints

The API now includes JWT-based authentication. You must sign up and log in to access protected routes such as the reports API.

### Signup

POST /auth/signup

Body:
```json
{
"email": "user@example.com
",
"password": "strongpassword"
}
```

Response:
```json
{
"message": "User registered successfully",
"email": "user@example.com
"
}
```

### Login

POST /auth/login

Body:
```json
{
"email": "user@example.com
",
"password": "strongpassword"
}
```

Response:
```json
{
"access_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

Use the token from the response in the Authorization header to access protected routes:
```
Authorization: Bearer <access_token>
```

## Reports API

A new Reports module was added. It provides analytics over the product dataset.

### Get Percentage of Deleted Products

GET /api/reports/percentage-of-deleted-products

Authentication: ✅ Required (JWT Bearer Token)

Headers:
```
Authorization: Bearer <access_token>
```

Example Response:
```json
{
"deletedPercentage": 23
}
```

This endpoint returns the percentage of products that have been soft-deleted (where deletedAt is set).