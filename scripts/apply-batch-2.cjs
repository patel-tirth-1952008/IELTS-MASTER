const fs = require('fs');
const path = require('path');

function write(p, content) {
  const dir = path.dirname(p);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
  console.log(' ✅ Written: ' + p);
}

// 1. /terms/page.js
write('src/app/terms/page.js', `import Link from "next/link";

export const metadata = {
  title: "Terms of Service | IELTS Master",
  description: "Terms and conditions governing the use of the IELTS Master preparation platform.",
  alternates: { canonical: "/terms" }
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link href="/" className="text-amber-400 hover:text-amber-300 text-sm font-medium">
            ← Back to Home
          </Link>
          <h1 className="type-hero text-amber-400 font-bold mt-4 mb-2">Terms of Service</h1>
          <p className="type-meta text-slate-400">Last updated: September 19, 2026</p>
        </div>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">1. Acceptance of Terms</h2>
          <p className="type-body text-slate-300">
            By accessing or using IELTS Master (&quot;Platform&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;) and our Privacy Policy. If you do not agree, please refrain from using our platform.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">2. User Accounts &amp; Security</h2>
          <p className="type-body text-slate-300">
            You are responsible for maintaining the confidentiality of your credentials and for all activities under your account. You agree to provide accurate information upon registration.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">3. Intellectual Property</h2>
          <p className="type-body text-slate-300">
            All practice materials, questions, audio scripts, scoring algorithms, and brand assets are the property of IELTS Master. IELTS is a registered trademark of the University of Cambridge ESOL, the British Council, and IDP Education Australia. IELTS Master is an independent preparation resource not endorsed by Cambridge, British Council, or IDP.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">4. Acceptable Use &amp; DPDP Act 2023</h2>
          <p className="type-body text-slate-300">
            Users must not attempt automated scraping, reverse engineering, rate-limit bypassing, or unauthorized access. We process user data in accordance with the Digital Personal Data Protection (DPDP) Act 2023 and GDPR.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">5. Limitation of Liability</h2>
          <p className="type-body text-slate-300">
            IELTS Master provides study tools on an &quot;as-is&quot; basis. While our AI scoring mirrors official criteria, we do not guarantee specific band scores on official exams.
          </p>
        </section>

        <div className="text-center pt-8 border-t border-slate-800">
          <p className="type-meta text-slate-400">
            Questions regarding our terms? <Link href="/contact" className="text-amber-400 hover:underline">Contact Support</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
`);

// 2. /refund/page.js
write('src/app/refund/page.js', `import Link from "next/link";

export const metadata = {
  title: "Refund Policy | IELTS Master",
  description: "Refund and cancellation terms for IELTS Master services and subscriptions.",
  alternates: { canonical: "/refund" }
};

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link href="/" className="text-amber-400 hover:text-amber-300 text-sm font-medium">
            ← Back to Home
          </Link>
          <h1 className="type-hero text-amber-400 font-bold mt-4 mb-2">Refund &amp; Cancellation Policy</h1>
          <p className="type-meta text-slate-400">Last updated: September 19, 2026</p>
        </div>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">1. Free Tier &amp; Digital Content</h2>
          <p className="type-body text-slate-300">
            IELTS Master offers extensive free practice material across Reading, Listening, Writing, and Speaking skills. Premium evaluation features are digital items rendered immediately upon request.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">2. Refund Eligibility</h2>
          <p className="type-body text-slate-300">
            Because AI scoring and instant practice tests consume server compute and LLM tokens immediately, completed test evaluations are non-refundable. If a technical error prevents evaluation output, a replacement evaluation credit will be issued.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">3. How to Request Assistance</h2>
          <p className="type-body text-slate-300">
            If you experience payment issues or billing errors, please submit a request via our support portal within 7 days of the transaction.
          </p>
          <div className="pt-2">
            <Link href="/contact" className="inline-block px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition">
              Contact Billing Support
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
`);

// 3. /cookies/page.js
write('src/app/cookies/page.js', `import Link from "next/link";

export const metadata = {
  title: "Cookie Policy | IELTS Master",
  description: "Learn how IELTS Master uses cookies and manages user data privacy.",
  alternates: { canonical: "/cookies" }
};

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link href="/" className="text-amber-400 hover:text-amber-300 text-sm font-medium">
            ← Back to Home
          </Link>
          <h1 className="type-hero text-amber-400 font-bold mt-4 mb-2">Cookie Policy</h1>
          <p className="type-meta text-slate-400">Last updated: September 19, 2026</p>
        </div>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">1. What Are Cookies?</h2>
          <p className="type-body text-slate-300">
            Cookies are small text files stored on your device when visiting websites. They help keep you logged in, save preferences, and maintain session state securely.
          </p>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">2. Cookies We Use</h2>
          <div className="space-y-3">
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="font-semibold text-amber-400">token (Essential)</span>
              <p className="type-meta text-slate-400 mt-1">HTTP-Only SameSite=Lax cookie used strictly to keep your account session authenticated securely.</p>
            </div>
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="font-semibold text-amber-400">ielts_consent (Preference)</span>
              <p className="type-meta text-slate-400 mt-1">Saves your cookie banner preference (Accepted / Essential Only).</p>
            </div>
          </div>
        </section>

        <section className="space-y-4 bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
          <h2 className="type-h2 text-white">3. Managing Your Preferences</h2>
          <p className="type-body text-slate-300">
            We do not sell user data to third-party ad networks. You can clear or reject cookies through your browser settings at any time.
          </p>
        </section>
      </div>
    </main>
  );
}
`);

// 4. Ensure public/favicon.ico exists
if (!fs.existsSync('public')) fs.mkdirSync('public', { recursive: true });
if (!fs.existsSync('public/favicon.ico')) {
  // Simple transparent 1x1 icon fallback byte buffer
  const emptyIco = Buffer.from([
    0,0,1,0,1,0,1,1,0,0,1,0,32,0,68,0,0,0,22,0,0,0,
    40,0,0,0,1,0,0,0,2,0,0,0,1,0,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0
  ]);
  fs.writeFileSync('public/favicon.ico', emptyIco);
  console.log(' ✅ Written: public/favicon.ico');
}

console.log('\n✅ Batch 2 Legal Pages & Favicon Complete!\n');
