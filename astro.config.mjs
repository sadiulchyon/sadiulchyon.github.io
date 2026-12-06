import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sadiulchyon.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Keep links from the old Jekyll site working.
  redirects: {
    '/projects/': '/research/',
    '/publications/': '/research/#papers',
    '/cv/': '/files/cv_chyon_jan2025.pdf',
    '/portfolio/': '/files/cv_chyon_jan2025.pdf',
    '/repos/': '/files/cv_chyon_jan2025.pdf',
  },
});
