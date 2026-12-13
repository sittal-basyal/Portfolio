# Sittal Basyal — Portfolio

A static, single-page portfolio for **Sittal Basyal**, a Computer Science student working on retrieval systems, tool-calling agents, and applied generative AI.

**Live site:** [sittalbasyal.com.np](https://sittalbasyal.com.np/)

---

## Overview

This is a hand-built static site: plain HTML, CSS, and vanilla JavaScript with **no framework, no bundler, and no build step**. It is designed as a quiet, type-led document — full-viewport sections, a mineral colour palette, and a small optional terminal for people who want to explore the content another way.

Highlights:

- Light-mode-only design with a restrained mineral palette
- Featured project plus a 2×2 project grid
- Optional streaming console (`help`, `about`, `stack`, `work`, `contact`, `clear`)
- Accessible navigation, focus management, and reduced-motion support
- SEO metadata, Open Graph / Twitter cards, JSON-LD, sitemap, robots, and web manifest
- Security and caching headers configured for Vercel

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS (custom properties, Grid, Flexbox) |
| Behaviour | Vanilla JavaScript (IIFE, no dependencies) |
| Type | Archivo (display/body) and IBM Plex Mono (console) via Google Fonts |
| Imagery | Hand-built SVG project covers and brand icons |
| Hosting | Vercel (static output, deployed from GitHub) |

## Project structure

```text
.
├── index.html              # The portfolio page
├── 404.html                # Styled not-found page
├── css/
│   └── style.css           # All styles and design tokens
├── js/
│   └── main.js             # Navigation, reveals, terminal, copy email
├── assets/
│   ├── icons/brands/       # Language and framework logos
│   ├── projects/           # Abstract SVG project covers
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   └── og-image.png
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── vercel.json             # Headers, caching, URL rules
└── .gitignore
```

## Local development

There is nothing to install. Serve the folder with any static file server:

```bash
# Python 3
python -m http.server 4173

# or Node
npx serve .
```

Then open <http://localhost:4173>.

Opening `index.html` directly with `file://` mostly works, but a local server is closer to production (correct MIME types, clean URLs, and relative paths).

## Editing content

### Sections

All page content lives in `index.html`, one section at a time:

| Section | ID | What to edit |
| --- | --- | --- |
| Hero | `top` | Kicker, headline, lede, facts |
| Work | `projects` | Featured card and project grid |
| About | `about` | Statement and short biography |
| Toolkit | `toolkit` | Tool groups and icons |
| Learning | `learning` | Current study threads |
| Record | `record` | Education and community |
| Contact | `contact` | Email and channels |

### Adding a project

Copy an existing `<article class="case">` inside `.cases` and update the cover, title, description, technology list, and repository link. Keep the `reveal` class so the card animates in, and add a staggered delay for later cards:

```html
<article class="case reveal" style="--delay: 60ms">
  ...
</article>
```

Project covers are 1200×750 SVGs in `assets/projects/`. Brand icons live in `assets/icons/brands/` and are referenced with the `tech` list.

### Terminal

The console is defined in `js/main.js`:

- `SITE` holds the email and profile URLs used by the `contact` command.
- `outputs` holds the text returned by each command.
- Command buttons live in `index.html` under `[data-terminal-command]`.

Adding a command means adding an entry to `outputs`, the `commands` array, and optionally a button in the terminal footer.

### Metadata

When content changes, review the document head and structured data:

- `<title>` and `<meta name="description">`
- Canonical URL and Open Graph / Twitter tags
- JSON-LD `Person` and `WebSite` blocks near the end of `index.html`
- `sitemap.xml` last modified date
- `assets/og-image.png` if the positioning changes

## Design system

Core tokens are defined at the top of `css/style.css`:

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#e8ebdf` | Page background |
| `--stone` | `#d9ddd0` | Alternating section background |
| `--ink` | `#1a1d18` | Primary text |
| `--pine` | `#3f5c47` | Accent green |
| `--ochre` | `#b39a3c` | Signal colour |

Type scale, spacing, radii, and easing are also custom properties. The layout is responsive with breakpoints at 1080px, 900px, 720px, and 520px.

## Accessibility

- Skip link to main content
- Landmark elements and labelled sections
- Visible focus styles and keyboard-operable menu
- Focus trap and `inert` handling in the mobile menu
- `prefers-reduced-motion` support for reveals and terminal streaming
- Live regions for copied-email feedback and terminal output
- Decorative SVGs hidden from assistive technology

## Deployment

The site is deployed on **Vercel** directly from the `main` branch of this repository.

Recommended project settings:

- **Framework preset:** Other
- **Build command:** none
- **Output directory:** `.` (repository root)
- **Install command:** none

`vercel.json` adds:

- `cleanUrls` and `trailingSlash: false`
- Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Long-lived caching for `/assets`, `/css`, and `/js`

### Domain configuration — read this before changing domains

A domain in Vercel can either **serve** the project or **redirect** to another domain. A redirect loop (`ERR_TOO_MANY_REDIRECTS`) happens when both hosts redirect to each other, for example:

```text
apex → www   (Vercel domain setting)
www  → apex  (vercel.json redirect)
```

Pick **one** canonical host:

1. In **Vercel → Project → Settings → Domains**, make the chosen host the primary domain (it serves the site).
2. Point the other host at it, either in the Vercel dashboard or with a single rule in `vercel.json` — never both in opposite directions.
3. Keep `canonical`, `og:url`, the JSON-LD URLs, and `sitemap.xml` on the same host.
4. After changing domains, hard-refresh (`Ctrl+F5`) because permanent redirects are cached by browsers.

## Credits

- Typefaces: [Archivo](https://fonts.google.com/specimen/Archivo) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), served by Google Fonts.
- LangChain and LangGraph marks belong to their respective owners.
- All other icons, covers, and illustrations are custom SVG work.

## Contact

- Email: [bashyalshittal@gmail.com](mailto:bashyalshittal@gmail.com)
- GitHub: [@sittal-basyal](https://github.com/sittal-basyal)
- LinkedIn: [sittal-basyal](https://www.linkedin.com/in/sittal-basyal-5a162a32b/)
- WhatsApp: [wa.me/sittalbasyal1](https://wa.me/sittalbasyal1)

---

© Sittal Basyal. Personal project — please don't republish the identity or content as your own.
