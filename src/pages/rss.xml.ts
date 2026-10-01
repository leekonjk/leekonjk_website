import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllEntries, entryPath, entryLabel } from '../blog';

export async function GET(context: APIContext) {
  const entries = await getAllEntries();
  return rss({
    title: 'Leekon Studio — Blog & Devlog',
    description: 'Unity guides, studio notes and game-by-game devlogs from Leekon Studio, an indie Unity game studio.',
    site: context.site!,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      '<language>en</language>',
      `<atom:link href="${new URL('/rss.xml', context.site)}" rel="self" type="application/rss+xml" />`,
      entries[0] ? `<lastBuildDate>${entries[0].data.pubDate.toUTCString()}</lastBuildDate>` : '',
    ].join(''),
    // styled page when a person opens the feed in a browser
    stylesheet: '/rss.xsl',
    items: entries.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.pubDate,
      link: entryPath(e),
      categories: [e.collection === 'devlog' ? 'Devlog' : 'Blog', entryLabel(e), ...e.data.tags],
    })),
  });
}
