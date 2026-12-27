type Article = {
  body?: string;
  data: { category: string; cover?: string; coverAlt?: string; readingMinutes?: number; kind?: string; carousel?: { image: string; alt: string }[] };
};

export function articleCover(post: Article) {
  return post.data.cover?.trim() || post.data.carousel?.[0]?.image;
}

export function readingMinutes(post: Article) {
  const words = post.body?.trim().split(/\s+/).filter(Boolean).length;
  return words ? Math.max(1, Math.ceil(words / 230)) : post.data.readingMinutes || 1;
}
