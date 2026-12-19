# Plan — Book a table and check availability

## Task groups

1. **Add booking types and session state**
   - Define Customer, Table, and Booking draft fields from the UML class diagram.
   - Add a small React context for the in-progress booking draft.

2. **Build the booking form**
   - Replace the booking placeholder with a form for guest name, phone, date,
     guest count, and requested time.
   - Provide large, clear controls using the existing warm design.

3. **Check sample availability**
   - Add typed sample table availability by time slot.
   - Match tables to the selected guest count.
   - Show the requested time as available when a suitable free table exists.
   - When none is free, suggest another available time slot.

4. **Continue the guest flow**
   - Keep the selected date, time, guest count, customer, and table in the
     in-memory booking draft.
   - Continue to the pre-order phase route.

5. **Review the slice**
   - Check free-time selection, full-time suggestions, and form navigation in
     Expo web.
   - Run the checks in validation.md.
