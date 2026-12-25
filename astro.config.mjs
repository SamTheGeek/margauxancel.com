// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static site: no adapter, no server code.
export default defineConfig({
  site: 'https://margauxancel.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
