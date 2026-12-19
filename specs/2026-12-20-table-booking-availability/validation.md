# Validation — Book a table and check availability

## Acceptance checks

- [ ] npx tsc --noEmit completes without errors.
- [ ] Expo exports successfully for Android, iOS, and web.
- [ ] The booking screen collects name, phone, date, guest count, and time.
- [ ] A time with a free table that fits the party is shown as available.
- [ ] A full time clearly shows an alternative available slot.
- [ ] Choosing the suggested slot proceeds with that slot selected.
- [ ] The in-progress booking draft is available to the next route in the same
      app session.
- [ ] Missing required contact details produce a clear message.
- [ ] Review the flow in the Expo web browser; no dependency was added.

## Merge condition

Merge after the checks pass and the user can complete an available-time choice
or accept an alternative in Expo web.
