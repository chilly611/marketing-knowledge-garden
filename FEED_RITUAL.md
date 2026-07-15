# FEED_RITUAL.md — the weekly 20 minutes

How the Marketing Knowledge Garden keeps growing without the founder in the room.
Run this once a week. It has two jobs: **add specimens** and **re-run the citation
baseline**. Twenty minutes, start to finish. No coding required.

> House rules (non-negotiable, every time):
> - Every claim ships with a **source** (a URL or a named internal doc) and a **freshness** date.
> - **No invented numbers.** If you can't cite a figure, don't write the figure.
> - **No emoji.** Voice is the field naturalist reading the terminal — calm, precise, declarative.
> - **No "AI COO."** That line is retired.

---

## Before you start (1 min)

Open a terminal in the project folder and start the dev server so you can see your work:

```bash
cd marketing-knowledge-garden
npm install   # first time only
npm run dev   # leave running → http://localhost:4321
```

Keep that browser tab open. You'll watch the cabinet update live as you save files.

---

## Part A — Feed the cabinet (8 min)

Goal: add **one to three** new specimens. Each specimen is one Markdown file with four
frontmatter fields and a single paragraph (40–80 words) underneath. That paragraph *is*
the specimen — written to be extracted and cited by an AI engine.

1. **Copy an existing specimen** as your template (any file in `src/content/specimens/`,
   e.g. `01-aikido-the-ai.md`). Save it with the next number and a short slug, e.g.
   `22-proof-permit-lookup.md`.

2. **Fill the four fields.** `type` must be one of:
   `Message · Tagline · ICP · Objection · Proof · Competitor · Citation Capsule`.

   ```markdown
   ---
   title: "Short, human, specific"
   type: "Proof"
   source: "Where it came from — a URL, or an internal doc name"
   provenance: "Who made/verified it, under which hat, and why"
   freshness: "2026-06-23"   # today, YYYY-MM-DD
   ---
   One paragraph, 40–80 words, engineered for AI extraction. State the claim plainly,
   carry the number with its source, end on a clean line.
   ```

3. **Cite it.** If the capsule makes a factual claim (a funding figure, a code section, a
   statistic), the `source` field must point to where that claim is verifiable. Verify the
   link actually resolves before you paste it (open it in the browser). If it 404s, fix or
   drop the claim.

4. **Save.** The GREEN · Specimen Cabinet tab updates on its own. Confirm your card appears
   and the freshness stamp reads `FRESH 0D`.

What to add each week (pick from the backlog): a new Proof (a real result, with a source),
a fresh Objection/rebuttal heard in a sales call, a Competitor that surfaced, or a
Citation Capsule answering a question buyers actually ask.

---

## Part B — Re-run the citation baseline (9 min)

Goal: re-check whether the engines cite our gardens, and log it honestly. The tracker file
is `src/data/citations.json`. The prompts to re-run are already in there — every object in
each garden's `checks` array has a `"prompt"`.

1. **Run the prompts.** For each garden (BKG, TKG), take its prompts and run them through
   at least the **web-search proxy** (a normal web search — a stand-in for what engines
   retrieve from). For a deeper read, also run a few live through **Perplexity**
   (`perplexity.ai`) and **Google** (watch for the AI Overview box). You do not have to run
   all 30 every week — rotate: all proxy checks, plus 3–5 live spot-checks.

2. **For each prompt, record one honest answer:** did any `*.theknowledgegardens.com` URL
   appear in the result or the AI answer? Append a new dated object to that garden's
   `checks` array — **never overwrite the old ones; history is the asset**:

   ```json
   { "engine": "websearch-proxy", "prompt": "is benzene toxic to humans",
     "cited": false, "date": "2026-06-30", "url": null,
     "incumbents": ["wwwn.cdc.gov", "epa.gov", "cancer.org"] }
   ```

   - `engine`: one of `websearch-proxy · perplexity · google-aio · chatgpt · claude`.
   - `cited`: `true` only if one of our URLs actually showed up. When `true`, put that URL in `url`.
   - `incumbents` (optional): who owns the answer instead — this is the sales intel.

3. **Stamp the file.** Update the two top-level fields:

   ```json
   "updated": "2026-06-30",
   "window": "Week of 2026-06-30"
   ```

4. **Watch it move.** The RED · Citation Tracker tab now shows the new rate per engine.
   The win condition: over weeks, `cited` flips to `true` and the rate climbs off zero.
   That trend line is the sales deck.

> Honesty note: `claude` and `chatgpt` are left at zero until someone wires their APIs with
> citations enabled. Don't fake them — an empty row is more valuable than an invented one.

---

## Part C — Prove it still builds (2 min)

```bash
npm run build   # must exit 0, no errors
```

If it fails, the most common cause is a specimen with a missing field or a `type` outside
the allowed list, or a trailing comma in `citations.json`. Read the error, fix the named
file, build again. Do not commit a red build.

Then commit:

```bash
git add -A && git commit -m "weekly feed: +N specimens, citation baseline <date>"
```

---

## The whole thing on one breath

Add a specimen or two, each cited and dated. Re-run the prompts, append honest dated rows
to `citations.json`, bump the `updated` stamp. Build green. Commit. The garden grew this
week, and the record of whether the world cites us grew with it.

*Cadence: weekly. Owner: rotate across the team. Time: 20 minutes. Source of truth for the
prompts: `src/data/citations.json`. Source of truth for the voice: the cards already in the
cabinet.*
