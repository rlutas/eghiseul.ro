import { BRANDS } from '@/lib/brand/brands';
import { AI_ASSISTANT_FETCHERS, AI_CRAWLERS } from '@/lib/seo/ai-bots';

/**
 * robots.txt for documentero.ro (served through the host rewrite in
 * next.config.ts). Same policy as eghiseul: public content open to every
 * crawler including the AI ones, private and order routes closed.
 */
const DISALLOW = ['/admin/', '/api/', '/comanda/', '/auth/', '/account/', '/orders/', '/completare/', '/reincarca-poza/'];

export function GET(): Response {
  // Informational site: no ordering here, so the order routes stay closed to
  // every group, assistant fetchers included.
  const group = (agents: string[], disallow: string[]) => [
    ...agents.map((a) => `User-agent: ${a}`),
    'Allow: /',
    ...disallow.map((p) => `Disallow: ${p}`),
    '',
  ];
  const lines = [
    ...group(['*'], DISALLOW),
    ...group([...AI_CRAWLERS], DISALLOW),
    ...group([...AI_ASSISTANT_FETCHERS], DISALLOW),
    `Sitemap: ${BRANDS.documentero.baseUrl}/sitemap.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
