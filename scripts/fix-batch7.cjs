const fs = require('fs');
const path = require('path');

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relPath, content) {
  const fullPath = path.join(process.cwd(), relPath);
  ensureDir(fullPath);
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
  console.log(`✅ Created/updated: ${relPath}`);
}

// 1. Skip to Content Component (a11y)
const skipLinkCode = `'use client';

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      Skip to main content
    </a>
  );
}
`;

// 2. Structured Data (SEO JSON-LD)
const structuredDataCode = `export default function StructuredData() {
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
`;

// 3. App Router Sitemap Generator
const sitemapCode = `export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ieltsmaster.com';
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
    url: \`\${baseUrl}\${route}\`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
`;

// 4. App Router Robots Generator
const robotsCode = `export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://ieltsmaster.com';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: \`\${baseUrl}/sitemap.xml\`,
  };
}
`;

// 5. Test Data Verification Script
const verifyExamDataCode = `const fs = require('fs');
const path = require('path');

const dirPath = path.join(process.cwd(), 'src', 'data', 'exams');
if (!fs.existsSync(dirPath)) {
  console.log('ℹ️ src/data/exams folder not found. Skipping individual file scan.');
  process.exit(0);
}

const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.js'));
console.log(\`🔍 Auditing \${files.length} exam files...\`);

let errorCount = 0;
files.forEach(file => {
  const fullPath = path.join(dirPath, file);
  const content = fs.readFileSync(fullPath, 'utf8');

  // Rule 1: Must use export default
  if (!content.includes('export default')) {
    console.error(\`❌ \${file}: Missing export default declaration\`);
    errorCount++;
  }

  // Rule 2: Cannot export objects directly in questions field for test summary
  if (content.includes('questions: [{') && file.includes('-summary')) {
    console.error(\`❌ \${file}: Summary file has object array for questions instead of Number\`);
    errorCount++;
  }
});

if (errorCount === 0) {
  console.log(\`✅ All \${files.length} exam data files satisfy data contract rules!\`);
} else {
  console.error(\`⚠️ Found \${errorCount} schema errors in test files.\`);
}
`;

writeFile('src/components/SkipLink.js', skipLinkCode);
writeFile('src/components/StructuredData.js', structuredDataCode);
writeFile('src/app/sitemap.js', sitemapCode);
writeFile('src/app/robots.js', robotsCode);
writeFile('scripts/verify-exam-data.cjs', verifyExamDataCode);

console.log('\n🎉 Batch 7 files generated successfully!');
