export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: https://polinizadigital.com.br/sitemap.xml\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
