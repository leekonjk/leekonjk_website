// =====================================================================
// Blog + devlog helpers — shared by both indexes, post pages, homepage, RSS.
// =====================================================================
import { getCollection, type CollectionEntry } from 'astro:content';
import { STAGES } from './content/config';

export type Post = CollectionEntry<'blog'>;
export type DevlogEntry = CollectionEntry<'devlog'>;
/** Any article or devlog entry. */
export type Entry = Post | DevlogEntry;
export type Section = Entry['collection'];
export type Stage = (typeof STAGES)[number];

/** The five steps drawn on a lifecycle rail. "Post-launch" entries sit on Launch. */
export const RAIL_STAGES: Stage[] = ['Idea', 'Prototype', 'Production', 'Polish', 'Launch'];
export const railIndex = (stage: Stage) => Math.min(STAGES.indexOf(stage), RAIL_STAGES.length - 1);
/** One line on what happens in each stage — shown on the studio-process rail. */
export const STAGE_NOTES: Record<Stage, string> = {
  Idea: 'A one-page pitch and the one question the game has to answer.',
  Prototype: 'Grey boxes, one mechanic, one week. Keep, twist or kill.',
  Production: 'Art, content and systems built on the loop that proved fun.',
  Polish: 'Juice, performance, playtests and a long bug hunt.',
  Launch: 'Store pages, release builds and updates after launch.',
  'Post-launch': 'Patches, content drops and listening to players.',
};

const newestFirst = <T extends Entry>(a: T, b: T) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** Blog categories, each with its own crawlable page at /blog/category/<slug>/. */
export const CATEGORIES = [
  {
    name: 'Guides',
    slug: 'guides',
    title: 'Unity Game Dev Guides',
    description: 'Practical Unity guides from Leekon Studio — optimisation, tooling and techniques we use to ship indie games on PC and mobile.',
  },
  {
    name: 'Business',
    slug: 'business',
    title: 'The Business of Indie Games',
    description: 'Budgets, costs and planning for game projects — what it really takes to fund and ship a game, from an indie Unity game studio.',
  },
  {
    name: 'Studio',
    slug: 'studio',
    title: 'Inside an Indie Unity Game Studio',
    description: 'Notes from inside Leekon Studio — how a small indie Unity game studio in Islamabad works, decides and builds its games.',
  },
] as const;

/** Published blog articles, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(newestFirst);
}

/** Published devlog entries, newest first. */
export async function getDevlog(): Promise<DevlogEntry[]> {
  return (await getCollection('devlog', ({ data }) => !data.draft)).sort(newestFirst);
}

/** Articles and devlog entries together, newest first (homepage, RSS). */
export async function getAllEntries(): Promise<Entry[]> {
  return [...(await getPosts()), ...(await getDevlog())].sort(newestFirst);
}

/** Public URL of an entry: /blog/<slug>/ or /devlog/<slug>/. */
export const entryPath = (e: Entry) => `/${e.collection}/${e.slug}/`;

/** Chip label: the article category, or the devlog stage. */
export const entryLabel = (e: Entry) => (e.collection === 'devlog' ? e.data.stage : e.data.category);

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

/** Entries sharing the most tags / category / game with `entry`, newest first on ties. */
export function relatedPosts<T extends Entry>(entry: T, all: T[], n = 3): T[] {
  const tags = new Set(entry.data.tags);
  return all
    .filter((p) => p.slug !== entry.slug)
    .map((p) => ({
      p,
      score:
        p.data.tags.filter((t) => tags.has(t)).length +
        (entryLabel(p) === entryLabel(entry) ? 2 : 0) +
        (p.data.game && p.data.game === entry.data.game ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score || newestFirst(a.p, b.p))
    .slice(0, n)
    .map(({ p }) => p);
}
