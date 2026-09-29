import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site — deploys to Vercel with zero config, no adapter needed.
export default defineConfig({
  site: 'https://leekon.studio',
  output: 'static',
  // Generates /sitemap-index.xml for Google & Bing (the CMS panel is excluded).
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
});
