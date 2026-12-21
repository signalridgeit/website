// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://signalridgeit.com',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: url => !/\/(contact\/thanks|404)(\/|\.html)?$/.test(url) })],
  build: {
    // Keep all CSS in external files so the Content-Security-Policy can stay strict.
    inlineStylesheets: 'never',
  },
});
