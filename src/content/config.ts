import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Leekon Studio'),
    /** Shown as the card chip and used for the blog filter. */
    category: z.enum(['Devlog', 'Guides', 'Business', 'Studio']).default('Devlog'),
    tags: z.array(z.string()).default([]),
    /** Pin to the big slot at the top of /blog. The newest featured post wins. */
    featured: z.boolean().default(false),
    /** Cover image under /public. Without one, the card gets a gradient + glyph placeholder. */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Placeholder cover hues + glyph (same system as the game cards). */
    g1: z.string().default('#5c2a1f'),
    g2: z.string().default('#1d2a4a'),
    glyph: z.string().optional(),
    /** Slug of a game in src/data.ts — adds a "play it" box with its store link. */
    game: z.string().optional(),
    /** Rendered at the end of the post and emitted as FAQPage schema for rich results. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
