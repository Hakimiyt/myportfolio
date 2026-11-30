# My Portfolio

Personal portfolio website by Amirul (HTML, CSS, JavaScript).

## Structure
- `index.html`, `about.html`, `services.html`, `portfolio.html`, `contact.html` - pages
- `header.html` - navigation bar shared by all pages (edit the menu here only)
- `footer.html` - footer shared by all pages
- `script.js` - loads header/footer, mobile menu, contact form
- `style.css` - all styles

## Setup
Open `script.js` and change `WHATSAPP_NUMBER` to your own number
(country code + number, no `+`, e.g. `60123456789`).

## Run locally
The header and footer are loaded with `fetch`, so opening `index.html` by
double-click will NOT work. Use a local server, for example the
VS Code "Live Server" extension (right-click `index.html` > Open with Live Server).

## Deploy
Works on Netlify and GitHub Pages (static hosting, no build step needed).
