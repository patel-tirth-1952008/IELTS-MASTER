import Link from "next/link";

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
