# Public Website Backend Integration Guide

This document defines the expected NestJS API contracts used by the public-facing corporate website in `frontend/src/services/api.ts`.

## Configuration Environment Variables (`frontend/.env`)

- `VITE_API_BASE_URL` — Base URL of the NestJS backend (defaults to same-origin `/api/...` with Vite dev proxy pointing to `http://localhost:3000`).
- `VITE_CMS_LOGIN_URL` — Optional external login URL if the existing Company Management System runs on a separate domain/port. Defaults to internal route `/login`.
- `VITE_GOOGLE_MAPS_EMBED_URL` — Embeddable Google Maps iframe URL for the Contact page.
- `VITE_WHATSAPP_NUMBER` — International phone number for WhatsApp B2B inquiry links.
- `VITE_CAPTCHA_PROVIDER` — `none` | `turnstile` | `recaptcha`.
- `VITE_CAPTCHA_SITE_KEY` — Public site key when CAPTCHA verification is enabled.
- `VITE_SITE_URL` — Canonical site origin used for metadata and `sitemap.xml`.

---

## Implemented & Expected Endpoints

### 1. Public Website Inquiries (Required)

- **Endpoint**: `POST /api/website/inquiries`
- **Credentials**: HTTP-only cookies enabled (`withCredentials: true`)
- **Request JSON Payload**:
  ```json
  {
    "fullName": "string",
    "companyName": "string",
    "email": "string",
    "phoneNumber": "string",
    "inquiryType": "General Inquiry | Product Inquiry | Manufacturing Inquiry | Job Work Inquiry | Business Partnership | Other",
    "productOrService": "string (optional)",
    "subject": "string",
    "message": "string",
    "captchaToken": "string (optional)"
  }
  ```
- **Expected Success Response (`201 Created` / `200 OK`)**:
  ```json
  {
    "success": true,
    "inquiryId": "string",
    "referenceNumber": "string (optional)",
    "message": "string (optional)"
  }
  ```
- **Recommended Backend Protections**:
  - Server-side `class-validator` DTO validation matching field constraints
  - Server-side rate limiting (`@nestjs/throttler`) per IP/window
  - Optional CAPTCHA token verification (Cloudflare Turnstile or Google reCAPTCHA)
  - Reject requests where `websiteHoneypot` is non-empty

### 2. Dynamic Product Catalog (Optional / Documented)

- **List Endpoint**: `GET /api/website/products`
- **Detail Endpoint**: `GET /api/website/products/:slug`
- **Fallback Behavior**: Displays clearly labeled configurable placeholder products from `frontend/src/data/products.ts` until the API returns live catalog entries.

### 3. Dynamic Gallery (Optional / Documented)

- **Endpoint**: `GET /api/website/gallery`
- **Fallback Behavior**: Displays replaceable temporary industrial photos from `frontend/src/data/gallery.ts` until the API returns live items.
