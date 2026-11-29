# Gadget Gali

Gadget Gali is a Pakistani e-commerce storefront for gadgets and everyday essentials.

## Technology

- Next.js 14 App Router
- TypeScript and Tailwind CSS
- Prisma with PostgreSQL on Neon
- NextAuth credentials
- Zustand, Zod, React Hook Form, Framer Motion

## Local setup

1. Install Node.js 20+
2. Copy `.env.example` to `.env.local`
3. Set `DATABASE_URL` to a Neon pooled PostgreSQL connection and `DIRECT_URL` to a direct connection
4. Run `npm install`
5. Run `npx prisma generate`
6. Run `npx prisma migrate dev --name init`
7. Run `npm run db:seed`
8. Run `npm run dev`

The seed creates categories and 34 products. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before seeding; the seed never uses a fixed password.
