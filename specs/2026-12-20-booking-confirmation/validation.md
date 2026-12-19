# Validation — Booking confirmation

## Acceptance checks

- [ ] npx tsc --noEmit completes without errors.
- [ ] Expo exports successfully for Android, iOS, and web.
- [ ] Review shows date, time, guest count, contact name, and table number.
- [ ] When a pre-order exists, each dish, quantity, and total are shown.
- [ ] Confirm creates and displays a confirmation number.
- [ ] A confirmed booking without a pre-order also gets a confirmation number.
- [ ] Confirmation data is available to My Bookings during the same session.
- [ ] No-draft navigation displays a recovery action.
- [ ] Review both booking paths in Expo web; no dependency was added.

## Merge condition

Merge when the acceptance checks pass and both confirmation paths work in Expo
web.
