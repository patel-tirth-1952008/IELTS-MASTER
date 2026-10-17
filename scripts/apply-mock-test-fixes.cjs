const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");

// 1. Rewrite rebuild-exam-index.cjs to isolate practice exams from mock tests
const rebuildIndexScript = `const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..", "src", "data", "exams");
const mockDir = path.join(baseDir, "mock-tests", "mock-test-1");

function getFilesFromDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter(file => file.endsWith(".js") && file !== "index.js");
}

const listeningFiles = getFilesFromDir(path.join(baseDir, "listening")).map(f => ({ name: f, path: \`./listening/\${f}\` }));
const readingFiles = getFilesFromDir(path.join(baseDir, "reading")).map(f => ({ name: f, path: \`./reading/\${f}\` }));
const writingFiles = getFilesFromDir(path.join(baseDir, "writing")).map(f => ({ name: f, path: \`./writing/\${f}\` }));
const speakingFiles = getFilesFromDir(path.join(baseDir, "speaking")).map(f => ({ name: f, path: \`./speaking/\${f}\` }));

const mockFiles = [];
if (fs.existsSync(mockDir)) {
  mockFiles.push({ name: "mock-1-listening.js", path: "./mock-tests/mock-test-1/listening.js" });
  mockFiles.push({ name: "mock-1-reading.js", path: "./mock-tests/mock-test-1/reading.js" });
  mockFiles.push({ name: "mock-1-writing.js", path: "./mock-tests/mock-test-1/writing.js" });
  mockFiles.push({ name: "mock-1-speaking.js", path: "./mock-tests/mock-test-1/speaking.js" });
}

function camelCase(str) {
  return str
    .replace(/\\.js$/, "")
    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

let importLines = [];

const listeningImports = listeningFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const readingImports = readingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const writingImports = writingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const speakingImports = speakingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const mockImports = mockFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const output = \`\${importLines.join("\\n")}

export const listeningExams = [
  \${listeningImports.join(",\\n  ")}
];

export const readingExams = [
  \${readingImports.join(",\\n  ")}
];

export const writingExams = [
  \${writingImports.join(",\\n  ")}
];

export const speakingExams = [
  \${speakingImports.join(",\\n  ")}
];

export const mockExams = [
  \${mockImports.join(",\\n  ")}
];

const allExams = [
  ...listeningExams,
  ...readingExams,
  ...writingExams,
  ...speakingExams,
  ...mockExams
];

export default allExams;
\`;

fs.writeFileSync(path.join(baseDir, "index.js"), output);
console.log("Successfully rebuilt src/data/exams/index.js with isolated mock-tests!");
`;
fs.writeFileSync(path.join(projectRoot, "scripts", "rebuild-exam-index.cjs"), rebuildIndexScript);

// 2. Update sampleExams.js so getExamsByType returns ONLY practice exams
const sampleExamsJs = `import allExams, { listeningExams, readingExams, writingExams, speakingExams, mockExams } from "./exams";

export const EXAM_TYPES = ["reading", "writing", "listening", "speaking"];

export const BAND_LABELS = {
  reading: "Reading",
  writing: "Writing",
  listening: "Listening",
  speaking: "Speaking",
};

export const sampleExams = [...allExams];

export function getExamById(id) {
  if (!id) return null;
  
  let exam = sampleExams.find((e) => e.id === id);
  if (exam) return exam;

  const matchNum = id.match(/\\d+/);
  const num = matchNum ? matchNum[0] : null;

  if (id.includes('reading')) {
    exam = sampleExams.find((e) => e.id === \`reading-test-\${num}\` || e.id === \`reading-\${num}\`);
  } else if (id.includes('listening')) {
    exam = sampleExams.find((e) => e.id === \`listening-test-\${num}\` || e.id === \`listening-\${num}\`);
  } else if (id.includes('writing')) {
    exam = sampleExams.find((e) => e.id === \`writing-test-\${num}\` || e.id === \`writing-\${num}\`);
  } else if (id.includes('speaking')) {
    exam = sampleExams.find((e) => e.id === \`speaking-test-\${num}\` || e.id === \`speaking-\${num}\`);
  }

  if (exam) return exam;

  if (num) {
    exam = sampleExams.find((e) => e.id.endsWith(\`-\${num}\`));
  }

  return exam ?? null;
}

export function getExamsByType(type) {
  if (type === "listening") return listeningExams;
  if (type === "reading") return readingExams;
  if (type === "writing") return writingExams;
  if (type === "speaking") return speakingExams;
  return sampleExams.filter((e) => e.type === type && !e.id.startsWith("mock-"));
}
`;
fs.writeFileSync(path.join(projectRoot, "src", "data", "sampleExams.js"), sampleExamsJs);

// 3. Update src/app/mock-test/page.js with white + yellow site theme
const mockTestPageJs = `'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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

export default function MockTestPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const res = await fetch('/api/submissions');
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
  }, []);

  const mock = (MOCK_TESTS && MOCK_TESTS[0]) || {
    id: "mock-test-1",
    title: "Official IELTS Mock Test 1",
    description: "Complete full-length Academic Exam Simulation (New Original Content)",
    listeningId: "mock-1-listening",
    readingId: "mock-1-reading",
    writingId: "mock-1-writing",
    speakingId: "mock-1-speaking",
  };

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
          <Breadcrumbs trail={[{ label: "Mock Tests" }]} />

          {/* Title Section */}
          <div className="border-b border-amber-200/80 pb-5">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {mock.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {mock.description}
            </p>
          </div>

          {/* 5-Card Grid in White & Yellow Site Theme */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Listening */}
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
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  Listening Test
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  4 Sections • 40 Questions • Audio Based
                </p>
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

            {/* Card 2: Overall Band Score */}
            <div className="bg-amber-500 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
              <div>
                <span className="px-3 py-1 bg-white/20 text-white border border-white/30 text-xs font-semibold rounded-full backdrop-blur-sm">
                  Overall Band
                </span>
                <h3 className="text-lg font-bold text-white mt-3">Mock Test Summary</h3>
                <p className="text-xs text-amber-100 mt-1">Average score across completed modules</p>
              </div>

              <div className="my-5 text-center">
                <span className="text-5xl font-black tracking-tight text-white">
                  {overallBand}
                </span>
                <p className="text-xs text-amber-100 mt-1">Target Band: 7.5+</p>
              </div>

              <div className="text-center text-xs text-amber-100 border-t border-white/20 pt-3">
                {completedModules} of 4 Modules Attempted
              </div>
            </div>

            {/* Card 3: Reading */}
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
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  Reading Test
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  3 Passages • 40 Questions • 60 Mins
                </p>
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

            {/* Card 4: Writing */}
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
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  Writing Test
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Task 1 & Task 2 • Groq AI Assessment
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
                {writingSub ? 'Evaluated by Groq AI' : 'Not Attempted Yet'}
              </div>
            </Link>

            {/* Card 5: Speaking */}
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
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  Speaking Test
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Parts 1, 2 & 3 • Groq AI Scoring
                </p>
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
fs.writeFileSync(path.join(projectRoot, "src", "app", "mock-test", "page.js"), mockTestPageJs);

console.log("Applied all fixes: exam isolation and white + yellow UI styling!");
