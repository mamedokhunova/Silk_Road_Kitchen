# Roadmap

Build one phase at a time on its own git branch. Each phase is a small,
reviewable slice that follows `docs/wireframes/` and the class and sequence
diagrams in `docs/uml/`. Do not begin a feature until its `plan.md`,
`requirements.md`, and `validation.md` exist in a dated feature folder and the
user has approved them.

## Phase 1 — Home screen
- [x] Remove the Expo template example code (`npm run reset-project`).
- [x] Add the Home, Menu, and My Bookings navigation tabs.
- [x] Build the Home screen with the restaurant name, photo, opening hours,
      and the “Book a table” and “View menu” actions.
- [x] Check that both actions open the matching flow and the Home screen is
      usable in Expo web.

## Phase 2 — Menu and dish details
- [x] Add typed sample menu data based on the `MenuItem` class and in-app
      photo placeholders for the sample dishes.
- [x] Show menu items grouped by category with photo, name, and UZS price.
- [x] Open a dish details screen with its description, preparation time,
      price, and photo.
- [x] Let the guest proceed from a dish to the table booking flow.

## Phase 3 — Book a table and check availability
- [x] Add the booking form for date, time, and guest count, following the
      booking wireframe and `Booking` and `Table` classes.
- [x] Check the selected time against sample table availability.
- [x] If a table is free, show the requested time as available.
- [x] If none is free, suggest another available time slot.
- [x] Allow the guest to continue with an available time and guest count.

## Phase 4 — Pre-order
- [x] Show menu items that can be added to the booking as pre-orders.
- [x] Let the guest select dishes and quantities; show each dish, quantity,
      and the order total using `PreOrder` and `OrderItem` data.
- [x] Allow pre-order only when the booking is at least two hours away.
- [x] Within two hours of the booking, disable or omit pre-order and let the
      guest continue with the table booking without food orders.
- [x] Let the guest skip pre-order when it is available.

## Phase 5 — Confirmation
- [x] Show a booking summary with date, time, guest count, and any pre-ordered
      dishes and quantities.
- [x] Confirm the booking, assign a unique confirmation number, and keep the
      booking in React state for the current app session.
- [x] Show the confirmation number and booking details on the confirmation
      screen.
- [x] Ensure a booking without a pre-order can also be confirmed and saved.

## Phase 6 — My Bookings
- [x] Read current-session bookings from React state and show their date,
      time, guest count, and confirmation number.
- [x] Show the associated pre-order dishes and quantities when present.
- [x] Show a clear empty state when there are no saved bookings.
- [x] Open a booking to review its details.

## Later phases — Restaurant connection and other features
- Persistent local storage so bookings survive an app restart.
- Backend and database for shared bookings and live table availability.
- Staff access to bookings and pre-orders so the restaurant can prepare.
- Online payment or deposits, booking reminders, reviews, and loyalty points.
