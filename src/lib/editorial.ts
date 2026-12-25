type Article = {
  body?: string;
  data: { category: string; cover?: string; coverAlt?: string; readingMinutes?: number; kind?: string };
};

const botanicalCovers: Record<string, string> = {
  EstratÃ©gia: 'seeds', Vendas: 'flowers', AutomaÃ§Ã£o: 'pollen',
};

export function articleCover(post: Article) {
  return post.data.cover?.trim() || (post.data.kind === 'oferta' ? '/assets/nature/hero-bee.webp' : `/assets/nature/${botanicalCovers[post.data.category] || 'seeds'}.webp`);
}

export function readingMinutes(post: Article) {
  const words = post.body?.trim().split(/\s+/).filter(Boolean).length;
  return words ? Math.max(1, Math.ceil(words / 230)) : post.data.readingMinutes || 1;
}
