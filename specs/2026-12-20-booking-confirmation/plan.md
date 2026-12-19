# Plan — Booking confirmation

## Task groups

1. **Add confirmed booking state**
   - Extend the booking types with status and confirmation number.
   - Keep confirmed bookings and the active confirmation in the app session context.
   - Generate a confirmation number unique within the current session.

2. **Build the review summary**
   - Replace the confirmation placeholder with the selected date, time, party
     size, contact name, table, and pre-order details when present.
   - Provide a clear Confirm booking action.

3. **Show the confirmed result**
   - On confirmation, add the booking to session state and show the number and
     details.
   - Handle direct navigation without a booking draft.

4. **Review the slice**
   - Check confirmation both with and without an order in Expo web.
   - Run the checks in validation.md.
