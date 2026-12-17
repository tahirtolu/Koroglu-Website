// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tahirtolu.github.io',
  base: process.env.GITHUB_PAGES === 'true' ? '/Koroglu-Website/' : '/',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: process.env.PUBLIC_PREVIEW === '1' ? false : { prefetchAll: true },
});
