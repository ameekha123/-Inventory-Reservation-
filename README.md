# Inventory Reservation System

This project is a simple inventory reservation system built as part of the Allo Engineering take-home exercise.

The main problem this project tries to solve is inventory overselling during checkout. In a real checkout flow, payment is not always instant and may take some time to complete. During that period, multiple users could attempt to purchase the same item. To avoid selling unavailable stock while also avoiding unnecessary stock blocking, this system introduces temporary inventory reservations.

When a user reserves an item, the requested quantity is temporarily held and marked as reserved. If the purchase succeeds, the reservation is confirmed. If the user cancels or the reservation expires, the stock is released and becomes available again.

The application was built using Next.js with the App Router, TypeScript, Prisma and Supabase PostgreSQL. Prisma is used as the ORM layer to manage database operations and Supabase is used as the hosted database.

The system includes product and warehouse management, inventory tracking, reservation creation, confirmation and release flows, along with dashboard and analytics pages to visualize inventory information.

The database is designed around four main entities: Product, Warehouse, Inventory and Reservation. Inventory stores both total stock and reserved stock so that available stock can be calculated dynamically instead of permanently reducing inventory during checkout.

The reservation lifecycle in the application follows:

```text
Reserve
↓
PENDING
↓
CONFIRMED
↓
RELEASED
```

To run the project locally, install dependencies, configure the environment variables, run Prisma migration and seed commands, and start the development server.

```bash
npm install
npx prisma migrate dev
npx prisma generate
npx tsx prisma/seed.ts
npm run dev
```

Create a `.env` file and configure:

```env
DATABASE_URL=
DIRECT_URL=
```

For reservation expiry, the current implementation stores an expiry timestamp (`expiresAt`). In a production environment this can be extended using scheduled cleanup jobs, background workers or a cron-based approach.

If I had more time, I would improve concurrency handling further, introduce Redis for reservation locking and expiry management, add idempotency support and improve analytics and overall UI polish.

This project was built to focus on correctness of the reservation flow, clear API design and a complete end-to-end experience rather than production-scale optimization.

Ameekha Sherin 22MID0252

