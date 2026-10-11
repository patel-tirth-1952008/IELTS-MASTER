export default function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'IELTS Master',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://ieltsmaster.com',
    description: 'Comprehensive IELTS Preparation Platform with instant AI scoring and realistic practice tests.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
