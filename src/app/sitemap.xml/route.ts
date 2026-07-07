import { db } from '@/lib/db';

export async function GET() {
  const baseUrl = 'https://drrahimi.ir';

  const posts = await db.blogPost.findMany({ where: { published: true } });
  const cases = await db.galleryCase.findMany({ where: { published: true } });

  const blogUrls = posts.map(post => `
    <url>
      <loc>${baseUrl}/blog/${post.slug}</loc>
      <lastmod>${new Date(post.updatedAt).toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.8</priority>
    </url>`).join('');

  const caseUrls = cases.map(gCase => `
    <url>
      <loc>${baseUrl}/gallery/${gCase.slug}</loc>
      <lastmod>${new Date(gCase.updatedAt).toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.6</priority>
    </url>`).join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  ${blogUrls}
  ${caseUrls}
</urlset>`;

  return new Response(sitemap.trim(), {
    headers: { 'Content-Type': 'application/xml' },
  });
}
