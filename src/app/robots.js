import { SITE } from '@/lib/site';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/dashboard',
          '/admin',
          '/results',
          '/reset-password',
          '/forgot-password',
          '/thank-you',
        ],
      },
      // Google AdSense crawler — allow it to read every page it may show ads on.
      { userAgent: 'Mediapartners-Google', allow: '/' },
      { userAgent: 'Googlebot', allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
