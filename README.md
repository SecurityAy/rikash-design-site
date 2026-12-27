# Rikash Design — Portfolio

A static, image-led portfolio for **Rikash Design**, a graphic designer working across
brand design, business promotions, event graphics, birthday designs, and campaign creatives.

Pure HTML, CSS and vanilla JavaScript — no framework, no bundler, no build step.
Vercel serves the files exactly as they sit in this repo.

---

## Stack

| Layer | Choice |
| --- | --- |
| Markup | `index.html`, `404.html` |
| Styles | `css/base.css` (design tokens + all layout), `css/fonts.css` (self-hosted Vastago Grotesk) |
| Behaviour | `js/main.js` (menu, reveals, portfolio filters, lightbox, smooth anchors) |
| Content | `js/data.js` (categories, projects, profile, contact) |
| Fonts | Vastago Grotesk self-hosted; DM Serif Display via Google Fonts |
| Hosting | Vercel (static, no build command) |

---

## Project structure

```
.
├── index.html            Entry point (all sections)
├── 404.html              Custom not-found page
├── vercel.json           Cache + security headers, clean URLs
├── css/
│   ├── base.css          Tokens, layout, responsive rules, lightbox, reduced motion
│   ├── fonts.css         Vastago Grotesk @font-face declarations
│   └── hero.css, nav.css, about.css, ...   Legacy stylesheets (not linked)
├── js/
│   ├── data.js           Portfolio categories, items, dimensions, alt text, profile
│   ├── main.js           All site interactivity
│   └── cursor.js, menu.js, projects.js, overlays.js, ...  Legacy scripts (not loaded)
├── scripts/
│   └── mobile-images.mjs Legacy variant generator for the original project
└── assets/
    ├── rikash-logo.jpeg  Supplied Rikash Design logo (header, menu, about, contact, footer)
    ├── rikash-rate-card-2026.jpeg  Supplied 2026 Service & Pricing Rate Card
    ├── favicon-64.jpeg   64×64 favicon derived from the supplied logo
    ├── apple-touch-icon.jpeg  180×180 touch icon derived from the supplied logo
    ├── favicon.svg       Legacy monogram (not linked)
    ├── fonts/            Vastago Grotesk family (.otf)
    └── portfolio/        Supplied Rikash artwork, copied from the source asset pack
        ├── README-AND-AGENT-BRIEF.md
        ├── 01-brand-design/
        ├── 02-business-design/
        ├── 03-event-design/
        ├── 04-birthday-design/
        ├── 05-campaign-and-promo-design/
        └── 06-designer-profile/
```

Unreferenced stylesheets, scripts, and the older `assets/` imagery are kept intact for
reference; `index.html` loads only `css/fonts.css`, `css/base.css`, `js/data.js`, and
`js/main.js`.

---

## Local development

No install needed. Either open `index.html` directly, or serve it over HTTP
(recommended so relative paths and fonts behave the same as production):

```bash
npx serve .
```

---

## Editing content

All portfolio text and image paths live in `js/data.js`:

- `portfolioCategories` — filter labels shown above the gallery (`all`, `brand`,
  `business`, `events`, `birthdays`, `campaigns`).
- `portfolioItems` — each artwork entry has `id`, `category`, `categoryLabel`,
  `title`, `caption`, `src`, `alt`, `width`, `height`, and optional `featured`.
  `width`/`height` are the intrinsic WebP dimensions so the masonry gallery preserves
  each poster's native aspect ratio without stretching or cropping.
- `designerProfile` — portrait path, WhatsApp number/link, and TikTok link.

To add a project: drop the WebP into the matching `assets/portfolio/<category>/` folder
and append an object to `portfolioItems` with its real pixel dimensions and meaningful
`alt` text. The gallery, filters, counter, and lightbox update automatically.

---

## Design system

Tokens are defined once in `css/base.css`:

```css
:root {
  --bg: #11100e;          /* Editorial charcoal background */
  --paper: #f3eee8;       /* Warm off-white text */
  --accent: #d9a46d;      /* Warm gold accent */
  --font-sans: 'Vastago Grotesk', ...;
  --font-serif: 'DM Serif Display', ...;
}
```

Artwork is presented with `object-fit: contain` inside aspect-ratio-matched frames so
no poster text, faces, or logos are cropped. The lightbox shows the full artwork at
its natural aspect ratio with keyboard navigation (Esc, ArrowLeft, ArrowRight) and a
focus trap.

---

## Accessibility & motion

- Semantic landmarks, labelled navigation, `aria-pressed` filters, and a modal lightbox
  with focus restore and trapped Tab order.
- Scroll reveals use `IntersectionObserver` and degrade to fully visible when
  `prefers-reduced-motion: reduce` is set; all CSS animations/transitions are also
  disabled under that preference.
- Touch devices show the "View project" cue without relying on hover.

---

## Contact links

- WhatsApp: `0808 301 7121` → `https://wa.me/2348083017121`
- TikTok: `https://www.tiktok.com/@rikash_design`

Only these contact channels are used; no email or other social handles are invented.

---

## Deployment

- **Framework preset:** Other
- **Build command:** none
- **Output directory:** `.` (repo root)

`vercel.json` handles clean URLs plus cache and security headers. Because filenames are
not hashed, rename an asset when replacing it in place if you need the new version to
appear immediately rather than waiting for the cache.
