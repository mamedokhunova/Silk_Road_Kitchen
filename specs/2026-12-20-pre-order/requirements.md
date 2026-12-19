# Requirements — Pre-order

## Scope

Implement Phase 4 of specs/roadmap.md. Add a pre-order step after table
availability. Guests can select dishes and quantities, see each subtotal and
the total, and skip ordering. A pre-order is forbidden when fewer than two
hours remain before the booking. Such guests may continue to booking
confirmation without an order.

## Functional requirements

- Calculate the selected booking's local date and time relative to the current
  time.
- Enable dish selection only when the booking is at least two hours away.
- At exactly two hours before the booking, allow pre-order.
- If less than two hours remain, do not offer dish selection; explain that the
  guest can still continue without a pre-order.
- Display sample menu item names and UZS prices.
- Let the guest choose a quantity from zero through eight for each dish.
- Show every selected dish, its quantity, and its subtotal, plus the order
  total in integer UZS.
- Allow the guest to skip pre-order even when eligible.
- Store chosen OrderItem records and PreOrder summary on the in-memory booking
  draft.
- Continue to the confirmation screen with or without a pre-order.
- The booking draft can be missing if the route is opened directly; show a
  clear recovery action to return to booking.

## Context and decisions

- Use the MenuItem, OrderItem, and PreOrder model fields from the UML diagrams
  and specs/tech-stack.md.
- Start cooking at a sample time before the booking based on the longest
  selected dish preparation time; it is informational in this MVP.
- Add today to the booking date options and hide past time slots for today so a
  guest can make a booking within the two-hour window.
- No payment, server, persistence, or new library is added.
