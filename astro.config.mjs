import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';
import { imageMetadata } from 'astro/assets/utils';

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
// Listing pages built from posts: /blog/category/<slug>/ and /devlog/game/<slug>/.
// Each gets the date of its newest post; a listing with one post is noindex (too thin).
const listings = {};
for (const [path, fm] of Object.entries(frontmatter)) {
  if (/^draft:\s*true\b/m.test(fm)) continue;
  const field = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?([\\w-]+)`, 'm'))?.[1];
  const listing = path.startsWith('/blog/')
    ? `/blog/category/${(field('category') ?? 'Studio').toLowerCase()}/`
    : `/devlog/game/${field('game')}/`;
  const entry = (listings[listing] ??= { count: 0, date: undefined });
  entry.count++;
  if (postDates[path] && (!entry.date || postDates[path] > entry.date)) entry.date = postDates[path];
}
for (const [path, { date }] of Object.entries(listings)) indexDates[path] = date;
const thinListings = Object.keys(listings).filter((path) => listings[path].count < 2);
// A game page changes whenever its devlog does.
for (const [path, { date }] of Object.entries(listings)) {
  const game = path.match(/^\/devlog\/game\/([\w-]+)\/$/)?.[1];
  if (game && game !== 'studio') indexDates[`/games/${game}/`] = date;
}
// Posts marked `noindex: true` in the CMS stay out of the sitemap too.
const noindexPosts = [
  ...Object.keys(frontmatter).filter((path) => /^noindex:\s*true\b/m.test(frontmatter[path])),
  ...thinListings,
];

// Markdown images (served from /public): add width/height so the page doesn't
// shift as they load, and lazy-load them.
function rehypePublicImageSize() {
  return async (tree) => {
    const images = [];
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img') images.push(node);
      node.children?.forEach(walk);
    };
    walk(tree);
    for (const { properties } of images) {
      properties.loading ??= 'lazy';
      properties.decoding ??= 'async';
      const src = String(properties.src ?? '');
      if (!src.startsWith('/') || properties.width) continue;
      try {
        const file = readFileSync(new URL(`./public${decodeURI(src)}`, import.meta.url));
        const { width, height } = await imageMetadata(file, src);
        Object.assign(properties, { width, height });
      } catch {
        // unknown format or missing file: leave the attributes off
      }
    }
  };
}

// Static site — deploys to Vercel with zero config, no adapter needed.
export default defineConfig({
  site: 'https://leekon.studio',
  output: 'static',
  trailingSlash: 'always',
  markdown: { rehypePlugins: [rehypePublicImageSize] },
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
