// Sitemap for Google: lists every page in src/pages automatically.
// Lives at https://www.revealandremember.com/sitemap.xml
import { site } from '../data/site';

const pages = Object.keys(import.meta.glob('./*.astro'))
  .map((file) => file.replace('./', '').replace('.astro', ''))
  .map((name) => (name === 'index' ? '/' : `/${name}/`))
  .sort();

export function GET() {
  const urls = pages
    .map((path) => `  <url><loc>${new URL(path, site.siteUrl).toString()}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
