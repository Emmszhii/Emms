# Portfolio redesign 2026: handoff

Status: **design approved 2026-11-29. React site built 2026-11-29** on branch `redesign-2026` (`src/App.jsx`, `src/index.css`, `src/data/`, `scripts/fetch-activity.mjs`, `.github/workflows/activity.yml`). Still open: the owner checks below, and the repo secrets `WORK_GH_TOKEN` and `WORK_REPOS` (the id → repo list, same shape as `docs/private/work-repos.json`).

Build notes: the "Read the case study" button only shows when a project has a `link` (now only DisasterResource+, to its public repo), because no case study pages exist yet. The contact form (EmailJS) was dropped with the old contact section; the email link and tiles replace it.

- Approved mockup (static HTML): [`design-mockups/v3/mockup/index.html`](../design-mockups/v3/mockup/index.html)
- Screenshots: [`design-mockups/v3/`](../design-mockups/v3/) (desktop and mobile)
- New photo: `src/assets/emms-photo.jpg`

## Decisions the owner made

1. **Colour: black and green.** These were rejected: the old blue theme, green/yellow, ink/magenta, navy/coral and charcoal/blue.
2. **Projects: business and real-world systems only.** No personal or practice projects (Forkify, Expense Tracker, Food Order, Face Detection, Present Meet, MacroZone and so on).
3. **Work section: big names with a fixed preview.** The pinned "torn title" layout was rejected.
4. **Remove** the fake testimonials (lorem ipsum with stock avatars) and the lorem ipsum services.
5. **Plain language (2026-11-29):** no tool names or technical jargon on the site or the CV. Say what problem was solved and what changed for the people using it. The Stack section became "What I can help with", project tags were removed and "commits" became "updates".
6. **Data source:** the work account `EmmanuelManalo` (and the FrontlineBusinessDev org it belongs to), plus DisasterResource+ from `Emmszhii`.

## Design tokens

```css
:root {
  --bg: #0a0d0b;        /* page */
  --surface: #111613;   /* panels, table stripes */
  --surface2: #17201b;  /* tags, ghost buttons */
  --ink: #e8efe9;       /* text */
  --muted: #8b9d92;     /* secondary text */
  --accent: #3ddc84;    /* actions, second line of the name, footer field */
  --accent-ink: #04110a;
  --deep: #0d1a13;      /* preview image well */
}
```

Type: **Red Hat Display 900** for display text (uppercase, tracking -0.04em) and **Red Hat Text 400/500** for body text. Both load from Google Fonts. Buttons are pill-shaped (radius 999px) and panels use radius 16 to 20px.

## Sections, in order

| # | Section | Content |
|---|---|---|
| 1 | Hero | Name on two lines (EMMANUEL in ink, MANALO in green), the photo on the right, a dot reading "Open to new projects", one sentence, buttons "Start a project" and "See the work". Nav: Work, Stack, Contact, Download CV. |
| 2 | About | Statement: "I turn paper forms and spreadsheets into systems people use every day." Two paragraphs. Stats: 3,300+ commits on client work, 10+ business systems, first line of code 2018. |
| 3 | Problems I've solved | A list of large project names on the left. A sticky preview card on the right shows an interface fragment, Problem, Built, tech tags and a case study link. Hover or focus swaps the preview. |
| 4 | What I can help with | A one-size table: what I offer, what it means for the client. |
| 5 | Shipping right now | Commit counts per client system, generated at build time (see below). |
| 6 | Contact | The email in large type, then link tiles for GitHub (EmmanuelManalo), LinkedIn and Résumé. |
| 7 | Footer | A green field holding four columns and the full-width name. |

## Projects

Labels are generic until the clients allow their names. The real names, repo paths and commit counts are kept in `docs/private/work-projects.md`, which is gitignored and only on the owner's machine.

| Label on site | Sector | Problem → solution (confirm wording) |
|---|---|---|
| HR & Payroll Platform | HR SaaS | HR ran on spreadsheets and chat → a multi-tenant platform where one approval flows from request to payroll |
| School System | Education | An SPA on mock data → a real Laravel back end with roles for a private academy |
| Ticketing Desk | Support | Issues reported by call, email or walk-in → a ticket workflow with SLA, escalation and email updates |
| Training Hub | Training | Training batches, trainers and trainees with role-based access |
| DisasterResource+ | Government | Supply readiness for CDRRMO San Pablo City (public repo Emmszhii/laravel-drs) |
| Donation Platform | Nonprofit | Donor and donation tracking |
| HR Information | HR | HR information system |
| Asset Inventory | Operations | Company asset inventory |

## Dynamic content: how to build it

- **One data file**, `src/data/portfolio.js` (or `.json`), holds the profile, stats, projects, stack and links. Components only map over it, so a new project means one new entry.
- **Commit counts** come from `scripts/fetch-activity.mjs`, run in a GitHub Action (on a schedule and on push) with a `WORK_GH_TOKEN` secret. The script writes `src/data/activity.json` with only the project label, the commit count and the date of the last push. **Never ship the token or private repo names and URLs to the browser.** If the fetch fails, the last committed JSON is used.
- Remove the now-unused components and assets: testimonials, services, old project images and the `swiper` dependency.

## Before going public: owner to confirm

- [ ] FBS and the clients allow their real names on a public site. Until then, the generic labels stay.
- [ ] Wording of every problem → solution line, and the "Lead developer" claim on the HR & Payroll Platform.
- [ ] Screenshots: use demo-account captures only, with no real names or data. Until then, keep the drawn HTML fragments with sample data.
- [ ] Job title at Frontline Business Solutions.

## Rules to keep

- Headlines stay at two lines or fewer at every width. There is one `h1` and every section has a heading.
- Do not add eyebrow labels, gradients, glass effects or emoji.
- Motion: masked line reveal on the name, staggered entrances per section, and hover/focus states. Honour `prefers-reduced-motion`.
- Mobile at 390px: the photo goes into the flow below the name, and every section collapses to one column.
