// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.ts';

// The production domain lives in src/data/site.ts, so the canonical URLs,
// sitemap, Open Graph tags, RSS links, and structured data stay in sync.
export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404'),
    }),
  ],
  redirects: {
    '/resume.pdf': '/ESPINOSA_RESUME.pdf',
  },
  devToolbar: {
    enabled: false,
  },
});
