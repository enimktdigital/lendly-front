# Lendly Front

Standalone Angular application for Lendly, prepared for deployment on Vercel.
The API, worker, database and central documentation are maintained in
[`enimktdigital/lendly-back`](https://github.com/enimktdigital/lendly-back).

## Requirements

- Node.js 22.22.3+
- pnpm 11.10+

## Local setup

1. Copy `.env.example` to `.env` and provide the public Firebase configuration
   and the backend API URL.
2. Install dependencies:

   ```bash
   corepack pnpm install
   ```

3. Start the application:

   ```bash
   corepack pnpm dev
   ```

The application runs at `http://localhost:4200`.

## API contract

The backend owns the canonical OpenAPI document at `openapi/openapi.yaml`.
Generated TypeScript types are committed under
`src/app/core/api/generated/api-types.ts`, so the frontend does not depend on a
backend workspace package.

After a backend contract change is published, regenerate the types:

```bash
corepack pnpm api:generate
```

Contract changes must be published in `lendly-back` before the corresponding
frontend update.

## Validation

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```
