import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MOCK_TESTS } from "@/data/mockTests";

export const metadata = {
  title: "IELTS Mock Tests � Full Academic Simulations",
  description: "Complete full-length IELTS Academic mock tests with instant AI scoring for all four modules.",
};

export default function MockTestListPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/mock-test" />

        <div className="min-w-0 flex-1">
          <Breadcrumbs trail={[{ label: "Mock Tests" }]} />
          <h1 className="type-h1 mt-2">Official IELTS Mock Tests</h1>
          <p className="type-lead mt-1 mb-8">
            Complete full-length Academic Exam Simulations with Groq AI scoring.
          </p>

          <div className="grid gap-4">
            {MOCK_TESTS.map((mock) => (
              <Link
                key={mock.id}
                href={`/mock-test/${mock.id}`}
                className="block bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">
                    Full Simulation
                  </span>
                  <span className="text-sm font-medium text-slate-500">4 Modules</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{mock.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{mock.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
