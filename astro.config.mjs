import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Frontmatter per devlog post, keyed by slug — read here so the sitemap can
// carry lastmod dates and skip noindex posts.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const frontmatter = Object.fromEntries(
  readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => [f.replace(/\.md$/, ''), readFileSync(new URL(f, blogDir), 'utf8').split(/^---\s*$/m)[1] ?? ''])
);
// Last-modified date per post (updatedDate, else pubDate) so Google knows which posts changed and when.
const postDates = Object.fromEntries(
  Object.entries(frontmatter).map(([slug, fm]) => {
    const date = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
    return [slug, date('updatedDate') ?? date('pubDate')];
  })
);
const newestPost = Object.values(postDates).filter(Boolean).sort().at(-1);
// Posts marked `noindex: true` in the CMS stay out of the sitemap too.
const noindexPosts = Object.keys(frontmatter)
  .filter((slug) => /^noindex:\s*true\b/m.test(frontmatter[slug]))
  .map((slug) => `/blog/${slug}/`);

// Static site — deploys to Vercel with zero config, no adapter needed.
export default defineConfig({
  site: 'https://leekon.studio',
  output: 'static',
  // Generates /sitemap-index.xml for Google & Bing (the CMS panel, 404 and noindex posts are excluded).
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin') && !page.includes('/404') && !noindexPosts.some((p) => page.endsWith(p)),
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
