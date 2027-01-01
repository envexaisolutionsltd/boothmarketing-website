# Calendar booking lessons — website application

Reviewed selected visual/caption excerpts from the accessible calendar module. The course account reports all three lessons done (module 4, 3/3), yet Stripe remains locked behind Calendar Booking Apps and WEO remains locked behind Stripe. No completion buttons were used to change the account state.

- [CAL Overview](https://app.realworldapp.com/learning/01HZFA8C65G7QS2DQ5XZ2RNBFP?category=01M9DFSRS81GEYHDDJ1RY091FS&lesson=A7xKdtVS&course=01M9DHP09SJKB5RJVZDJHF84Q0&module=01M9DHQMA7F1P2CR2Y3EC5SYHD): excerpts at 1:34, 3:09, 4:20 and 5:09 demonstrate data-region selection, a pre-meeting email workflow, checking connected calendars for conflicts, and an embedded event type.
- [Calendly Installation](https://app.realworldapp.com/learning/01HZFA8C65G7QS2DQ5XZ2RNBFP?category=01M9DFSRS81GEYHDDJ1RY091FS&lesson=vi8KIeQK&course=01M9DHP09SJKB5RJVZDJHF84Q0&module=01M9DHQMA7F1P2CR2Y3EC5SYHD): excerpts at 0:23, 4:36 and 8:17 demonstrate planning an embedded, branded booking flow and reviewing the integrated calendar. No full video transcript available; the introductory Calendly lesson was listed but not independently reviewed.

## Apply the principles, preserve the native system
- Booth already has booking availability, PostgreSQL uniqueness at the slot level, native confirmation delivery, a private read-only booking list, and a no-write preview.
- Share a single booking policy between preview and live endpoints; calculate the next 14 calendar days using UK civil dates, including summer-time midnight boundaries. User-confirmed hours: Monday–Friday 15:30–20:00, weekends 09:00–20:00; 30-minute calls. Last start 19:30. Retain no same-day booking and existing reservations.
- Filter bookings using the exact appointment date range; reject invalid/out-of-window slots on the server.
- Keep the unique constraint and 409 conflict response; when a conflict occurs, clear the old selection, refresh availability and keep the explanatory message. No external calendar service, account or credentials added.
- The booking form shows UK time explicitly and handles a fully booked window.

## Remaining validation
Run the pure calendar policy test (node --experimental-strip-types scripts/booking-calendar-check.mjs), TypeScript and redesign/preview checks. Verify true concurrent database requests and confirmation delivery on an isolated database before production. The native calendar checks its own bookings only, not an external personal calendar; no calendar sync or pre-meeting reminder is activated. External sync/reminders still need the relevant calendar connection, reliable scheduler and operational approval. No Stripe or paid workflow integrated; free audits remain unchanged.
