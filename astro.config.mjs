// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı alındığında aşağıdaki adresi gerçek adresle değiştirin.
export default defineConfig({
  site: 'https://www.ornek-alanadi.com.tr',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: process.env.PUBLIC_PREVIEW === '1' ? false : { prefetchAll: true },
});
