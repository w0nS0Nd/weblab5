# Backend Labs 5 — NestJS + Keycloak (Products API)

Готовий репозиторій для ЛР№5: аутентифікація та авторизація NestJS за допомогою Keycloak і `nest-keycloak-connect`.
Ролі: **ProductsApiViewer** (перегляд) та **ProductsApiWriter** (редагування).
Swagger включає **authorization_code** і **client_credentials** потоки.

## Швидкий старт

### 1) Keycloak (Docker)
```bash
docker compose up -d
# Консоль: http://localhost:8080 (admin / admin)
```

### 2) Створіть у Keycloak
- **Realm**: `Demo-Realm`
- **Client**: `products-app` (OIDC, Client authentication: ON, Standard flow: ON, Service accounts: ON)
- **Redirect URIs**:
  - `http://localhost:3000/docs/oauth2-redirect.html`
  - `https://oauth.pstmn.io/v1/callback` (для Postman)
- **Client secret**: скопіюйте
- **Client Roles** (`Clients → products-app → Roles`):
  - `ProductsApiViewer`
  - `ProductsApiWriter`
- **Users**: створіть користувача(ів), видайте ролі у **Role mappings → Client roles (products-app)**
- **Service account roles** (для client_credentials): призначте потрібні ролі клієнту `products-app`

### 3) API
```bash
cp .env.sample .env
# відредагуйте KC_SECRET, при потребі інші змінні

npm i
npm run start:dev

# Swagger: http://localhost:3000/docs
# Публічний health: GET http://localhost:3000/products/public-health
```

## Тестування авторизації

### Swagger (authorization_code)
1. Відкрийте Swagger → **Authorize**.
2. Пройдіть логін у Keycloak користувачем із роллю.
3. Виконайте:
   - `GET /products` або `GET /products/{id}` → потребує `ProductsApiViewer`.
   - `POST/PUT/DELETE /products` → потребує `ProductsApiWriter`.

### Postman
- **Authorization Code**:
  - Auth URL: `http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/auth`
  - Token URL: `http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/token`
  - Client ID/Secret: з Keycloak
  - Callback URL: `https://oauth.pstmn.io/v1/callback`
  - Scopes: `openid profile email`
- **Client Credentials**:
  - Token URL: як вище
  - Client ID/Secret: з Keycloak (ролі беруться з *Service account roles*)

### cURL (client_credentials)
```bash
ACCESS_TOKEN=$(curl -s -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials&client_id=products-app&client_secret=YOUR_SECRET" \
  http://localhost:8080/realms/Demo-Realm/protocol/openid-connect/token | jq -r .access_token)

curl -H "Authorization: Bearer $ACCESS_TOKEN" http://localhost:3000/products
```

## Структура
```
backend-labs-5/
├─ docker-compose.yml         # Keycloak
├─ .env.sample                # приклад змінних оточення
├─ src/
│  ├─ app.module.ts
│  └─ products/
│     ├─ products.controller.ts
│     └─ products.service.ts
├─ package.json
├─ tsconfig.json
├─ tsconfig.build.json
├─ nest-cli.json
├─ README.md
└─ docs/                      # додайте скріншоти налаштувань/перевірок
```

## Ендпоінти
- `GET /products/public-health` — публічний, без токена
- `GET /products` — **ProductsApiViewer**
- `GET /products/{id}` — **ProductsApiViewer**
- `POST /products` — **ProductsApiWriter**
- `PUT /products/{id}` — **ProductsApiWriter**
- `DELETE /products/{id}` — **ProductsApiWriter**

## Що додати в звіт (репозиторій)
- Заповнений `README.md` (цей файл) із кроками
- `docker-compose.yml`
- `.env.sample`
- Код (`src/...`)
- `docs/` зі скріншотами:
  - налаштування клієнта і ролей у Keycloak
  - призначення ролей користувачу та service account
  - успішна авторизація у Swagger, приклади 200/403
- `postman_collection.json` (додається тут)

Успіхів!
