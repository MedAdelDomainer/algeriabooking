import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { REDIRECTS } from './src/data/redirects.mjs';

export default defineConfig({
  site: 'https://www.algeriabooking.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  redirects: REDIRECTS,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en', ar: 'ar' } },
      filter: (page) => !/\/(mentions-legales|confidentialite|legal|privacy)\/$/.test(page),
    }),
  ],
});
