# IvoGo Tech Stack

## Official V1 Stack

Frontend:
- Next.js
- Tailwind CSS
- Shadcn UI
- Framer Motion

Backend:
- Next.js API Routes / Route Handlers
- Prisma
- Neon PostgreSQL

Auth:
- Clerk Phone OTP

Realtime:
- Ably

Payment:
- CinetPay

Images and voice messages:
- ImageKit

OCR:
- Google Vision OCR

Maps:
- Google Maps

Deployment:
- Vercel

## Current Foundation

This first setup includes only the frontend foundation, UI primitives, project structure, and TanStack Query provider. Prisma, Clerk, Ably, CinetPay, ImageKit, Google Maps, and Google Vision OCR are intentionally not implemented yet.

## Driver Upload Notes

ImageKit and Google Vision OCR will be integrated later. Current driver license and vehicle photo upload pages are frontend mocks only.

## Chat Notes

- Ably will power realtime chat later.
- ImageKit will store voice message audio later.
- This prototype uses local state and local object URLs only.

## Credit Notes

- IvoGo Credit prototype uses localStorage.
- Production will use Prisma + Neon PostgreSQL.
- Balance will be calculated from credit ledger transactions.

## Profile Notes

- Profile data is mocked with localStorage for now.
- Production will use Clerk for identity and Prisma/Neon for app profile data.
- Profile images will later be uploaded to ImageKit.

## Review Notes

- Reviews are mocked with localStorage for now.
- Production reviews will use Prisma + Neon PostgreSQL.
- Review eligibility will be enforced server-side.

## Reports and Disputes Notes

- Reports, disputes, and cancellation responses are mocked with localStorage for now.
- Production persistence will use Prisma with Neon PostgreSQL.
- The admin dashboard will review reports and disputes before final credit decisions.
- Boarding and cancellation eligibility must be enforced server-side in production.

## Admin Dashboard Notes

- The admin dashboard is mocked with localStorage for now.
- Production admin access will use Clerk roles and permissions.
- Admin data and moderation decisions will use Prisma with Neon PostgreSQL.
- Admin audit logs must be stored in the database with secure admin identity.
- Credit approval and account suspension must be enforced server-side.

## Notification and Analytics Notes

- Admin in-app notifications are mocked with localStorage.
- Push and SMS delivery are not connected.
- Production notifications require authorized Route Handlers, persisted recipient records, delivery jobs, and provider status tracking.
- Analytics period values are local demo projections until dated platform events can be aggregated server-side.
