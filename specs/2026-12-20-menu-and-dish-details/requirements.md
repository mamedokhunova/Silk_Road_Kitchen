# Requirements — Menu and dish details

## Scope

Implement Phase 2 of specs/roadmap.md. Replace the Menu tab placeholder with a
menu grouped by category and add a dish details screen. A dish may continue to
the existing booking placeholder. Booking logic, pre-order, and real food
photographs are outside this feature.

## User and context

Guests need to browse menu items with photos and prices in UZS before choosing
a dish. The wireframe groups menu options and opens a detail view from a dish
card. Keep controls and text clear for guests of different ages.

## Functional requirements

- Provide typed sample MenuItem records with name, category, price, prepTime,
  and description.
- Group menu cards by category.
- Each card shows a temporary photo placeholder, dish name, and integer UZS
  price formatted for guests.
- Tapping a card opens a detail screen for that item.
- The detail screen shows dish name, photo placeholder, description,
  preparation time, and price.
- The detail screen has a Book a table action that opens the existing booking
  placeholder. It does not create a booking or carry out pre-ordering.
- Menu and detail screens are scrollable when the content exceeds the display.

## Sample data and visual decisions

Use wireframe-inspired plov entries as sample data:
- Samarqand plov — 15,000 UZS.
- Uzbek plov — 20,000 UZS.
- Bukhara plov — 30,000 UZS.

Use the PLOV category for these sample records. Add sample descriptions and
preparation times in TypeScript as clearly labeled placeholder content. Do not
present them as verified restaurant menu facts.

Use warm neutral backgrounds and terracotta accents consistent with Home.
Use a local React Native View illustration or similarly simple in-app image
placeholder for each dish; no external assets or libraries are needed.

## Context and constraints

- Follow specs/mission.md, specs/tech-stack.md, the class diagram, and the menu
  and dish screens in docs/wireframes/wireframes.jpg.
- Use TypeScript, Expo Router, React Native, and StyleSheet already in the app.
- Add no dependencies, server, or persistence.
- The screen must run in Expo web and remain compatible with Android and iPhone.
