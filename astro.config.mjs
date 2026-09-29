import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Last-modified date per devlog post (updatedDate, else pubDate), read from
// frontmatter so the sitemap tells Google which posts changed and when.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postDates = Object.fromEntries(
  readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(new URL(f, blogDir), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const date = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
      return [f.replace(/\.md$/, ''), date('updatedDate') ?? date('pubDate')];
    })
);
const newestPost = Object.values(postDates).filter(Boolean).sort().at(-1);

// Static site — deploys to Vercel with zero config, no adapter needed.
export default defineConfig({
  site: 'https://leekon.studio',
  output: 'static',
  // Generates /sitemap-index.xml for Google & Bing (the CMS panel and 404 are excluded).
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const slug = path.match(/^\/blog\/([^/]+)\/$/)?.[1];
        const date = slug ? postDates[slug] : path === '/blog/' || path === '/' ? newestPost : undefined;
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
  ],
});
