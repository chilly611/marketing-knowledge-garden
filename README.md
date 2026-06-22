# Marketing Knowledge Garden (MktKG)

<p align="center">
  <img src="public/brand/mkg-emblem.gif" alt="Marketing Knowledge Garden emblem — a brass-and-teal speaking-trumpet dispersing verified signal" width="360" />
</p>

The internal **specimen cabinet** where The Knowledge Gardens grows, verifies, and
disperses its marketing intelligence — every message, proof, objection, and result kept
as a cited, dated specimen. Static, markdown-fed, citation-first. No auth, no database.

Built with [Astro](https://astro.build). Aesthetic: Victorian herbarium × engineering
schematic (Knowledge Gardens Design System, Plate Set 07).

## Three surfaces (tab-switched from the herbarium spine — never scrolled)

- **GREEN · Specimen Cabinet** — the working grid of specimen cards, filterable by type.
- **GOLD · Presence in AI Answers** — the parked north-star vision (metrics are targets).
- **RED · Citation Tracker** — reads `src/data/citations.json`; honest empty-state until fed.

## Feed it (non-marketer version)

Create a file in `src/content/specimens/`, fill the four frontmatter fields, write one
paragraph (40–80 words) underneath — that paragraph *is* the specimen — cite it, date it.

```markdown
---
title: "Short, human, specific"
type: "Message"        # Message | Tagline | ICP | Objection | Proof | Competitor | Citation Capsule
source: "Where it came from — a URL, a doc, or internal"
provenance: "Who made/verified it, under which hat, and why"
freshness: "2026-06-22" # date last verified (YYYY-MM-DD)
---
The capsule: 40–80 words engineered for AI extraction.
```

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → dist/
npm run preview
```

## Citation-first

- `/llms.txt` — generated from the cabinet at build (`src/pages/llms.txt.ts`).
- JSON-LD (`Organization` + `ItemList` of specimens) on the page.
- Each capsule is a standalone Citation Capsule with source + freshness.

## Deploy

Static site — Vercel auto-detects Astro and serves `dist/`. Domain
`marketing.theknowledgegardens.com` is attached in the Vercel dashboard (not CLI).
