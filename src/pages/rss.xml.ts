import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postSlug } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = (await getPosts('en')).filter((p) => !p.data.draft);
  return rss({
    title: 'Cypher Box',
    description: 'Announcements, tutorials and articles from Cypher Box.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/${postSlug(p)}/`,
      categories: [p.data.kind],
    })),
  });
}
