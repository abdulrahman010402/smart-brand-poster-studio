# Smart Brand Poster Studio

**Set your brand once. Generate social media posters forever.**

[English](README.md) | [العربية](README.ar.md)

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Made with: Vanilla JS](https://img.shields.io/badge/made%20with-vanilla%20JS-F7DF1E?logo=javascript&logoColor=black)
![Works offline](https://img.shields.io/badge/works-offline-blue)
![Languages: AR | EN](https://img.shields.io/badge/UI-Arabic%20%7C%20English-orange)

A client-side web app that turns your brand kit (logo, colors, fonts, contact details) into ready-to-post designs for every social media size. Everything runs in your browser. Nothing is uploaded.

**[Live demo](https://abdulrahman010402.github.io/smart-brand-poster-studio/)**

![Arabic dark mode](screenshots/ar-dark.svg)

| English, dark | English, light |
|---|---|
| ![English dark](screenshots/en-dark.svg) | ![English light](screenshots/en-light.svg) |

## Features

- **Brand kit:** save logo, name, tagline, colors, fonts and contact info once. They apply to every template.
- **8 templates:** product offer, event, ID card, quote, restaurant, announcement, job hiring, greetings.
- **Many sizes:** 4:5, 1:1, 9:16 stories (with safe zones), 16:9, Twitter 3:1, LinkedIn 4:1, Pinterest 2:3, round avatar, and custom pixel sizes.
- **Image editor:** zoom, pan, rotate, flip, brightness, contrast, drag and drop, paste with `Ctrl + V`.
- **Export:** PNG, JPG or WebP at 1x, 2x or 3x (print ready).
- **Local storage:** drafts and favorites are saved in IndexedDB. Back up and restore with a `brand_backup.json` file.
- **Bilingual and themed:** full Arabic (RTL) and English (LTR) interfaces, dark and light modes.
- **Offline:** fonts and libraries are bundled in the project.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/abdulrahman010402/smart-brand-poster-studio.git
cd smart-brand-poster-studio
npm start
```

Then open <http://127.0.0.1:3000>. `npm start` runs `node server.js`. You can change the port with `PORT=4000 npm start`.

No Node? Open `index.html` directly in a browser. Most features work, but a local server is more reliable for fonts and storage.

## Deploy on GitHub Pages

1. Go to **Settings > Pages** in your repository.
2. Under **Source**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`.
3. Save. The site goes live in about a minute.

## Tech stack

- HTML5 and vanilla JavaScript (ES6+)
- Tailwind CSS (bundled) and CSS variables for themes
- IndexedDB for local storage
- [html-to-image](https://github.com/bubkoo/html-to-image) for export

## Project structure

```
index.html        app shell
css/              styles and bundled font faces
fonts/            offline .woff2 fonts
js/
  app.js          main app logic and UI
  templates.js    the 8 poster templates
  db.js           IndexedDB storage
  export.js       image export
  i18n.js         Arabic / English texts
libs/             bundled third-party libraries
docs/             product requirements and discovery notes
*.pdf             business requirements document (Arabic)
screenshots/      images used in this README
server.js         tiny local static server
```

## License

[MIT](LICENSE) © 2026 Abdulrahman Mohammed
