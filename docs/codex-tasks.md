# Codex Tasks

## Prompt #1

Create a clean IvoGo project foundation with Next.js, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Lucide React, Zod, React Hook Form, and TanStack Query.

## Completed Foundation Scope

- Next.js App Router with `src/`.
- TypeScript, Tailwind CSS, and ESLint.
- Import alias `@/*`.
- Shadcn UI setup with `button`, `card`, `input`, `badge`, and `avatar`.
- TanStack Query provider in `src/providers/app-providers.tsx`.
- Mobile-first splash homepage for IvoGo.
- Documentation for V1 product direction and official stack.

## Not In Scope Yet

- Authentication.
- Prisma or database schema.
- CinetPay payments.
- Ably realtime chat.
- ImageKit uploads.
- Google Maps.
- Google Vision OCR.
- Admin tools.

## Prompt #2

Created the first frontend-only mobile product screens and reusable mobile design components.

Completed:
- Mobile design system components.
- Splash / landing screen.
- Onboarding screen.
- Phone login mock with React Hook Form and Zod validation.
- OTP verification mock.
- Home dashboard mock.

Still not in scope:
- Clerk authentication.
- SMS sending.
- Prisma/database work.
- CinetPay payments.
- Ably realtime chat.
- ImageKit uploads.
- Google Maps.
- Google Vision OCR.

## Prompt #3

Created the traveler trip discovery flow using frontend-only mock data.

Completed:
- Trip search UI.
- Trip results list.
- Mock trip data.
- Trip details page.
- Driver preview.
- Vehicle preview.
- Route preview.
- Seat and price preview.
- Rules preview.
- Safety and payment explanation.

Still not in scope:
- Backend search.
- Reservation page implementation.
- Payment collection.
- Google Maps API.
- Realtime chat.

## Prompt #4

Created the mock traveler reservation flow with frontend-only business logic.

Completed:
- Seat selection page.
- Reservation summary page.
- Mock payment page.
- Reservation success page.
- QR code ticket.
- Reservation fee calculation helpers.
- Payment split explanation.

Still not in scope:
- Real CinetPay integration.
- Booking persistence through Prisma.
- Server-side QR verification.
- Real reservation cancellation or credit logic.

## Prompt #5

Created the driver-side onboarding and publishing prototype using frontend-only local state.

Completed:
- Become driver page.
- Driver verification checklist.
- License upload mock.
- Vehicle information form.
- Vehicle photo upload mock.
- Driver dashboard.
- Publish trip form.
- My published trips page.
- Mock localStorage driver, vehicle, and trip storage.

Still not in scope:
- Real document upload.
- ImageKit integration.
- Google Vision OCR.
- Admin verification.
- Passenger list or QR scanner.

## Prompt #6

Created the driver trip management prototype using frontend-only mock data and local boarding state.

Completed:
- Driver trip detail and status page.
- Passenger list page.
- Mock QR scanner page.
- Single-use QR boarding validation mock.
- Boarding progress UI.
- Start trip action after at least one passenger boards.
- Complete trip action and completed trip recap.
- 24-hour post-trip chat availability placeholder.
- Anti-fraud explanations for QR scan, trip start, cancellation, and IvoGo Credit rules.

Still not in scope:
- Real camera QR scanner.
- Server-side QR validation.
- Backend booking persistence.
- Ably chat implementation.
- Cancellation review workflow.
- Real traveler payment or CinetPay integration.

## Prompt #7

Created the group chat UI prototype using frontend-only mock data and local state.

Completed:
- Messages list page.
- Group chat page.
- Chat participants strip.
- Text messages.
- 60-second voice message recorder.
- Audio message player.
- Anti-contact filtering.
- Chat locked/open/read-only states.
- 24h post-trip chat rule.

Still not in scope:
- Ably realtime chat.
- ImageKit voice upload.
- Prisma chat persistence.
- Push notifications.
- Voice or video calls.
- Audio moderation.

## Prompt #8

Created the IvoGo Credit prototype using frontend-only local state.

Completed:
- IvoGo Credit wallet page.
- Credit history page.
- Credit transaction ledger mock.
- Credit balance calculation.
- Apply credit to reservation summary.
- Mock payment support for partial or full credit.
- Credit usage transaction after reservation.
- Credit rules explanation.

Still not in scope:
- Prisma credit ledger persistence.
- Server-side credit validation.
- Manual review workflow.
- Real driver cancellation investigation.
- Refunds or cash withdrawal.

## Prompt #9

Created the user profile and settings prototype using frontend-only local state.

Completed:
- User profile page.
- Edit profile page.
- Profile photo mock upload.
- Role status card.
- Account verification card.
- Settings page.
- Notification settings.
- Privacy and safety page.
- Mock profile/settings localStorage.

Still not in scope:
- Clerk profile integration.
- Prisma/Neon profile persistence.
- ImageKit profile photo uploads.
- Real sign out or account deletion.
- Phone number change workflow.

## Prompt #10

Created the ratings and reviews prototype using frontend-only local state.

Completed:
- Reviews overview page.
- My reviews page.
- Traveler rates driver page.
- Driver rates passengers page.
- Star rating input.
- Review tags.
- Review cards.
- Review summary.
- Review eligibility helpers.
- Mock review storage.
- Duplicate review prevention.
- Contact info filtering in review comments.

Still not in scope:
- Prisma/Neon review persistence.
- Server-side review eligibility enforcement.
- Reports or disputes for review abuse.
- Admin moderation.

## Prompt #11

Created the reports, disputes, and driver cancellation verification prototype using frontend-only local state.

Completed:
- Reports center.
- Submit report form with Zod validation and contact filtering.
- Report detail page and status timeline.
- Disputes overview.
- Driver cancellation page.
- Traveler cancellation confirmation page.
- Cancellation response analysis helper.
- Mock report, dispute, and response storage.
- Anti-fraud cancellation explanation.

Still not in scope:
- Prisma/Neon persistence.
- Admin review dashboard.
- Automatic credit issuance.
- Server-side cancellation and boarding enforcement.
- Production notifications to travelers.

## Prompt #12

Created the IvoGo admin dashboard prototype using frontend-only local state.

Completed:
- Admin login mock.
- Admin dashboard overview.
- Driver verification queue and detail.
- Approve/reject driver mock.
- Reports management and status updates.
- Disputes management and credit decision mock.
- User management and account status actions.
- Trip management and suspicious-trip flags.
- Review moderation.
- Analytics overview with CSS bars.
- Admin action audit mock.

Still not in scope:
- Clerk admin roles and permissions.
- Prisma/Neon persistence.
- Server-side credit ledger updates.
- Production document review and OCR.
- Secure account suspension or trip moderation enforcement.

## Admin Notifications and Filters

Extended the admin prototype with communication and list-management tools.

Completed:
- Custom admin notification composer.
- Audience targeting for everyone, travelers, drivers, or one user.
- In-app notification inbox with unread counts and read actions.
- Mock priority and delivery channel selection.
- Search and filters for drivers, reports, disputes, users, trips, reviews, and notification history.
- Analytics search, category filters, and mock period views.
- Notification sends recorded in the local admin audit history.
- Quick notification dialogs on user and driver lists, with individual and whole-audience actions.
- Suggested user and driver messages that remain fully editable before sending.

Still not in scope:
- Cross-device notification delivery.
- Push or SMS provider integration.
- Server-side audience resolution and delivery jobs.
- Production analytics aggregation.
