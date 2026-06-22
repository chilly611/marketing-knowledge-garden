# Marketing Knowledge Garden — build plan (tasks.todo.md)

**Hat:** CTO · **Owner:** chilly611 · **Date:** 2026-06-22
**Mission:** Ship the internal Marketing Knowledge Garden shell — static, markdown-fed,
citation-first. NO auth, NO Stripe, NO database. Repo-first → Vercel.

---

## NOW (the shippable slice)
A static Astro site that renders the MktKG **herbarium-spine app** with three
tab-switched surfaces, fed by a `specimens` content collection, with citation-first
plumbing (llms.txt + JSON-LD). `npm run dev` shows all three tabs; `npm run build`
succeeds clean. Then git init + commit and STOP for the GitHub repo.

---

## Decisions locked (and why)
- **Stack:** Astro 5 (static output). No SSR adapter — Vercel auto-detects Astro and
  serves `dist/`. Simplicity first.
- **Token source:** the design system's `mktkg/mktkg.css` (parchment #F5F0E8, teal
  #1A5C5C, gold #C9A84C, copper #B87333, steel #71797E, Cormorant + Space Mono).
  This is the purpose-built MktKG token layer and matches the brand brief exactly —
  used in preference to the broader KG `colors_and_type.css` (Archivo / #F2E9D2).
- **Surface switcher:** the design's **left herbarium spine** (vertical tabs, not
  scroll). The v0 spec text said "tabs at the top"; the design supersedes it visually
  and the brief said implement the designs. Collapses to a top rail on narrow screens.
- **Seed content:** all **10 real specimens** from MktKG_v0_SPEC §5 (the spec says
  "All 10 are real — no placeholders needed"), superseding the earlier "2 placeholders"
  line in the build brief.
- **Honesty:** RED Citation Tracker ships with **empty** `citations.json` and renders
  an honest empty-state. No fabricated per-card citation counts. GOLD metrics are kept
  as clearly-labelled targets ("VISION · NOT YET INSTRUMENTED"). Gold accent lives only
  in brand chrome (broadcast motif, emblem, ::selection) at ≤12px — never a fill.
- **Fonts:** @fontsource (self-hosted) — no external render-blocking request.
- **Design source:** local handoff bundle (attached). The claude_design MCP (DesignSync)
  needs `/design-login`; not required to build since the bundle is in hand.

## FLAG for founder (do not silently change)
- Specimen 03 (tagline candidates) contains the line "Your AI COO for the build." —
  the locked brand rule says **no "AI COO" anywhere**. Kept verbatim from the spec;
  flagged for your call (one-line edit to remove).

---

## Build steps
- [ ] 1. Scaffold Astro: package.json, astro.config.mjs, tsconfig.json
- [ ] 2. `specimens` content collection — schema { title, type, source, provenance, freshness }, body = capsule
- [ ] 3. Port `mktkg.css` token + component system into src/styles
- [ ] 4. Base layout — fonts, tokens, JSON-LD (Organization + ItemList of specimens)
- [ ] 5. SpecimenCard.astro — herbarium specimen w/ engineering annotations (type, source, provenance, freshness stamp, capsule)
- [ ] 6. Schematic JS — gear / broadcast / halo SVG primitives + spine tab switch + type filter
- [ ] 7. GREEN — Specimen Cabinet (grid from collection, filterable by type)
- [ ] 8. GOLD — "Presence in AI Answers" vision page (parked north star)
- [ ] 9. RED — Citation Tracker (reads /src/data/citations.json, honest empty-state)
- [ ] 10. index.astro — the herbarium-spine app shell wiring the three panels
- [ ] 11. Citation-first: /llms.txt (generated from collection), robots.txt, JSON-LD
- [ ] 12. 10 specimen .md files + empty citations.json
- [ ] 13. `npm install`
- [ ] 14. VERIFY: `npm run dev` → all three tabs render in a real browser
- [ ] 15. VERIFY: `npm run build` → exits 0, no errors
- [ ] 16. git init + first commit
- [ ] 17. STOP — ask founder to create empty GitHub repo `marketing-knowledge-garden` (chilly611)

## After founder confirms repo exists
- [ ] 18. `git remote add origin git@github.com:chilly611/marketing-knowledge-garden.git` + push (SSH)
- [ ] 19. `npx vercel` deploy
- [ ] 20. Remind founder: attach `marketing.theknowledgegardens.com` in the Vercel dashboard (not CLI)

## Guardrails
- No tokens/credentials in the repo. No dark themes, no pure white/black, no red #E8443A.
- Tight scope — exactly the surfaces specified; flag anything out of scope.
