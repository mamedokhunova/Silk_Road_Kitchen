# Roadmap

Build one phase at a time on its own git branch. Each phase is a small,
reviewable slice that follows `docs/wireframes/` and the class and sequence
diagrams in `docs/uml/`. Do not begin a feature until its `plan.md`,
`requirements.md`, and `validation.md` exist in a dated feature folder and the
user has approved them.

## Phase 1 — Home screen
- [ ] Remove the Expo template example code (`npm run reset-project`).
- [ ] Add the Home, Menu, and My Bookings navigation tabs.
- [ ] Build the Home screen with the restaurant name, photo, opening hours,
      and the “Book a table” and “View menu” actions.
- [ ] Check that both actions open the matching flow and the Home screen is
      usable on Android and iPhone.

## Phase 2 — Menu and dish details
- [ ] Add typed sample menu data based on the `MenuItem` class and bundled
      photos for the sample dishes.
- [ ] Show menu items grouped by category with photo, name, and UZS price.
- [ ] Open a dish details screen with its description, preparation time,
      price, and photo.
- [ ] Let the guest proceed from a dish to the table booking flow.

## Phase 3 — Book a table and check availability
- [ ] Add the booking form for date, time, and guest count, following the
      booking wireframe and `Booking` and `Table` classes.
- [ ] Check the selected time against sample table availability.
- [ ] If a table is free, show the requested time as available.
- [ ] If none is free, suggest another available time slot.
- [ ] Allow the guest to continue with an available time and guest count.

## Phase 4 — Pre-order
- [ ] Show menu items that can be added to the booking as pre-orders.
- [ ] Let the guest select dishes and quantities; show each dish, quantity,
      and the order total using `PreOrder` and `OrderItem` data.
- [ ] Allow pre-order only when the booking is at least two hours away.
- [ ] Within two hours of the booking, disable or omit pre-order and let the
      guest continue with the table booking without food orders.
- [ ] Let the guest skip pre-order when it is available.

## Phase 5 — Confirmation
- [ ] Show a booking summary with date, time, guest count, and any pre-ordered
      dishes and quantities.
- [ ] Confirm the booking, assign a unique confirmation number, and keep the
      booking in React state for the current app session.
- [ ] Show the confirmation number and booking details on the confirmation
      screen.
- [ ] Ensure a booking without a pre-order can also be confirmed and saved.

## Phase 6 — My Bookings
- [ ] Read current-session bookings from React state and show their date,
      time, guest count, and confirmation number.
- [ ] Show the associated pre-order dishes and quantities when present.
- [ ] Show a clear empty state when there are no saved bookings.
- [ ] Open a booking to review its details.

## Later phases — Restaurant connection and other features
- Persistent local storage so bookings survive an app restart.
- Backend and database for shared bookings and live table availability.
- Staff access to bookings and pre-orders so the restaurant can prepare.
- Online payment or deposits, booking reminders, reviews, and loyalty points.
