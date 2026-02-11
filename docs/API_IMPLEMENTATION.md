# API Implementation Guide

This guide explains how to implement the Greta's Hope Foundation API in the frontend. For full endpoint details, see the [API reference](API.md). For machine-readable spec (Postman, codegen, Swagger UI), use [openapi.yaml](openapi.yaml).

## Overview

- **API reference:** [docs/API.md](API.md) — base URL, headers, CORS, and all endpoints.
- **OpenAPI spec:** [docs/openapi.yaml](openapi.yaml) — use for code generation or API tooling.

## Base URL and environment

Set the API base URL via `VITE_API_URL`. It must point at the API root (including `/api`).

- **Local:** `http://localhost:8000/api`
- **Example production:** `https://api.example.com/api`

See [README.md](../README.md) and `.env.example` for how to configure this.

## Client location

The frontend API client lives in **`src/lib/api.ts`**.

- **Generic helper:** `api<T>(endpoint, options)` — handles JSON headers, body, and non-OK responses.
- **Domain APIs:** `donationApi`, `contactApi`, `postsApi` — typed wrappers for each area.

All request/response types used by the client are defined in `api.ts` and mirror the OpenAPI schemas.

## Usage examples

### Donations (Stripe Checkout)

Used on the Donate page. Create a checkout session and redirect the user to Stripe.

```ts
import { donationApi } from '../lib/api'
import { redirectToCheckout } from '../lib/stripe'

const response = await donationApi.createCheckout({
  amount: 500,           // pence (min 100)
  currency: 'GBP',      // optional, default GBP
  donationType: 'one_time',
  donorName: 'Jane Doe',
  donorEmail: 'jane@example.com',
})
await redirectToCheckout(response.checkoutUrl)
```

### Contact form

Submit the contact form and show success or validation errors.

```ts
import { contactApi } from '../lib/api'

const response = await contactApi.submit({
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'General enquiry',
  message: 'Hello, I would like to know more.',
})
// response.success === true, response.message has thank-you text
```

### Posts

List posts (optionally by category), get a single post by slug, or list categories.

```ts
import { postsApi } from '../lib/api'

const posts = await postsApi.list()
const byCategory = await postsApi.list('blog')
const post = await postsApi.get('my-post-slug')
const categories = await postsApi.categories()
```

## Types

Request and response types are exported from `src/lib/api.ts`:

- **Donations:** `CreateCheckoutRequest`, `CheckoutResponse`
- **Contact:** `ContactRequest`, `ContactResponse`
- **Posts:** `Post`, `PostListItem`, `PostCategoryItem`
- **Errors:** `ValidationError` (422 response body)

They align with the OpenAPI component schemas in [openapi.yaml](openapi.yaml).

## Errors

- **Non-OK responses:** The client throws. The thrown error message comes from the response body when available.
- **422 validation errors:** The API returns Laravel-style JSON: `{ "message": "...", "errors": { "field": ["Error text"] } }`. The client can throw a custom error that exposes this (see `api.ts` and `ValidationError` type) so forms can show field-level errors.
- **Pattern:** Catch the error, check for `errors` on the parsed body, and map them to form fields (e.g. with React Hook Form `setError`).

## Backend-only (do not call from the browser)

- **POST /api/webhooks/stripe** — Stripe webhooks. Server-to-server only; do not call from the frontend.
