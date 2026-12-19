# Requirements — My Bookings

## Scope

Implement Phase 6 of specs/roadmap.md. Replace the My Bookings placeholder with
a list of confirmed bookings held in the current app session, plus a details
screen for each booking. Bookings are not retained after app restart.

## Functional requirements

- Read confirmed booking records from the React booking context.
- Show an empty state and a Book a table action when there are no bookings.
- For each booking, show date, time, guest count, and confirmation number.
- Indicate whether the booking includes a pre-order.
- Tapping a booking opens its details.
- The details screen shows date, time, guest count, customer name, table,
  confirmation number, and pre-order dishes, quantities, and total when present.
- If a booking number is not found in session state, show a clear message and a
  link back to My Bookings.
- Keep Home, Menu, and My Bookings navigation available on the list screen.
- Do not add booking persistence or dependencies.

## Context and decisions

- Follow the Booking and PreOrder classes in the UML and specs/tech-stack.md.
- State lasts only for the current app session; an empty list after restart is
  expected.
- Keep prices in UZS and use the existing warm palette and large controls.
