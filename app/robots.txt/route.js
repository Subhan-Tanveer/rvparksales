import { SITE, loadContent } from '@/lib/content';

// The preview copy of the site must NOT be indexed: two copies of the same
// content would compete with the live site. Indexing is switched on only on
// production by setting ALLOW_INDEXING=true.
export const dynamic = 'force-dynamic';

// AI search and assistant crawlers are welcome: being read by them is how the
// site gets recommended in ChatGPT, Claude, Gemini, Perplexity and Copilot.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot', 'Meta-ExternalAgent'];
const RULES = 'Allow: /\nDisallow: /admin/\nDisallow: /api/\n';

export async function GET(req) {
  await loadContent();
  // Only the real domain is indexed; the *.vercel.app copy stays hidden so it
  // never competes with www.rvparksales.com in search results.
  const host = req.headers.get('host') || '';
  const allow = process.env.ALLOW_INDEXING === 'true' && /(^|\.)rvparksales\.com$/.test(host);
  const body = allow
    ? `${AI_BOTS.map((b) => `User-agent: ${b}`).join('\n')}\n${RULES}\nUser-agent: *\n${RULES}\nSitemap: ${SITE.url}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
