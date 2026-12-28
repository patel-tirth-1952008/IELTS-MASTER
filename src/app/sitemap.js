import { SITE } from '@/lib/site';

export default function sitemap() {
  const baseUrl = SITE.url;
  const now = new Date();

  // Only indexable, public pages. Auth/account/utility pages are excluded.
  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'daily' },
    { path: '/practice', priority: 0.9, changeFrequency: 'daily' },
    { path: '/practice/reading', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/practice/writing', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/practice/listening', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/practice/speaking', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/reading', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/writing', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/listening', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/speaking', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/mock-test', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/grammar', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/vocab', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/guides', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/guides/band-score-chart', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/writing-task-1', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/writing-task-2', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/speaking-part-1-3', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/speaking-cue-cards', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/listening-tips', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/vocabulary', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/leaderboard', priority: 0.6, changeFrequency: 'daily' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/refund', priority: 0.3, changeFrequency: 'yearly' },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
