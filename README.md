# Dilawar & Shaima marriage invitation

A static, responsive digital version of the supplied invitation. The olive page with heart and date is the **single front cover**; the white wedding card slides out from behind it. The green back cover is not part of the web experience.

After opening, the card is centered with an **Add to calendar** download, a **Directions** link, and optional larger-text invitation details below it. The original card and cover colours remain unchanged; only the action controls use a darker olive for readability. Directions opens Google Maps for the venue name and address; it is not a custom place-pin URL. The calendar event starts at 4pm India time and has no end time because none was supplied.

## Preview locally

Run `python -m http.server 8765` in this directory and open `http://localhost:8765/`.

## Publish

Upload `index.html`, `styles.css`, `script.js`, and `favicon.svg` to a GitHub repository and enable GitHub Pages for the repository root. No build step is required. Google Fonts require an internet connection; serif fallbacks are included.

The public site is already published through GitHub Pages. Future changes pushed to the `main` branch will update the link automatically.
