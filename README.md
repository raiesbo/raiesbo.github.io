# raiesbo.github.io

**My CV as a web page: zero JavaScript, prints to a clean PDF.**

[![CI/CD](https://github.com/raiesbo/raiesbo.github.io/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/raiesbo/raiesbo.github.io/actions/workflows/ci-cd.yml)
[![Live](https://img.shields.io/badge/live-raiesbo.github.io-1f6bb8)](https://raiesbo.github.io/)

- **One data file.** Everything on the page comes from `src/config/messages.js`.
- **Rendered at build time.** A small Vite plugin writes the CV straight into the HTML, so search engines and link previews see all of it.
- **PDF included.** Every build prints the page to a two-page A4 PDF with headless Chrome, one click to download.
- **Accessible.** WCAG AA contrast, visible keyboard focus, respects *reduce motion*.

## Run it

```sh
nvm use        # Node from .nvmrc
npm install
npm run dev    # http://127.0.0.1:3001
```

`npm run build` · `npm run lint` · `npm run cypress:run`

## How it works

```
messages.js ──► render/renderCv.js ──► <!--cv:…--> placeholders in index.html
```

Every push to `main` is built, tested with Cypress and deployed to GitHub Pages.
