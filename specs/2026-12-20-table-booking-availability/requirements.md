# Requirements — Book a table and check availability

## Scope

Implement Phase 3 of specs/roadmap.md. Replace the Phase 1 booking placeholder
with a booking form and sample availability check. A guest can proceed only
with a free table matching the party size. If the requested time is full, show
another available time. Continue to the pre-order screen when that phase is
available.

## Functional requirements

- Collect guest name and phone, booking date, guest count, and requested time.
- Offer upcoming dates and a small set of sample booking times using in-app
  controls; no date-picker dependency is added.
- Validate required guest name and phone before continuing.
- Sample availability uses Table records with table number, seat count, and
  availability for the selected time.
- A table is suitable when it is free and has seats for the full party.
- Show a clear available state for a suitable table at the requested time.
- If no suitable table is free, show the requested time as unavailable and
  suggest the next available slot with a suitable table.
- Let the guest accept a suggested time and continue.
- Keep the selected customer, date, time, guest count, and table in React
  state for this app session only.
- Do not confirm or persist the booking in this phase.

## Context and decisions

- Follow the table booking wireframe and the Customer, Booking, and Table
  classes and availability response in the UML diagrams.
- Use sample table availability because there is no backend or live restaurant
  connection in the MVP.
- Use simple date/time and guest count controls with large touch targets.
- The next step is the pre-order route; Phase 4 will enforce the two-hour
  cutoff and allow guests too close to arrival to continue without a pre-order.
- Use existing TypeScript, Expo Router, React Native, and React state only.
  Add no dependencies.
