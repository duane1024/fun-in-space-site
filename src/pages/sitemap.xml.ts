import { readdirSync } from 'node:fs';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export async function GET() {
  const posts = await getCollection('writing', ({ data }) => !data.draft);
  // Cloudflare Pages serves the course's .html files at extensionless URLs.
  const weeks = readdirSync('public/sc-course/weeks')
    .filter((file) => file.endsWith('.html'))
    .sort()
    .map((file) => `/sc-course/weeks/${file.replace(/\.html$/, '')}`);
  const paths = [
    ...site.nav.map((item) => item.href),
    ...posts.map((post) => `/writing/${post.id}/`),
    '/sc-course/intro',
    ...weeks,
    '/sc-course/appendix-hpc-vs-ai-cluster',
    '/sc-course/references',
    '/sc-course/assessment',
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
