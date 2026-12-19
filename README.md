# Charan Bhattarai — Environmental Research & Sustainability Portfolio

A complete, static personal portfolio website for **Charan Bhattarai**, environmental scientist (M.Sc., Tribhuvan University), built with plain **HTML5 + CSS3 + vanilla JavaScript** — no build tools, no frameworks, no paid hosting. It deploys directly on **GitHub Pages**.

> Tagline: *"Connecting Environmental Evidence with Practical Solutions."*

## What's inside

```
environmental-research-portfolio/
├── index.html            ← Home (hero, stats, themes, projects, publications, fieldwork, CTA)
├── about.html            ← Biography, education, experience, awards, certifications
├── research.html         ← 8 research themes with questions, methods, links
├── projects.html         ← 12 project records with status filter
├── publications.html     ← Searchable publication list (year / type / topic filters)
├── fieldwork.html        ← Photo gallery with category filter + lightbox
├── map.html              ← Interactive Leaflet map of research locations
├── skills.html           ← CV-verified skills in 8 categories
├── contact.html          ← Contact details + inquiry form
├── 404.html              ← Friendly "not found" page (used by GitHub Pages)
├── css/
│   ├── style.css         ← Design system + all components (light & dark themes)
│   └── responsive.css    ← Breakpoints: 375 px → 1920 px
├── js/
│   ├── main.js           ← Theme toggle, mobile nav, reveal animations, filters, contact form
│   ├── gallery.js        ← Gallery filter + accessible lightbox
│   └── map.js            ← Leaflet map, markers, category layers (all locations in one array)
├── assets/
│   ├── images/           ← profile/ · projects/ · fieldwork/ · backgrounds/  (all placeholders)
│   ├── icons/            ← favicon.svg / favicon.png / logo-mark.svg
│   └── documents/        ← Charan_Bhattarai_CV.pdf (already linked to every "Download CV" button)
├── docs/
│   ├── GitHub-Deployment-Guide.md   ← ⭐ Step-by-step publishing guide (start here)
│   ├── Content-Update-Guide.md      ← How to change text, add projects, photos, locations
│   ├── Maintenance-Checklist.md     ← SEO + maintenance checklist & future improvements
│   └── NEEDS-CONFIRMATION.md        ← Items that need your confirmation before launch
├── sitemap.xml           ← SEO (update the domain before launch)
├── robots.txt            ← SEO (update the domain before launch)
├── README.md             ← This file
└── LICENSE               ← MIT (code); personal content stays yours
```

## Run it locally (2 ways)

1. **Double-click** `index.html` — it opens in your browser. Everything works offline except the map tiles and fonts (they load from the internet).
2. Better (recommended): serve the folder so paths behave exactly like on GitHub Pages:
   - VS Code → install the free **Live Server** extension → right-click `index.html` → *Open with Live Server*.
   - Or with Python installed: `python -m http.server 8000` inside the folder → open `http://localhost:8000`.

## Publish it on GitHub Pages

**Start here:** [`docs/GitHub-Deployment-Guide.md`](docs/GitHub-Deployment-Guide.md) — a beginner-friendly, click-by-click guide (create account → create repository → upload files → enable Pages → troubleshoot). Sections D and E explain adding photographs and your CV with exact HTML examples.

## Before you launch — 3 things to change

| What | Where | Why |
|---|---|---|
| Replace `https://www.charanbhattarai.com.np/` with your final URL | every `<link rel="canonical">` + `sitemap.xml` + `robots.txt` | Correct SEO |
| Add your portrait photo | `assets/images/profile/` | The hero shows a placeholder |
| Fill the items in `docs/NEEDS-CONFIRMATION.md` | (reading list) | CV had clipped text; a few details need your confirmation |

## Turn on the contact form (2 minutes)

The form works **right now** in fallback mode: submitting opens the visitor's email app with a pre-filled message to cbhattarai54@gmail.com. To receive messages directly on the web page:

1. Create a free account at [formspree.io](https://formspree.io) → **New form** → copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Open `js/main.js` → find `SITE_CONFIG.contactEndpoint` (line ~15) → paste it between the quotes.
3. Commit & push. That's it — submissions now arrive in your Formspree dashboard and email.

## Design notes

- **Identity**: "CB" monogram, Fraunces (serif display) + DM Sans (body), palette `#F6F3EC / #171916 / #686D64 / #E45B43 / #DCE5D8 / #202720 / #FFFDF8`.
- **Dark mode**: toggle in the header; preference saved in the browser; respects the system setting; the map switches basemaps too.
- **Accessibility**: WCAG-AA checked contrast, skip link, keyboard-operable menu/gallery/lightbox, visible focus rings, semantic headings, `prefers-reduced-motion` respected.
- **Honesty rule**: every project, publication, award and skill on the site comes from the CV. Items the CV doesn't confirm are labelled "to be confirmed" — nothing is invented.

## Credits

Built as a self-contained static site. Map: [Leaflet](https://leafletjs.com) + OpenStreetMap/CARTO. Fonts: Google Fonts (Fraunces, DM Sans). Icons: inline SVG.
