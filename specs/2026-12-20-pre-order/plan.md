# Plan — Pre-order

## Task groups

1. **Define the pre-order records**
   - Add OrderItem and PreOrder fields following the UML and tech stack.
   - Attach an optional pre-order to the current booking draft.

2. **Enforce the booking lead-time rule**
   - Calculate the time between now and the selected booking date/time.
   - Allow dish selection only when at least two hours remain.
   - For bookings closer than two hours, explain the limit and offer Continue
     without pre-order.

3. **Build dish quantity selection**
   - Show the sample menu items with quantity controls.
   - Calculate per-item subtotals and the order total in UZS.
   - Allow the guest to skip pre-order when eligible.

4. **Connect to confirmation**
   - Keep the selected order in React state and proceed to booking confirmation.
   - Proceed without an order when the guest is in the two-hour window.

5. **Review the slice**
   - Check eligible, ineligible, skip, quantity, and total behavior in Expo web.
   - Run the checks in validation.md.
