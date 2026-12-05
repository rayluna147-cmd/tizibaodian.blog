import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tizibaodian.blog',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => {
        // Exclude 404, search utility page, and any draft/preview paths from sitemap
        if (page.endsWith('/404/') || page.endsWith('/404.html')) return false;
        if (page.includes('/draft/') || page.includes('/preview/')) return false;
        return true;
      },
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  build: {
    format: 'directory',
  },
});
