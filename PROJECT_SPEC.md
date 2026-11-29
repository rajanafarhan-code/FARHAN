# Gadget Gali — Project Specification

## Store
Gadget Gali: a Pakistani online store for mobile gadgets, kitchen tools, home essentials and viral products. Retail and wholesale. Currency PKR (Rs.). English UI.

## Stack
Next.js 14 App Router + TypeScript, Tailwind + shadcn/ui, Framer Motion (respect prefers-reduced-motion), Prisma + PostgreSQL on Neon (pooled DATABASE_URL + DIRECT_URL), NextAuth credentials with bcrypt and roles ADMIN/STAFF/CUSTOMER, Zod, React Hook Form, Zustand (cart), Recharts, Cloudinary (signed server-side uploads), pdf-lib (PDFs). Deploy on Netlify (free) + Neon (free). Everything must work on serverless: never rely on local files or SQLite in production.

## Design
- Two brand colors only, stored in settings and applied as CSS variables (default Navy #0A1128 and Amber #FFB400), neutrals white/gray. The admin can change both in Admin > Settings > Colors; reject combinations with poor contrast (white text on the main color >= 4.5, accent vs main >= 3.5). Light and dark mode.
- Poppins headings, Inter body. Mobile-first, premium and professional (no gimmicky floating animations).
- Motion: running announcement bar, a hero "video-like" reel (two columns of product cards scrolling in opposite directions, pause on hover), optional hero background video (MP4 URL set in admin), scroll reveals, page transitions, card hover lift, cart bump.

## Business rules (very important)
1. Never trust the client for prices, discounts, shipping or stock. Compute totals on the server from the database.
2. Customers must never see stock quantities. Public APIs and pages expose only inStock and lowStock booleans. When lowStock, show "Selling fast. Only a few pieces left" (threshold in settings, default 5). Never invent scarcity, sales counts, reviews or "X people bought this". Show such things only from real data.
3. Invoices are for the admin only. Customers never get an invoice. The admin can download an invoice PDF and a parcel slip PDF for a single order, and one PDF with slips for all orders to ship. Parcel slip: customer name, phone, full address, city, items, COD amount to collect (or PREPAID), courier, tracking number.
4. Real-time tracking: the customer enters order number + phone on /track. Status, courier, tracking number and timestamped history come from the database and refresh automatically every 5 seconds. Rate limit lookups and return a generic "not found" for wrong combinations.
5. Orders: guest checkout; Cash on Delivery, JazzCash, Easypaisa, bank transfer (the admin enters account details in settings; the customer may add a transaction ID). Order numbers GG-1001, GG-1002... Statuses: Pending, Confirmed, Packed, Shipped, Delivered, Cancelled, with history. Stock is deducted in a database transaction when the order is created and restored when cancelled.
6. Spend rewards (admin-editable tiers like spend 1500 = Rs.100 off, spend 2500 = 10% off), free-delivery threshold, delivery fee, wholesale price breaks (10+ pieces X% off, 50+ pieces Y% off) and coupon codes (percent or flat, minimum order, expiry, usage limit). Only the single best discount applies. Show a progress nudge ("Add Rs. 510 more to get Rs. 250 off") in the cart drawer, checkout and product page.
7. Reviews: customers submit, the admin approves; show only approved reviews; the admin may add a review the owner really received.
8. After an order show "Thank you, <name>!" with order number, a phone-confirmation message, total, savings, and Track / Continue shopping buttons.

## Storefront
Home (announcement bar, hero + reel, categories, spend-more-save-more cards, products, real flash-sale countdown set by admin and hidden when expired, reviews, how ordering works, wholesale CTA, footer). Shop (search, category, price and in-stock filters, sorting). Product page at /product/[slug] (gallery, price and savings, quantity, Add to cart + Buy it now, specs table, description, related products, share buttons, sticky mobile buy bar). Cart drawer. Full-page /checkout, Shopify-style two columns: contact, delivery with Pakistani provinces, shipping method, payment, order summary with discount code; the Buy it now flow has an "Add more items" button. Also /thank-you, /track, /wholesale (tiers + inquiry form), /about, /contact, /faq and policy pages. All store text is editable from admin settings.

## Admin (/admin, role protected)
Dashboard (real sales, orders, customers, orders to ship, 7/30/90-day chart, low stock, recent orders). Orders (search/filter, order detail page with items, customer, notes, status change with history, courier + tracking number, single-order invoice and slip downloads, bulk slips). Products (add/edit/delete, multiple Cloudinary images, description, specs, category, price and old price, stock, slug, SEO title/description, copy-link button). Inventory (adjustments with reason, history). Customers. Coupons. Reviews moderation. Inquiries inbox. Settings (store name, logo symbol, colors, announcement text, hero text/video, delivery fee, free-delivery threshold, wholesale %, rewards tiers, low-stock threshold, payment details, phone/WhatsApp/email/hours, FAQ editor, about text, policy lines, SEO defaults, sale end time, website address). AI assistant. Links and ads (UTM link builder per product and a Meta catalog CSV feed). 

## SEO
Server-rendered pages, clean URLs (/product/[slug], /category/[slug]), generateMetadata per page, Open Graph, canonical URLs, JSON-LD (Product with PKR price and availability, FAQPage, Organization, BreadcrumbList), sitemap.ts, robots.ts, alt text, next/image, ISR where safe, Lighthouse 90%+. Public route /feed/meta.csv for the Meta catalog.

## Security
Hashed passwords, Zod validation on every input, rate limiting on login, order lookup, review and inquiry forms, sanitize all text, admin guards on both pages and API routes, secrets only in env vars, documented .env.example.

## PHASES
1. FOUNDATION
2. STOREFRONT PAGES
3. CART, CHECKOUT, TRACKING
4. ADMIN CORE
5. ADMIN ORDERS AND SETTINGS
6. SEO AND PERFORMANCE
7. ADMIN AI ASSISTANT
8. REVIEW AGAINST THE SPEC
9. DEPLOY PREP
