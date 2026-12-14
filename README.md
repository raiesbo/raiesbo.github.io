# raiesbo.github.io
GitHub Pages

### Technologies:
- HTML
- CSS
- JS

### Interesting details:
- CSS animations
- CSS pseudo-class
- Linear gradient background with image
- Vite moduls bundler

### Editing the CV
- All content lives in `src/config/messages.js`.
- At build time (and on every dev-server request) the `prerender-cv` plugin in `vite.config.js` renders it with `src/render/renderCv.js` into the `<!--cv:...-->` placeholders of `index.html`, so the served HTML contains the whole CV and needs no JavaScript.
- "Print → Save as PDF" uses the print stylesheet at the end of `src/css/styles.css` and produces an A4 CV.
