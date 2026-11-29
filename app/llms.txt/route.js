import { loadContent } from '@/lib/content';
import { llmsText } from '@/lib/llms';

// AI answer engines (ChatGPT, Claude, Gemini, Perplexity) read /llms.txt for a
// quick, quotable summary of the site. Rebuilt hourly from live content.
export const revalidate = 3600;

export async function GET() {
  await loadContent();
  return new Response(llmsText(false), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
