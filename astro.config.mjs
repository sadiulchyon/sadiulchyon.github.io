import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sadiulchyon.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Keep links from the old Jekyll site working.
  redirects: {
    '/projects/': '/research/',
    '/portfolio/': '/cv/',
    '/repos/': '/cv/',
    '/blog/': '/',
  },
});
