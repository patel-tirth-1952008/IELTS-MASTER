export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ielts-master-5fzm.onrender.com';
  const routes = [
    '',
    '/reading',
    '/listening',
    '/writing',
    '/speaking',
    '/practice/reading',
    '/practice/listening',
    '/practice/writing',
    '/practice/speaking',
    '/dashboard',
    '/grammar',
    '/vocab',
    '/leaderboard',
    '/mock-test',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/refund',
    '/cookies',
    '/thank-you',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
