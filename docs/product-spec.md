# IvoGo Product Spec

IvoGo V1 is a mobile-first PWA for ride-sharing and carpooling in Côte d’Ivoire.
The first release should focus on a trustworthy traveler and driver flow before adding broader operations and admin tooling.

## V1 Product Rules

- Mobile-first PWA.
- Traveler pays only the reservation fee through IvoGo.
- Traveler pays the trip price directly to the driver at the departure point.
- Group chat unlocks after reservation payment.
- Group chat supports text and voice messages.
- Voice messages are limited to 60 seconds.
- QR code is generated after successful reservation payment.
- Driver scans QR code when passenger boards.
- Chat remains open for 24 hours after trip completion, then becomes read-only.
- Traveler cancellation never gives refund or IvoGo Credit.
- Driver cancellation only gives IvoGo Credit after confirmation that the trip did not happen.

## Design Direction

- Use IvoGo brand colors: Black `#0B0B0F`, Orange `#FF7A00`, Green `#16A34A`, White `#FFFFFF`.
- The product should feel modern, clean, African, mobile-first, trustworthy, and investor-ready.

## Traveler Discovery Flow

1. Traveler searches for a trip between two cities.
2. Traveler opens a trip details page from the available results.
3. Traveler checks the driver, vehicle, route, meeting point, price, and available seats.
4. Traveler continues to reservation in a future step.

Discovery screens must clearly explain that IvoGo does not collect the trip price. IvoGo only collects the reservation fee, and the traveler pays the trip price directly to the driver at the departure point.

## Reservation Flow V1

1. Traveler selects seats.
2. IvoGo calculates the reservation fee.
3. Traveler pays only the reservation fee through IvoGo.
4. Traveler receives a QR code after successful payment.
5. Group chat unlocks after payment.
6. Traveler pays the trip price directly to the driver at departure.
7. Driver scans QR code to confirm boarding.

The reservation fee is charged per seat. The trip price itself is never collected by IvoGo in V1.

## Driver Flow V1

1. User can become a driver from the app.
2. Driver must provide license, vehicle details, plate number, and vehicle photos.
3. Driver status becomes pending review after completing required steps.
4. In production, admin validates driver before full verification.
5. Driver can publish trips with departure, arrival, date, time, price, seats, and rules.
6. Traveler pays reservation fee to IvoGo.
7. Traveler pays trip price directly to the driver at departure.

## Driver Trip Management V1

1. Driver opens a published trip from the driver trips list.
2. Driver reviews passenger reservations and boarding progress.
3. Driver scans a passenger QR code when the passenger boards.
4. A valid QR code marks the passenger as boarded and cannot be reused.
5. Driver can start the trip only after at least one passenger has boarded.
6. After the first successful scan, the trip enters boarding mode and driver cancellation no longer automatically grants IvoGo Credit.
7. Driver completes the trip after arrival.
8. Group chat remains writable for 24 hours after completion, then becomes read-only.

The current implementation is a frontend-only prototype. Production must verify boarding server-side against the trip, booking, passenger, driver, and QR token state.

## Group Chat V1

1. Chat unlocks after successful reservation payment.
2. Chat is a group chat for the trip.
3. Driver and all confirmed passengers are in the same chat.
4. Users can send text messages.
5. Users can send voice messages up to 60 seconds.
6. Phone numbers, emails, WhatsApp links, and suspicious contact links are blocked.
7. Chat remains open 24 hours after trip completion.
8. After 24 hours, chat becomes read-only.

Voice calls and video calls are not part of V1. Realtime delivery will be handled later by Ably, and voice message storage will be handled later by ImageKit.

## IvoGo Credit V1

1. IvoGo Credit is internal app credit.
2. It is granted only when a driver cancels and the trip truly did not happen.
3. Traveler cancellation never creates credit.
4. Credit cannot be withdrawn as cash.
5. Credit can only be used to pay IvoGo reservation fees.
6. Credit cannot be used to pay the driver.
7. Credit is stored as a transaction ledger.
8. Balance is calculated from credit transactions.
9. Credit usage must be validated server-side in production.

IvoGo Credit is not cash. It only reduces future reservation fees collected by IvoGo. The trip price remains paid directly to the driver at the departure point.

## User Profile and Settings V1

1. IvoGo uses one account for traveler and driver.
2. Phone number is required and verified.
3. Email is optional.
4. Profile photo is important for trust and recognition.
5. User can edit basic profile information.
6. User can access IvoGo Credit, messages, driver dashboard, and settings from profile.
7. User can manage notification preferences.
8. User can read privacy and safety rules.

Sensitive profile fields, identity changes, and profile images are mocked in the prototype. Production will use Clerk for identity, Prisma/Neon for app profile data, and ImageKit for image uploads.

## Ratings and Reviews V1

1. Travelers can rate drivers after completed trips.
2. Drivers can rate boarded passengers after completed trips.
3. Reviews include star rating, tags, and optional comment.
4. Users can only review once per trip.
5. Users who did not participate in a trip cannot review.
6. Review comments must not contain phone numbers, emails, or WhatsApp links.
7. Reviews help improve trust and safety on IvoGo.
8. In production, review eligibility must be checked server-side.

Reviews help build reputation through punctuality, respect, communication, completed trips, and reliable conduct.

## Reports and Disputes V1

1. Users can report problems from trips, chats, reviews, profiles, QR codes, or payments.
2. Reports include a category, description, priority, source, and review status.
3. Driver cancellation does not automatically grant IvoGo Credit.
4. Confirmed travelers are asked whether a driver-cancelled trip actually happened.
5. If traveler responses conflict or remain uncertain, the case goes to manual review.
6. After the first QR scan, the trip is considered started for cancellation controls and cannot create automatic credit.
7. Admin review and an auditable decision will be required in production.
8. Reports help protect the IvoGo community.

Traveler cancellation never gives a refund or IvoGo Credit. Even when all travelers confirm that a driver-cancelled trip did not happen, the prototype only suggests a credit decision; it does not mutate the wallet. The trip price remains paid directly to the driver at the departure point.

## Admin Dashboard V1

1. Admin can review driver verification requests.
2. Admin can approve or reject drivers after checking identity and vehicle information.
3. Admin can review reports and update their status.
4. Admin can review cancellation disputes and traveler responses.
5. Admin can approve or reject IvoGo Credit only after verification.
6. Admin can review users, trips, and reviews for trust and safety concerns.
7. Admin can place users or trips under review and moderate abusive reviews.
8. Every admin action must be auditable in production with admin identity, timestamp, target, and reason.
9. The admin dashboard is required for platform safety and community trust.

The current console uses fake local authorization and localStorage. Production admin access must use secure roles and permissions, and no sensitive action may rely only on frontend state.

## Admin Notifications V1

1. Admin can send a custom notification to all users, all travelers, all drivers, or one selected account.
2. A notification includes a title, message, priority, audience, and delivery channels.
3. Users can view in-app notifications and mark them as read.
4. Admin can search and filter notification history.
5. Notification sends must be added to the admin audit history.
6. Production broadcasts require secure admin authorization and server-side audience resolution.

The current prototype delivers in-app notifications through localStorage in one browser. Push and SMS options are visual mocks only.
