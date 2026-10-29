export default async function sitemap() {
  const baseUrl = 'https://ielts-master-5fzm.onrender.com';

  const publicRoutes = [
    '',
    '/practice',
    '/practice/reading',
    '/practice/writing',
    '/practice/listening',
    '/practice/speaking',
    '/reading',
    '/writing',
    '/listening',
    '/speaking',
    '/mock-test',
    '/grammar',
    '/vocab',
    '/leaderboard',
    '/about',
    '/contact',
    '/terms',
    '/privacy',
    '/refund',
    '/cookies',
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route.startsWith('/practice') ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/practice') ? 0.9 : 0.7,
  }));
}
