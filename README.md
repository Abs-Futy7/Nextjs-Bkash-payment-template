# bkash-with-nextjs

Next.js template integrating bKash checkout flows and token persistence.

## Overview

This repo demonstrates a minimal Next.js (App Router) integration for creating bKash payments and receiving callbacks. It includes:
- API routes to initiate a payment and to accept bKash callbacks.
- A small service module that wraps bKash HTTP calls.
- A MongoDB-backed model for storing bKash tokens.

This project is intended as a starting point — adapt it to your production needs (security, error handling, secrets management, logging).

## Prerequisites

- Node.js 18+ and npm installed
- A running MongoDB instance (local or hosted)
- bKash checkout credentials (username, password, app key/secret, base URL)

## Install

Clone the repo and install dependencies:

```powershell
cd e:\WebDev\Next\bkash-with-nextjs
npm install
```

Available npm scripts (from `package.json`):

- `npm run dev` — run the app in development (Next dev server)
- `npm run build` — build for production
- `npm run start` — start the production server (after build)

## Environment

Copy `.env.example` to `.env` and fill values. Required env variables (as found in `.env.example`):

```
BKASH_CHECKOUT_URL_USER_NAME=''
BKASH_CHECKOUT_URL_PASSWORD=''
BKASH_CHECKOUT_URL_APP_KEY=''
BKASH_CHECKOUT_URL_APP_SECRET=''
BKASH_BASE_URL=''

MONGO_URI=""
```

- `BKASH_BASE_URL`: bKash API base (sandbox or production).
- The other `BKASH_*` values are credentials required by the `services/bkash.ts` wrapper.
- `MONGO_URI`: MongoDB connection string used by `config/db.ts`.

Keep secrets out of source control and use a secure secret store for production.

## Project Structure

- `app/` — Next.js App Router pages and API routes
  - `app/api/make-payment/route.ts` — API endpoint to initiate a bKash payment
  - `app/api/callback/route.ts` — Endpoint intended for bKash callbacks (confirmation/notification)
  - `app/success` and `app/cancel` — simple pages for payment results
- `services/bkash.ts` — small wrapper around bKash HTTP calls
- `config/db.ts` — MongoDB connection helper
- `model/bkashToken.ts` — Mongoose model for storing bKash tokens

## API Notes

- POST `/api/make-payment` — triggers the payment creation flow. The route uses `services/bkash.ts` to call bKash APIs and typically returns a checkout token/URL that a frontend can use to redirect the user to the bKash checkout.

- POST `/api/callback` — receives callbacks from bKash. Implement proper verification (signature/nonce/headers) according to bKash docs before trusting the payload.

The exact request/response formats are implemented in the corresponding files under `app/api/` — review them to understand expected payloads.

## Database

The example stores token information via `model/bkashToken.ts`. Ensure `MONGO_URI` points to a writable MongoDB instance before starting the app.

## Development

1. Add environment variables to `.env`.
2. Start the dev server:

```powershell
npm run dev
```

3. Open `http://localhost:3000` and exercise the flows (or call the API routes directly).

## Testing & Deployment

- For production, build with `npm run build` and run `npm run start`.
- Containerize or deploy to a platform that supports Next.js (Vercel, Azure Static Web Apps, Netlify with adapters, or a Node server host).

## Security & Production Notes

- Do not store secrets in source control.
- Validate and verify all incoming callbacks from bKash.
- Add robust error handling and retry logic around network calls to payment providers.
- Use HTTPS in production.

## Where to look in this repo

- `services/bkash.ts` — bKash API helper
- `app/api/make-payment/route.ts` — payment creation flow
- `app/api/callback/route.ts` — callback handling
- `config/db.ts` — DB connection initialization
- `model/bkashToken.ts` — token model

If you'd like, I can also:
- Add example POST payloads for the API endpoints.
- Create a small Postman collection demonstrating the flows.

---

If you want me to run the app locally here and verify endpoints, tell me and I'll start the dev server and try a quick smoke test.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Documentation

- **bKash Developer Docs:** https://developer.bka.sh/

