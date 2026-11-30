import { getPosts, editorialPreview } from '../lib/posts';
export async function GET() {
  const posts = await getPosts();
  const routes = ['/', '/metodo/', '/solucoes/', '/contato/', '/blog/', '/privacidade/', '/termos/', ...posts.filter(post => !post.data.draft && !editorialPreview).map(post => `/blog/${post.id}/`)];
  const origin = process.env.SITE_URL || 'https://polinizadigital.com.br';
  const urls = routes.map(route => `<url><loc>${origin}${route}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
