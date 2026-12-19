# Mission

## Why
Silk Road Kitchen loses money on busy evenings when guests do not arrive for
their bookings, and guests wait too long for dishes that take time to prepare.
The app lets guests confirm their plans with an in-session booking and gives the
kitchen advance notice of dishes guests plan to order.

## What the app does
A mobile app where guests browse dishes with photos and UZS prices, find an
available table time, book a table, optionally pre-order eligible dishes, and
review their bookings.

## Who it serves
- **Guests** — people planning a meal at Silk Road Kitchen who want to see the
  menu, choose an available time, and know their booking is saved.
- **Kitchen staff** — staff who need advance notice of each pre-ordered dish
  and its quantity. The MVP does not provide staff with an app or synced orders.
- **Restaurant owner and manager** — Dilshod and Aziza need a simple guest
  experience that supports more reliable plans and reduces waiting. The MVP
  does not provide a staff management screen.

## Scope of the first version (MVP)
- Browse the menu with photos, categories, descriptions, preparation times,
  and prices in UZS.
- View dish details.
- Choose a booking date, time, and guest count.
- Check sample table availability; show available times and suggest another
  available time when the requested time has no free table.
- Keep a confirmed booking in app memory for the current session and show its
  generated confirmation number. The booking is cleared when the app restarts.
- Pre-order dishes with quantities at least two hours before the booking time.
  Guests may still book a table inside the two-hour window, without a pre-order.
- View current-session bookings in My Bookings.

## Not in the first version
- Online payment, deposits, or cancellation fees.
- Persistent bookings, guest accounts, cross-device access, or restaurant staff
  access to bookings.
- Backend, live table availability, or syncing bookings and pre-orders to the
  restaurant.
- Booking reminders, reviews, and loyalty points.

## What success looks like
- Every saved booking has a unique confirmation number that the guest can find
  in the confirmation screen and My Bookings.
- The app never accepts a pre-order made less than two hours before the
  booking time, while still allowing the table booking itself.
- For a requested time without a free table, the app offers an available
  alternative time.
