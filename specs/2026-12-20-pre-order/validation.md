# Validation — Pre-order

## Acceptance checks

- [ ] npx tsc --noEmit completes without errors.
- [ ] Expo exports successfully for Android, iOS, and web.
- [ ] A booking at least two hours away can add and remove dish quantities.
- [ ] An exactly two-hour lead time allows a pre-order.
- [ ] A booking less than two hours away offers no dish selection and can
      continue without a pre-order.
- [ ] Skip continues to confirmation without an order.
- [ ] Selected dishes show quantity and subtotal; the total is correct in UZS.
- [ ] The order and booking details remain available in session state on the
      confirmation route.
- [ ] Review the flow in Expo web; no dependency was added.

## Merge condition

Merge after the checks pass and eligible and too-late booking paths work in Expo
web.
