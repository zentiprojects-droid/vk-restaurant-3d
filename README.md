# VK Restaurant: 3D Restaurant Website (Demo)

A premium, interactive restaurant website built with plain HTML, CSS and JavaScript. No frameworks, no backend, no database.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `style.css` | Design, 3D effects, animations, responsive layout |
| `script.js` | Menu data, filtering, tilt/parallax, form validation |

## How to run

1. Put all three files in the same folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
3. An internet connection is needed for the food photos (Unsplash) and fonts (Google Fonts).

## Features

- Floating glass navbar with mobile menu
- 3D hero with mouse parallax and floating ingredients
- 6 signature dish cards and a 12-item menu with category filter
- Add to Order tally that fills the WhatsApp message
- Story section with 3D image frame and animated stats
- Weekend Feast offer, gallery, testimonials
- Demo reservation form with validation (sends nothing)
- Back-to-top button, scroll reveal, reduced-motion support

## Customising for a real restaurant

- **Name and colours:** change the variables at the top of `style.css` (`--orange`, `--gold`, `--red`, etc.).
- **Dishes and prices:** edit the `MENU` array at the top of `script.js`.
- **Reviews and gallery:** edit the `REVIEWS` and `GALLERY` arrays in `script.js`.
- **Photos:** replace the Unsplash URLs with the restaurant's own images.
- **WhatsApp number:** replace `910000000000` in `index.html` and in `script.js` (country code + number, no `+`).
- **Address, phone, hours:** edit the Contact section in `index.html`.
- **Map:** replace the placeholder box with a Google Maps embed.
- **Real bookings:** the form is a demo. Connect it to a booking service or backend before going live.

## Notes

All prices, reviews and statistics are sample content.