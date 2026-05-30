# lex-test-nextjs-shop

A deliberately small, realistic **German Next.js shop** — used as a test case for
[Lex-Orchestra](https://lex-orchestra.com), the open-source compliance-document
generator.

It is the **"typical SaaS without AI"** counterpart to the AI-heavy max-case repo.
There is **no AI/LLM** anywhere in this stack — by design.

## Stack

| Concern | Service |
|---|---|
| Framework | Next.js 16 (App Router) |
| Payments | **Stripe** (US sub-processor → SCC relevant) |
| Transactional email | **Postmark** (newsletter double opt-in, contact form) |
| Database | **self-hosted PostgreSQL** (`docker-compose.yml`, not a managed cloud DB) |
| ORM | Drizzle |

## Endpoints

- `POST /api/checkout` — create a Stripe PaymentIntent, store the order
- `POST /api/newsletter` — store subscriber, send Postmark confirmation
- `POST /api/contact` — store message, notify owner via Postmark

## Why no AI

This repo exists to verify that Lex-Orchestra generates **only the legally relevant
documents**: a no-AI stack must **not** receive a DSFA / KI-Policy / KI-System doc or
an EU-AI-Act manifest (no Art. 35 trigger, no AI Act scope). Expected output set:
**AVV, TOM, VVT, SCC (Stripe US), Scan-Report** — five documents, no AI documents.

## Run locally

```bash
cp .env.example .env       # fill in real keys
docker compose up -d       # start Postgres
npm install && npm run db:push && npm run dev
```
