# Veza 360 Website

Responsive static multi-page marketing website for **Veza 360** built with semantic HTML, CSS, and vanilla JavaScript. Page imagery and Figma exports are stored locally under `assets/`. Fonts use `Outfit` (headings and body) and `Montserrat` (wordmark) via Google Fonts with system fallbacks.

## Run locally

From this folder, start any static HTTP server, for example:

```sh
python3 -m http.server 5173
```

Then open [http://localhost:5173](http://localhost:5173).

## Project files

### Pages
- `index.html` — Homepage (hero, three solution cards, value proposition, and contact CTA banner).
- `platform.html` — Product Information Exchange platform overview, features, audience, testimonial, and demo CTA.
- `engineering.html` — Software Engineering capabilities (including UI/UX & Product Design), animated delivery process, and project CTA.
- `it-qa.html` — IT & QA Services overview, capabilities, EquipSee testimonial, and quote/contact CTAs.
- `about.html` — Company story, values, and Work With Us CTA.
- `contact.html` — Interactive contact inquiry form, contact details card, and filterable FAQ section.

### Styles & Scripts
- `styles.css` — Shared header, footer, typography, responsive layout rules, and page sections across the site.
- `contact.css` — Contact page hero, focus-highlighted form fields, custom full-width dropdowns (form interest & mobile FAQ category), and FAQ styling.
- `about-values.css` — Icon matte filter styling for the About Us values section.
- `script.js` — Accessible mobile navigation drawer, reduced-motion handling, and `IntersectionObserver` trigger for the Software Engineering *Our Process* animation.
- `contact.js` — Custom accessible dropdown controllers (inquiry interest & mobile FAQ selector), FAQ category switching, and `mailto:` inquiry draft builder.

### Assets
- `assets/veza360-logo.png` — Primary Veza 360 header and footer wordmark logo.
- `assets/veza360-hero-exchange.webp` — Product data exchange hero illustration (`1493×640`).
- `assets/veza360-pim-mask.webp` — Rounded PIM product mask card thumbnail used across the distributor sync sequence.
- `assets/veza360-hero-front.webp` — Industrial safety connected ecosystem hero artwork (`1493×640`).
- `assets/figma/` — Local SVG icons and photography organized by page (`platform/`, `engineering/`, `it-qa/`, `about/`, `contact/`).

## Developer handoff notes

- **Contact form submission (`contact.js`)**: Submitting the form currently builds a `mailto:info@veza360.com` draft rather than posting to a backend API or form service. Wire this to your production form endpoint or CRM before launch.
- **Explainer video (`platform.html`)**: Features a high-performance YouTube facade (`5UPY77ATC8g`) with custom poster, centered play button, and privacy-enhanced embed (`youtube-nocookie.com`) that loads only on user click.
- **Process animation (`engineering.html`)**: The *Our Process* sequence is gated behind an `IntersectionObserver` that starts only after scrolling into view. It plays a sequential entrance: faster icon completion, title from the left, and description from the right.
- **Partner logo marquee (`index.html`)**: The *Trusted by Industry Leaders* section uses CSS keyframe looping with seamless infinite duplication, hover-to-pause, and accessible reduced-motion fallback.
- **Image optimization**: All raster images and Figma exports under `assets/` have been optimized and resized to web-ready dimensions (89 active assets, ~10.9 MB total).
- **Placeholder links & phone**: Footers and `contact.html` use placeholder phone `+1 234 5678` (`tel:+12345678`), and Privacy Policy / Terms & Conditions links point to `mailto:info@veza360.com` until dedicated legal pages are linked.
- **SEO & metadata**: Recommended to configure custom favicon, Open Graph social share tags, and analytics scripts prior to production launch.
