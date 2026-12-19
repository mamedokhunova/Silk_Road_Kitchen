# Requirements — Booking confirmation

## Scope

Implement Phase 5 of specs/roadmap.md. Show the booking summary after pre-order
or skip, let the guest confirm it, create a unique confirmation number, and
store the confirmed booking in in-memory React state. No persistent storage or
staff synchronization is included.

## Functional requirements

- Before confirmation, show date, time, guest count, customer name, table
  number, and any selected pre-order dishes, quantities, and order total.
- Provide an explicit Confirm booking action.
- On confirmation, set booking status to confirmed and generate a unique
  confirmation number for the current app session.
- Store the booking in the session context so My Bookings can read it.
- Show a success state with the confirmation number and booking summary.
- A booking without a pre-order can be confirmed and receives the same
  confirmation behavior.
- If there is no in-progress booking and no active confirmation, show a clear
  recovery action to start a booking.
- Do not add persistent storage, accounts, payment, or new dependencies.

## Context and decisions

- Follow the Booking and PreOrder UML classes and specs/tech-stack.md.
- Confirmation numbers need only be unique during one app session; all booking
  state is lost when the app restarts.
- Keep the summary legible and prices formatted in UZS.
