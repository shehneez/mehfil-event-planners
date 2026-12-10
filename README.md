# Mehfil Event Planners – Wedding Booking Front End

A responsive landing page for Mehfil Event Planners, a sample wedding and event planning business.

## Sample data notice

All package names (Nikkah, Mehndi, Walima), prices, contact details and text on this page are **sample data** written by me. No real customers or real business information is used.

## What the page includes

- Header with the Mehfil Event Planners name and navigation
- Short intro section
- Three sample package cards, each with a price and a "Start booking" button
- Footer
- Responsive layout using flexbox and a media query (cards sit side by side on desktop and stack on phones)

## Files

- `index.html` – page structure
- `styles.css` – styling and responsive layout
- `app.js` – small script for the "Start booking" buttons and footer year
- `images/` – photos used on the page (free images from Unsplash/Pexels)

## How to open the page locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to open it in your browser (Chrome recommended).

## How to check the responsive layout

1. Open the page in Chrome and press F12 (DevTools).
2. Press Ctrl+Shift+M to turn on the device toolbar.
3. Set the width to 375px to see the phone view, then switch back to desktop width.

## Three-step booking flow

Clicking "Start booking" on a package opens a booking section on the same page with three steps and a progress bar:

1. **Package:** the chosen package is already selected, and it can be changed.
2. **Date and time slot:** pick a date, then pick an available time slot. Taken slots are greyed out and cannot be chosen.
3. **Customer details:** name, phone, email and number of guests, with live validation messages under each field.

The user can go back a step at any time. Everything the customer chooses is stored in one JavaScript object called `booking` in `app.js`, so nothing is lost when moving between steps.

### Sample data

All slots and taken dates below are generated sample data that I created myself. No real customers or bookings are involved.

- Time slots: 10:00 AM, 02:00 PM, 06:00 PM
- 20 Dec 2026: 10:00 AM and 02:00 PM are taken (06:00 PM is free)
- 25 Dec 2026: fully booked (all three slots taken)
- 27 Dec 2026: 06:00 PM is taken (the other two are free)
- Every other date has all three slots free
- Past dates cannot be chosen

### Validation rules (step 3)

- **Full name:** required, at least 3 characters
- **Phone:** required, 11 digits starting with 03 (example: 03001234567)
- **Email:** required, must contain @ and a dot (example: name@example.com)
- **Guests:** required, a number from 10 to 1000

An error message appears under a field when it is empty or invalid, and disappears when the field is fixed.

### How to test it

1. Open the page (see "How to open the page locally" above).
2. Click "Start booking" on a package and check that it is already selected in step 1.
3. Move forward and back through all three steps and check the progress bar changes.
4. In step 2, choose 25 Dec 2026 and check it shows as fully booked.
5. Choose 20 Dec 2026 and check the 10:00 AM and 02:00 PM slots are disabled.
6. Pick a slot, go to step 3, go back, and check the date and slot are still selected.
7. In step 3, click Continue with empty fields and check the errors, then fix each field and check the errors disappear.
8. Check the layout at 375px width and at desktop width.

## Technologies

HTML, CSS (flexbox, media queries), JavaScript, Git and GitHub.

## Author

Shehneez Arif
