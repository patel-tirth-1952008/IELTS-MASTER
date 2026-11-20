export async function GET() {
  const baseUrl = 'https://ielts-master-5fzm.onrender.com';
  const pages = [
    '',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/cookies',
    '/refund',
    '/practice',
    '/listening',
    '/reading',
    '/writing',
    '/speaking',
    '/vocab',
    '/grammar',
    '/mock-test',
    '/leaderboard',
    '/guides/writing-task-2',
    '/guides/speaking-cue-cards'
  ];

  const now = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${page === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${page === '' ? '1.0' : page.startsWith('/guides') ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200',
    },
  });
}
