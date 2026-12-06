# Portfolio showcase plan

Plan for updating [jgithaiga.github.io](https://jgithaiga.github.io/) so Selected work and Experience reflect the products in `~/git` — with outcomes first, satellite repos grouped under products, and a clear hire/collaborate path.

**Audience:** hiring managers (ownership + stack fit) and founders/clients (shipped systems + next step).  
**Design constraints:** keep name-first hero; outcomes over buzzwords; no project-card dashboard in the first viewport (see `.impeccable.md`).

---

## Goals

1. Surface recent Third River / AI / payments work missing from the page.
2. Cap Selected work at ~6–8 flagships; group related repos under one product.
3. Make Experience explain Third River (and optional client lines), not only About.
4. Add a direct contact CTA (email or calendar) alongside LinkedIn / Third River.
5. Optionally deepen 2–3 case studies and polish SEO / resume.

---

## Current state (baseline)

| Area | Today |
| --- | --- |
| Selected work | Okolea, Gora/GoraAlpha, KiX, LuminousCV, Eneza Business Suite, flutter_sms_inbox |
| Experience | Gora → Okolea CTO → Okolea Lead → Magpi |
| Contact | LinkedIn, Third River, GitHub — no email/calendar |
| Gaps | Lengo, Soko Intel, Nicely, Baasi, Ustadi, Eneza Malipo/SACCO depth, node-financejs, Paystack webhook router; Third River not in Experience |

---

## Target Selected work order

| # | Product | Source repos (group under one entry) | Framing | Status |
| --- | --- | --- | --- | --- |
| 01 | Okolea Digital Lending | `okolea-*` | Money + scale (keep metrics) | Keep / polish |
| 02 | Lengo *or* Soko Intel | `lengo`, `soko-intel`, `paystack-webhook-router` (supporting) | Current AI + EA payments | **Add** (pick one lead) |
| 03 | Gora / GoraAlpha | `gora-*`, `gora-alpha`, `gora-fi`, `gora-edav` | AI market intel MVP | Keep / polish |
| 04 | LuminousCV | `cv-optimizer` | AI CV workspace | Keep / polish |
| 05 | Eneza | `eneza-*`, `eneza-malipo-monorepo`, `eneza-sacco-admin`, `accounting-*`, `laiki-pwa` | Suite + Malipo/SACCO (deepen copy) | Expand |
| 06 | Baasi *or* KiX | `baasi-*` **or** `kix-*` | Education ops **or** sports NFT — pick for audience | Add Baasi **or** keep KiX |
| 07 | Open source | `flutter_sms_inbox`, `node-financejs` | Plugin + finance lib strip | Expand |

**Do not list** every repo. Client/delivery (lighter mention or case study later): AAK, Songa Link, Fort Living, Truckit, Hayaan, Nicely (if not promoted to flagship).

---

## Content principles

- One outcome sentence per work item (users, money, time-to-MVP, or owned path).
- Prefer live product URLs over GitHub when public.
- Stack chips secondary; avoid Web3-heavy framing for KiX unless that is the target audience.
- Confirm public disclosure before adding Baasi, client apps, or private product names.

---

## Implementation tracker

Update status as work lands: `todo` → `in progress` → `done` / `blocked` / `wontfix`.  
Owner defaults to Julius unless noted. Checkboxes are the source of truth for progress.

### Phase 0 — Decisions (blockers)

| ID | Decision | Options | Owner | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| D1 | Lead “current AI” product | Lengo / Soko Intel / both (one flagship + one line) | Julius | ☐ todo | Prefer single #02 slot |
| D2 | Slot 06 product | Baasi / KiX / Nicely | Julius | ☐ todo | Match hiring vs client audience |
| D3 | Contact CTA | mailto / Calendly / both | Julius | ☐ todo | Align with `.impeccable.md` dual CTA |
| D4 | Public OK list | Which products may be named + linked | Julius | ☐ todo | Especially Baasi, AAK, Songa, Truckit |
| D5 | Resume | PDF in `files/` + hero link? | Julius | ☐ todo | Optional |

### Phase 1 — Selected work (`index.html`)

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| W1 | Rewrite Eneza blurb: Business Suite + Malipo and/or SACCO Admin outcomes | ☐ todo | One outcome sentence; accurate live URL(s) |
| W2 | Add flagship for D1 choice (Lengo and/or Soko) | ☐ todo | Title, URL, outcome, stack chips |
| W3 | Add or swap slot 06 per D2 | ☐ todo | Baasi suite story **or** KiX retained/refined |
| W4 | Demote/remove items if count &gt; 8 | ☐ todo | ≤ 8 work items |
| W5 | Open source strip: keep flutter_sms_inbox; add node-financejs | ☐ todo | Both linked (GitHub/npm/pub.dev as applicable) |
| W6 | Optional one-liner for Paystack webhook router under Lengo/Soko or Focus skills | ☐ todo | No separate flagship unless desired |
| W7 | Renumber work indices 01…N after edits | ☐ todo | Sequential, consistent markup |

### Phase 2 — Experience & About

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| E1 | Add Third River Solutions role (co-founder / delivery) to Experience timeline | ☐ todo | Explains Lengo, Nicely, Soko, Fort Living |
| E2 | Present-tense roles clear (Okolea / Third River); Gora end date accurate | ☐ todo | Timeline reads current |
| E3 | Optional: Baasi / Eneza as client or partner lines if accurate | ☐ todo | No invented titles |
| E4 | About: keep Third River mention; avoid duplicating the new Experience entry verbatim | ☐ todo | Short, complementary |

### Phase 3 — Contact & CTAs

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| C1 | Hero / Contact: add email or calendar CTA per D3 | ☐ todo | Primary path without LinkedIn only |
| C2 | Keep LinkedIn + Third River + GitHub | ☐ todo | Secondary links intact |
| C3 | Optional “Available for …” line if open to hire/contract | ☐ todo | Honest availability |

### Phase 4 — Case studies (optional)

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| S1 | Choose 2–3 deep dives (suggested: Okolea, GoraAlpha, Lengo) | ☐ todo | List locked |
| S2 | Add anchors or short pages: problem → role → architecture → result | ☐ todo | Linked from work titles |
| S3 | Screenshots / stills (product UI, not stock) | ☐ todo | At least one visual per case study |

### Phase 5 — SEO, resume, polish

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| P1 | OG image: name + one-line positioning | ☐ todo | `og:image` / Twitter card set |
| P2 | Resume PDF under `files/` + link from hero/contact | ☐ todo | If D5 = yes |
| P3 | Meta description reflects new flagships if positioning shifts | ☐ todo | Accurate snippet |
| P4 | Visual pass: spacing, reveal order, mobile — preserve `.impeccable.md` | ☐ todo | No hero clutter |
| P5 | README: note docs plan + any new files | ☐ todo | Contributors know where the plan lives |

### Phase 6 — Ship

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| X1 | Local preview (`python3 -m http.server` or equivalent) | ☐ todo | Spot-check sections |
| X2 | Commit + push to GitHub Pages source branch | ☐ todo | Live site updated |
| X3 | Post-ship checklist: links, mobile, OG preview | ☐ todo | No broken URLs |

---

## Out of scope / wontfix defaults

| Item | Guidance |
| --- | --- |
| Listing all ~50 `~/git` repos | Group under products; do not enumerate |
| Hero project grid / stat strips | Violates design principles |
| Heavy Web3 positioning | Only if targeting that audience |
| Private/client work without permission | Hold until D4 |

---

## Suggested copy starters (draft — edit before ship)

Use only after D1/D2/D4. Placeholders in brackets.

**Lengo**  
> AI sales agent for East African B2B — find buyers, run email → WhatsApp → call sequences, and book conversations. Paid in KES. [Owned / co-built] fullstack delivery at Third River.

**Soko Intel**  
> Market intelligence for East African founders and SMEs — cited Kenya fintech research at M-Pesa-friendly prices via Paystack.

**Baasi**  
> School operations platform for African institutions — admin portal, driver mobile app, and cloud backend. [Role + outcome].

**Eneza (expanded)**  
> Multi-tenant business suite for SMEs and nonprofits, plus digital payments (Malipo) and white-label SACCO admin — members, loans, mobile money, and messaging.

**node-financejs**  
> Lightweight TypeScript/Node finance library (PV, FV, payments, amortization) with dual ESM/CJS support.

---

## Progress log

| Date | Update |
| --- | --- |
| 2026-12-06 | Plan created from portfolio vs `~/git` review; tracker seeded at todo. |

---

## Related files

- `index.html` — work, experience, skills, about, contact  
- `styles.css` / `main.js` — layout and reveals  
- `.impeccable.md` — design context and principles  
- `README.md` — local preview  
