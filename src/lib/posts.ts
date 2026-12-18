import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Posts in one language, newest first. Drafts appear only on the local preview (npm run dev). */
export async function getPosts(lang: Lang): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection(
    'posts',
    (p) => p.id.startsWith(`${lang}/`) && (import.meta.env.DEV || !p.data.draft),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postSlug = (post: CollectionEntry<'posts'>) => post.id.split('/')[1];
