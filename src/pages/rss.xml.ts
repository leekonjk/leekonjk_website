import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../blog';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Leekon Studio Devlog',
    description: 'Indie game development notes from Leekon Studio — Unity, game design, budgets, and building our own games.',
    site: context.site!,
    // styled page when a person opens the feed in a browser
    stylesheet: '/rss.xsl',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.slug}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
