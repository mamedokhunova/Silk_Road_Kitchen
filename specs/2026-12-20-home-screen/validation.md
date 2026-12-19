# Validation — Home screen

## Acceptance checks

- [ ] npx tsc --noEmit completes without TypeScript errors.
- [ ] The app starts with npx expo start and opens on the Home screen.
- [ ] Home shows the restaurant name, hero image/temporary placeholder,
      9:00–00:00 opening hours, Book a table, and View menu.
- [ ] Home, Menu, and My Bookings tabs are present, labeled, and navigate to
      the expected screens.
- [ ] The Menu and My Bookings placeholder screens clearly indicate that their
      full features are planned for later phases.
- [ ] Book a table opens its placeholder; View menu opens the Menu placeholder.
- [ ] Both Home buttons are at least 56 px high and their labels are readable.
- [ ] The warm palette is legible, the layout follows the Home wireframe, and
      controls do not overlap or fall outside the visible safe area.
- [ ] Verify the Home and tab navigation on Android and iPhone (Expo Go or
      simulators/devices available to the team).
- [ ] No dependency was added for this phase.

## Merge condition

Merge when the acceptance checks pass, the feature matches the approved
requirements, and the implementation has been reviewed on both target
platforms. Record any platform that could not be checked and resolve it before
merge according to the project’s review process.
