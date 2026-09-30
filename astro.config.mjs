import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Frontmatter per blog article and devlog entry, keyed by URL path — read here
// so the sitemap can carry lastmod dates and skip noindex posts.
const SECTIONS = ['blog', 'devlog'];
const frontmatter = Object.fromEntries(
  SECTIONS.flatMap((section) => {
    const dir = new URL(`./src/content/${section}/`, import.meta.url);
    return readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => [
        `/${section}/${f.replace(/\.md$/, '')}/`,
        readFileSync(new URL(f, dir), 'utf8').split(/^---\s*$/m)[1] ?? '',
      ]);
  })
);
// Last-modified date per post (updatedDate, else pubDate) so Google knows which posts changed and when.
const postDates = Object.fromEntries(
  Object.entries(frontmatter).map(([path, fm]) => {
    const date = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?([\\d-]+)`, 'm'))?.[1];
    return [path, date('updatedDate') ?? date('pubDate')];
  })
);
const newest = (prefix) =>
  Object.entries(postDates)
    .filter(([path, d]) => d && path.startsWith(prefix))
    .map(([, d]) => d)
    .sort()
    .at(-1);
// Index pages change whenever a post in them does.
const indexDates = { '/': newest('/'), '/blog/': newest('/blog/'), '/devlog/': newest('/devlog/') };
// Posts marked `noindex: true` in the CMS stay out of the sitemap too.
const noindexPosts = Object.keys(frontmatter).filter((path) => /^noindex:\s*true\b/m.test(frontmatter[path]));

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
        const date = postDates[path] ?? indexDates[path];
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
  ],
});
