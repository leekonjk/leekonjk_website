import { defineCollection, z } from 'astro:content';

/** Lifecycle stages a devlog entry can sit on, in order. */
export const STAGES = ['Idea', 'Prototype', 'Production', 'Polish', 'Launch', 'Post-launch'] as const;

/** Fields shared by blog articles and devlog entries. */
const baseFields = {
  title: z.string(),
  /** Overrides the <title> tag (Google shows ~60 chars). Defaults to "Title — Leekon Studio Blog/Devlog". */
  seoTitle: z.string().max(70).optional(),
  /** The phrase the post targets. Only used by the SEO checker in /admin. */
  focusKeyword: z.string().optional(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('Leekon Studio'),
  tags: z.array(z.string()).default([]),
  /** Cover image under /public. Without one, the card gets a gradient + glyph placeholder. */
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  /** Placeholder cover hues + glyph (same system as the game cards). */
  g1: z.string().default('#5c2a1f'),
  g2: z.string().default('#1d2a4a'),
  glyph: z.string().optional(),
  /** Rendered at the end of the post and emitted as FAQPage schema for rich results. */
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  draft: z.boolean().default(false),
  /** Keep the post live but out of search results. */
  noindex: z.boolean().default(false),
};

const coverAltRule = [
  (d: { cover?: string; coverAlt?: string }) => !d.cover || !!d.coverAlt?.trim(),
  { message: 'Add coverAlt (alt text) whenever a cover image is set.', path: ['coverAlt'] },
] as const;

/** Articles: guides, business and studio notes — /blog/. */
const blog = defineCollection({
  type: 'content',
  schema: z
    .object({
      ...baseFields,
      /** Shown as the card chip and used for the blog filter. */
      category: z.enum(['Guides', 'Business', 'Studio']).default('Studio'),
      /** Pin to the big slot at the top of /blog. The newest featured post wins. */
      featured: z.boolean().default(false),
      /** Slug of a game in src/data.ts — adds a "play it" box with its store link. */
      game: z.string().optional(),
    })
    .refine(...coverAltRule),
});

/** Game-development updates, placed on a game's lifecycle timeline — /devlog/. */
const devlog = defineCollection({
  type: 'content',
  schema: z
    .object({
      ...baseFields,
      /** Slug of a game in src/data.ts, or "studio" for process notes that span every game. */
      game: z.string(),
      stage: z.enum(STAGES),
      /** Extra screenshots shown as a gallery under the entry and as thumbnails on /devlog/. */
      gallery: z
        .array(z.object({ src: z.string(), alt: z.string().min(1), caption: z.string().optional() }))
        .default([]),
    })
    .refine(...coverAltRule),
});

export const collections = { blog, devlog };
