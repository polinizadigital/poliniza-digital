import { getCollection } from 'astro:content';

export const editorialPreview = import.meta.env.DEV || import.meta.env.EDITORIAL_PREVIEW === 'true';
export async function getPosts() {
  const now = new Date();
  const posts = await getCollection('blog', ({ data }) => editorialPreview || (!data.draft && data.date <= now));
  return posts.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}
