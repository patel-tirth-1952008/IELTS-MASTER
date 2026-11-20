export async function GET() {
  const robots = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /dashboard
Disallow: /admin

User-agent: Mediapartners-Google
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: https://ielts-master-5fzm.onrender.com/sitemap.xml`;

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200',
    },
  });
}
