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
4. Set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` (at least 12 characters)
5. Run `npm install`
6. Run `npx prisma generate`
7. Run `npx prisma migrate dev --name init`
8. Run `npm run db:seed`
9. Run `npm run dev`

The seed creates product and category catalog records with zero stock; set verified stock counts before enabling sales. The seed does not create fake orders, reviews, or sales metrics, and hashes the configured admin password with bcrypt.
