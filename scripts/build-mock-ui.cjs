const fs = require("fs");
const path = require("path");

const pageCode = `"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";
import { fullMockTests } from "@/data/mockTests";

export default function MockTestPage() {
  const mockTest = fullMockTests[0]; // Currently targeting Mock Test 1
  
  const [scores, setScores] = useState({
    listening: null,
    reading: null,
    writing: null,
    speaking: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchScores() {
      try {
        const [lRes, rRes, wRes, sRes] = await Promise.all([
          fetch(\`/api/submissions?examId=\${mockTest.exams.listening}\`).then(r => r.json()),
          fetch(\`/api/submissions?examId=\${mockTest.exams.reading}\`).then(r => r.json()),
          fetch(\`/api/submissions?examId=\${mockTest.exams.writing}\`).then(r => r.json()),
          fetch(\`/api/submissions?examId=\${mockTest.exams.speaking}\`).then(r => r.json()),
        ]);

        setScores({
          listening: lRes?.submission || null,
          reading: rRes?.submission || null,
          writing: wRes?.submission || null,
          speaking: sRes?.submission || null,
        });
      } catch (err) {
        console.error("Error fetching mock test scores", err);
      } finally {
        setLoading(false);
      }
    }
    fetchScores();
  }, [mockTest]);

  // Calculate Overall Band Score
  let overall = "0.0";
  const { listening, reading, writing, speaking } = scores;
  
  if (listening && reading && writing && speaking) {
    const sum = (listening.bandScore || 0) + (reading.bandScore || 0) + (writing.bandScore || 0) + (speaking.bandScore || 0);
    overall = (Math.round((sum / 4) * 2) / 2).toFixed(1);
  }

  const renderCard = (title, type, examId, sub, colSpan) => {
    const band = sub ? (sub.bandScore || 0).toFixed(1) : "0.0";
    
    // Calculate Correct/Incorrect/Unanswered for Reading & Listening
    let correct = 0;
    let incorrect = 0;
    let unanswered = 40; // Default total

    if (sub && (type === "listening" || type === "reading")) {
      correct = sub.score || 0;
      const totalAnswered = sub.answers?.detail?.filter(d => d.userAnswer && d.userAnswer.trim() !== "").length || 0;
      unanswered = Math.max(0, 40 - totalAnswered);
      incorrect = Math.max(0, totalAnswered - correct);
    }

    return (
      <Link 
        href={\`/practice/\${type}?exam=\${examId}\`} 
        className={\`relative flex flex-col justify-between rounded-2xl bg-[#F5F5F5] p-6 shadow-sm hover:shadow-md transition-shadow \${colSpan}\`}
      >
        <h3 className="font-bold text-slate-900">{title}</h3>
        
        <div className="mt-6 flex items-center justify-center gap-6">
          <span className="text-5xl font-extrabold text-slate-900">{band}</span>
          
          {(type === "listening" || type === "reading") && (
            <div className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-1"><CheckCircle2 size={14} className="text-emerald-500" /> {correct}</div>
              <div className="flex items-center gap-1"><XCircle size={14} className="text-rose-500" /> {incorrect}</div>
              <div className="flex items-center gap-1"><MinusCircle size={14} className="text-slate-400" /> {unanswered}</div>
            </div>
          )}
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/mock-test" />
        
        <div className="min-w-0 flex-1">
          <Breadcrumbs trail={[{ label: "Mock Tests" }]} />
          
          <h1 className="mt-2 text-2xl font-bold text-slate-900">{mockTest.title}</h1>
          <p className="mt-1 text-slate-600 mb-8">{mockTest.description}</p>

          {loading ? (
            <div className="flex h-40 items-center justify-center">
              <span className="text-slate-500 font-medium">Loading scores...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
              {/* Top Row: Listening (1/3) + Overall (2/3) */}
              {renderCard("Listening", "listening", mockTest.exams.listening, listening, "col-span-1 md:col-span-1")}
              
              <div className="flex flex-col justify-between rounded-2xl bg-[#F5F5F5] p-6 shadow-sm col-span-1 md:col-span-2">
                <h3 className="font-bold text-slate-900">Overall</h3>
                <div className="mt-6 flex items-center justify-center">
                  <span className="text-6xl font-black text-slate-900">{overall}</span>
                </div>
              </div>

              {/* Bottom Row: Reading (1/3) + Writing (1/3) + Speaking (1/3) */}
              {renderCard("Reading", "reading", mockTest.exams.reading, reading, "col-span-1")}
              {renderCard("Writing", "writing", mockTest.exams.writing, writing, "col-span-1")}
              {renderCard("Speaking", "speaking", mockTest.exams.speaking, speaking, "col-span-1")}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
`;

fs.writeFileSync(path.join(__dirname, "../src/app/mock-test/page.js"), pageCode, "utf8");
console.log("? Successfully built beautiful grid UI for src/app/mock-test/page.js");
