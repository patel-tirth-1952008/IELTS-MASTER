import Link from "next/link";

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
