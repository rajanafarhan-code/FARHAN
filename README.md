# Gadget Gali

A Pakistani gadgets storefront built with Next.js 14, TypeScript, Tailwind CSS and Prisma.

## Local setup
1. Install Node.js 20+ and SQLite-compatible Prisma tooling.
2. Copy `.env.example` to `.env` and set a unique `NEXTAUTH_SECRET`.
3. Run `npm install`.
4. Run `npx prisma generate && npx prisma migrate dev --name init`.
5. Run `npm run db:seed` to load the sample catalog.
6. Run `npm run dev` and open http://localhost:3000.

Demo admin email: `admin@gadgetgali.pk`; seed password: `ChangeMe123!`. The seed currently hashes this password for demonstration; change it immediately and use a production-grade password hashing implementation before real deployment.

## Deployment
Use PostgreSQL in production: configure `DATABASE_URL`, update the Prisma datasource provider to `postgresql`, run migrations in your release pipeline, and set `NEXTAUTH_URL` and a cryptographically random `NEXTAUTH_SECRET`. Configure image hosting, backups, rate limiting, payment verification and email delivery before accepting live orders. Deploy on Vercel with the build command `npm run build`.

## Scope
This repository is the foundation for Gadget Gali. Payment integrations, real fulfillment, upload storage, staff permissions and production authentication hardening require provider credentials and operational configuration; do not treat demo credentials or payment instructions as production-ready.
