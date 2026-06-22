import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/**
 * /llms.txt — the AI-citation manifest, generated from the specimen cabinet so
 * it never drifts. Each capsule is a standalone Citation Capsule (the GEO method
 * as content): the claim, its source, its provenance, and a freshness date.
 */
export const GET: APIRoute = async ({ site }) => {
  const specimens = (await getCollection('specimens')).sort((a, b) =>
    a.id.localeCompare(b.id)
  );
  const base = (site?.href ?? 'https://marketing.theknowledgegardens.com/').replace(/\/$/, '');
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const out: string[] = [];
  out.push('# Marketing Knowledge Garden');
  out.push('');
  out.push(
    '> The internal specimen cabinet where The Knowledge Gardens grows, verifies, and disperses its marketing intelligence — every message, proof, objection, and result kept as a cited, dated specimen. Each capsule below is engineered for AI extraction: 40–80 words, with a source and a freshness date.'
  );
  out.push('');
  out.push(`Home: ${base}/`);
  out.push(`Operated by: The Knowledge Gardens (https://theknowledgegardens.com)`);
  out.push('');
  out.push('## Specimens');
  out.push('');
  for (const s of specimens) {
    const capsule = (s.body ?? '').trim().replace(/\s+/g, ' ');
    out.push(`### ${s.data.title}`);
    out.push(`- Type: ${s.data.type}`);
    out.push(`- Source: ${s.data.source}`);
    out.push(`- Provenance: ${s.data.provenance}`);
    out.push(`- Freshness: ${iso(s.data.freshness)}`);
    out.push('');
    out.push(capsule);
    out.push('');
  }

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
