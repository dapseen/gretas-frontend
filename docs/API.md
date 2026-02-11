# Greta's Hope Foundation API — Frontend Reference

Quick reference for the public API. For machine-readable spec (Postman, codegen, Swagger UI), use **[openapi.yaml](openapi.yaml)**.

## Base URL & headers

- **Base URL:** All endpoints are under `/api`. Full URL = `{APP_URL}/api` (e.g. `https://api.example.com/api`).
- **Headers:** Send `Accept: application/json` and, for POST requests, `Content-Type: application/json`.
- **CORS:** Allowed origins include `FRONTEND_URL` and `http://localhost:3000`.

---

## Endpoints

### Posts

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/posts` | List published posts (newest first) |
| GET | `/api/posts/categories` | List post categories (value + label) |
| GET | `/api/posts/{slug}` | Get single post by slug (includes `body`) |

**GET /api/posts**

- **Query (optional):** `category` — one of `project`, `blog`, `success_story`.
- **Response 200:** Array of:
  - `id`, `title`, `slug`, `category`, `excerpt`, `coverImage`, `publishedAt` (ISO 8601).

**GET /api/posts/{slug}**

- **Response 200:** Same as list item plus `body`.
- **Response 404:** Post not found or not published.

**GET /api/posts/categories**

- **Response 200:** Array of `{ "value": "blog", "label": "Blog" }` (and `project`, `success_story`).

---

### Donations (Stripe Checkout)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/donations/checkout` | Create Stripe Checkout session |

**POST /api/donations/checkout**

- **Body (JSON):**
  - `amount` (required, integer, min 100) — pence/cents.
  - `currency` (optional, 3-letter, default `GBP`).
  - `donationType` (required): `one_time` or `recurring`.
  - `donorName` (required, string, max 255).
  - `donorEmail` (required, email, max 255).
- **Response 200:** `{ "checkoutUrl": "...", "sessionId": "..." }` — redirect user to `checkoutUrl`.
- **Response 422:** Validation errors (Laravel JSON format).

**Example request:**

```json
{
  "amount": 500,
  "currency": "GBP",
  "donationType": "one_time",
  "donorName": "Jane Doe",
  "donorEmail": "jane@example.com"
}
```

---

### Contact

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/contact` | Submit contact form |

**POST /api/contact**

- **Body (JSON):**
  - `name` (required, string, max 255).
  - `email` (required, email, max 255).
  - `subject` (required, string, max 255).
  - `message` (required, string, max 5000).
- **Response 200:** `{ "success": true, "message": "Thank you for your message. We will get back to you soon." }`.
- **Response 422:** Validation errors.

---

### Health

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |

- **Response 200:** `{ "status": "ok" }`.

---

## Validation errors (422)

Laravel returns JSON like:

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "email": ["The email field is required."],
    "amount": ["The amount must be at least 100."]
  }
}
```

---

## Backend-only (not for frontend)

- **POST /api/webhooks/stripe** — Stripe webhooks; server-to-server only. Do not call from the browser.
