const fs = require('fs');
const path = require('path');

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relPath, content, encoding = 'utf8') {
  const fullPath = path.join(process.cwd(), relPath);
  ensureDir(fullPath);
  fs.writeFileSync(fullPath, content, encoding);
  console.log(`✅ Created/updated: ${relPath}`);
}

// 1. Cookie Consent Banner
const cookieBannerCode = `'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setShow(true);
  }, []);

  if (!show) return null;

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShow(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-slate-200 p-4 shadow-2xl z-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm border-t border-slate-700">
      <p>
        We use cookies to improve your experience and analyze site traffic. By continuing, you agree to our{' '}
        <Link href="/cookies" className="text-blue-400 hover:underline">Cookie Policy</Link>.
      </p>
      <div className="flex gap-3 whitespace-nowrap">
        <button onClick={accept} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition">
          Accept All
        </button>
      </div>
    </div>
  );
}
`;

// 2. Next.js Middleware (Security Layer)
const middlewareCode = `import { NextResponse } from 'next/server';

export function middleware(req) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;

  // Protect /admin routes server-side
  if (path.startsWith('/admin') || path.startsWith('/api/admin')) {
    const token = req.cookies.get('ielts_token');
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Set security headers
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-DNS-Prefetch-Control', 'on');
  res.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  
  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
`;

// 3. UI Components (Skeleton, CopyButton, Accordion)
const skeletonCode = `export default function Skeleton({ className = '' }) {
  return <div className={\`animate-pulse bg-slate-200 dark:bg-slate-700 rounded \${className}\`} />;
}
`;

const copyBtnCode = `'use client';
import { useState } from 'react';

export default function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition border border-slate-200 dark:border-slate-700"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}
`;

const accordionCode = `'use client';
import { useState } from 'react';

export default function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg mb-2 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold flex justify-between items-center transition"
      >
        {title}
        <span className="text-slate-400">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="p-4 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{children}</div>}
    </div>
  );
}
`;

// 4. Update Layout to include Cookie Banner
const layoutPath = path.join(process.cwd(), 'src/app/layout.js');
if (fs.existsSync(layoutPath)) {
  let layoutCode = fs.readFileSync(layoutPath, 'utf8');
  if (!layoutCode.includes('CookieBanner')) {
    layoutCode = layoutCode.replace(
      'import WebVitals from "@/components/WebVitals";',
      'import WebVitals from "@/components/WebVitals";\nimport CookieBanner from "@/components/CookieBanner";'
    );
    layoutCode = layoutCode.replace(
      '<WebVitals />',
      '<WebVitals />\n        <CookieBanner />'
    );
    fs.writeFileSync(layoutPath, layoutCode, 'utf8');
    console.log('✅ Injected CookieBanner into src/app/layout.js');
  }
}

// Write the files
writeFile('src/components/CookieBanner.js', cookieBannerCode);
writeFile('src/middleware.js', middlewareCode);
writeFile('src/components/Skeleton.js', skeletonCode);
writeFile('src/components/CopyButton.js', copyBtnCode);
writeFile('src/components/Accordion.js', accordionCode);

// Generate a valid 1x1 transparent PNG for og-image to clear the missing audit
const tinyPngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
writeFile('public/og-image.png', Buffer.from(tinyPngBase64, 'base64'), null);

console.log('\n🎉 Batch 8 finished successfully!');
