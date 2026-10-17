const fs = require("fs");
const path = require("path");

const pageContent = `'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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
    description: "Complete full-length Academic Exam Simulation",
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
  const listeningSub = subList.find(s => s.examId === mock.listeningId || s.examId === 'mock-1-listening');
  const readingSub = subList.find(s => s.examId === mock.readingId || s.examId === 'mock-1-reading');
  const writingSub = subList.find(s => s.examId === mock.writingId || s.examId === 'mock-1-writing');
  const speakingSub = subList.find(s => s.examId === mock.speakingId || s.examId === 'mock-1-speaking');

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
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-slate-200">Mock Tests</span>
        </div>

        {/* Title Section */}
        <div className="border-b border-slate-800 pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {mock.title}
          </h1>
          <p className="mt-2 text-slate-400">
            {mock.description}
          </p>
        </div>

        {/* 5-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Listening */}
          <Link 
            href={\`/practice/listening?id=\${mock.listeningId}\`}
            className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-lg hover:shadow-amber-500/10"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-full">
                  Listening 1/3
                </span>
                <span className="text-2xl font-black text-amber-400">
                  {listeningBand ? listeningBand.toFixed(1) : '0.0'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                Listening Section
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                4 Sections • 40 Questions • Audio Audio-based
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-emerald-950/40 border border-emerald-800/30 py-2 rounded">
                <p className="text-emerald-400 font-bold text-sm">{listeningCorrect}</p>
                <p className="text-slate-400 text-[10px]">Correct</p>
              </div>
              <div className="bg-rose-950/40 border border-rose-800/30 py-2 rounded">
                <p className="text-rose-400 font-bold text-sm">{listeningIncorrect}</p>
                <p className="text-slate-400 text-[10px]">Incorrect</p>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/30 py-2 rounded">
                <p className="text-slate-300 font-bold text-sm">{listeningUnanswered}</p>
                <p className="text-slate-400 text-[10px]">Unanswered</p>
              </div>
            </div>
          </Link>

          {/* Card 2: Overall Band Score */}
          <div className="bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
            <div>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold rounded-full">
                Overall Band 2/3
              </span>
              <h3 className="text-xl font-bold text-white mt-4">Overall Performance</h3>
              <p className="text-xs text-slate-400 mt-1">Average across completed modules</p>
            </div>

            <div className="my-6 text-center">
              <span className="text-5xl font-black text-amber-400 tracking-tight">
                {overallBand}
              </span>
              <p className="text-xs text-slate-400 mt-1">Target Band: 7.5+</p>
            </div>

            <div className="text-center text-xs text-slate-400 border-t border-slate-800/80 pt-3">
              {completedModules} of 4 Modules Attempted
            </div>
          </div>

          {/* Card 3: Reading */}
          <Link 
            href={\`/practice/reading?id=\${mock.readingId}\`}
            className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-lg hover:shadow-amber-500/10"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full">
                  Reading 1/3
                </span>
                <span className="text-2xl font-black text-amber-400">
                  {readingBand ? readingBand.toFixed(1) : '0.0'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                Reading Section
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                3 Passages • 40 Questions • 60 Mins
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-emerald-950/40 border border-emerald-800/30 py-2 rounded">
                <p className="text-emerald-400 font-bold text-sm">{readingCorrect}</p>
                <p className="text-slate-400 text-[10px]">Correct</p>
              </div>
              <div className="bg-rose-950/40 border border-rose-800/30 py-2 rounded">
                <p className="text-rose-400 font-bold text-sm">{readingIncorrect}</p>
                <p className="text-slate-400 text-[10px]">Incorrect</p>
              </div>
              <div className="bg-slate-800/40 border border-slate-700/30 py-2 rounded">
                <p className="text-slate-300 font-bold text-sm">{readingUnanswered}</p>
                <p className="text-slate-400 text-[10px]">Unanswered</p>
              </div>
            </div>
          </Link>

          {/* Card 4: Writing */}
          <Link 
            href={\`/practice/writing?id=\${mock.writingId}\`}
            className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-lg hover:shadow-amber-500/10"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full">
                  Writing 1/3
                </span>
                <span className="text-2xl font-black text-amber-400">
                  {writingBand ? writingBand.toFixed(1) : '0.0'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                Writing Section
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Task 1 & Task 2 • Groq AI Assessment
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-xs text-slate-400">
              {writingSub ? 'Evaluated by Groq AI' : 'Not Attempted Yet'}
            </div>
          </Link>

          {/* Card 5: Speaking */}
          <Link 
            href={\`/practice/speaking?id=\${mock.speakingId}\`}
            className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-lg hover:shadow-amber-500/10"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full">
                  Speaking 1/3
                </span>
                <span className="text-2xl font-black text-amber-400">
                  {speakingBand ? speakingBand.toFixed(1) : '0.0'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                Speaking Section
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Parts 1, 2 & 3 • Groq AI Scoring
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 text-center text-xs text-slate-400">
              {speakingSub ? 'Evaluated by Groq AI' : 'Not Attempted Yet'}
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync(path.join(__dirname, "..", "src", "app", "mock-test", "page.js"), pageContent);
console.log("Successfully fixed src/app/mock-test/page.js");
