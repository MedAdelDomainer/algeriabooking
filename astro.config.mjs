import { defineConfig } from 'astro/config';

// Redirections et sitemap gérés par src/lib/registry.ts et src/pages/sitemap.xml.ts
export default defineConfig({
  site: 'https://www.algeriabooking.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
