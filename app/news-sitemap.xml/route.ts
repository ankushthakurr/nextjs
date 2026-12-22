import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Google News sitemap: only articles from the last 48 hours belong here.
// The site is rebuilt on every publish, so this list stays fresh.
export function GET() {
  const cutoff = Date.now() - 48 * 36e5;
  const recent = getAllPosts().filter((p) => new Date(p.date).getTime() >= cutoff);
  const urls = recent
    .map(
      (p) =>
        `<url><loc>${site.url}/blog/${p.slug}</loc><news:news><news:publication><news:name>${esc(site.name)}</news:name><news:language>en</news:language></news:publication><news:publication_date>${p.date}</news:publication_date><news:title>${esc(p.title)}</news:title></news:news></url>`,
    )
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
