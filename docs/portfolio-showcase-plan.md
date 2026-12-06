# Portfolio showcase plan

Plan for updating [jgithaiga.github.io](https://jgithaiga.github.io/) so Selected work and Experience reflect the products in `~/git` — with outcomes first, satellite repos grouped under products, and a clear hire/collaborate path.

**Audience:** hiring managers (ownership + stack fit) and founders/clients (shipped systems + next step).  
**Design constraints:** keep name-first hero; outcomes over buzzwords; no project-card dashboard in the first viewport (see `.impeccable.md`).

---

## Goals

1. Surface Third River products missing or under-attributed on the page.
2. Cap Selected work at ~6–8 flagships; group related repos under one product.
3. Make Experience lead with Third River (co-founder / delivery), attributing its products there — not only in About.
4. Add a direct contact CTA (email or calendar) alongside LinkedIn / Third River.
5. Optionally deepen 2–3 case studies and polish SEO / resume.

---

## Product ownership (confirmed)

| Org / context | Products | Notes |
| --- | --- | --- |
| **Third River Solutions** | **Baasi**, **LuminousCV** (shipped / public); **Lengo**, **Soko Intel** (**still under development**) | All Third River work — attribute in Experience; only shippable products as Selected work flagships |
| Okolea International | **Okolea Digital Lending**; **Eneza** (Business Suite, Malipo, SACCO Admin) | CTO / lead — Eneza is an **Okolea subsidiary** (not a separate employer) |
| Gora Network | **Gora**, **GoraAlpha**, **KiX** | Employment through Jan 2026 — KiX is Gora work (not separate org) |
| Open source | flutter_sms_inbox, node-financejs | Personal / shared libs |

**Lengo** and **Soko Intel** are WIP — do not present as shipped outcomes. Prefer Experience “building now” (and optional In progress strip per D1); promote to Selected work after launch.

Supporting Third River infra (not flagships unless needed): `paystack-webhook-router` (Lengo/Soko billing fan-out). Other Third River repos (e.g. Nicely, Fort Living) — lighter mention or later case study.

---

## Current state (baseline)

| Area | Today |
| --- | --- |
| Selected work | Okolea, Gora/GoraAlpha, KiX, LuminousCV (no Third River attribution), Eneza Business Suite, flutter_sms_inbox |
| Experience | Gora → Okolea CTO → Okolea Lead → Magpi — **Third River missing** |
| Contact | LinkedIn, Third River, GitHub — no email/calendar |
| Gaps | Baasi not listed; LuminousCV not tagged Third River; KiX not tagged Gora; Eneza not tagged as Okolea subsidiary; Lengo/Soko WIP not reflected; Eneza Malipo/SACCO depth; node-financejs; Experience does not explain Third River product line |

---

## Target Selected work order

Third River and Gora products can appear as separate flagships but should share consistent org attribution so Experience is the continuity story. **Selected work = shipped proof only** — Lengo and Soko Intel stay out of the numbered list until launch.

| # | Product | Org | Source repos (group under one entry) | Framing | Status |
| --- | --- | --- | --- | --- | --- |
| 01 | Okolea Digital Lending | **Okolea** | `okolea-*` | Money + scale (keep metrics) | Keep / polish |
| 02 | Eneza | **Okolea** (subsidiary) | `eneza-*`, `eneza-malipo-monorepo`, `eneza-sacco-admin`, `accounting-*`, `laiki-pwa` | Suite + Malipo/SACCO — Okolea subsidiary attribution | Expand / attribute |
| 03 | LuminousCV | **Third River** | `cv-optimizer` | AI CV workspace — add Third River attribution | Keep / attribute |
| 04 | Baasi | **Third River** | `baasi-*` | School ops: admin, driver app, cloud, site | **Add** |
| 05 | Gora / GoraAlpha | **Gora** | `gora-*`, `gora-alpha`, `gora-fi`, `gora-edav` | AI market intel MVP | Keep / polish |
| 06 | KiX Digital | **Gora** | `kix-*` | Sports NFT marketplace — Gora attribution | Keep / attribute |
| 07 | Open source | — | `flutter_sms_inbox`, `node-financejs` | Plugin + finance lib strip | Expand |

**In development (not Selected work flagships):** Lengo, Soko Intel — Third River; mention in Experience and/or a short “Building now” line per D1. Repos: `lengo`, `soko-intel`, `paystack-webhook-router` (supporting).

If over the ~8-item budget after adding Baasi: (1) merge **GoraAlpha + KiX** into one Gora Network entry, and/or (2) nest Eneza under the Okolea work item (two links, one Okolea-family outcome block) before dropping either.

**Do not list** every repo. Other delivery (lighter mention): AAK, Songa Link, Fort Living, Truckit, Hayaan, Nicely.

---

## Content principles

- One outcome sentence per **shipped** work item (users, money, time-to-MVP, or owned path). Do not invent metrics for WIP.
- Prefer live product URLs over GitHub when public.
- Tag Third River products consistently — shipped flagships: Baasi, LuminousCV; WIP: Lengo, Soko Intel (Experience / Building now only until launch).
- Tag Gora products consistently — Gora, GoraAlpha, **KiX** (KiX is Gora work).
- Tag Eneza as an **Okolea subsidiary** (not a separate employer) — on the work item and/or under Okolea in Experience.
- Stack chips secondary; avoid Web3-heavy framing for KiX unless that is the target audience.
- Confirm public disclosure / live URLs before shipping new product names (D4); for WIP, decide whether names are public at all.

---

## Implementation tracker

Update status as work lands: `todo` → `in progress` → `done` / `blocked` / `wontfix`.  
Owner defaults to Julius unless noted. Checkboxes are the source of truth for progress.

### Phase 0 — Decisions (blockers)

| ID | Decision | Options | Owner | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| D1 | How to surface Lengo / Soko (WIP) | Experience-only · short “Building now” line · omit names until launch | Julius | ☑ done | **Experience-only** — named as in development under Third River |
| D2 | Gora flagship layout | Separate KiX + GoraAlpha **or** one combined Gora Network entry | Julius | ☑ done | **Separate** KiX + Gora/GoraAlpha; both tagged Gora Network |
| D3 | Contact CTA | mailto / Calendly / both | Julius | ☑ done | **mailto:** `juliusgthg@gmail.com` (hero + contact primary) |
| D4 | Public OK + live URLs | Baasi, LuminousCV (+ whether to name Lengo/Soko while WIP; optional Nicely, Fort Living) | Julius | ☑ done | Baasi → `https://baasi-dev.web.app/`; LuminousCV live; no goraalpha.com; Lengo/Soko named in Experience only |
| D5 | Resume | PDF in `docs/` + hero link? | Julius | ☑ done | PDF in `docs/`; linked from Contact (not hero) |
| D6 | Org attribution pattern | Title “· Third River” / “· Gora” / “Okolea subsidiary” / Experience-only | Julius | ☑ done | `.work-org` line under each title |

### Phase 1 — Selected work (`index.html`)

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| W1 | Attribute LuminousCV as Third River work (keep URL/outcome; apply D6) | ☑ done | Clear TR affiliation on the item |
| W2 | Surface Lengo / Soko per D1 only (Experience and/or Building now — **not** shipped work items) | ☑ done | Named in Third River Experience as in development |
| W3 | Add Baasi as Third River flagship (admin + driver + cloud; apply D6) | ☑ done | Linked to `https://baasi-dev.web.app/` |
| W4 | Attribute KiX as Gora work; keep separate or merge with GoraAlpha per D2 | ☑ done | Separate item; Gora Network org line |
| W4b | Expand Eneza (Malipo/SACCO) and attribute as Okolea subsidiary; nest under Okolea item if over budget | ☑ done | Separate item #02; “Okolea subsidiary” |
| W5 | Open source strip: keep flutter_sms_inbox; add node-financejs | ☑ partial | flutter_sms_inbox kept; **node-financejs skipped** (private GitHub 404) |
| W6 | Optional: Paystack webhook router — defer or keep internal until Lengo/Soko ship | ☑ wontfix | Deferred |
| W7 | Renumber work indices 01…N after edits | ☑ done | 01–07 |
| W8 | After Lengo/Soko launch: promote to Selected work; move off WIP treatment | ☐ todo | Real URL + outcome sentence; update this plan |

### Phase 2 — Experience & About

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| E1 | Add Third River Solutions role to Experience (co-founder / delivery) | ☑ done | Shipped Baasi + LuminousCV; building Lengo + Soko |
| E2 | Present-tense roles clear (Okolea / Third River); Gora end date accurate | ☑ done | TR Present; Okolea Consultant Present; CTO ended Dec 2021; Gora through Jan 2026 |
| E2b | Gora Experience blurb names KiX + GoraAlpha as Gora Network products | ☑ done | Under Gora Network entry |
| E2c | Okolea Experience aligned to CV (CTO Jun 2018–Dec 2021; Consultant Dec 2021–Present; Lead MVP launch) | ☑ done | Matched `docs/Julius Githaiga - CV.md`; Eneza stays in Selected work |
| E3 | Optional: other non-TR / non-Okolea clients as partner lines if accurate | ☑ wontfix | Skipped this pass |
| E4 | About: keep Third River mention; point to Experience for product list | ☑ done | Short pointer to Experience |

### Phase 3 — Contact & CTAs

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| C1 | Hero / Contact: add email or calendar CTA per D3 | ☑ done | Email primary on hero + contact |
| C2 | Keep LinkedIn + Third River + GitHub | ☑ done | LinkedIn + GitHub in contact links; TR secondary CTA |
| C3 | Optional “Available for …” line if open to hire/contract | ☑ done | Contact lede: open to hiring / collaboration / products to ship |

### Phase 4 — Case studies (optional)

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| S1 | Choose 2–3 deep dives (suggested: Okolea, LuminousCV or Baasi, GoraAlpha) — not Lengo/Soko until shipped | ☑ done | Okolea, GoraAlpha, LuminousCV |
| S2 | Add anchors or short pages: problem → role → architecture → result | ☑ done | In-page `#notes` / `#note-*` with How it shipped links |
| S3 | Screenshots / stills (product UI, not stock) | ☐ todo | Blocked on product UI assets |

### Phase 5 — SEO, resume, polish

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| P1 | OG image: name + one-line positioning | ☑ done | `og-image.png` + og/twitter meta |
| P2 | Resume PDF under `docs/` + link from hero/contact | ☑ done | PDF at `docs/Julius Githaiga - CV.pdf`; Contact link |
| P3 | Meta description reflects new flagships if positioning shifts | ☑ done | Mentions Okolea, Third River, Gora |
| P4 | Visual pass: spacing, reveal order, mobile — preserve `.impeccable.md` | ☑ done | Desktop + mobile preview; nav/notes/work-org OK |
| P5 | README: note docs plan + any new files | ☑ done | Plan + OG + CV noted |

### Phase 6 — Ship

| ID | Task | Status | Done when |
| --- | --- | --- | --- |
| X1 | Local preview (`python3 -m http.server` or equivalent) | ☑ done | Served on :8765; assets 200; content checks passed |
| X2 | Commit + push to GitHub Pages source branch | ☐ todo | Awaiting explicit request |
| X3 | Post-ship checklist: links, mobile, OG preview | ☐ todo | After push |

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

Use only after D1/D2/D4/D6. Placeholders in brackets. Third River products should share the same attribution pattern.

**Lengo** (Third River — in development; Experience / Building now only)  
> Building an AI sales agent for East African B2B — email → WhatsApp → call sequences to book conversations. In development at Third River.

**Soko Intel** (Third River — in development; Experience / Building now only)  
> Building market intelligence for East African founders and SMEs — cited Kenya fintech research at accessible price points. In development at Third River.

**LuminousCV** (Third River)  
> AI CV optimizer that scores job match, rewrites an ATS-ready resume, and packages cover letter, outreach, tracking, and interview prep in one workspace. Built at Third River.

**Baasi** (Third River)  
> School operations platform for African institutions — admin portal, driver mobile app, and cloud backend. [Outcome]. Built at Third River.

**Eneza (Okolea subsidiary)**  
> Multi-tenant business suite for SMEs and nonprofits, plus digital payments (Malipo) and white-label SACCO admin — members, loans, mobile money, and messaging. Okolea subsidiary.

**Experience — Okolea (starter tweak)**  
> … Hands-on fullstack lead for Okolea Digital Lending and Eneza (Okolea subsidiary) — business suite, Malipo payments, and SACCO admin …

**node-financejs**  
> Lightweight TypeScript/Node finance library (PV, FV, payments, amortization) with dual ESM/CJS support.

**Experience — Third River (starter)**  
> Co-founder / delivery at Third River Solutions — shipped Baasi and LuminousCV; building Lengo and Soko Intel ([stack / role nuance]). Nairobi partner for custom mobile, web, and cloud products.

---

## Progress log

| Date | Update |
| --- | --- |
| 2026-12-06 | Plan created from portfolio vs `~/git` review; tracker seeded at todo. |
| 2026-12-06 | Confirmed: Baasi, Lengo, Soko Intel, LuminousCV are Third River work — ownership map, work order, Experience (E1), and D6 attribution added; Baasi moved to dedicated TR slot (not vs KiX). |
| 2026-12-06 | Confirmed: KiX is Gora work — dedicated Gora slot + attribution; D2 is Gora layout (separate vs merge), not Eneza-vs-KiX; E2b updates Gora Experience copy. |
| 2026-12-06 | Confirmed: Eneza is an Okolea subsidiary — ownership under Okolea; work slot attributed accordingly; E2c / W4b; not a separate employer. |
| 2026-12-06 | Confirmed: Lengo and Soko Intel are still under development — removed from Selected work flagships; D1/W2/W8 WIP treatment; Experience “building” language. |
| 2026-12-06 | **Implementation started:** work order + `.work-org` attribution; Baasi + expanded Eneza; Third River Experience; email CTAs; D1–D6 locked as above. node-financejs skipped (private). Remaining: W8, C3, case studies, OG image, preview/ship. |
| 2026-12-06 | Synced Okolea Experience to updated CV: Consultant Dec 2021–Present; CTO Jun 2018–Dec 2021; Lead MVP-launch copy; Eneza attribution remains on Selected work only. |
| 2026-12-06 | Continued implementation: OG image + social meta; How it shipped notes (Okolea, GoraAlpha, LuminousCV); CV link; availability lede; Okolea outcome synced to MVP→scale; local preview validated. Remaining: S3 screenshots, X2/X3 ship, W8 post-launch. |
| 2026-12-06 | Code-review fixes: reveal `.js` class only after `main.js` init; Baasi unlinked (live baasi.com ≠ school ops); D5/P2 marked done for PDF Contact link; em dashes replaced in `index.html`. |
| 2026-12-06 | Baasi linked to `https://baasi-dev.web.app/`; removed `goraalpha.com` links (Gora keeps `gora.fi`; note title → `#work`). |

---

## Related files

- `index.html` — work, experience, skills, about, contact  
- `styles.css` / `main.js` — layout and reveals  
- `.impeccable.md` — design context and principles  
- `README.md` — local preview  
