export function GET() {
  const origin = process.env.SITE_URL || 'https://polinizadigital.com.br';
  const preview = import.meta.env.EDITORIAL_PREVIEW === 'true';
  return new Response(preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
