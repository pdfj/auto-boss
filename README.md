# Auto Boss — Mobile Mechanic & Auto Electrician

A cinematic, premium single-page website for **Auto Boss**, a mobile mechanic and
auto-electrician business. _"We Come To You."_

Built with hand-written **HTML, CSS and vanilla JavaScript** — no frameworks, no
build step, fast loading and fully mobile responsive.

---

## ✨ Features

- **Cinematic hero** — full-screen, red-gradient cinematic background, parallax photo,
  animated ember particles, pulsing "Available Now" badge, and dual CTAs.
- **Sticky navbar** that fades from transparent to solid-glass red on scroll, with a
  slide-in mobile menu.
- **Services grid** ("What We Fix") — 6 dark cards with red accent borders, image
  reveals and red glow on hover.
- **Why Choose Us** — animated counters that count up on scroll.
- **About** — split layout with a portrait and brand copy.
- **Contact** — large click-to-call number, WhatsApp button, and a request form that
  routes the lead straight to WhatsApp.
- **Floating WhatsApp button**, always visible, linked to **+27 60 399 4449**.
- Scroll-triggered reveals, smooth scrolling, and `prefers-reduced-motion` support.

## 🎨 Brand

| Token | Value |
|-------|-------|
| Primary red | `#CC0000` / `#B00000` |
| Jet black | `#0A0A0A` |
| Chrome | `#C0C0C0` |
| Headings | Bebas Neue |
| Body | Inter |

## 📁 Structure

```
.
├── index.html              # All sections
├── css/style.css           # Full design system
├── js/main.js              # Nav, reveals, counters, parallax, particles, form
├── generate-images.js      # Gemini/Imagen image generation
├── package.json
└── public/images/          # SVG placeholders → replaced by generated JPGs
```

## 🖼️ Generating the photos (Gemini / Imagen)

The site ships with **cinematic, on-brand SVG placeholders** so it looks premium out
of the box. To swap in photorealistic Imagen photos:

```bash
export GEMINI_API_KEY=your_key_here
npm install
npm run images
```

`generate-images.js` generates 5 images with `imagen-3.0-generate-002`, saves them to
`public/images/`, and automatically rewrites the site's `.svg` references to the new
`.jpg` files. If a key isn't present, the script exits cleanly and the SVG placeholders
remain in place.

> The five prompts cover: hero mechanic at night, branded mobile van at golden hour,
> auto-electrician wiring close-up, diagnostics scanner, and the about portrait.

## 🚀 Running locally

It's a static site — open `index.html` directly, or serve it:

```bash
npm start          # npx serve .
```

## 📞 Contact

**Auto Boss** · +27 60 399 4449 · Cape Town & surrounds · 24/7 callouts

© 2025 Auto Boss. All Rights Reserved.
