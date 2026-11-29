import { loadContent } from '@/lib/content';
import { llmsText } from '@/lib/llms';

// Long form: every guide in full, current parks for sale and the FAQ.
export const revalidate = 3600;

export async function GET() {
  await loadContent();
  return new Response(llmsText(true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
