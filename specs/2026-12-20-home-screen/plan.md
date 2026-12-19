# Plan — Home screen

## Task groups

1. **Prepare the Expo Router app shell**
   - Use the project’s Expo template reset script to create the starter app structure.
   - Keep the implementation within the existing TypeScript, Expo Router, React Native, and StyleSheet stack; add no dependencies.
   - Verify the app starts before building the screen.

2. **Add the three-tab navigation shell**
   - Add a clean tab bar with Home, Menu, and My Bookings.
   - Make Home the initial tab.
   - Add simple, clearly labeled placeholder screens for Menu and My Bookings, since those phases are later in the roadmap.

3. **Build the Home screen from the wireframe**
   - Show Silk Road Kitchen, a hero image, opening hours (9:00–00:00), and the Book a table and View menu actions.
   - Use a warm, uncluttered palette and readable type.
   - Make both primary buttons at least 56 px high, with clear labels and comfortable spacing.
   - Use a temporary bundled image/placeholder until an approved restaurant photo is available.

4. **Connect Home actions to phase placeholders**
   - View menu opens the Menu placeholder.
   - Book a table opens a simple booking placeholder for the future booking phase.
   - Keep the main tab bar available on Home, Menu, and My Bookings.

5. **Review the completed slice**
   - Check the screen against the Home wireframe and the acceptance checks in validation.md.
   - Correct layout, navigation, type, or accessibility issues found in review.

## Out of scope

Menu browsing and dish details, table availability, booking creation, pre-orders,
confirmation numbers, and booking persistence belong to later roadmap phases.
