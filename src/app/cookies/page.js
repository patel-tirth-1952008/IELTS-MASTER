import Link from "next/link";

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
