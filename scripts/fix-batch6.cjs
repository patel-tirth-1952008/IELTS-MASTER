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

// 1. Global Error Boundary
const errorJs = `'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6 text-2xl font-bold">
        !
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
        Something went wrong!
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 text-sm">
        An unexpected error occurred while processing your request. Please try again or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow transition"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
`;

// 2. Custom 404 Page
const notFoundJs = `import Link from 'next/link';

export const metadata = {
  title: '404 - Page Not Found | IELTS Master',
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-7xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">404</span>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 text-sm">
        Sorry, we could not find the page you are looking for. It might have been moved or deleted.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/dashboard"
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow transition"
        >
          Go to Dashboard
        </Link>
        <Link
          href="/"
          className="px-6 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm rounded-lg transition"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
`;

// 3. Global Loading Skeleton
const loadingJs = `export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-200 dark:border-slate-700 border-t-blue-600 dark:border-t-blue-500 rounded-full animate-spin mb-4" />
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 animate-pulse">
        Loading IELTS Master...
      </p>
    </div>
  );
}
`;

// 4. Force-dynamic headers on auth-me, exams, analytics routes
function addForceDynamic(relPath) {
  const fullPath = path.join(process.cwd(), relPath);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    if (!content.includes('export const dynamic')) {
      content = `export const dynamic = "force-dynamic";\n` + content;
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`✅ Added force-dynamic to: ${relPath}`);
    }
  }
}

writeFile('src/app/error.js', errorJs);
writeFile('src/app/not-found.js', notFoundJs);
writeFile('src/app/loading.js', loadingJs);

addForceDynamic('src/app/api/auth/me/route.js');
addForceDynamic('src/app/api/exams/route.js');
addForceDynamic('src/app/api/admin/analytics/route.js');

console.log('\n🎉 Batch 6 script finished successfully!');
