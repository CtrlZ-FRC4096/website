// @ts-check
import { defineConfig } from 'astro/config';
import redirects from './src/redirects.json' with { type: 'json' };

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://team4096.org',
  // Old addresses that moved. Each one becomes a page that forwards visitors
  // to the new address, so links people saved still work.
  redirects,
});
