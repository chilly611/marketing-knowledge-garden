// @ts-check
import { defineConfig } from 'astro/config';

// Static, citation-first. `site` powers absolute URLs in JSON-LD + llms.txt.
// No SSR adapter — Vercel auto-detects Astro and serves the static `dist/`.
export default defineConfig({
  site: 'https://marketing.theknowledgegardens.com',
  trailingSlash: 'ignore',
});
