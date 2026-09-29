// =====================================================================
// Devlog helpers — shared by the blog index, post pages, homepage, RSS.
// =====================================================================
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

/** Minutes to read at ~225 wpm, from the raw Markdown body. */
export function readingTime(body: string): number {
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`\[\]()!-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export const fmtDate = (d: Date, month: 'short' | 'long' = 'short') =>
  d.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric' });

/** Posts sharing the most tags/category with `post`, newest first on ties. */
export function relatedPosts(post: Post, all: Post[], n = 3): Post[] {
  const tags = new Set(post.data.tags);
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score:
        p.data.tags.filter((t) => tags.has(t)).length +
        (p.data.category === post.data.category ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, n)
    .map(({ p }) => p);
}
