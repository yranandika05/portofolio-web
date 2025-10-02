# API Contracts and Integration Plan

Status: Frontend implemented with mocks. This document defines the backend contract and how we will integrate.

## Endpoints

1) POST /api/contact
- Purpose: Send an email to CONTACT_TO via Gmail SMTP
- Request Body (JSON):
  {
    "name": string (1..80),
    "email": string (valid email),
    "message": string (1..3000)
  }
- Rate limit: 5 requests per 60 seconds per IP (in-memory)
- Responses:
  • 200: { ok: true, id: string }
  • 422: { detail: "validation error message" }
  • 429: { detail: "Too many requests" }
  • 503: { detail: "Email service not configured" } (missing env vars)
  • 500: { detail: "Failed to send email" }

- Environment variables (backend/.env):
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=465
  SMTP_USER=yohanesranandika@gmail.com
  SMTP_PASS=<Gmail App Password>
  CONTACT_TO=yohanesranandika@gmail.com

Note: We will only append these variables; existing protected env values will not be changed.

## Frontend integration
- Replace mockSubmitContact with a real POST to `${process.env.REACT_APP_BACKEND_URL}/api/contact`.
- Behavior:
  • If 200 => show success toast and reset form
  • If 503 (not configured) => show toast and fallback to mock local save to preserve UX
  • If 429 => show rate limit toast
  • Else => show generic error toast

## Mocked Data (src/mock.js)
- site (identity, links)
- about summary
- skills groups
- experience (roles, education, certifications)
- projects array with case-study fields and images (placeholders)
- mockSubmitContact (localStorage-based) for frontend-only fallback

## Implementation Notes
- FastAPI router prefix: /api (required by ingress rules)
- No database used for the contact flow
- Email sending performed in a threadpool to avoid blocking the event loop
- IP extraction via X-Forwarded-For (first value) fallback to request.client.host

## Migration to Next.js App Router
- The above contract remains the same; swap the backend to a Next.js route (`app/api/contact/route.ts`) using Nodemailer, keeping the same request/response shape and rate limiting semantics.
