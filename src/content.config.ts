import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * The `specimens` collection — the heart of the cabinet.
 *
 * Universal schema (every specimen has exactly these four frontmatter fields).
 * The markdown BODY of each file IS the specimen — the Citation Capsule, 40–80 words.
 *
 * To feed it (non-marketer version): create a file in src/content/specimens/,
 * fill the four fields, write one paragraph underneath, cite it, date it. Done.
 */
const specimens = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/specimens' }),
  schema: z.object({
    // Short, human, specific.
    title: z.string(),
    // The seven v0 types. Extensible — add a line here as the cabinet grows.
    type: z.enum([
      'Message',
      'Tagline',
      'ICP',
      'Objection',
      'Proof',
      'Competitor',
      'Citation Capsule',
    ]),
    // Where the claim/asset comes from — a URL, a doc, or "internal". What makes it citable.
    source: z.string(),
    // Chain of custody: who made/verified it, under which hat, and why.
    provenance: z.string(),
    // Date last verified (YYYY-MM-DD). Stale specimens get re-verified, not deleted.
    freshness: z.coerce.date(),
  }),
});

export const collections = { specimens };
