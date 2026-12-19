# Validation — My Bookings

## Acceptance checks

- [ ] npx tsc --noEmit completes without errors.
- [ ] Expo exports successfully for Android, iOS, and web.
- [ ] The initial empty state explains that bookings are held for this session
      and offers a Book a table action.
- [ ] A confirmed booking appears with date, time, guest count, and number.
- [ ] Multiple bookings appear in newest-first order.
- [ ] Selecting a booking opens its complete details.
- [ ] Pre-order details are shown when present and omitted when absent.
- [ ] A missing booking number has a recovery path.
- [ ] Review empty and booked states in Expo web; no dependency was added.

## Merge condition

Merge after the acceptance checks pass and the user can review both empty and
booked states in Expo web.
