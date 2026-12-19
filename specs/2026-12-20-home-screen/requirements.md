# Requirements — Home screen

## Scope

Deliver Phase 1 of specs/roadmap.md: an app shell with a Home screen and a
clean Home, Menu, and My Bookings tab bar. The Home screen follows the first
screen in docs/wireframes/wireframes.jpg. Menu and My Bookings are navigable
placeholders for later phases. The Book a table action opens a booking
placeholder; it does not create a booking in this phase.

## User and context

The primary user is a restaurant guest who wants to quickly recognize the
restaurant and choose whether to view the menu or start booking. The screen
must be simple to use, with prominent touch targets and clear wording, in line
with the stakeholder request for an app that parents can use comfortably.

## Functional requirements

- The initial screen is Home.
- A persistent tab bar provides Home, Menu, and My Bookings destinations.
- Home displays the restaurant name, a hero photo/temporary image, and opening
  hours of 9:00–00:00, following the wireframe.
- Home displays Book a table and View menu actions.
- View menu opens the Menu placeholder; Book a table opens a booking
  placeholder. Neither placeholder implies that the feature is implemented.
- The Menu and My Bookings tabs open their respective placeholder screens.
- Placeholder screens identify the destination and indicate that the feature
  is coming in a later phase.

## Visual and accessibility decisions

- Use a warm, clean palette: a light cream or warm neutral background, a warm
  terracotta or similar primary action color, and dark readable text. Keep
  contrast clear; exact brand colors can replace these defaults when supplied.
- Primary Home buttons are at least 56 px high and have clear labels, generous
  spacing, and a comfortably large touch area.
- Keep the tab bar visually simple and labels easy to read.
- Use React Native StyleSheet and existing Expo/React Native packages only.
- Use a temporary bundled hero image or placeholder. Replace it with an
  approved restaurant photo when one is available.

## Context and constraints

- Follow specs/mission.md, specs/tech-stack.md, and Phase 1 of
  specs/roadmap.md.
- The app currently has no app/ directory. The implementation plan uses the
  existing Expo reset script to establish the Expo Router starter structure.
- No server, booking storage, menu data, or real booking flow is part of this
  feature.
- Target platforms are Android and iPhone.

## Decisions

- Use 9:00–00:00 as the wireframe opening-hours default.
- Use placeholder destinations for features scheduled in future phases.
- Use in-memory React state only if needed for transient UI; this phase has no
  booking state to preserve.
- Add no dependencies.
