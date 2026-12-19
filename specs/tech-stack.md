# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make data structures clearer. |
| Framework | React Native with **Expo** | One codebase for Android and iPhone. |
| Navigation | Expo Router | File-based navigation, already included in the project. |
| Data | Typed sample data in TypeScript files; photos bundled with the app | Works without a server and keeps the MVP data simple to review. |
| Booking state | React state held in memory for the app session | No storage library or extra dependency is needed. Bookings and confirmation numbers are cleared when the app restarts. |
| Styling | React Native `StyleSheet` | Uses the built-in styling API. Use clear contrast, large touch targets, readable text, and UZS prices for guests of different ages. |

## Data model

Use TypeScript types or classes that follow the diagram in `docs/uml/`:

- `Customer`: `name`, `phone`.
- `Booking`: `date`, `time`, `guests`, `status`; it is associated with a
  `Customer`, a `Table`, and a `PreOrder` when one is present. The app generates
  a confirmation number when the booking is confirmed.
- `Table`: `number`, `seats`, `isFree` (availability for the selected time).
- `PreOrder`: `id`, `total`, `startCookingTime`; contains one or more order
  items.
- `OrderItem`: `quantity`, `subtotal`; refers to a `MenuItem`.
- `MenuItem`: `name`, `category`, `price`, `prepTime`, `description`.

Keep prices in UZS as integer values. Availability and menu content are sample
data in the MVP, not live restaurant data.

## Running the app

- Run `npx expo start`, then scan the QR code with Expo Go, or press `w` to
  open the app in a web browser.

## What we are not using

- No backend server or database in the MVP.
- No persistent local storage library; in-memory bookings are lost on app
  restart and are not shared with restaurant staff or another device.
- No online payment, authentication, or third-party styling library.
