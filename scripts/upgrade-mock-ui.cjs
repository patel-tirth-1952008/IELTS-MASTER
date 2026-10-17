const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const mockTestDir = path.join(projectRoot, "src", "app", "mock-test");
const dynamicDir = path.join(mockTestDir, "[id]");

// 1. Create the dynamic [id] directory
if (!fs.existsSync(dynamicDir)) {
  fs.mkdirSync(dynamicDir, { recursive: true });
}

// 2. Create the NEW List Page (/mock-test)
const listPageContent = `import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MOCK_TESTS } from "@/data/mockTests";

export const metadata = {
  title: "IELTS Mock Tests — Full Academic Simulations",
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
              <div key={mock.id} className="bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">
                      Full Simulation
                    </span>
                    <span className="text-sm font-medium text-slate-500">4 Modules</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{mock.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{mock.description}</p>
                </div>
                
                <div className="flex-shrink-0">
                  <Link 
                    href={\`/mock-test/\${mock.id}\`}
                    className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-colors shadow-sm"
                  >
                    Open Dashboard
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(mockTestDir, "page.js"), listPageContent);

// 3. Move the Dashboard to the Dynamic Route (/mock-test/[id]/page.js)
const dashboardPageContent = `'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MOCK_TESTS } from '@/data/mockTests';
import { getExamById } from '@/data/sampleExams';

function getQuestionsList(exam) {
  if (!exam) return [];
  if (Array.isArray(exam.questions)) return exam.questions;
  if (Array.isArray(exam.sections)) {
    return exam.sections.flatMap(s => s.questions || []);
  }
  if (Array.isArray(exam.passages)) {
    return exam.passages.flatMap(p => p.questions || []);
  }
  return [];
}

export default function MockTestDashboard() {
  const { id } = useParams();
  const router = useRouter();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const mock = MOCK_TESTS.find(m => m.id === id);

  useEffect(() => {
    if (!mock) {
      router.push('/mock-test');
      return;
    }

    async function fetchSubmissions() {
      try {
        // Fix: Added proper examId query to prevent 400 errors in logs
        const res = await fetch(\`/api/submissions?examId=\${mock.listeningId},\${mock.readingId},\${mock.writingId},\${mock.speakingId}\`);
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data) ? data : (data.submissions || data.data || []);
          setSubmissions(list);
        }
      } catch (err) {
        console.error('Failed to load submissions:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchSubmissions();
  }, [id, mock, router]);

  if (!mock) return null;

  const listeningExam = getExamById(mock.listeningId);
  const readingExam = getExamById(mock.readingId);
  const writingExam = getExamById(mock.writingId);
  const speakingExam = getExamById(mock.speakingId);

  const subList = Array.isArray(submissions) ? submissions : [];
  const listeningSub = subList.find(s => s.examId === mock.listeningId);
  const readingSub = subList.find(s => s.examId === mock.readingId);
  const writingSub = subList.find(s => s.examId === mock.writingId);
  const speakingSub = subList.find(s => s.examId === mock.speakingId);

  const listeningBand = listeningSub?.bandScore ?? listeningSub?.score ?? 0;
  const readingBand = readingSub?.bandScore ?? readingSub?.score ?? 0;
  const writingBand = writingSub?.bandScore ?? writingSub?.score ?? 0;
  const speakingBand = speakingSub?.bandScore ?? speakingSub?.score ?? 0;

  const completedModules = [listeningSub, readingSub, writingSub, speakingSub].filter(Boolean).length;
  const overallBand = completedModules > 0
    ? ((listeningBand + readingBand + writingBand + speakingBand) / completedModules).toFixed(1)
    : '0.0';

  const listeningQuestions = getQuestionsList(listeningExam);
  const readingQuestions = getQuestionsList(readingExam);

  const listeningTotal = listeningQuestions.length || 40;
  const listeningCorrect = listeningSub?.correctAnswers ?? (listeningSub?.answers ? Object.keys(listeningSub.answers).length : 0);
  const listeningIncorrect = listeningSub ? Math.max(0, listeningTotal - listeningCorrect) : 0;
  const listeningUnanswered = listeningSub ? 0 : listeningTotal;

  const readingTotal = readingQuestions.length || 40;
  const readingCorrect = readingSub?.correctAnswers ?? (readingSub?.answers ? Object.keys(readingSub.answers).length : 0);
  const readingIncorrect = readingSub ? Math.max(0, readingTotal - readingCorrect) : 0;
  const readingUnanswered = readingSub ? 0 : readingTotal;

  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/mock-test" />

        <div className="min-w-0 flex-1 space-y-6">
          <Breadcrumbs trail={[{ label: "Mock Tests", href: "/mock-test" }, { label: mock.title }]} />

          <div className="border-b border-amber-200/80 pb-5">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {mock.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {mock.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Listening */}
            <Link 
              href={\`/practice/listening?id=\${mock.listeningId}\`}
              className="group bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-full">
                    Listening Module
                  </span>
                  <span className="text-2xl font-black text-amber-600">
                    {listeningBand ? listeningBand.toFixed(1) : '0.0'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Listening Test</h3>
                <p className="text-xs text-slate-500 mt-1">4 Sections • 40 Questions</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-emerald-50 border border-emerald-200/60 py-2 rounded-xl">
                  <p className="text-emerald-700 font-bold text-sm">{listeningCorrect}</p>
                  <p className="text-slate-500 text-[10px]">Correct</p>
                </div>
                <div className="bg-rose-50 border border-rose-200/60 py-2 rounded-xl">
                  <p className="text-rose-700 font-bold text-sm">{listeningIncorrect}</p>
                  <p className="text-slate-500 text-[10px]">Incorrect</p>
                </div>
                <div className="bg-slate-100 border border-slate-200 py-2 rounded-xl">
                  <p className="text-slate-700 font-bold text-sm">{listeningUnanswered}</p>
                  <p className="text-slate-500 text-[10px]">Unanswered</p>
                </div>
              </div>
            </Link>

            {/* Overall */}
            <div className="bg-amber-500 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
              <div>
                <span className="px-3 py-1 bg-white/20 text-white border border-white/30 text-xs font-semibold rounded-full backdrop-blur-sm">
                  Overall Band
                </span>
                <h3 className="text-lg font-bold text-white mt-3">Mock Test Summary</h3>
              </div>
              <div className="my-5 text-center">
                <span className="text-5xl font-black tracking-tight text-white">{overallBand}</span>
                <p className="text-xs text-amber-100 mt-1">Target Band: 7.5+</p>
              </div>
              <div className="text-center text-xs text-amber-100 border-t border-white/20 pt-3">
                {completedModules} of 4 Modules Attempted
              </div>
            </div>

            {/* Reading */}
            <Link 
              href={\`/practice/reading?id=\${mock.readingId}\`}
              className="group bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-full">
                    Reading Module
                  </span>
                  <span className="text-2xl font-black text-amber-600">
                    {readingBand ? readingBand.toFixed(1) : '0.0'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Reading Test</h3>
                <p className="text-xs text-slate-500 mt-1">3 Passages • 40 Questions</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-emerald-50 border border-emerald-200/60 py-2 rounded-xl">
                  <p className="text-emerald-700 font-bold text-sm">{readingCorrect}</p>
                  <p className="text-slate-500 text-[10px]">Correct</p>
                </div>
                <div className="bg-rose-50 border border-rose-200/60 py-2 rounded-xl">
                  <p className="text-rose-700 font-bold text-sm">{readingIncorrect}</p>
                  <p className="text-slate-500 text-[10px]">Incorrect</p>
                </div>
                <div className="bg-slate-100 border border-slate-200 py-2 rounded-xl">
                  <p className="text-slate-700 font-bold text-sm">{readingUnanswered}</p>
                  <p className="text-slate-500 text-[10px]">Unanswered</p>
                </div>
              </div>
            </Link>

            {/* Writing */}
            <Link 
              href={\`/practice/writing?id=\${mock.writingId}\`}
              className="group bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-full">
                    Writing Module
                  </span>
                  <span className="text-2xl font-black text-amber-600">
                    {writingBand ? writingBand.toFixed(1) : '0.0'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Writing Test</h3>
                <p className="text-xs text-slate-500 mt-1">Task 1 & Task 2</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
                {writingSub ? 'Evaluated by Groq AI' : 'Not Attempted Yet'}
              </div>
            </Link>

            {/* Speaking */}
            <Link 
              href={\`/practice/speaking?id=\${mock.speakingId}\`}
              className="group bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold rounded-full">
                    Speaking Module
                  </span>
                  <span className="text-2xl font-black text-amber-600">
                    {speakingBand ? speakingBand.toFixed(1) : '0.0'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Speaking Test</h3>
                <p className="text-xs text-slate-500 mt-1">Parts 1, 2 & 3</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
                {speakingSub ? 'Evaluated by Groq AI' : 'Not Attempted Yet'}
              </div>
            </Link>

          </div>
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dynamicDir, "page.js"), dashboardPageContent);

console.log("Mock Test UI Upgraded: Created List View + Dynamic Dashboard!");
