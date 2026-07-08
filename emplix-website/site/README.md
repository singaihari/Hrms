# Emplix Marketing Website

A 5-page marketing website for **Emplix — HR Simplified**, built with plain HTML, CSS and JavaScript (no build tools, no frameworks — open any `.html` file directly in a browser or upload the folder to any static host).

## Folder structure

```
site/
├── index.html          → Home page
├── about.html           → About / company story page
├── features.html        → Full feature breakdown (all HR modules)
├── pricing.html         → Pricing plans + FAQ
├── contact.html         → Contact form + contact details
├── css/
│   └── style.css        → Single shared design system (colors, type, components)
├── js/
│   └── main.js          → Mobile nav toggle, pricing toggle, contact form demo
├── assets/
│   └── logo.png          → Emplix logo (also used as favicon)
├── robots.txt            → Search engine crawl rules
└── sitemap.xml            → Page list for search engines
```

## How the pages connect

All 5 pages share the same header (`.site-nav`) and footer (`.site-footer`) markup and pull from the one `css/style.css` file, so colors, fonts, buttons, and cards look identical everywhere. Update a shared component (e.g. the footer links) by editing it in each HTML file — since this is plain HTML with no templating engine, shared sections are copy-pasted across pages by design, to keep the site dependency-free and easy to host anywhere.

## Editing content

- **Text**: open the relevant `.html` file and edit directly — all copy is plain text inside standard tags.
- **Colors / fonts / spacing**: edit the `:root` variables at the top of `css/style.css`. Every color, radius and shadow in the site is a CSS variable, so changing `--coral` (the primary brand color) updates every button, icon and accent at once.
- **Logo**: replace `assets/logo.png` with your own file of the same name, or update the `src="assets/logo.png"` references if you rename it.
- **Pricing numbers, contact details, address**: currently placeholder values — search for them in `pricing.html` and `contact.html` and replace with your real numbers.

## Deploying

This is a static site — no server or build step required. You can:
- Drag the `site` folder into Netlify / Vercel / GitHub Pages
- Upload it via FTP to any standard web host
- Open `index.html` directly in a browser to preview locally

## Notes

- Fonts (Sora, Inter, IBM Plex Mono) load from Google Fonts via a CDN link in each page's `<head>` — an internet connection is needed the first time a page loads.
- The contact form on `contact.html` is a front-end demo only (no backend wired up yet) — it shows a confirmation message on submit but doesn't send an email. Connect it to your form backend or mail service of choice.
