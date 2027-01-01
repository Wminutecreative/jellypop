import { defineConfig } from 'astro/config';
import { copyFile } from 'node:fs/promises';

import sitemap from '@astrojs/sitemap';

// @astrojs/sitemap only writes sitemap-index.xml + sitemap-0.xml;
// also publish the same sitemap at /sitemap.xml.
const sitemapAlias = {
  name: 'sitemap-alias',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await copyFile(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
    },
  },
};

// Utility pages, which also set `noindex` on their Layout.
const unlisted = ['/401/', '/style-guide/'];

export default defineConfig({
  site: 'https://www.jellypop.design',
  integrations: [sitemap({ filter: (page) => !unlisted.includes(new URL(page).pathname) }), sitemapAlias],
});
