# AGENTS.md

Guidance for anyone (human or agent) editing this portfolio.

## What this is

Static personal site for Julius Githaiga, published on GitHub Pages from this repo root. No build step, no framework. Preview with `python3 -m http.server 8080` and open `http://localhost:8080`.

| File | Role |
| --- | --- |
| `index.html` | Page structure and copy |
| `styles.css` | Theme, layout, motion |
| `main.js` | Footer year + scroll reveals |
| `.impeccable.md` | Design context (audience, brand, aesthetic) |
| `docs/portfolio-showcase-plan.md` | Product attribution, work order, tracker |
| `docs/Julius Githaiga - CV.md` / `.pdf` | Source of truth for dates and roles; PDF linked from Contact |

Keep changes small and on-purpose. Prefer editing existing sections over inventing new page patterns.

## Voice and copy

Write like a person talking about work they actually shipped. Direct, warm, grounded. Outcomes beat buzzwords.

Do:

- Prefer concrete results (users, money, months to MVP, ownership).
- Keep sentences short enough to scan. One idea per sentence when you can.
- Match the tone already on the page: confident, not corporate.
- Use commas, periods, or hyphens. Skip em dashes when a simpler mark works.

Don’t:

- Invent metrics, titles, or product claims.
- Sound like marketing AI: “leverage”, “cutting-edge”, “seamless”, “robust solutions”, “passionate about”, stacked adjectives, fake urgency.
- Pad with filler (“In today’s fast-paced world…”) or empty superlatives.
- Dump every repo onto the page. Flagships only; satellites group under a product.

When unsure about a product name, URL, or whether something is public, check `docs/portfolio-showcase-plan.md` or ask before publishing.

## Design rules

Read `.impeccable.md` before visual or layout changes.

- Name first in the hero. First viewport: brand, one headline, one supporting line, one CTA group, atmospheric background. No cards, stats strips, or project grids in the hero.
- Light warm paper / soft olive-sage surface, deep charcoal ink, amber-copper accent used sparingly.
- Young Serif for display, Source Sans 3 for body. Keep CSS variables in `styles.css` as the source of tokens.
- Motion stays calm: staggered entrance, scroll reveals (`data-reveal`), light hover. Respect `prefers-reduced-motion`.
- Avoid dark neon tech looks, purple-indigo SaaS gradients, and cream + terracotta “tasteful AI” defaults.

## Content attribution

Selected work = shipped proof. Experience = continuity story.

| Org | How to attribute |
| --- | --- |
| Third River | Baasi, LuminousCV as shipped flagships. Lengo and Soko Intel stay Experience / in-development until launch. |
| Okolea | Digital Lending; Eneza is an Okolea subsidiary, not a separate employer. |
| Gora Network | Gora, GoraAlpha, KiX (KiX is Gora work). |
| Open source | Keep the strip lean; don’t list private or 404 repos. |

Prefer live product URLs over GitHub when the product is public. Cap Selected work around 6–8 items. Stack chips are secondary.

Experience dates and role wording should stay aligned with the CV in `docs/`. Present-tense roles stay present; don’t invent end dates.

## Code conventions

- Plain HTML, CSS, and a small IIFE in `main.js`. No bundler, no npm app layer unless Julius explicitly asks for one.
- Keep accessibility basics: skip link, landmarks, labelled sections, contrast that still works on the warm background.
- Semantic structure over decorative wrappers. If a border, shadow, or card wrapper isn’t needed for understanding or interaction, don’t add it.
- Update the showcase plan tracker when you land or defer planned work items.

## Out of scope unless asked

- Force-pushing, rewriting git history, or committing without an explicit request.
- Adding analytics, cookie banners, or third-party widgets that change the calm first impression.
- Turning the hero into a dashboard or project-card grid.
