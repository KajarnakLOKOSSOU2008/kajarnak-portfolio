# Kajarnak Portfolio

Personal portfolio of **Lokossou Dossou Kajarnak** — AI Builder • Machine Learning • Full-Stack Developer.

Live at **https://kajarnaklokossou2008.github.io/kajarnak-portfolio/**

## About

Built as a single-page static HTML portfolio with vanilla CSS + vanilla JS (no build step, no framework — fast and zero-dependency). Inspired by Mamoor Ahmad's portfolio style (loader, gradient orbs, mono labels, dark theme, custom cursor).

## Features

- **11 sections**: Hero · About · Featured Projects · Skills · Currently Learning · Achievements · Kajarnak Tech · Beyond Code · Open Source · Certifications · Notes · Contact
- **Case study modals** for KAJARAI and EDUBox (full structure: Problem · Idea · Solution · Architecture · Key Features · My Role · Challenges · What I Learned · Roadmap)
- **Dark / Light mode** with localStorage persistence
- **Bilingual EN/FR** with proper HTML handling (innerHTML for HTML content, textContent for plain)
- **Custom cursor** (dot + ring, desktop only)
- **Loader** with animated gradient bar
- **Smooth reveal on scroll** via IntersectionObserver
- **SEO**: title, meta description, Open Graph, Twitter Card, JSON-LD Person schema, canonical URL, favicon
- **Accessibility**: focus-visible outlines, semantic HTML, ARIA labels, reduced-motion support
- **Responsive**: 1024px / 768px / 480px breakpoints, mobile-first

## Tech Stack

- HTML5 (single file)
- Vanilla CSS (CSS variables, no preprocessor)
- Vanilla JavaScript (no framework, no build step)
- Fonts: Inter + JetBrains Mono (Google Fonts)
- Images: optimized JPEG/PNG, lazy loading

## Projects Featured

| # | Name | Status | Stack |
|---|------|--------|-------|
| 1 | **KAJARAI** | Signature · OSS | Python · FastAPI · React · RAG · ChromaDB · LLM |
| 2 | **EDUBox** | Prototype · MVP | React · FastAPI · IndexedDB · SQLite · AI |
| 3 | Kajarnak AI Bot | In progress | Python · LLM · NLP |
| 4 | Scholarship & Opportunity Copilot | In progress | Python · FastAPI · React |
| 5 | EcoChain Impact | Planned | AI · Sustainability |
| 6 | RAG-Chatbot-Engine | OSS | Python · LangChain · Embeddings |

## Installation / Development

This is a static site. No build step required.

```bash
# Clone
git clone https://github.com/KajarnakLOKOSSOU2008/kajarnak-portfolio.git
cd kajarnak-portfolio

# Run locally (any static server works)
python3 -m http.server 8000
# Visit http://localhost:8000
```

## Deployment

Deployed automatically to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.

Can also be deployed to:
- **Vercel**: import the repo, no build command needed, output directory = `.`
- **Netlify**: drag-and-drop the repo folder, no build command needed

## Structure

```
.
├── index.html              # Single-file portfolio
├── images/
│   ├── photo.jpg           # B&W profile photo (hero)
│   ├── profile.jpg         # Color profile photo (favicon + OG)
│   └── projects/
│       ├── kajarai.png     # KAJARAI dashboard screenshot
│       └── edubox.png      # EDUBox dashboard screenshot
├── Kajarnak_Resume.pdf
├── README.md
└── .github/workflows/
    └── deploy.yml          # GitHub Pages deployment
```

## Contact Form

The contact form uses [Formspree](https://formspree.io). To activate:

1. Create a Formspree form
2. Replace `TODO_REPLACE_WITH_FORM_ID` in `index.html` with your form ID
3. The form will then send messages to the configured email

Until configured, the form shows a friendly fallback message directing users to email.

## License

MIT © 2026 Lokossou Dossou Kajarnak
