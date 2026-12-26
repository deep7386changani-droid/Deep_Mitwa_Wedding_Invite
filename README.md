# Deep & Mitva — Wedding Invitation Website

A mobile-first static wedding invitation website starter built with HTML, CSS and JavaScript.

## Included
- Animated invitation opening
- English / Gujarati text toggle
- Wedding countdown
- Animated event timeline
- Photo gallery placeholders
- Google Maps directions link
- RSVP form that opens WhatsApp after you add the family's number
- Background music control

## First edits
Open `site-config.json` and update:
1. `events` — confirm event names, timings and the 25 February 4:00 PM event/location.
2. `rsvpWhatsAppNumber` — enter the family WhatsApp number with country code, digits only (India: 91...).
3. `venueAddress` — confirm the exact Google Maps address/pin.

## Add photos and music
- Put your couple photos in `assets/photos/` and then replace the three gallery panels in `index.html` with `<img>` elements.
- Add an audio file named `wedding-music.mp3` inside `assets/`. Use music you have permission to share. Browsers require a guest interaction before audio can play.

## Preview locally
You can open `index.html` in a browser. For best results, run a local static server or deploy to Vercel because `site-config.json` is loaded with `fetch()`.

## Publish on Vercel
1. Create a GitHub account if you do not already have one.
2. Create a new repository and upload the contents of this folder (not the ZIP itself).
3. Sign in at https://vercel.com/ using GitHub.
4. Choose **Add New → Project**, import your repository, and deploy.
5. Vercel will give you a public `.vercel.app` URL.

No build command is required; use the default static deployment settings.
