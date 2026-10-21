export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ielts-master-5fzm.onrender.com';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
